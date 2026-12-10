import { useMemo, useState } from "react";
import { createInstrumentTransfer, type InstrumentTransferHandler } from "./instrumentTransfer";
import {
  calculateHelicalSpring,
  formatSpringValue,
  type SpringOscillationReading
} from "./helicalSpring";

type ReadingDraft = {
  massKg: string;
  pointerPositionCm: string;
  oscillationCount: string;
  time1: string;
  time2: string;
  time3: string;
};

type SetupChecks = {
  springVertical: boolean;
  pointerClear: boolean;
  scaleVertical: boolean;
  supportRigid: boolean;
  motionSmall: boolean;
  safeLoadConfirmed: boolean;
};

function blankReading(): ReadingDraft {
  return { massKg: "", pointerPositionCm: "", oscillationCount: "", time1: "", time2: "", time3: "" };
}

function numeric(value: string): number {
  return value.trim() === "" ? Number.NaN : Number(value);
}

export default function HelicalSpringCalculator({onTransfer}: {onTransfer: InstrumentTransferHandler}) {
  const [springDescription,setSpringDescription] = useState("");
  const [stopwatchLeastCount,setStopwatchLeastCount] = useState("0.1");
  const [scaleLeastCount,setScaleLeastCount] = useState("");
  const [approvedMaxMass,setApprovedMaxMass] = useState("");
  const [massMeasurementNote,setMassMeasurementNote] = useState("");
  const [readings,setReadings] = useState<ReadingDraft[]>([blankReading(),blankReading(),blankReading()]);
  const [checks,setChecks] = useState<SetupChecks>({
    springVertical:false,pointerClear:false,scaleVertical:false,supportRigid:false,motionSmall:false,safeLoadConfirmed:false
  });

  const parsed = useMemo(() => {
    const commonValues = [stopwatchLeastCount,scaleLeastCount,approvedMaxMass];
    const commonFilled = commonValues.every(value=>value.trim()!=="") && springDescription.trim().length>0;
    if(!commonFilled) return {valid:false as const,kind:"incomplete" as const,error:"Record the spring description, stopwatch least count, measuring-scale least count and teacher-approved maximum total suspended mass."};
    if(springDescription.trim().length>120||massMeasurementNote.trim().length>120) {
      return {valid:false as const,kind:"invalid" as const,error:"Keep the spring and instrument notes within 120 characters."};
    }
    const rowsFilled = readings.every(row=>[row.massKg,row.pointerPositionCm,row.oscillationCount,row.time1,row.time2,row.time3].every(value=>value.trim()!==""));
    if(!rowsFilled) return {valid:false as const,kind:"incomplete" as const,error:"Complete all three load rows, including mean pointer position, oscillation count and three repeated time readings."};

    const inputReadings:SpringOscillationReading[] = readings.map(row=>({
      totalSuspendedMassKg:numeric(row.massKg),
      meanPointerPositionCm:numeric(row.pointerPositionCm),
      oscillationCount:numeric(row.oscillationCount),
      timesSeconds:[numeric(row.time1),numeric(row.time2),numeric(row.time3)]
    }));
    const calculation = calculateHelicalSpring({
      stopwatchLeastCountSeconds:numeric(stopwatchLeastCount),
      scaleLeastCountCm:numeric(scaleLeastCount),
      teacherApprovedMaxTotalMassKg:numeric(approvedMaxMass),
      readings:inputReadings
    });
    return calculation.valid
      ? {valid:true as const,kind:"ready" as const,result:calculation.result}
      : {valid:false as const,kind:"invalid" as const,error:calculation.error};
  },[springDescription,stopwatchLeastCount,scaleLeastCount,approvedMaxMass,massMeasurementNote,readings]);

  const result = parsed.valid ? parsed.result : null;
  const checksReady = Object.values(checks).every(Boolean);
  const notes = result ? [
    "RBSE-XI-PHY-EXP-10 student-entered helical-spring oscillation worksheet. Comparable source: NCERT Manual of Secondary Stage Physics Laboratory Kit, Grade XI Experiment 9, printed pp.33-36; not RBSE method approval. Mass convention: this worksheet includes the hanger in the measured suspended total; the NCERT table does not explicitly state hanger inclusion, so a Physics reviewer must confirm before interpreting m0 as the spring effective mass.",
    "Spring as used: "+springDescription.trim()+"; stopwatch least count="+stopwatchLeastCount+" s; scale least count="+scaleLeastCount+" cm; mass measurement="+(massMeasurementNote.trim()||"not supplied")+"; teacher-approved maximum total suspended mass="+approvedMaxMass+" kg.",
    "Each mass entered is the measured total suspended mass including hanger. Three loads with mean pointer positions, n oscillations and three times per load are preserved. Minimum time per repeat for the manual's 1% timing target = "+formatSpringValue(result.minimumTimingSeconds,3)+" s.",
    ...result.points.map((point,index)=>
      "Load "+(index+1)+": m="+formatSpringValue(point.totalSuspendedMassKg,5)+" kg; x="+formatSpringValue(point.meanPointerPositionCm,4)+" cm; n="+point.oscillationCount+
      "; t1/t2/t3="+point.timesSeconds.map(time=>formatSpringValue(time,3)).join("/")+" s; mean t="+formatSpringValue(point.meanTimeSeconds,4)+" s; T="+
      formatSpringValue(point.periodSeconds,6)+" s; T²="+formatSpringValue(point.periodSquaredSeconds2,7)+" s²."
    ),
    "T² versus m fit: slope a="+formatSpringValue(result.slopeSeconds2PerKg,7)+" s²/kg; intercept b="+formatSpringValue(result.interceptSeconds2,7)+" s²; R²="+
      (result.rSquared===null?"not defined":formatSpringValue(result.rSquared,6))+". Graph K=4π²/a="+formatSpringValue(result.graphForceConstantNPerM,4)+" N/m.",
    "Pairwise K values (three mass pairs)="+result.pairResults.map(pair=>formatSpringValue(pair.forceConstantNPerM,4)).join(", ")+" N/m; mean pairwise K="+
      formatSpringValue(result.meanPairForceConstantNPerM,4)+" N/m; pair-vs-graph difference="+formatSpringValue(result.pairVsGraphDifferencePercent,3)+"%.",
    "Effective spring mass m0=b/a="+(result.effectiveMassKg===null?"not physically supported by a positive y-intercept":formatSpringValue(result.effectiveMassKg,6)+" kg")+
      "; negative x-intercept="+(result.negativeMassInterceptKg===null?"not available":formatSpringValue(result.negativeMassInterceptKg,6)+" kg")+".",
    "The worksheet calculates from learner-entered measurements only. No spring stiffness, spring mass, safe load or live apparatus response is assumed. No uncertainty propagation, rights clearance, physical stock check, elastic-limit certification or RBSE-equivalence approval is claimed."
  ].join("\n") : "";
  const canTransfer = Boolean(result && result.effectiveMassKg!==null && result.effectiveMassKg>0) && checksReady && notes.length<=1900;

  const updateReading = (index:number,key:keyof ReadingDraft,value:string) =>
    setReadings(current=>current.map((row,rowIndex)=>rowIndex===index?{...row,[key]:value}:row));
  const updateCheck = (key:keyof SetupChecks,value:boolean) => setChecks(current=>({...current,[key]:value}));
  const save = () => {
    if(!result||!canTransfer||result.effectiveMassKg===null) return;
    onTransfer(createInstrumentTransfer("helical-spring","RBSE-XI-PHY-EXP-10",[
      {label:"Helical-spring force constant from T²–mass graph",value:formatSpringValue(result.graphForceConstantNPerM,4),unit:"N/m",notes},
      {label:"Effective mass of helical spring from graph intercept",value:formatSpringValue(result.effectiveMassKg,7),unit:"kg",notes},
      {label:"Mean pairwise force constant",value:formatSpringValue(result.meanPairForceConstantNPerM,4),unit:"N/m",notes}
    ]));
  };

  const width=540,height=292,left=70,right=20,top=20,bottom=50;
  const points=result?.points??[];
  const minMass=0;
  const maxMass=Math.max(0.1,...points.map(point=>point.totalSuspendedMassKg))*1.08;
  const yMax=Math.max(0.1,...points.map(point=>point.periodSquaredSeconds2),result?.interceptSeconds2??0)*1.15;
  const innerWidth=width-left-right,innerHeight=height-top-bottom;
  const xPixel=(value:number)=>left+((value-minMass)/(maxMass-minMass))*innerWidth;
  const yPixel=(value:number)=>top+innerHeight-(value/yMax)*innerHeight;
  const fitPath=result
    ?"M "+xPixel(0)+" "+yPixel(result.interceptSeconds2)+" L "+xPixel(maxMass)+" "+yPixel(result.interceptSeconds2+result.slopeSeconds2PerKg*maxMass)
    :"";

  return (
    <section className="panel pendulum-calculator helical-spring-calculator" aria-labelledby="helical-spring-title">
      <div className="screw-heading">
        <div>
          <div className="eyebrow">CLASS XI PHYSICS · RBSE-XI-PHY-EXP-10</div>
          <h2 id="helical-spring-title">Helical Spring — T² versus mass</h2>
          <p>Record the spring's measured oscillations, compare pairwise spring constants and calculate the effective mass from the graph intercept.</p>
        </div>
        <span className="screw-tool-tag">Observation and graph worksheet</span>
      </div>

      <div className="pendulum-principle">
        <strong>Principle and calculation</strong>
        <p>For a spring carrying total suspended mass m, the measured period is obtained from T = mean time / n. Plot T² (vertical axis) against m (horizontal axis). The fitted line is T² = a m + b; K = 4π²/a and effective spring mass m₀ = b/a.</p>
        <small>Comparable method: NCERT Manual of Secondary Stage Physics Laboratory Kit, Grade XI Experiment 9, printed pp.33–36. It repeats each time measurement three times and describes three load settings. The source table does not explicitly clarify whether the hanger is included in m; this worksheet defines m as the complete suspended mass including hanger. A qualified Physics reviewer must confirm that convention before accepting m₀ as spring-only effective mass. This is not RBSE procedure approval.</small>
      </div>

      <div className="pendulum-common-inputs spring-common-inputs">
        <label>Spring / apparatus description<input aria-label="Helical spring description" type="text" maxLength={120} value={springDescription} onChange={event=>setSpringDescription(event.target.value)} placeholder="Record the actual spring and hanger used" /></label>
        <label>Stopwatch least count (s)<input aria-label="Spring stopwatch least count seconds" type="number" min="0" step="any" value={stopwatchLeastCount} onChange={event=>setStopwatchLeastCount(event.target.value)} /></label>
        <label>Measuring-scale least count (cm)<input aria-label="Spring scale least count cm" type="number" min="0" step="any" value={scaleLeastCount} onChange={event=>setScaleLeastCount(event.target.value)} /></label>
        <label>Teacher-approved maximum total suspended mass (kg)<input aria-label="Spring approved maximum total mass kg" type="number" min="0" step="any" value={approvedMaxMass} onChange={event=>setApprovedMaxMass(event.target.value)} /></label>
        <label>Mass balance / measurement note (optional)<input aria-label="Spring mass measurement note" type="text" maxLength={120} value={massMeasurementNote} onChange={event=>setMassMeasurementNote(event.target.value)} placeholder="e.g. physical balance and least count" /></label>
      </div>

      {(!parsed.valid && parsed.kind!=="incomplete" || !parsed.valid && parsed.error!=="Record the spring description, stopwatch least count, measuring-scale least count and teacher-approved maximum total suspended mass.") &&
        <p className="pendulum-inline-warning" role="status">{parsed.error}</p>}

      <div className="spring-observation-section">
        <div className="searle-section-heading">
          <h3>Three load settings · repeated oscillation timings</h3>
          <small>Each mass is the full suspended total: hanger plus slotted weights. Count complete oscillations as the pointer crosses the mean position in the same direction.</small>
        </div>
        {readings.map((row,index)=>(
          <section className="spring-reading-card" key={index} aria-label={"Spring load observation "+(index+1)}>
            <h4>Load {index+1}</h4>
            <div className="spring-reading-grid">
              <label>Total suspended mass m (kg)<input aria-label={"Spring total suspended mass kg "+(index+1)} type="number" min="0" step="any" value={row.massKg} onChange={event=>updateReading(index,"massKg",event.target.value)} /></label>
              <label>Mean pointer position x (cm)<input aria-label={"Spring mean pointer position cm "+(index+1)} type="number" min="0" step="any" value={row.pointerPositionCm} onChange={event=>updateReading(index,"pointerPositionCm",event.target.value)} /></label>
              <label>Number of complete oscillations n<input aria-label={"Spring oscillation count "+(index+1)} type="number" min="1" step="1" value={row.oscillationCount} onChange={event=>updateReading(index,"oscillationCount",event.target.value)} /></label>
              <label>Time t₁ (s)<input aria-label={"Spring time 1 seconds "+(index+1)} type="number" min="0" step="any" value={row.time1} onChange={event=>updateReading(index,"time1",event.target.value)} /></label>
              <label>Time t₂ (s)<input aria-label={"Spring time 2 seconds "+(index+1)} type="number" min="0" step="any" value={row.time2} onChange={event=>updateReading(index,"time2",event.target.value)} /></label>
              <label>Time t₃ (s)<input aria-label={"Spring time 3 seconds "+(index+1)} type="number" min="0" step="any" value={row.time3} onChange={event=>updateReading(index,"time3",event.target.value)} /></label>
            </div>
            {result && <p className="spring-inline-result">Mean t = {formatSpringValue(result.points[index].meanTimeSeconds,3)} s · T = {formatSpringValue(result.points[index].periodSeconds,5)} s · T² = {formatSpringValue(result.points[index].periodSquaredSeconds2,6)} s² · time SD = {formatSpringValue(result.points[index].timeSampleStandardDeviationSeconds,3)} s</p>}
          </section>
        ))}
      </div>

      {result && (
        <>
          <div className="pendulum-summary-results spring-summary-results">
            <div className="pendulum-result-card"><small>Force constant from graph</small><strong>{formatSpringValue(result.graphForceConstantNPerM,3)} N/m</strong></div>
            <div className="pendulum-result-card"><small>Effective spring mass</small><strong>{result.effectiveMassKg===null?"Not positive":formatSpringValue(result.effectiveMassKg,6)+" kg"}</strong></div>
            <div className="pendulum-result-card"><small>Mean pairwise K</small><strong>{formatSpringValue(result.meanPairForceConstantNPerM,3)} N/m</strong></div>
            <div className="pendulum-result-card"><small>Fit R²</small><strong>{result.rSquared===null?"Not defined":formatSpringValue(result.rSquared,5)}</strong></div>
          </div>
          <p className="spring-fit-note">Fit slope a = {formatSpringValue(result.slopeSeconds2PerKg,7)} s²/kg; y-intercept b = {formatSpringValue(result.interceptSeconds2,7)} s². Effective mass is b/a only when the fitted y-intercept is positive. Pairwise-versus-graph K difference = {formatSpringValue(result.pairVsGraphDifferencePercent,3)}%.</p>
          <div className="pendulum-graphs spring-graphs">
            <section className="pendulum-graph-card">
              <h3>T² versus total suspended mass</h3>
              <svg className="pendulum-graph spring-graph" viewBox={"0 0 "+width+" "+height} role="img" aria-label="Measured period squared versus total suspended mass with a least squares fitted line">
                <line x1={left} y1={top+innerHeight} x2={left+innerWidth} y2={top+innerHeight} className="pendulum-axis" />
                <line x1={left} y1={top} x2={left} y2={top+innerHeight} className="pendulum-axis" />
                {[0,maxMass/2,maxMass].map((value,index)=><g key={"sx"+index}>
                  <line x1={xPixel(value)} y1={top+innerHeight} x2={xPixel(value)} y2={top+innerHeight+5} className="pendulum-axis" />
                  <text x={xPixel(value)} y={top+innerHeight+18} textAnchor="middle" className="pendulum-tick-label">{value.toFixed(3)}</text>
                </g>)}
                {[0,yMax/2,yMax].map((value,index)=><g key={"sy"+index}>
                  <line x1={left-5} y1={yPixel(value)} x2={left} y2={yPixel(value)} className="pendulum-axis" />
                  <text x={left-8} y={yPixel(value)+3} textAnchor="end" className="pendulum-tick-label">{value.toFixed(3)}</text>
                </g>)}
                <path d={fitPath} className="spring-fit-line" />
                {points.map((point,index)=><circle key={index} cx={xPixel(point.totalSuspendedMassKg)} cy={yPixel(point.periodSquaredSeconds2)} r="4.5" className="spring-measured-point" />)}
                <text x={left+innerWidth/2} y={height-8} textAnchor="middle" className="pendulum-axis-label">m (kg)</text>
                <text x="16" y={top+innerHeight/2} textAnchor="middle" transform={"rotate(-90 16 "+(top+innerHeight/2)+")"} className="pendulum-axis-label">T² (s²)</text>
              </svg>
              <div className="spring-legend"><span><i className="spring-legend-measured" />Measured observations</span><span><i className="spring-legend-fit" />Least-squares fit</span></div>
              <p>Graph trend is calculated from the entered data. It is not a live physical spring animation or sensor reading.</p>
            </section>
          </div>
          <div className="spring-pairwise">
            <h3>Pairwise force-constant check</h3>
            <table>
              <thead><tr><th>Mass pair</th><th>K (N/m)</th></tr></thead>
              <tbody>{result.pairResults.map((pair,index)=><tr key={index}>
                <td>{formatSpringValue(pair.firstMassKg,4)} kg → {formatSpringValue(pair.secondMassKg,4)} kg</td>
                <td>{formatSpringValue(pair.forceConstantNPerM,4)}</td>
              </tr>)}</tbody>
            </table>
          </div>
        </>
      )}

      <div className="pendulum-setup-checks spring-setup-checks">
        <h3>Before transfer — confirm the observed apparatus setup</h3>
        <label><input type="checkbox" checked={checks.springVertical} onChange={event=>updateCheck("springVertical",event.target.checked)} />The spring hangs vertically and is not touching nearby objects.</label>
        <label><input type="checkbox" checked={checks.pointerClear} onChange={event=>updateCheck("pointerClear",event.target.checked)} />The pointer is light, horizontal and moves freely without touching the scale.</label>
        <label><input type="checkbox" checked={checks.scaleVertical} onChange={event=>updateCheck("scaleVertical",event.target.checked)} />The measuring scale is vertical and its least count was checked.</label>
        <label><input type="checkbox" checked={checks.supportRigid} onChange={event=>updateCheck("supportRigid",event.target.checked)} />The clamp/support is rigid and the stand has a stable, heavy base.</label>
        <label><input type="checkbox" checked={checks.motionSmall} onChange={event=>updateCheck("motionSmall",event.target.checked)} />The load was displaced slightly and released gently for vertical oscillations; timings use same-direction mean-position crossings.</label>
        <label><input type="checkbox" checked={checks.safeLoadConfirmed} onChange={event=>updateCheck("safeLoadConfirmed",event.target.checked)} />A qualified teacher/lab supervisor approved the actual spring, hanger and maximum total load entered above.</label>
      </div>

      <div className="pendulum-actions spring-save-actions">
        <button type="button" onClick={save} disabled={!canTransfer}>Save spring constant, effective mass and readings to Observation Notebook</button>
        {!checksReady && <p>Complete all six observed setup confirmations before saving.</p>}
        {result && result.effectiveMassKg===null && <p className="pendulum-inline-warning">The fitted y-intercept is not positive, so a physically positive effective spring mass cannot be reported. Recheck the data before saving.</p>}
        {!result && <p className="spring-save-hint">A result appears after all three load observations pass mass, timing and T² trend checks. For a 0.1 s stopwatch, each repeated time must be greater than 10 s for the manual's 1% timing target.</p>}
      </div>
    </section>
  );
}
