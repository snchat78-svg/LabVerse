import { useMemo, useState } from "react";
import { createInstrumentTransfer, type InstrumentTransferHandler } from "./instrumentTransfer";
import {
  calculateSearleYoungsModulus,
  formatSearleValue,
  type SearleDiameterReading,
  type SearleLoadReading
} from "./searlesYoungsModulus";

type DiameterDraft = { mainA: string; divisionA: string; mainB: string; divisionB: string };
type LoadDraft = {
  massKg: string;
  loadingMain: string;
  loadingDivision: string;
  unloadingMain: string;
  unloadingDivision: string;
};
type SearleChecks = {
  matchedWires: boolean;
  supportAndFrames: boolean;
  safeLoadApproved: boolean;
  backlashControlled: boolean;
  settlingAndElasticLimit: boolean;
};

function numberOrNaN(value: string): number {
  return value.trim() === "" ? Number.NaN : Number(value);
}

function makeDiameterRows(): DiameterDraft[] {
  return Array.from({length:5},()=>({mainA:"",divisionA:"",mainB:"",divisionB:""}));
}

function makeLoadRows(): LoadDraft[] {
  return Array.from({length:8},()=>({
    massKg:"",loadingMain:"",loadingDivision:"",unloadingMain:"",unloadingDivision:""
  }));
}

export default function SearlesYoungsModulusCalculator({onTransfer}: {onTransfer: InstrumentTransferHandler}) {
  const [wireMaterial,setWireMaterial] = useState("");
  const [wireLength,setWireLength] = useState("");
  const [gravity,setGravity] = useState("");
  const [approvedMaxLoad,setApprovedMaxLoad] = useState("");
  const [diameterPitch,setDiameterPitch] = useState("");
  const [diameterDivisions,setDiameterDivisions] = useState("");
  const [diameterZero,setDiameterZero] = useState("0");
  const [extensionPitch,setExtensionPitch] = useState("");
  const [extensionDivisions,setExtensionDivisions] = useState("");
  const [extensionZero,setExtensionZero] = useState("0");
  const [measurementNote,setMeasurementNote] = useState("");
  const [diameterRows,setDiameterRows] = useState<DiameterDraft[]>(makeDiameterRows);
  const [loadRows,setLoadRows] = useState<LoadDraft[]>(makeLoadRows);
  const [checks,setChecks] = useState<SearleChecks>({
    matchedWires:false,supportAndFrames:false,safeLoadApproved:false,backlashControlled:false,settlingAndElasticLimit:false
  });

  const parsed = useMemo(() => {
    const allCommon = [
      wireMaterial,wireLength,gravity,approvedMaxLoad,diameterPitch,diameterDivisions,
      extensionPitch,extensionDivisions
    ].every(value=>value.trim()!=="");
    const diameterFilled = diameterRows.every(row=>
      [row.mainA,row.divisionA,row.mainB,row.divisionB].every(value=>value.trim()!==""));
    const loadsFilled = loadRows.every(row=>
      [row.massKg,row.loadingMain,row.loadingDivision,row.unloadingMain,row.unloadingDivision].every(value=>value.trim()!==""));
    if(!allCommon||!diameterFilled||!loadsFilled) return {valid:false as const,kind:"incomplete" as const,error:"Complete the apparatus settings, all 10 diameter readings, and all eight paired loading/unloading observations."};

    const diameterReadings:SearleDiameterReading[] = [];
    diameterRows.forEach((row,index)=>{
      diameterReadings.push(
        {position:index+1,direction:"A",mainScaleMm:numberOrNaN(row.mainA),circularDivision:numberOrNaN(row.divisionA)},
        {position:index+1,direction:"B",mainScaleMm:numberOrNaN(row.mainB),circularDivision:numberOrNaN(row.divisionB)}
      );
    });
    const loadReadings:SearleLoadReading[] = loadRows.map(row=>({
      massKg:numberOrNaN(row.massKg),
      loadingMainScaleMm:numberOrNaN(row.loadingMain),
      loadingDivision:numberOrNaN(row.loadingDivision),
      unloadingMainScaleMm:numberOrNaN(row.unloadingMain),
      unloadingDivision:numberOrNaN(row.unloadingDivision)
    }));
    const calculation = calculateSearleYoungsModulus({
      wireLengthM:numberOrNaN(wireLength),
      localGravity:numberOrNaN(gravity),
      approvedMaxLoadKg:numberOrNaN(approvedMaxLoad),
      diameterGauge:{
        pitchMm:numberOrNaN(diameterPitch),
        circularDivisions:numberOrNaN(diameterDivisions),
        zeroErrorMm:numberOrNaN(diameterZero)
      },
      extensionMicrometer:{
        pitchMm:numberOrNaN(extensionPitch),
        circularDivisions:numberOrNaN(extensionDivisions),
        zeroErrorMm:numberOrNaN(extensionZero)
      },
      diameterReadings,
      loadReadings
    });
    return calculation.valid
      ? {valid:true as const,kind:"ready" as const,result:calculation.result}
      : {valid:false as const,kind:"invalid" as const,error:calculation.error};
  },[
    wireMaterial,wireLength,gravity,approvedMaxLoad,diameterPitch,diameterDivisions,diameterZero,
    extensionPitch,extensionDivisions,extensionZero,diameterRows,loadRows
  ]);

  const allChecks = Object.values(checks).every(Boolean);
  const result = parsed.valid ? parsed.result : null;
  const notes = result ? [
    "RBSE-XI-PHY-EXP-09 student-entered Searle worksheet; comparable NCERT Class XI Physics Laboratory Manual 2025-26 Experiment 9, printed pp.77-82; not RBSE procedure approval.",
    "Wire material/grade entered: "+wireMaterial.trim()+"; measured wire length L="+wireLength+" m; local g="+gravity+" m/s2; mass calibration note="+(measurementNote.trim()||"not supplied")+"; teacher-confirmed safe maximum load="+approvedMaxLoad+" kg.",
    "Screw gauge pitch="+diameterPitch+" mm; divisions="+diameterDivisions+"; signed zero error="+diameterZero+" mm; least count="+formatSearleValue(result.diameterLeastCountMm,6)+" mm.",
    "Experimental-wire micrometer pitch="+extensionPitch+" mm; divisions="+extensionDivisions+"; signed zero error="+extensionZero+" mm; least count="+formatSearleValue(result.extensionLeastCountMm,6)+" mm.",
    "Corrected wire diameters (five positions, A/B perpendicular) mm: "+result.correctedDiametersMm.map(value=>formatSearleValue(value,5)).join(", ")+". Mean d="+formatSearleValue(result.meanDiameterMm,6)+" mm; radius="+formatSearleValue(result.radiusM,9)+" m.",
    "Load observations (M kg: loading corrected mm / unloading corrected mm / mean corrected mm): "+
      result.points.map(point=>formatSearleValue(point.massKg,3)+": "+formatSearleValue(point.loadingReadingMm,5)+"/"+
        formatSearleValue(point.unloadingReadingMm,5)+"/"+formatSearleValue(point.meanReadingMm,5)).join("; ")+".",
    "Mean-reading versus force fit slope="+formatSearleValue(result.slopeMmPerN,8)+" mm/N; intercept="+
      formatSearleValue(result.interceptMm,6)+" mm; R2="+(result.rSquared===null?"not defined":formatSearleValue(result.rSquared,6))+
      "; extension per N="+formatSearleValue(result.extensionPerNewtonM,10)+" m/N.",
    "Young's modulus Y=L/(pi*r^2*|d(mean micrometer reading)/dF|)="+formatSearleValue(result.youngsModulusPa,3)+" Pa.",
    "No uncertainty propagation is claimed. Actual apparatus model, wire maximum safe load, comparator calibration, elastic-limit validation, RBSE teacher equivalence, NCERT content rights and Physics expert review remain separate gates. No live sensor or apparatus is connected."
  ].join("\n") : "";
  const canTransfer = Boolean(result) && allChecks && notes.length <= 1900;

  const updateDiameter = (index:number,key:keyof DiameterDraft,value:string) =>
    setDiameterRows(current=>current.map((row,rowIndex)=>rowIndex===index?{...row,[key]:value}:row));
  const updateLoad = (index:number,key:keyof LoadDraft,value:string) =>
    setLoadRows(current=>current.map((row,rowIndex)=>rowIndex===index?{...row,[key]:value}:row));
  const updateCheck = (key:keyof SearleChecks,value:boolean) =>
    setChecks(current=>({...current,[key]:value}));

  const save = () => {
    if(!result||!canTransfer) return;
    onTransfer(createInstrumentTransfer("searle-youngs-modulus","RBSE-XI-PHY-EXP-09",[
      {label:"Young's modulus from mean-reading/load graph",value:formatSearleValue(result.youngsModulusPa,3),unit:"Pa",notes},
      {label:"Mean experimental-wire diameter",value:formatSearleValue(result.meanDiameterMm,6),unit:"mm",notes},
      {label:"Linear-fit R-squared",value:result.rSquared===null?"Not defined":formatSearleValue(result.rSquared,6),unit:"1",notes}
    ]));
  };

  const width=560,height=300,left=68,right=24,top=20,bottom=52;
  const points=result?.points??[];
  const maxForce=Math.max(1,...points.map(point=>point.forceN))*1.06;
  const minReading=points.length?Math.min(...points.map(point=>point.meanReadingMm)):0;
  const maxReading=points.length?Math.max(...points.map(point=>point.meanReadingMm)):1;
  const readingSpan=Math.max(0.02,maxReading-minReading);
  const yMin=minReading-readingSpan*0.12;
  const yMax=maxReading+readingSpan*0.12;
  const innerWidth=width-left-right,innerHeight=height-top-bottom;
  const xPixel=(value:number)=>left+(value/maxForce)*innerWidth;
  const yPixel=(value:number)=>top+innerHeight-((value-yMin)/(yMax-yMin))*innerHeight;
  const fitStart=result?result.interceptMm:0;
  const fitEnd=result?result.interceptMm+result.slopeMmPerN*maxForce:0;
  const fitPath=result?"M "+xPixel(0)+" "+yPixel(fitStart)+" L "+xPixel(maxForce)+" "+yPixel(fitEnd):"";
  const yTicks=[yMin,(yMin+yMax)/2,yMax];
  const xTicks=[0,maxForce/2,maxForce];

  return (
    <section className="panel pendulum-calculator searle-calculator" aria-labelledby="searle-title">
      <div className="screw-heading">
        <div>
          <div className="eyebrow">CLASS XI PHYSICS · RBSE-XI-PHY-EXP-09</div>
          <h2 id="searle-title">Young's Modulus — Searle's Apparatus</h2>
          <p>Student-entered wire, gauge and loading observations. This worksheet does not sense a real apparatus.</p>
        </div>
        <span className="screw-tool-tag">Measurement + graph worksheet</span>
      </div>
      <div className="pendulum-principle searle-principle">
        <strong>Principle and source method</strong>
        <p>Y = FL / (A Δl) = L / (πr² × |Δl/ΔF|). The paired reference wire and spirit-level/micrometer crossbar compare the experimental wire's extension. Loading and unloading readings are averaged at each measured force before fitting the graph.</p>
        <small>Comparable NCERT Class XI Physics Laboratory Manual (2025–26), Experiment 9, printed pp.77–82. It describes eight loading observations, loading/unloading readings and 0.5 kg steps. Use only the actual teacher-approved load sequence and confirmed apparatus capacity; the manual's example is not a safe-load rating.</small>
      </div>

      <div className="pendulum-common-inputs searle-common-inputs">
        <label>Wire material / grade<input aria-label="Experimental wire material grade" type="text" maxLength={100} value={wireMaterial} onChange={event=>setWireMaterial(event.target.value)} placeholder="Record the actual wire material and grade" /></label>
        <label>Experimental wire length L (m)<input aria-label="Experimental wire length metres" type="number" min="0" step="any" value={wireLength} onChange={event=>setWireLength(event.target.value)} /></label>
        <label>Local gravity g (m/s²)<input aria-label="Searle local gravity" type="number" min="0" step="any" value={gravity} onChange={event=>setGravity(event.target.value)} /></label>
        <label>Teacher-approved maximum load (kg)<input aria-label="Teacher approved maximum load kg" type="number" min="0" step="any" value={approvedMaxLoad} onChange={event=>setApprovedMaxLoad(event.target.value)} /></label>
        <label>Mass calibration / balance note<input aria-label="Searle mass measurement note" type="text" maxLength={100} value={measurementNote} onChange={event=>setMeasurementNote(event.target.value)} placeholder="Instrument, standard and least count" /></label>
      </div>

      <div className="searle-gauge-settings">
        <section className="searle-gauge-card">
          <h3>Wire diameter — screw gauge</h3>
          <div className="searle-gauge-fields">
            <label>Pitch (mm)<input aria-label="Diameter gauge pitch mm" type="number" min="0" step="any" value={diameterPitch} onChange={event=>setDiameterPitch(event.target.value)} /></label>
            <label>Circular divisions<input aria-label="Diameter gauge divisions" type="number" min="1" step="1" value={diameterDivisions} onChange={event=>setDiameterDivisions(event.target.value)} /></label>
            <label>Signed zero error (mm)<input aria-label="Diameter gauge zero error mm" type="number" step="any" value={diameterZero} onChange={event=>setDiameterZero(event.target.value)} /></label>
          </div>
          <p>Corrected diameter = main-scale reading + circular division × least count − signed zero error. Measure at five positions and in two perpendicular directions at each position.</p>
        </section>
        <section className="searle-gauge-card">
          <h3>Extension comparator — Searle micrometer</h3>
          <div className="searle-gauge-fields">
            <label>Pitch (mm)<input aria-label="Extension micrometer pitch mm" type="number" min="0" step="any" value={extensionPitch} onChange={event=>setExtensionPitch(event.target.value)} /></label>
            <label>Circular divisions<input aria-label="Extension micrometer divisions" type="number" min="1" step="1" value={extensionDivisions} onChange={event=>setExtensionDivisions(event.target.value)} /></label>
            <label>Signed zero error (mm)<input aria-label="Extension micrometer zero error mm" type="number" step="any" value={extensionZero} onChange={event=>setExtensionZero(event.target.value)} /></label>
          </div>
          <p>Use the actual apparatus' pitch, division count and zero correction. The 100-division disc described by NCERT is not a guaranteed specification for every apparatus in a school.</p>
        </section>
      </div>

      <section className="searle-data-section">
        <div className="searle-section-heading">
          <h3>Five-position wire diameter readings</h3>
          <small>Enter 10 actual screw-gauge readings. A and B are mutually perpendicular directions.</small>
        </div>
        <div className="searle-table-wrap">
          <table className="searle-data-table">
            <thead><tr><th>Position</th><th>Direction A · MSR (mm)</th><th>Direction A · circular division</th><th>Direction B · MSR (mm)</th><th>Direction B · circular division</th></tr></thead>
            <tbody>{diameterRows.map((row,index)=><tr key={index}>
              <th>{index+1}</th>
              <td><input aria-label={"Wire diameter position "+(index+1)+" direction A main scale mm"} type="number" min="0" step="any" value={row.mainA} onChange={event=>updateDiameter(index,"mainA",event.target.value)} /></td>
              <td><input aria-label={"Wire diameter position "+(index+1)+" direction A circular division"} type="number" min="0" step="1" value={row.divisionA} onChange={event=>updateDiameter(index,"divisionA",event.target.value)} /></td>
              <td><input aria-label={"Wire diameter position "+(index+1)+" direction B main scale mm"} type="number" min="0" step="any" value={row.mainB} onChange={event=>updateDiameter(index,"mainB",event.target.value)} /></td>
              <td><input aria-label={"Wire diameter position "+(index+1)+" direction B circular division"} type="number" min="0" step="1" value={row.divisionB} onChange={event=>updateDiameter(index,"divisionB",event.target.value)} /></td>
            </tr>)}</tbody>
          </table>
        </div>
      </section>

      <section className="searle-data-section">
        <div className="searle-section-heading">
          <h3>Eight increasing/decreasing load observations</h3>
          <small>Enter actual load mass in kg and both corrected-reading inputs for each load. Load must increase and remain below the confirmed safe maximum.</small>
        </div>
        <div className="searle-table-wrap">
          <table className="searle-data-table searle-load-table">
            <thead><tr><th>Row</th><th>Load mass (kg)</th><th>Loading MSR (mm)</th><th>Loading division</th><th>Unloading MSR (mm)</th><th>Unloading division</th></tr></thead>
            <tbody>{loadRows.map((row,index)=><tr key={index}>
              <th>{index+1}</th>
              <td><input aria-label={"Searle applied load mass kg "+(index+1)} type="number" min="0" step="any" value={row.massKg} onChange={event=>updateLoad(index,"massKg",event.target.value)} /></td>
              <td><input aria-label={"Searle loading main scale mm "+(index+1)} type="number" min="0" step="any" value={row.loadingMain} onChange={event=>updateLoad(index,"loadingMain",event.target.value)} /></td>
              <td><input aria-label={"Searle loading circular division "+(index+1)} type="number" min="0" step="1" value={row.loadingDivision} onChange={event=>updateLoad(index,"loadingDivision",event.target.value)} /></td>
              <td><input aria-label={"Searle unloading main scale mm "+(index+1)} type="number" min="0" step="any" value={row.unloadingMain} onChange={event=>updateLoad(index,"unloadingMain",event.target.value)} /></td>
              <td><input aria-label={"Searle unloading circular division "+(index+1)} type="number" min="0" step="1" value={row.unloadingDivision} onChange={event=>updateLoad(index,"unloadingDivision",event.target.value)} /></td>
            </tr>)}</tbody>
          </table>
        </div>
      </section>

      <section className="pendulum-setup-checks searle-setup-checks">
        <h3>Apparatus and safety confirmations</h3>
        <label><input type="checkbox" checked={checks.matchedWires} onChange={event=>updateCheck("matchedWires",event.target.checked)} />Reference and experimental wires are the same material and suitable matched lengths; both are free of kinks.</label>
        <label><input type="checkbox" checked={checks.supportAndFrames} onChange={event=>updateCheck("supportAndFrames",event.target.checked)} />The actual Searle frame, crossbar, spirit level, reference-wire constant load and micrometer comparator are correctly set up.</label>
        <label><input type="checkbox" checked={checks.safeLoadApproved} onChange={event=>updateCheck("safeLoadApproved",event.target.checked)} />A qualified teacher/lab supervisor confirmed the wire, clamps, frame and approved maximum load for this exact apparatus.</label>
        <label><input type="checkbox" checked={checks.backlashControlled} onChange={event=>updateCheck("backlashControlled",event.target.checked)} />Micrometer backlash was controlled; loading and unloading readings were taken consistently.</label>
        <label><input type="checkbox" checked={checks.settlingAndElasticLimit} onChange={event=>updateCheck("settlingAndElasticLimit",event.target.checked)} />The wire was allowed to settle after each change and remained within its elastic limit with no slip or permanent set.</label>
        {!allChecks&&<p role="status">Complete all five observations before sending results to the notebook.</p>}
      </section>

      {result ? <>
        <div className="pendulum-summary-results searle-summary-results">
          <div><span>Young's modulus Y</span><strong>{formatSearleValue(result.youngsModulusPa/1e9,4)} GPa</strong><small>{formatSearleValue(result.youngsModulusPa,3)} Pa from the fitted graph slope.</small></div>
          <div><span>Mean wire diameter</span><strong>{formatSearleValue(result.meanDiameterMm,5)} mm</strong><small>Mean of 10 zero-corrected readings.</small></div>
          <div><span>Linear fit R²</span><strong>{result.rSquared===null?"Not defined":formatSearleValue(result.rSquared,5)}</strong><small>Fit diagnostic, not a pass/fail verdict.</small></div>
        </div>
        <p className="searle-fit-note">Graph slope = {formatSearleValue(result.slopeMmPerN,8)} mm/N; |extension per force| = {formatSearleValue(result.extensionPerNewtonM,10)} m/N. Cross-section area = {formatSearleValue(result.crossSectionAreaM2,12)} m². Measurement uncertainty and the wire's elastic-limit proof are not inferred.</p>
        <section className="pendulum-graph-card searle-graph-card">
          <h3>Mean micrometer reading versus applied force</h3>
          <svg className="pendulum-graph searle-graph" viewBox={"0 0 "+width+" "+height} role="img" aria-label="Mean loading and unloading micrometer reading plotted against applied force, with fitted linear graph">
            <line x1={left} y1={top+innerHeight} x2={left+innerWidth} y2={top+innerHeight} className="pendulum-axis" />
            <line x1={left} y1={top} x2={left} y2={top+innerHeight} className="pendulum-axis" />
            {xTicks.map((value,index)=><g key={"sx"+index}>
              <line x1={xPixel(value)} y1={top+innerHeight} x2={xPixel(value)} y2={top+innerHeight+5} className="pendulum-axis" />
              <text x={xPixel(value)} y={top+innerHeight+18} textAnchor="middle" className="pendulum-tick-label">{value.toFixed(1)}</text>
            </g>)}
            {yTicks.map((value,index)=><g key={"sy"+index}>
              <line x1={left-5} y1={yPixel(value)} x2={left} y2={yPixel(value)} className="pendulum-axis" />
              <text x={left-8} y={yPixel(value)+3} textAnchor="end" className="pendulum-tick-label">{value.toFixed(3)}</text>
            </g>)}
            <path d={fitPath} className="searle-fit-line" />
            {points.map((point,index)=><circle key={index} cx={xPixel(point.forceN)} cy={yPixel(point.meanReadingMm)} r="4.5" className="searle-measured-point" />)}
            <text x={left+innerWidth/2} y={height-8} textAnchor="middle" className="pendulum-axis-label">Applied force F = Mg (N)</text>
            <text x="15" y={top+innerHeight/2} textAnchor="middle" transform={"rotate(-90 15 "+(top+innerHeight/2)+")"} className="pendulum-axis-label">Mean micrometer reading (mm)</text>
          </svg>
          <div className="searle-legend"><span><i className="searle-legend-data" />Measured paired means</span><span><i className="searle-legend-fit" />Least-squares fit</span></div>
        </section>
      </> : (
        <div className="pendulum-summary-placeholder">{parsed.error}</div>
      )}

      <div className="pendulum-actions searle-save-actions">
        <button type="button" onClick={save} disabled={!canTransfer}>Save Young's modulus graph and readings to Observation Notebook</button>
        {!canTransfer&&<p>Saving requires valid eight-row readings, all five setup confirmations, and a notes record within the notebook limit.</p>}
      </div>
    </section>
  );
}
