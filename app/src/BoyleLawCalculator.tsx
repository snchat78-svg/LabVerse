import { useMemo, useState } from "react";
import { createInstrumentTransfer, type InstrumentTransferHandler } from "./instrumentTransfer";
import { calculateBoyleLaw, formatBoyleValue, type BoyleObservation } from "./boyleLaw";

type ReadingDraft = {
  massKg:string;
  loadingHeightCm:string;
  unloadingHeightCm:string;
  settlingSeconds:string;
};
type SetupChecks = {
  syringeVertical:boolean;
  airtightTube:boolean;
  pistonReturns:boolean;
  loadCentred:boolean;
  eyeLevel:boolean;
  temperatureSettled:boolean;
  baselineCorrect:boolean;
};
type ParsedState =
 | {valid:false;kind:"incomplete"|"invalid";error:string}
 | {valid:true;kind:"ready";result:NonNullable<Extract<ReturnType<typeof calculateBoyleLaw>,{valid:true}>["result"]>};

function blankReading():ReadingDraft{
  return {massKg:"",loadingHeightCm:"",unloadingHeightCm:"",settlingSeconds:""};
}
function numeric(value:string):number{
  return value.trim()===""?Number.NaN:Number(value);
}

export default function BoyleLawCalculator({onTransfer}:{onTransfer:InstrumentTransferHandler}){
  const [syringeDescription,setSyringeDescription]=useState("");
  const [areaM2,setAreaM2]=useState("");
  const [deadVolumeMl,setDeadVolumeMl]=useState("");
  const [pistonMassKg,setPistonMassKg]=useState("");
  const [discMassKg,setDiscMassKg]=useState("");
  const [atmosphericPressurePa,setAtmosphericPressurePa]=useState("");
  const [localGravity,setLocalGravity]=useState("");
  const [initialHeightCm,setInitialHeightCm]=useState("");
  const [approvedMaxLoadKg,setApprovedMaxLoadKg]=useState("");
  const [positionLeastCountCm,setPositionLeastCountCm]=useState("");
  const [roomTemperatureC,setRoomTemperatureC]=useState("");
  const [massMeasurementNote,setMassMeasurementNote]=useState("");
  const [readings,setReadings]=useState<ReadingDraft[]>([blankReading(),blankReading(),blankReading()]);
  const [checks,setChecks]=useState<SetupChecks>({
    syringeVertical:false,airtightTube:false,pistonReturns:false,loadCentred:false,
    eyeLevel:false,temperatureSettled:false,baselineCorrect:false
  });

  const common=[
    syringeDescription,areaM2,deadVolumeMl,pistonMassKg,discMassKg,atmosphericPressurePa,localGravity,
    initialHeightCm,approvedMaxLoadKg,positionLeastCountCm,roomTemperatureC
  ];
  const commonFilled=common.every(value=>value.trim()!=="");
  const parsed=useMemo<ParsedState>(()=>{
    if(!commonFilled)return {valid:false,kind:"incomplete",error:"Enter the actual syringe identity, known internal area, measured/approved trapped dead volume, piston/disc masses, local atmospheric pressure, local g, initial air-column height, position-scale least count, room temperature and teacher-approved added-load limit."};
    if(!Number.isFinite(numeric(positionLeastCountCm))||numeric(positionLeastCountCm)<=0||!Number.isFinite(numeric(roomTemperatureC))||numeric(roomTemperatureC)<=-273.15){
      return {valid:false,kind:"invalid",error:"Piston-rim scale least count must be positive and room temperature must be above absolute zero."};
    }
    if(syringeDescription.trim().length>120||massMeasurementNote.trim().length>120){
      return {valid:false,kind:"invalid",error:"Keep the apparatus and mass-instrument notes within 120 characters."};
    }
    const rowsFilled=readings.every(row=>[row.massKg,row.loadingHeightCm,row.unloadingHeightCm,row.settlingSeconds].every(value=>value.trim()!==""));
    if(!rowsFilled)return {valid:false,kind:"incomplete",error:"Complete all load rows with added mass, loading rim position, unloading rim position and the observed settling time."};
    const observations:BoyleObservation[]=readings.map(row=>({
      addedLoadKg:numeric(row.massKg),
      loadingRimHeightCm:numeric(row.loadingHeightCm),
      unloadingRimHeightCm:numeric(row.unloadingHeightCm),
      settlingTimeSeconds:numeric(row.settlingSeconds)
    }));
    const result=calculateBoyleLaw({
      syringeAreaM2:numeric(areaM2),
      ancillaryDeadVolumeM3:numeric(deadVolumeMl)/1e6,
      pistonMassKg:numeric(pistonMassKg),
      discMassKg:numeric(discMassKg),
      atmosphericPressurePa:numeric(atmosphericPressurePa),
      localGravityMps2:numeric(localGravity),
      initialAirColumnHeightCm:numeric(initialHeightCm),
      teacherApprovedMaxAddedLoadKg:numeric(approvedMaxLoadKg),
      observations
    });
    return result.valid?{valid:true,kind:"ready",result:result.result}:{valid:false,kind:"invalid",error:result.error};
  },[commonFilled,syringeDescription,areaM2,deadVolumeMl,pistonMassKg,discMassKg,atmosphericPressurePa,localGravity,
    initialHeightCm,approvedMaxLoadKg,positionLeastCountCm,roomTemperatureC,massMeasurementNote,readings]);

  const result=parsed.valid?parsed.result:null;
  const checksReady=Object.values(checks).every(Boolean);
  const notes=result?[
    "RBSE-XI-PHY-EXP-11 student-entered Boyle worksheet; comparable NCERT Secondary Stage Physics Laboratory Kit Experiment 10, printed pp.37-40; not RBSE approval.",
    "Syringe="+syringeDescription.trim()+"; A="+areaM2+" m2; measured/approved dead volume="+deadVolumeMl+" mL; piston="+pistonMassKg+" kg; top disc="+discMassKg+" kg; PA="+atmosphericPressurePa+" Pa; g="+localGravity+" m/s2; initial l="+initialHeightCm+" cm; scale LC="+positionLeastCountCm+" cm; room temperature="+roomTemperatureC+" C; mass measurement="+(massMeasurementNote.trim()||"not supplied")+".",
    "Pressure is calculated, not sensor-measured: Pabs=PA+(mp+mw+m)g/A. Volume V=A*lmean+Vdead, where lmean=(xloading+xunloading)/2. Initial V0=A*l+Vdead and P0=PA+(mp+mw)g/A. Vdead is measured/approved trapped tubing/nozzle volume; enter zero only when confirmed negligible.",
    ...result.rows.map((row,index)=>
      (index+1)+": m="+formatBoyleValue(row.addedLoadKg,4)+" kg; x1/x2="+formatBoyleValue(row.loadingRimHeightCm,3)+"/"+formatBoyleValue(row.unloadingRimHeightCm,3)+
      " cm; mean="+formatBoyleValue(row.meanRimHeightCm,3)+" cm; wait="+formatBoyleValue(row.settlingTimeSeconds,1)+" s; P="+
      formatBoyleValue(row.absolutePressurePa,1)+" Pa; V="+formatBoyleValue(row.volumeM3,8)+" m3; PV="+formatBoyleValue(row.pressureVolumePaM3,6)+" Pa m3."
    ),
    "Mean PV="+formatBoyleValue(result.meanPressureVolumePaM3,7)+" Pa m3; maximum deviation from mean="+
      formatBoyleValue(result.maximumPvDeviationPercent,3)+"%; max-min PV range="+formatBoyleValue(result.pressureVolumeProductVariationPercent,3)+"%.",
    "P versus 1/V fit: slope="+formatBoyleValue(result.inverseVolumeFitSlopePaM3,7)+" Pa m3; intercept="+
      formatBoyleValue(result.inverseVolumeFitInterceptPa,1)+" Pa; R2="+(result.inverseVolumeFitRSquared===null?"not defined":formatBoyleValue(result.inverseVolumeFitRSquared,6))+".",
    "No calibrated pressure sensor is used. Validity assumes a known calibrated syringe area, sealed air column, freely moving upright piston, centred added load and approximately constant temperature after settling. No live sensing, uncertainty propagation, physical stock, safe-load certification, rights clearance or RBSE procedure approval is claimed."
  ].join("\n"):"";
  const canTransfer=Boolean(result)&&checksReady&&notes.length<=1900;

  const updateReading=(index:number,key:keyof ReadingDraft,value:string)=>
    setReadings(current=>current.map((row,rowIndex)=>rowIndex===index?{...row,[key]:value}:row));
  const updateCheck=(key:keyof SetupChecks,value:boolean)=>setChecks(current=>({...current,[key]:value}));
  const addReading=()=>{
    if(readings.length>=8)return;
    setReadings(current=>[...current,blankReading()]);
  };
  const removeReading=(index:number)=>{
    if(readings.length<=3)return;
    setReadings(current=>current.filter((_,rowIndex)=>rowIndex!==index));
  };
  const save=()=>{
    if(!result||!canTransfer)return;
    onTransfer(createInstrumentTransfer("boyle-law","RBSE-XI-PHY-EXP-11",[
      {label:"Mean pressure-volume product",value:formatBoyleValue(result.meanPressureVolumePaM3,8),unit:"Pa·m³",notes},
      {label:"Maximum PV deviation from mean",value:formatBoyleValue(result.maximumPvDeviationPercent,4),unit:"%",notes},
      {label:"R-squared of pressure versus inverse volume fit",value:result.inverseVolumeFitRSquared===null?"Not defined":formatBoyleValue(result.inverseVolumeFitRSquared,6),unit:"1",notes}
    ]));
  };

  const width=520,height=286,left=76,right=20,top=20,bottom=48;
  const rows=result?.rows??[];
  const maxVolume=Math.max(1e-9,...rows.map(row=>row.volumeM3))*1.12;
  const maxPressure=Math.max(1,...rows.map(row=>row.absolutePressurePa),result?.initialPressurePa??0)*1.12;
  const maxInverseVolume=Math.max(1,...rows.map(row=>row.inverseVolumePerM3))*1.12;
  const fitTop=result?result.inverseVolumeFitInterceptPa+result.inverseVolumeFitSlopePaM3*maxInverseVolume:0;
  const inverseYMax=Math.max(maxPressure,fitTop)*1.08;
  const innerWidth=width-left-right,innerHeight=height-top-bottom;
  const xVolume=(value:number)=>left+(value/maxVolume)*innerWidth;
  const xInverse=(value:number)=>left+(value/maxInverseVolume)*innerWidth;
  const yPressure=(value:number)=>top+innerHeight-(value/maxPressure)*innerHeight;
  const yInversePressure=(value:number)=>top+innerHeight-(value/inverseYMax)*innerHeight;
  const sortedByVolume=[...rows].sort((a,b)=>a.volumeM3-b.volumeM3);
  const pvPath=sortedByVolume.map((row,index)=>(index===0?"M ":"L ")+xVolume(row.volumeM3)+" "+yPressure(row.absolutePressurePa)).join(" ");
  const inverseFitPath=result?"M "+xInverse(0)+" "+yInversePressure(result.inverseVolumeFitInterceptPa)+
    " L "+xInverse(maxInverseVolume)+" "+yInversePressure(fitTop):"";

  return (
    <section className="panel pendulum-calculator boyle-law-calculator" aria-labelledby="boyle-title">
      <div className="screw-heading">
        <div>
          <div className="eyebrow">CLASS XI PHYSICS · RBSE-XI-PHY-EXP-11</div>
          <h2 id="boyle-title">Boyle’s Law — P–V and P–1/V graphs</h2>
          <p>Record the syringe apparatus values and both piston-rim readings. Pressure is calculated from load and known area; no live pressure sensor is assumed.</p>
        </div>
        <span className="screw-tool-tag">Observation and graph worksheet</span>
      </div>

      <div className="pendulum-principle">
        <strong>Principle and calculation</strong>
        <p>For the sealed air column, Pabs = PA + (mp + mw + m)g/A. The compressed volume is V = A × lmean + Vdead, with lmean = (x₁ + x₂)/2 from loading and unloading rim readings. Vdead is the measured/approved trapped nozzle/tube volume. Compare PV values and plot P against V and 1/V.</p>
        <small>Comparable source: NCERT Physics Laboratory Kit Experiment 10, printed pp.37–40. It uses a 60 mL syringe of known internal area and known piston/disc masses, a wooden holder, sealed tubing, grease and added loads. Source method is not RBSE procedure approval.</small>
      </div>

      <div className="pendulum-common-inputs boyle-common-inputs">
        <label>Syringe / apparatus identification<input aria-label="Boyle syringe description" type="text" maxLength={120} value={syringeDescription} onChange={event=>setSyringeDescription(event.target.value)} placeholder="Record actual syringe model/capacity" /></label>
        <label>Known internal cross-section area A (m²)<input aria-label="Boyle syringe area m2" type="number" min="0" step="any" value={areaM2} onChange={event=>setAreaM2(event.target.value)} /></label>
        <label>Measured/approved trapped nozzle + tube volume Vdead (mL)<input aria-label="Boyle ancillary dead volume mL" type="number" min="0" step="any" value={deadVolumeMl} onChange={event=>setDeadVolumeMl(event.target.value)} /></label>
        <label>Measured piston mass mp (kg)<input aria-label="Boyle piston mass kg" type="number" min="0" step="any" value={pistonMassKg} onChange={event=>setPistonMassKg(event.target.value)} /></label>
        <label>Measured top disc mass mw (kg)<input aria-label="Boyle top disc mass kg" type="number" min="0" step="any" value={discMassKg} onChange={event=>setDiscMassKg(event.target.value)} /></label>
        <label>Local atmospheric pressure PA (Pa)<input aria-label="Boyle atmospheric pressure Pa" type="number" min="0" step="any" value={atmosphericPressurePa} onChange={event=>setAtmosphericPressurePa(event.target.value)} /></label>
        <label>Local gravitational acceleration g (m/s²)<input aria-label="Boyle local gravity" type="number" min="0" step="any" value={localGravity} onChange={event=>setLocalGravity(event.target.value)} /></label>
        <label>Initial air-column height l (cm)<input aria-label="Boyle initial air height cm" type="number" min="0" step="any" value={initialHeightCm} onChange={event=>setInitialHeightCm(event.target.value)} /></label>
        <label>Teacher-approved maximum added load (kg)<input aria-label="Boyle approved maximum added load kg" type="number" min="0" step="any" value={approvedMaxLoadKg} onChange={event=>setApprovedMaxLoadKg(event.target.value)} /></label>
        <label>Piston-rim position scale least count (cm)<input aria-label="Boyle position scale least count cm" type="number" min="0" step="any" value={positionLeastCountCm} onChange={event=>setPositionLeastCountCm(event.target.value)} /></label>
        <label>Room temperature at observations (°C)<input aria-label="Boyle room temperature C" type="number" step="any" value={roomTemperatureC} onChange={event=>setRoomTemperatureC(event.target.value)} /></label>
        <label>Mass measurement instrument / least count<input aria-label="Boyle mass measurement note" type="text" maxLength={120} value={massMeasurementNote} onChange={event=>setMassMeasurementNote(event.target.value)} placeholder="e.g. balance and least count" /></label>
      </div>

      {!parsed.valid&&<p className="pendulum-inline-warning" role="status">{parsed.error}</p>}

      <div className="spring-observation-section boyle-observation-section">
        <div className="searle-section-heading">
          <h3>Added load · increasing and decreasing readings</h3>
          <small>l is the baseline height after fitting the piston and top disc but before adding slotted masses. Record x₁ while increasing load and x₂ at the same load while decreasing it. Actual load steps are entered, not assumed.</small>
        </div>
        {readings.map((row,index)=>(
          <section className="spring-reading-card boyle-reading-card" key={index} aria-label={"Boyle law load observation "+(index+1)}>
            <div className="boyle-row-heading"><h4>Load {index+1}</h4>
              {readings.length>3&&<button type="button" className="secondary-button" onClick={()=>removeReading(index)} aria-label={"Remove Boyle observation "+(index+1)}>Remove</button>}
            </div>
            <div className="spring-reading-grid boyle-reading-grid">
              <label>Added load m (kg)<input aria-label={"Boyle added load kg "+(index+1)} type="number" min="0" step="any" value={row.massKg} onChange={event=>updateReading(index,"massKg",event.target.value)} /></label>
              <label>Rim height x₁ — increasing load (cm)<input aria-label={"Boyle loading rim height cm "+(index+1)} type="number" min="0" step="any" value={row.loadingHeightCm} onChange={event=>updateReading(index,"loadingHeightCm",event.target.value)} /></label>
              <label>Rim height x₂ — decreasing load (cm)<input aria-label={"Boyle unloading rim height cm "+(index+1)} type="number" min="0" step="any" value={row.unloadingHeightCm} onChange={event=>updateReading(index,"unloadingHeightCm",event.target.value)} /></label>
              <label>Wait after settling (s)<input aria-label={"Boyle settling seconds "+(index+1)} type="number" min="0" step="any" value={row.settlingSeconds} onChange={event=>updateReading(index,"settlingSeconds",event.target.value)} /></label>
            </div>
            {result&&<p className="spring-inline-result">Mean rim = {formatBoyleValue(result.rows[index].meanRimHeightCm,3)} cm · P = {formatBoyleValue(result.rows[index].absolutePressurePa,1)} Pa · V = {formatBoyleValue(result.rows[index].volumeM3,8)} m³ · PV = {formatBoyleValue(result.rows[index].pressureVolumePaM3,7)} Pa·m³</p>}
          </section>
        ))}
        <button type="button" className="secondary-button" onClick={addReading} disabled={readings.length>=8}>Add observation (maximum 8)</button>
      </div>

      {result&&<>
        <div className="pendulum-summary-results boyle-summary-results">
          <div className="pendulum-result-card"><small>Mean PV product</small><strong>{formatBoyleValue(result.meanPressureVolumePaM3,7)} Pa·m³</strong></div>
          <div className="pendulum-result-card"><small>Maximum PV deviation</small><strong>{formatBoyleValue(result.maximumPvDeviationPercent,3)}%</strong></div>
          <div className="pendulum-result-card"><small>Max–min PV variation</small><strong>{formatBoyleValue(result.pressureVolumeProductVariationPercent,3)}%</strong></div>
          <div className="pendulum-result-card"><small>P vs 1/V fit R²</small><strong>{result.inverseVolumeFitRSquared===null?"Not defined":formatBoyleValue(result.inverseVolumeFitRSquared,6)}</strong></div>
        </div>
        <p className="boyle-fit-note">Baseline P₀ = {formatBoyleValue(result.initialPressurePa,1)} Pa · V₀ = {formatBoyleValue(result.initialVolumeM3,8)} m³. P versus 1/V slope = {formatBoyleValue(result.inverseVolumeFitSlopePaM3,7)} Pa·m³; intercept = {formatBoyleValue(result.inverseVolumeFitInterceptPa,1)} Pa.</p>
        <div className="pendulum-graphs boyle-graphs">
          <section className="pendulum-graph-card">
            <h3>Measured pressure P versus air volume V</h3>
            <svg className="pendulum-graph boyle-pv-graph" viewBox={"0 0 "+width+" "+height} role="img" aria-label="Measured absolute pressure against calculated air volume">
              <line x1={left} y1={top+innerHeight} x2={left+innerWidth} y2={top+innerHeight} className="pendulum-axis"/>
              <line x1={left} y1={top} x2={left} y2={top+innerHeight} className="pendulum-axis"/>
              {[0,maxVolume/2,maxVolume].map((value,index)=><g key={"bv"+index}>
                <line x1={xVolume(value)} y1={top+innerHeight} x2={xVolume(value)} y2={top+innerHeight+5} className="pendulum-axis"/>
                <text x={xVolume(value)} y={top+innerHeight+18} textAnchor="middle" className="pendulum-tick-label">{(value*1e6).toFixed(1)}</text>
              </g>)}
              {[0,maxPressure/2,maxPressure].map((value,index)=><g key={"bp"+index}>
                <line x1={left-5} y1={yPressure(value)} x2={left} y2={yPressure(value)} className="pendulum-axis"/>
                <text x={left-8} y={yPressure(value)+3} textAnchor="end" className="pendulum-tick-label">{(value/1000).toFixed(1)}</text>
              </g>)}
              <path d={pvPath} className="boyle-pv-line"/>
              {rows.map((row,index)=><circle key={index} cx={xVolume(row.volumeM3)} cy={yPressure(row.absolutePressurePa)} r="4.5" className="boyle-measured-point"/>)}
              <text x={left+innerWidth/2} y={height-8} textAnchor="middle" className="pendulum-axis-label">V (×10⁻⁶ m³)</text>
              <text x="16" y={top+innerHeight/2} textAnchor="middle" transform={"rotate(-90 16 "+(top+innerHeight/2)+")"} className="pendulum-axis-label">P (×10³ Pa)</text>
            </svg>
            <p>Expected inverse trend: volume decreases as absolute pressure increases.</p>
          </section>
          <section className="pendulum-graph-card">
            <h3>Measured pressure P versus inverse volume 1/V</h3>
            <svg className="pendulum-graph boyle-inverse-graph" viewBox={"0 0 "+width+" "+height} role="img" aria-label="Measured absolute pressure against inverse air volume with least squares fit">
              <line x1={left} y1={top+innerHeight} x2={left+innerWidth} y2={top+innerHeight} className="pendulum-axis"/>
              <line x1={left} y1={top} x2={left} y2={top+innerHeight} className="pendulum-axis"/>
              {[0,maxInverseVolume/2,maxInverseVolume].map((value,index)=><g key={"biv"+index}>
                <line x1={xInverse(value)} y1={top+innerHeight} x2={xInverse(value)} y2={top+innerHeight+5} className="pendulum-axis"/>
                <text x={xInverse(value)} y={top+innerHeight+18} textAnchor="middle" className="pendulum-tick-label">{(value/1e6).toFixed(1)}</text>
              </g>)}
              {[0,inverseYMax/2,inverseYMax].map((value,index)=><g key={"bip"+index}>
                <line x1={left-5} y1={yInversePressure(value)} x2={left} y2={yInversePressure(value)} className="pendulum-axis"/>
                <text x={left-8} y={yInversePressure(value)+3} textAnchor="end" className="pendulum-tick-label">{(value/1000).toFixed(1)}</text>
              </g>)}
              <path d={inverseFitPath} className="boyle-fit-line"/>
              {rows.map((row,index)=><circle key={index} cx={xInverse(row.inverseVolumePerM3)} cy={yInversePressure(row.absolutePressurePa)} r="4.5" className="boyle-measured-point"/>)}
              <text x={left+innerWidth/2} y={height-8} textAnchor="middle" className="pendulum-axis-label">1/V (×10⁶ m⁻³)</text>
              <text x="16" y={top+innerHeight/2} textAnchor="middle" transform={"rotate(-90 16 "+(top+innerHeight/2)+")"} className="pendulum-axis-label">P (×10³ Pa)</text>
            </svg>
            <p>The slope of P versus 1/V is compared with the mean PV product; the y-intercept is displayed, not silently forced to zero.</p>
          </section>
        </div>
        <div className="spring-pairwise boyle-reading-table">
          <h3>Observation and PV consistency table</h3>
          <table>
            <thead><tr><th>Load (kg)</th><th>Mean height (cm)</th><th>Pressure (Pa)</th><th>Volume (m³)</th><th>PV (Pa·m³)</th></tr></thead>
            <tbody>{result.rows.map((row,index)=><tr key={index}>
              <td>{formatBoyleValue(row.addedLoadKg,3)}</td>
              <td>{formatBoyleValue(row.meanRimHeightCm,3)}</td>
              <td>{formatBoyleValue(row.absolutePressurePa,1)}</td>
              <td>{formatBoyleValue(row.volumeM3,8)}</td>
              <td>{formatBoyleValue(row.pressureVolumePaM3,7)}</td>
            </tr>)}</tbody>
          </table>
        </div>
      </>}

      <div className="pendulum-setup-checks boyle-setup-checks">
        <h3>Before transfer — confirm the observed apparatus setup</h3>
        <label><input type="checkbox" checked={checks.syringeVertical} onChange={event=>updateCheck("syringeVertical",event.target.checked)}/>Syringe is vertical and nozzle is firmly supported by the wooden block.</label>
        <label><input type="checkbox" checked={checks.airtightTube} onChange={event=>updateCheck("airtightTube",event.target.checked)}/>Nozzle/tube is sealed, folded and tied; the enclosed air column is airtight.</label>
        <label><input type="checkbox" checked={checks.pistonReturns} onChange={event=>updateCheck("pistonReturns",event.target.checked)}/>Piston was greased and returns to its initial position after press-and-release check.</label>
        <label><input type="checkbox" checked={checks.loadCentred} onChange={event=>updateCheck("loadCentred",event.target.checked)}/>Each added load is centred on the top disc with no sideways force.</label>
        <label><input type="checkbox" checked={checks.eyeLevel} onChange={event=>updateCheck("eyeLevel",event.target.checked)}/>Rim readings were taken with the eye at the level of the lower piston rim.</label>
        <label><input type="checkbox" checked={checks.temperatureSettled} onChange={event=>updateCheck("temperatureSettled",event.target.checked)}/>Waited after every load change for the piston to settle and temperature to stabilise as far as practicable.</label>
        <label><input type="checkbox" checked={checks.baselineCorrect} onChange={event=>updateCheck("baselineCorrect",event.target.checked)}/>Initial height was measured after fitting the piston and top disc, before adding external slotted masses.</label>
      </div>

      <div className="pendulum-actions boyle-save-actions">
        <button type="button" onClick={save} disabled={!canTransfer}>Save Boyle’s law results and observations to Observation Notebook</button>
        {!checksReady&&<p>Complete all seven observed setup confirmations before saving.</p>}
        {!result&&<p className="spring-save-hint">Enter at least three load settings with loading and unloading rim measurements. The calculation does not claim a live pressure sensor or automatically verified constant temperature.</p>}
      </div>
    </section>
  );
}
