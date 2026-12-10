import { useMemo, useState } from "react";
import { createInstrumentTransfer, type InstrumentTransferHandler } from "./instrumentTransfer";
import { calculateBoyleHg, formatBoyleHgValue, type BoyleHgObservation } from "./boyleLaw";

type ReadingDraft={x:string;y:string};
type SetupChecks={
  apparatusVertical:boolean;sealedApparatus:boolean;meniscusTangential:boolean;
  openTubeMovesSlowly:boolean;aboveAndBelowAtmosphere:boolean;temperatureMonitored:boolean;
  mercuryControlled:boolean;
};

function blankReading():ReadingDraft{return {x:"",y:""};}
function numberOf(value:string):number{return value.trim()===""?Number.NaN:Number(value);}

export default function BoyleLawCalculator({onTransfer}:{onTransfer:InstrumentTransferHandler}){
  const [barometerH,setBarometerH]=useState("");
  const [topP,setTopP]=useState("");
  const [qReading,setQReading]=useState("");
  const [diameter1,setDiameter1]=useState("");
  const [diameter2,setDiameter2]=useState("");
  const [correctionMethod,setCorrectionMethod]=useState<"PQ"|"DIAMETER">("PQ");
  const [metreScaleLC,setMetreScaleLC]=useState("0.1");
  const [vernierLC,setVernierLC]=useState("0.01");
  const [temperature,setTemperature]=useState("");
  const [apparatusNote,setApparatusNote]=useState("");
  const [readings,setReadings]=useState<ReadingDraft[]>([blankReading(),blankReading(),blankReading(),blankReading(),blankReading(),blankReading()]);
  const [checks,setChecks]=useState<SetupChecks>({
    apparatusVertical:false,sealedApparatus:false,meniscusTangential:false,
    openTubeMovesSlowly:false,aboveAndBelowAtmosphere:false,temperatureMonitored:false,
    mercuryControlled:false
  });

  const commonFilled=[barometerH,topP,metreScaleLC,vernierLC,temperature,apparatusNote].every(value=>value.trim()!=="")&&
    (correctionMethod==="PQ"?qReading.trim()!=="":[diameter1,diameter2].every(value=>value.trim()!==""));
  const parsed=useMemo(()=>{
    if(!commonFilled)return {valid:false as const,kind:"incomplete" as const,error:"Record atmospheric pressure H, closed-tube top P, the curved-end measurement, both instrument least counts, room temperature and the sealed apparatus identification."};
    if(apparatusNote.trim().length>120)return {valid:false as const,kind:"invalid" as const,error:"Keep the apparatus identification within 120 characters."};
    if(readings.some(row=>row.x.trim()===""||row.y.trim()===""))return {valid:false as const,kind:"incomplete" as const,error:"Complete six or more pairs of mercury level readings X (closed tube AB) and Y (open tube CD)."};
    const observations:BoyleHgObservation[]=readings.map(row=>({closedTubeLevelXcm:numberOf(row.x),openTubeLevelYcm:numberOf(row.y)}));
    const calculation=calculateBoyleHg({
      atmosphericPressureCmHg:numberOf(barometerH),
      closedTubeTopPReadingCm:numberOf(topP),
      curvedEndReferenceQReadingCm:correctionMethod==="PQ"?numberOf(qReading):undefined,
      closedTubeDiameterReading1Cm:correctionMethod==="DIAMETER"?numberOf(diameter1):undefined,
      closedTubeDiameterReading2Cm:correctionMethod==="DIAMETER"?numberOf(diameter2):undefined,
      curvedCorrectionMethod:correctionMethod,
      metreScaleLeastCountCm:numberOf(metreScaleLC),
      vernierLeastCountCm:numberOf(vernierLC),
      roomTemperatureC:numberOf(temperature),
      observations
    });
    return calculation.valid?{valid:true as const,kind:"ready" as const,result:calculation.result}:{valid:false as const,kind:"invalid" as const,error:calculation.error};
  },[commonFilled,barometerH,topP,qReading,diameter1,diameter2,correctionMethod,metreScaleLC,vernierLC,temperature,apparatusNote,readings]);

  const result=parsed.valid?parsed.result:null;
  const checksReady=Object.values(checks).every(Boolean);
  const notes=result?[
    "RBSE-XI-PHY-EXP-11 student-entered Boyle worksheet. Method basis: NCERT 2025-26 Class XI Physics Laboratory Manual Experiment 11 pp.90-93; comparable evidence, not RBSE approval.",
    "Mercury U-tube apparatus: Fortin barometer H="+barometerH+" cmHg; top P="+topP+" cm; room temperature="+temperature+" C; apparatus="+apparatusNote+"; scale LC="+metreScaleLC+" cm; Vernier LC="+vernierLC+" cm; curved-end correction="+formatBoyleHgValue(result.curvedEndCorrectionCm,4)+" cm.",
    "Pressure P=H+(Y-X) cmHg. Trapped-air length l=|P-X|; corrected length V*=l-r/3. NCERT table uses corrected length as the volume-proportional quantity because the tube has uniform cross-section. No inner bore or absolute cm3 volume is inferred.",
    ...result.rows.map((row,index)=>(index+1)+": X="+formatBoyleHgValue(row.closedTubeLevelXcm,3)+" cm; Y="+formatBoyleHgValue(row.openTubeLevelYcm,3)+" cm; h=Y-X="+formatBoyleHgValue(row.pressureDifferenceCmHg,3)+" cmHg; P="+formatBoyleHgValue(row.absolutePressureCmHg,3)+" cmHg; l="+formatBoyleHgValue(row.measuredAirLengthCm,3)+" cm; V*="+formatBoyleHgValue(row.correctedAirLengthCm,3)+" cm; PV*="+formatBoyleHgValue(row.pressureLengthProductCmHgCm,4)+" cmHg·cm."),
    "Mean PV*="+formatBoyleHgValue(result.meanPressureLengthProductCmHgCm,5)+" cmHg·cm; maximum deviation="+formatBoyleHgValue(result.maximumProductDeviationPercent,3)+"%; range="+formatBoyleHgValue(result.productRangePercent,3)+"%.",
    "P versus 1/V* fit: slope="+formatBoyleHgValue(result.pressureVsInverseLengthSlopeCmHgCm,5)+" cmHg·cm; intercept="+formatBoyleHgValue(result.pressureVsInverseLengthInterceptCmHg,3)+" cmHg; R2="+(result.pressureVsInverseLengthRSquared===null?"not defined":formatBoyleHgValue(result.pressureVsInverseLengthRSquared,6))+".",
    "Pressure readings above atmosphere="+result.pressureAboveAtmosphereCount+"; below="+result.pressureBelowAtmosphereCount+". Readings are entered by the learner, not sensor-acquired. Mercury is handled only inside a teacher-inspected controlled apparatus; no student filling, pouring or cleaning is implied. No live simulation, physical stock, safety approval, rights clearance or RBSE method-equivalence approval is claimed."
  ].join("\n"):"";
  const canTransfer=Boolean(result)&&checksReady&&notes.length<=1900;
  const updateReading=(index:number,key:"x"|"y",value:string)=>setReadings(current=>current.map((row,rowIndex)=>rowIndex===index?{...row,[key]:value}:row));
  const updateCheck=(key:keyof SetupChecks,value:boolean)=>setChecks(current=>({...current,[key]:value}));
  const addReading=()=>{if(readings.length<8)setReadings(current=>[...current,blankReading()]);};
  const removeReading=(index:number)=>{if(readings.length>6)setReadings(current=>current.filter((_,rowIndex)=>rowIndex!==index));};
  const save=()=>{
    if(!result||!canTransfer)return;
    onTransfer(createInstrumentTransfer("boyle-law","RBSE-XI-PHY-EXP-11",[
      {label:"Mean pressure-volume proportionality product",value:formatBoyleHgValue(result.meanPressureLengthProductCmHgCm,6),unit:"cmHg·cm",notes},
      {label:"Maximum PV proportionality deviation",value:formatBoyleHgValue(result.maximumProductDeviationPercent,4),unit:"%",notes},
      {label:"P versus inverse corrected air-length fit R-squared",value:result.pressureVsInverseLengthRSquared===null?"Not defined":formatBoyleHgValue(result.pressureVsInverseLengthRSquared,6),unit:"1",notes}
    ]));
  };

  const width=520,height=280,left=72,right=20,top=18,bottom=48;
  const rows=result?.rows??[];
  const maxVolume=Math.max(0.1,...rows.map(row=>row.correctedAirLengthCm))*1.12;
  const maxPressure=Math.max(1,...rows.map(row=>row.absolutePressureCmHg))*1.12;
  const maxInverse=Math.max(0.1,...rows.map(row=>row.inverseCorrectedLengthPerCm))*1.12;
  const fitYEnd=result?result.pressureVsInverseLengthInterceptCmHg+result.pressureVsInverseLengthSlopeCmHgCm*maxInverse:0;
  const maxFitPressure=Math.max(maxPressure,fitYEnd)*1.08;
  const innerWidth=width-left-right,innerHeight=height-top-bottom;
  const xV=(value:number)=>left+value/maxVolume*innerWidth;
  const xInv=(value:number)=>left+value/maxInverse*innerWidth;
  const yP=(value:number)=>top+innerHeight-value/maxPressure*innerHeight;
  const yFit=(value:number)=>top+innerHeight-value/maxFitPressure*innerHeight;
  const pvPath=[...rows].sort((a,b)=>a.correctedAirLengthCm-b.correctedAirLengthCm)
    .map((row,index)=>(index===0?"M ":"L ")+xV(row.correctedAirLengthCm)+" "+yP(row.absolutePressureCmHg)).join(" ");
  const fitPath=result?"M "+xInv(0)+" "+yFit(result.pressureVsInverseLengthInterceptCmHg)+" L "+
    xInv(maxInverse)+" "+yFit(fitYEnd):"";

  return (
    <section className="panel pendulum-calculator boyle-law-calculator" aria-labelledby="boyle-title">
      <div className="screw-heading">
        <div>
          <div className="eyebrow">CLASS XI PHYSICS · RBSE-XI-PHY-EXP-11</div>
          <h2 id="boyle-title">Boyle’s Law — Mercury U-tube method</h2>
          <p>Use measured mercury levels in both arms, the Fortin barometer and the curved-end correction. This worksheet does not invent pressure-sensor readings.</p>
        </div>
        <span className="screw-tool-tag">Observation and graph worksheet</span>
      </div>

      <div className="pendulum-principle">
        <strong>NCERT 2025–26 method basis</strong>
        <p>Pressure of trapped air: P = H + (Y − X), in cm of Hg. Measured air-column length l = |P − X|. Correct the rounded closed end: V* = l − r/3. Because the tube is of uniform cross-section, V* is proportional to trapped-air volume. Compare P·V* and plot P against V* and 1/V*.</p>
        <small>NCERT Class XI Physics Laboratory Manual, Experiment 11, printed pp.90–93. The RBSE task title is comparable; this does not establish exact RBSE apparatus or method approval. Mercury must remain in a controlled, teacher-inspected apparatus. Students must not fill, pour, clean or handle mercury.</small>
      </div>

      <div className="pendulum-common-inputs boyle-common-inputs">
        <label>Fortin barometer atmospheric pressure H (cm Hg)<input aria-label="Boyle Fortin barometer H cmHg" type="number" min="0" step="any" value={barometerH} onChange={event=>setBarometerH(event.target.value)}/></label>
        <label>Top of closed tube P — metre-scale reading (cm)<input aria-label="Boyle closed tube top P cm" type="number" step="any" value={topP} onChange={event=>setTopP(event.target.value)}/></label>
        <label>Room temperature (°C)<input aria-label="Boyle room temperature C" type="number" step="any" value={temperature} onChange={event=>setTemperature(event.target.value)}/></label>
        <label>Metre-scale least count (cm)<input aria-label="Boyle metre scale least count cm" type="number" min="0" step="any" value={metreScaleLC} onChange={event=>setMetreScaleLC(event.target.value)}/></label>
        <label>Vernier-calipers least count (cm)<input aria-label="Boyle Vernier least count cm" type="number" min="0" step="any" value={vernierLC} onChange={event=>setVernierLC(event.target.value)}/></label>
        <label>Apparatus / tube identification<input aria-label="Boyle U tube apparatus note" type="text" maxLength={120} value={apparatusNote} onChange={event=>setApparatusNote(event.target.value)} placeholder="Record the actual sealed apparatus" /></label>
      </div>

      <div className="boyle-curved-correction">
        <h3>Curved closed-end correction</h3>
        <p>Use one of the two methods described by NCERT. The correction r/3 is subtracted from the measured air-column length.</p>
        <div className="boyle-method-choice">
          <label><input type="radio" name="boyle-curved-method" checked={correctionMethod==="PQ"} onChange={()=>setCorrectionMethod("PQ")}/> Measure P–Q from the scale</label>
          <label><input type="radio" name="boyle-curved-method" checked={correctionMethod==="DIAMETER"} onChange={()=>setCorrectionMethod("DIAMETER")}/> Measure tube diameter with Vernier calipers</label>
        </div>
        {correctionMethod==="PQ"?(
          <label>Q — where curved portion ends and uniform tube begins (cm)<input aria-label="Boyle curved Q reference cm" type="number" step="any" value={qReading} onChange={event=>setQReading(event.target.value)}/></label>
        ):(
          <div className="boyle-diameter-grid">
            <label>Tube diameter, direction 1 (cm)<input aria-label="Boyle tube diameter 1 cm" type="number" min="0" step="any" value={diameter1} onChange={event=>setDiameter1(event.target.value)}/></label>
            <label>Tube diameter, perpendicular direction 2 (cm)<input aria-label="Boyle tube diameter 2 cm" type="number" min="0" step="any" value={diameter2} onChange={event=>setDiameter2(event.target.value)}/></label>
          </div>
        )}
        {result&&<p className="boyle-fit-note">Measured curved-end radius r = {formatBoyleHgValue(result.curvedEndRadiusCm,4)} cm · correction r/3 = {formatBoyleHgValue(result.curvedEndCorrectionCm,4)} cm.</p>}
      </div>

      {!parsed.valid&&<p className="pendulum-inline-warning" role="status">{parsed.error}</p>}

      <div className="spring-observation-section boyle-observation-section">
        <div className="searle-section-heading">
          <h3>Mercury levels in the two arms</h3>
          <small>Take at least six distinct X/Y pairs from the same vertical scale datum. Read the upper mercury meniscus with a set square at eye level. Move the open tube slowly and include pressures both above and below atmospheric pressure.</small>
        </div>
        {readings.map((row,index)=>(
          <section className="spring-reading-card boyle-reading-card" key={index} aria-label={"Boyle U tube observation "+(index+1)}>
            <div className="boyle-row-heading">
              <h4>Observation {index+1}</h4>
              {readings.length>6&&<button type="button" className="secondary-button" onClick={()=>removeReading(index)} aria-label={"Remove Boyle U tube observation "+(index+1)}>Remove</button>}
            </div>
            <div className="spring-reading-grid boyle-reading-grid">
              <label>Closed tube AB meniscus X (cm)<input aria-label={"Boyle U tube closed X "+(index+1)} type="number" step="any" value={row.x} onChange={event=>updateReading(index,"x",event.target.value)}/></label>
              <label>Open tube CD meniscus Y (cm)<input aria-label={"Boyle U tube open Y "+(index+1)} type="number" step="any" value={row.y} onChange={event=>updateReading(index,"y",event.target.value)}/></label>
            </div>
            {result&&<p className="spring-inline-result">h = Y−X = {formatBoyleHgValue(result.rows[index].pressureDifferenceCmHg,3)} cm · P = {formatBoyleHgValue(result.rows[index].absolutePressureCmHg,3)} cm Hg · l = {formatBoyleHgValue(result.rows[index].measuredAirLengthCm,3)} cm · V* = {formatBoyleHgValue(result.rows[index].correctedAirLengthCm,3)} cm</p>}
          </section>
        ))}
        <button type="button" className="secondary-button" onClick={addReading} disabled={readings.length>=8}>Add observation (maximum 8)</button>
      </div>

      {result&&<>
        <div className="pendulum-summary-results boyle-summary-results">
          <div className="pendulum-result-card"><small>Mean P·V* product</small><strong>{formatBoyleHgValue(result.meanPressureLengthProductCmHgCm,4)} cmHg·cm</strong></div>
          <div className="pendulum-result-card"><small>Maximum product deviation</small><strong>{formatBoyleHgValue(result.maximumProductDeviationPercent,3)}%</strong></div>
          <div className="pendulum-result-card"><small>Pressure points above / below H</small><strong>{result.pressureAboveAtmosphereCount} / {result.pressureBelowAtmosphereCount}</strong></div>
          <div className="pendulum-result-card"><small>P vs 1/V* fit R²</small><strong>{result.pressureVsInverseLengthRSquared===null?"Not defined":formatBoyleHgValue(result.pressureVsInverseLengthRSquared,6)}</strong></div>
        </div>
        <p className="boyle-fit-note">P = H + Y − X · curved-end correction = {formatBoyleHgValue(result.curvedEndCorrectionCm,4)} cm · P versus 1/V* slope = {formatBoyleHgValue(result.pressureVsInverseLengthSlopeCmHgCm,5)} cmHg·cm · intercept = {formatBoyleHgValue(result.pressureVsInverseLengthInterceptCmHg,3)} cmHg.</p>
        <div className="pendulum-graphs boyle-graphs">
          <section className="pendulum-graph-card">
            <h3>Pressure P versus volume-proportional length V*</h3>
            <svg className="pendulum-graph boyle-pv-graph" viewBox={"0 0 "+width+" "+height} role="img" aria-label="Boyle mercury manometer pressure against corrected air column length">
              <line x1={left} y1={top+innerHeight} x2={left+innerWidth} y2={top+innerHeight} className="pendulum-axis"/>
              <line x1={left} y1={top} x2={left} y2={top+innerHeight} className="pendulum-axis"/>
              {[0,maxVolume/2,maxVolume].map((value,index)=><g key={"bvg"+index}><line x1={xV(value)} y1={top+innerHeight} x2={xV(value)} y2={top+innerHeight+5} className="pendulum-axis"/><text x={xV(value)} y={top+innerHeight+18} textAnchor="middle" className="pendulum-tick-label">{value.toFixed(2)}</text></g>)}
              {[0,maxPressure/2,maxPressure].map((value,index)=><g key={"bpg"+index}><line x1={left-5} y1={yP(value)} x2={left} y2={yP(value)} className="pendulum-axis"/><text x={left-8} y={yP(value)+3} textAnchor="end" className="pendulum-tick-label">{value.toFixed(1)}</text></g>)}
              <path d={pvPath} className="boyle-pv-line"/>
              {rows.map((row,index)=><circle key={index} cx={xV(row.correctedAirLengthCm)} cy={yP(row.absolutePressureCmHg)} r="4.5" className="boyle-measured-point"/>)}
              <text x={left+innerWidth/2} y={height-8} textAnchor="middle" className="pendulum-axis-label">V* (cm; proportional to volume)</text>
              <text x="16" y={top+innerHeight/2} textAnchor="middle" transform={"rotate(-90 16 "+(top+innerHeight/2)+")"} className="pendulum-axis-label">P (cm Hg)</text>
            </svg>
            <p>Expected trend: corrected air-column length decreases as pressure rises.</p>
          </section>
          <section className="pendulum-graph-card">
            <h3>Pressure P versus inverse volume-proportional length 1/V*</h3>
            <svg className="pendulum-graph boyle-inverse-graph" viewBox={"0 0 "+width+" "+height} role="img" aria-label="Boyle pressure against inverse corrected air column length with fitted straight line">
              <line x1={left} y1={top+innerHeight} x2={left+innerWidth} y2={top+innerHeight} className="pendulum-axis"/>
              <line x1={left} y1={top} x2={left} y2={top+innerHeight} className="pendulum-axis"/>
              {[0,maxInverse/2,maxInverse].map((value,index)=><g key={"big"+index}><line x1={xInv(value)} y1={top+innerHeight} x2={xInv(value)} y2={top+innerHeight+5} className="pendulum-axis"/><text x={xInv(value)} y={top+innerHeight+18} textAnchor="middle" className="pendulum-tick-label">{value.toFixed(3)}</text></g>)}
              {[0,maxFitPressure/2,maxFitPressure].map((value,index)=><g key={"bipg"+index}><line x1={left-5} y1={yFit(value)} x2={left} y2={yFit(value)} className="pendulum-axis"/><text x={left-8} y={yFit(value)+3} textAnchor="end" className="pendulum-tick-label">{value.toFixed(1)}</text></g>)}
              <path d={fitPath} className="boyle-fit-line"/>
              {rows.map((row,index)=><circle key={index} cx={xInv(row.inverseCorrectedLengthPerCm)} cy={yFit(row.absolutePressureCmHg)} r="4.5" className="boyle-measured-point"/>)}
              <text x={left+innerWidth/2} y={height-8} textAnchor="middle" className="pendulum-axis-label">1/V* (cm⁻¹)</text>
              <text x="16" y={top+innerHeight/2} textAnchor="middle" transform={"rotate(-90 16 "+(top+innerHeight/2)+")"} className="pendulum-axis-label">P (cm Hg)</text>
            </svg>
            <p>Linear fit is calculated from observations and is not forced through the origin.</p>
          </section>
        </div>
        <div className="spring-pairwise boyle-reading-table">
          <h3>Pressure and corrected air-column readings</h3>
          <table>
            <thead><tr><th>X (cm)</th><th>Y (cm)</th><th>P (cm Hg)</th><th>l (cm)</th><th>V* (cm)</th><th>P·V*</th></tr></thead>
            <tbody>{result.rows.map((row,index)=><tr key={index}><td>{formatBoyleHgValue(row.closedTubeLevelXcm,2)}</td><td>{formatBoyleHgValue(row.openTubeLevelYcm,2)}</td><td>{formatBoyleHgValue(row.absolutePressureCmHg,3)}</td><td>{formatBoyleHgValue(row.measuredAirLengthCm,3)}</td><td>{formatBoyleHgValue(row.correctedAirLengthCm,3)}</td><td>{formatBoyleHgValue(row.pressureLengthProductCmHgCm,4)}</td></tr>)}</tbody>
          </table>
        </div>
      </>}

      <div className="pendulum-setup-checks boyle-setup-checks">
        <h3>Before transfer — confirm the controlled apparatus</h3>
        <label><input type="checkbox" checked={checks.apparatusVertical} onChange={event=>updateCheck("apparatusVertical",event.target.checked)}/>Both tubes and the stand are vertical; levelling was checked with the spirit level.</label>
        <label><input type="checkbox" checked={checks.sealedApparatus} onChange={event=>updateCheck("sealedApparatus",event.target.checked)}/>The connected glass/rubber-tube apparatus is intact, secured and inspected; no leaks or breakage are visible.</label>
        <label><input type="checkbox" checked={checks.meniscusTangential} onChange={event=>updateCheck("meniscusTangential",event.target.checked)}/>X and Y were read at the correct upper mercury meniscus using a set square at eye level.</label>
        <label><input type="checkbox" checked={checks.openTubeMovesSlowly} onChange={event=>updateCheck("openTubeMovesSlowly",event.target.checked)}/>The movable open tube was raised/lowered slowly, without jerks, allowing the enclosed gas to settle.</label>
        <label><input type="checkbox" checked={checks.aboveAndBelowAtmosphere} onChange={event=>updateCheck("aboveAndBelowAtmosphere",event.target.checked)}/>Readings include pressures above and below atmospheric pressure.</label>
        <label><input type="checkbox" checked={checks.temperatureMonitored} onChange={event=>updateCheck("temperatureMonitored",event.target.checked)}/>Room temperature and atmospheric pressure were monitored during the reading sequence.</label>
        <label><input type="checkbox" checked={checks.mercuryControlled} onChange={event=>updateCheck("mercuryControlled",event.target.checked)}/>Mercury remains in an intact controlled apparatus; only the qualified teacher/lab staff handle inspection, maintenance and any mercury-related work.</label>
      </div>

      <div className="pendulum-actions boyle-save-actions">
        <button type="button" onClick={save} disabled={!canTransfer}>Save Boyle’s law readings and graphs to Observation Notebook</button>
        {!checksReady&&<p>Complete all seven apparatus and safety confirmations before saving.</p>}
        {!result&&<p className="spring-save-hint">Enter H, P, the curved-end correction and six or more X/Y pairs. Move the open arm slowly and record both above- and below-atmosphere pressures. Mercury must never be handled by students.</p>}
      </div>
    </section>
  );
}
