import {useMemo,useState} from "react";
import {calculateResonanceTube,formatResonanceValue,type ResonanceForkInput,type ResonanceReading} from "./resonanceTube";
import {createInstrumentTransfer,type InstrumentTransferHandler} from "./instrumentTransfer";

type Draft=Record<keyof ResonanceReading,string>;
type Checks={vertical:boolean;temperature:boolean;frequency:boolean;quiet:boolean;water:boolean;teacher:boolean};
const blank=():Draft=>({firstFallingCm:"",firstRisingCm:"",secondFallingCm:"",secondRisingCm:""});
const initial:Checks={vertical:false,temperature:false,frequency:false,quiet:false,water:false,teacher:false};
const num=(value:string)=>value.trim()===""?Number.NaN:Number(value);
const styles=`
.resonance-tube{display:grid;gap:14px}.rt-head{display:grid;gap:4px}.rt-kicker{font-size:8px;font-weight:900;letter-spacing:1px;color:#718398}.rt-head h2{margin:0;color:#263f5b;font-size:18px}.rt-head p,.rt-note,.rt-small{font-size:9px;line-height:1.55;color:#718398}.rt-note{padding:11px;border-left:3px solid #6687a6;background:#f6f9fc}.rt-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:9px}.rt-grid label,.rt-reading label{display:grid;gap:4px;min-width:0;color:#718398;font-size:8px;font-weight:800}.rt-grid input,.rt-reading input{width:100%;min-width:0;box-sizing:border-box;border:1px solid #dfe7ee;border-radius:7px;padding:8px;color:#334a64;background:#fff;font:inherit;font-size:10px}.rt-fork{display:grid;gap:9px;border:1px solid #e3eaf0;border-radius:9px;padding:11px}.rt-fork h3{margin:0;color:#304a64;font-size:12px}.rt-repeat{display:grid;grid-template-columns:70px repeat(4,minmax(0,1fr));gap:8px;align-items:end}.rt-repeat strong{font-size:9px;color:#526a83}.rt-results{display:grid;gap:9px}.rt-summary{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px}.rt-summary div{display:grid;gap:4px;padding:10px;border:1px solid #e3eaf0;border-radius:8px;background:#fbfcfe}.rt-summary span{font-size:8px;color:#7b8da0}.rt-summary strong{font-size:12px;color:#304a64;overflow-wrap:anywhere}.rt-table-wrap{overflow-x:auto}.rt-table{width:100%;border-collapse:collapse;font-size:9px;color:#536b83}.rt-table th,.rt-table td{padding:7px;text-align:right;border-bottom:1px solid #e7edf2;white-space:nowrap}.rt-table th{font-size:8px;color:#718398}.rt-safety{display:grid;gap:8px}.rt-safety h3{margin:0;font-size:12px;color:#304a64}.rt-safety label{display:flex;gap:7px;color:#60758a;font-size:9px;line-height:1.5}.rt-safety input{margin-top:2px}.rt-save{display:flex;gap:9px;flex-wrap:wrap;align-items:center}.rt-save button{border:0;border-radius:8px;padding:10px 13px;background:#355f83;color:#fff;font-size:9px;font-weight:800}.rt-save button:disabled{opacity:.45}.rt-save p{font-size:8px;color:#8795a4}.rt-alert{padding:10px;border:1px solid #efd8bc;border-radius:8px;background:#fffaf4;color:#8c5b2c;font-size:9px;line-height:1.5}
@media(max-width:760px){.rt-grid{grid-template-columns:1fr 1fr}.rt-repeat{grid-template-columns:1fr 1fr}.rt-repeat strong{grid-column:1/-1}.rt-summary{grid-template-columns:1fr 1fr}}
@media(max-width:420px){.rt-grid{grid-template-columns:1fr}}
`;
function Field({label,value,onChange,unit}:{label:string;value:string;onChange:(v:string)=>void;unit?:string}){return <label>{label}<input aria-label={label} type="number" min="0" step="any" value={value} onChange={e=>onChange(e.target.value)}/>{unit&&<small>{unit}</small>}</label>}
const checkLabels:Record<keyof Checks,string>={
 vertical:"The resonance tube was checked vertical using the spirit level and levelling arrangement.",
 temperature:"Air/room temperature was measured at the start and end with the actual thermometer.",
 frequency:"Both tuning-fork frequencies were read from their markings or verified source.",
 quiet:"The resonance positions were identified in a sufficiently quiet environment.",
 water:"Water-level movement and pinch-cock condition were checked; readings were taken slowly in both directions.",
 teacher:"A qualified Physics teacher reviewed the apparatus, readings and method scope; this is not an approval."
};
export default function ResonanceTubeCalculator({onTransfer}:{onTransfer:InstrumentTransferHandler}){
 const [temperatureStart,setTemperatureStart]=useState(""),[temperatureEnd,setTemperatureEnd]=useState(""),[leastCount,setLeastCount]=useState(""),[frequencySource,setFrequencySource]=useState("");
 const [frequencies,setFrequencies]=useState(["",""]);
 const [rows,setRows]=useState<Draft[][]>([[blank(),blank()],[blank(),blank()]]);
 const [checks,setChecks]=useState<Checks>(initial),[status,setStatus]=useState("");
 const parsed=useMemo(()=>{
  const forks:ResonanceForkInput[]=frequencies.map((frequency,index)=>({frequencyHz:num(frequency),repeats:rows[index].map(row=>({
   firstFallingCm:num(row.firstFallingCm),firstRisingCm:num(row.firstRisingCm),
   secondFallingCm:num(row.secondFallingCm),secondRisingCm:num(row.secondRisingCm)
  })) as [ResonanceReading,ResonanceReading]}));
  if([temperatureStart,temperatureEnd,leastCount,frequencySource].some(v=>v.trim()==="")||frequencies.some(v=>v.trim()==="")||rows.some(group=>group.some(row=>Object.values(row).some(v=>v.trim()===""))))return {kind:"incomplete" as const};
  const calculation=calculateResonanceTube({temperatureStartC:num(temperatureStart),temperatureEndC:num(temperatureEnd),lengthScaleLeastCountMm:num(leastCount),frequencySource,forks:forks as [ResonanceForkInput,ResonanceForkInput]});
  return calculation.valid?{kind:"valid" as const,result:calculation.result}:{kind:"invalid" as const,error:calculation.error};
 },[temperatureStart,temperatureEnd,leastCount,frequencySource,frequencies,rows]);
 const result=parsed.kind==="valid"?parsed.result:null,allChecks=Object.values(checks).every(Boolean);
 const updateRow=(fork:number,repeat:number,key:keyof ResonanceReading,value:string)=>setRows(current=>current.map((group,i)=>i===fork?group.map((row,j)=>j===repeat?{...row,[key]:value}:row):group));
 const note=(r:NonNullable<typeof result>)=>[
  "RBSE-XI-PHY-EXP-16 learner-entered resonance-tube worksheet. Comparable method: NCERT 2025-26 Class XI Physics Laboratory Manual Experiment 16, pp.114-117. Not RBSE method approval.",
  "Frequency evidence recorded by learner: "+frequencySource+"; scale least count="+leastCount+" mm; start temperature="+temperatureStart+" °C; end temperature="+temperatureEnd+" °C; mean="+formatResonanceValue(r.meanTemperatureC,2)+" °C.",
  ...r.forks.map((fork,index)=>"Fork "+(index+1)+" frequency="+fork.frequencyHz+" Hz; rows (first falling/rising cm; second falling/rising cm; mean l1 cm; mean l2 cm; wavelength cm; speed m/s): "+fork.readings.map(x=>[x.firstFallingCm,x.firstRisingCm,x.secondFallingCm,x.secondRisingCm,formatResonanceValue(x.firstMeanCm,3),formatResonanceValue(x.secondMeanCm,3),formatResonanceValue(x.wavelengthCm,3),formatResonanceValue(x.speedMPerS,3)].join("/")).join(" | ")),
  "Mean sound speed="+formatResonanceValue(r.meanSpeedMPerS,3)+" m/s; fork-result difference="+formatResonanceValue(r.speedDifferenceMPerS,3)+" m/s; temperature drift="+formatResonanceValue(r.temperatureDriftC,2)+" °C.",
  "Calculation uses λ=2(l2−l1) and v=νλ; common end correction cancels in the difference. Lengths entered in cm are converted to metres. No temperature correction, calibrated uncertainty, stock, live sensing or physical simulation is claimed."
 ].join("\n");
 const save=()=>{if(!result)return;const n=note(result);onTransfer(createInstrumentTransfer("resonance-tube","RBSE-XI-PHY-EXP-16",[
  {label:"Mean speed of sound",value:formatResonanceValue(result.meanSpeedMPerS,3),unit:"m/s",notes:n},
  {label:"Fork 1 speed",value:formatResonanceValue(result.forks[0].speedMPerS,3),unit:"m/s",notes:n},
  {label:"Fork 2 speed",value:formatResonanceValue(result.forks[1].speedMPerS,3),unit:"m/s",notes:n}
 ]));setStatus("Both fork results and all rising/falling resonance readings sent to the local Observation Notebook.");};
 return <section className="resonance-tube">
  <style>{styles}</style>
  <header className="rt-head"><span className="rt-kicker">PHYSICS · CLASS XI · EXPERIMENT 16</span><h2>Resonance Tube — Speed of Sound in Air</h2><p>Enter measured observations from the apparatus. This worksheet calculates; it does not operate or sense a physical resonance tube.</p></header>
  <div className="rt-note"><strong>Method boundary:</strong> the comparable NCERT method uses two known tuning-fork frequencies and the first and second resonance positions. The common end correction cancels when the lengths are subtracted: λ = 2(l₂ − l₁), then v = νλ. No tube radius or assumed tube dimension is needed for this calculation. RBSE procedure equivalence remains unverified.</div>
  <section className="rt-grid">
   <Field label="Room/air-column temperature at start" value={temperatureStart} onChange={setTemperatureStart} unit="°C"/>
   <Field label="Room/air-column temperature at end" value={temperatureEnd} onChange={setTemperatureEnd} unit="°C"/>
   <Field label="Length-scale least count" value={leastCount} onChange={setLeastCount} unit="mm"/>
   <label>Frequency evidence / source<input aria-label="Frequency evidence / source" type="text" value={frequencySource} onChange={e=>setFrequencySource(e.target.value)}/><small>Record actual fork marking or teacher-verified source.</small></label>
  </section>
  {frequencies.map((frequency,fork)=><section className="rt-fork" key={fork}>
   <h3>Tuning fork {fork+1}</h3>
   <Field label={"Tuning fork "+(fork+1)+" frequency"} value={frequency} onChange={value=>setFrequencies(current=>current.map((v,i)=>i===fork?value:v))} unit="Hz"/>
   {rows[fork].map((row,repeat)=><div className="rt-repeat" key={repeat}>
    <strong>Observation {repeat+1}</strong>
    <Field label={"Fork "+(fork+1)+" observation "+(repeat+1)+" first resonance falling"} value={row.firstFallingCm} onChange={v=>updateRow(fork,repeat,"firstFallingCm",v)} unit="cm"/>
    <Field label={"Fork "+(fork+1)+" observation "+(repeat+1)+" first resonance rising"} value={row.firstRisingCm} onChange={v=>updateRow(fork,repeat,"firstRisingCm",v)} unit="cm"/>
    <Field label={"Fork "+(fork+1)+" observation "+(repeat+1)+" second resonance falling"} value={row.secondFallingCm} onChange={v=>updateRow(fork,repeat,"secondFallingCm",v)} unit="cm"/>
    <Field label={"Fork "+(fork+1)+" observation "+(repeat+1)+" second resonance rising"} value={row.secondRisingCm} onChange={v=>updateRow(fork,repeat,"secondRisingCm",v)} unit="cm"/>
   </div>)}
  </section>)}
  {parsed.kind==="invalid"&&<p className="rt-alert" role="alert">{parsed.error}</p>}
  {result&&<section className="rt-results"><h3>Calculated observations</h3><div className="rt-summary">
   <div><span>Mean sound speed</span><strong>{formatResonanceValue(result.meanSpeedMPerS,3)} m/s</strong></div>
   <div><span>Mean air temperature</span><strong>{formatResonanceValue(result.meanTemperatureC,2)} °C</strong></div>
   <div><span>Difference between fork results</span><strong>{formatResonanceValue(result.speedDifferenceMPerS,3)} m/s</strong></div>
  </div>
  <div className="rt-table-wrap"><table className="rt-table"><thead><tr><th>Fork</th><th>ν (Hz)</th><th>Mean l₁ (cm)</th><th>Mean l₂ (cm)</th><th>λ (cm)</th><th>v (m/s)</th></tr></thead><tbody>{result.forks.map((fork,i)=><tr key={i}><td>{i+1}</td><td>{formatResonanceValue(fork.frequencyHz,2)}</td><td>{formatResonanceValue(fork.meanFirstResonanceCm,3)}</td><td>{formatResonanceValue(fork.meanSecondResonanceCm,3)}</td><td>{formatResonanceValue(fork.meanWavelengthCm,3)}</td><td>{formatResonanceValue(fork.speedMPerS,3)}</td></tr>)}</tbody></table></div>
  <p className="rt-small">Temperature is recorded as context only; no empirical temperature correction or uncertainty model is applied. The difference between fork results is a diagnostic, not a pass/fail threshold.</p>
  </section>}
  <section className="rt-safety"><h3>Setup and review confirmations</h3>{(Object.keys(checkLabels) as Array<keyof Checks>).map(key=><label key={key}><input type="checkbox" checked={checks[key]} onChange={e=>setChecks(current=>({...current,[key]:e.target.checked}))}/>{checkLabels[key]}</label>)}</section>
  <div className="rt-save"><button type="button" disabled={!result||!allChecks} onClick={save}>Save resonance-tube readings to Observation Notebook</button><p>{status||"Notebook transfer requires complete valid readings and all confirmations. These confirmations do not certify safety or RBSE approval."}</p></div>
 </section>;
}
