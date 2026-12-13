import {useMemo,useState} from "react";
import {calculateCoolingCurve,formatCoolingValue,type CoolingCurveObservation,type CoolingCurveResult} from "./coolingCurve";
import {createInstrumentTransfer,type InstrumentTransferHandler} from "./instrumentTransfer";

type ReadingDraft={time:string;temperature:string};
type SetupChecks={enclosureRecorded:boolean;thermometerRangesConfirmed:boolean;simultaneousTiming:boolean;enclosurePrepared:boolean;heatingHandledByStaff:boolean;teacherReviewed:boolean};
const blankReading=():ReadingDraft=>({time:"",temperature:""});
const initialChecks:SetupChecks={enclosureRecorded:false,thermometerRangesConfirmed:false,simultaneousTiming:false,enclosurePrepared:false,heatingHandledByStaff:false,teacherReviewed:false};
const numberOf=(value:string):number=>value.trim()===""?Number.NaN:Number(value);

const coolingStyles = `
.cooling-calculator{display:grid;gap:15px}.cooling-heading{display:flex;justify-content:space-between;gap:12px}.cooling-kicker{display:block;color:#718398;font-size:8px;font-weight:900;letter-spacing:1px}.cooling-heading h2{margin:0;color:#263f5b;font-size:18px}.cooling-heading p,.cooling-row-heading p{color:#718398;font-size:10px;line-height:1.5}.cooling-source-tag{border:1px solid #dce6ef;border-radius:20px;padding:6px;color:#536c84;font-size:8px}.cooling-method-note,.cooling-fit-note{padding:10px;border-left:3px solid #6687a6;background:#f6f9fc;color:#64788f;font-size:9px;line-height:1.6}.cooling-method-note p{margin:6px 0 0}.cooling-section,.cooling-results,.cooling-safety{display:grid;gap:10px}.cooling-section h3,.cooling-results h3,.cooling-safety h3{margin:0;color:#304a64;font-size:12px}.cooling-input-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px}.cooling-input-grid label,.cooling-observation-row label{display:grid;gap:5px;min-width:0;color:#718398;font-size:8px;font-weight:800}.cooling-input-grid input,.cooling-observation-row input{width:100%;min-width:0;border:1px solid #dfe7ee;border-radius:7px;padding:8px;background:#fff;color:#334a64;font:inherit;font-size:10px}.cooling-input-grid small,.cooling-observation-row small,.cooling-section>small{color:#8493a3;font-size:8px;font-weight:500}.cooling-inline-result,.cooling-placeholder{margin:0;color:#637991;font-size:9px;line-height:1.5}.cooling-row-heading{display:flex;justify-content:space-between;gap:10px}.cooling-row-heading>span{color:#718398;font-size:8px}.cooling-observation-list{display:grid;gap:8px}.cooling-observation-row{display:grid;grid-template-columns:80px minmax(0,1fr) minmax(0,1fr) auto;align-items:end;gap:9px;padding:10px;border:1px solid #e5ebf2;border-radius:9px;background:#fbfcfe}.cooling-observation-row>strong{color:#526a83;font-size:9px}.cooling-add-row,.cooling-remove-row{border:1px solid #d6e1ec;border-radius:7px;background:#fff;color:#4b6681;font-size:9px;font-weight:800;padding:8px}.cooling-add-row:disabled{opacity:.5}.cooling-remove-row{white-space:nowrap}.cooling-alert,.cooling-warning{margin:0;padding:10px;border:1px solid #efd8bc;border-radius:8px;background:#fffaf4;color:#8c5b2c;font-size:9px;line-height:1.5}.cooling-placeholder{padding:12px;border:1px dashed #d5e0e9;border-radius:8px;color:#75889c}.cooling-summary-grid{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:8px}.cooling-summary-grid>div{display:grid;gap:5px;padding:10px;border:1px solid #e3eaf0;border-radius:8px;background:#fbfcfe}.cooling-summary-grid span{color:#7b8da0;font-size:8px}.cooling-summary-grid strong{color:#304a64;font-size:12px;overflow-wrap:anywhere}.cooling-graphs{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}.cooling-graph-card{min-width:0;border:1px solid #e5ebf2;border-radius:9px;padding:10px}.cooling-graph-card h3{font-size:9px}.cooling-graph{width:100%;height:auto;margin-top:4px}.cooling-axis{stroke:#9aabbb}.cooling-tick{fill:#8192a4;font-size:8px}.cooling-axis-label{fill:#60758a;font-size:9px}.cooling-data-line{fill:none;stroke:#668bb0;stroke-width:1.6}.cooling-data-point{fill:#6d5ac8;stroke:#fff;stroke-width:1.4}.cooling-fit-line{stroke:#159b88;stroke-width:2;stroke-dasharray:5 3}.cooling-table-wrap{overflow-x:auto}.cooling-table{width:100%;border-collapse:collapse;font-size:9px;color:#536b83}.cooling-table th,.cooling-table td{padding:7px;text-align:right;border-bottom:1px solid #e7edf2;white-space:nowrap}.cooling-table th{color:#718398;font-size:8px}.cooling-fit-note{border-left-width:2px}.cooling-safety label{display:flex;gap:7px;color:#60758a;font-size:9px;line-height:1.5}.cooling-safety input{margin-top:2px}.cooling-safety>p,.cooling-save-actions small,.cooling-save-actions p{margin:0;color:#8795a4;font-size:8px;line-height:1.5}.cooling-save-actions{display:flex;align-items:flex-start;flex-wrap:wrap;gap:10px}.cooling-save-actions button{border:0;border-radius:8px;padding:10px 13px;background:#355f83;color:#fff;font-size:9px;font-weight:800}.cooling-save-actions button:disabled{opacity:.45;cursor:not-allowed}
@media(max-width:900px){.cooling-input-grid{grid-template-columns:repeat(2,minmax(0,1fr))}.cooling-summary-grid{grid-template-columns:repeat(2,minmax(0,1fr))}}
@media(max-width:760px){.cooling-heading{display:block}.cooling-source-tag{display:inline-block;margin-top:8px}.cooling-graphs{grid-template-columns:1fr}.cooling-observation-row{grid-template-columns:68px minmax(0,1fr) minmax(0,1fr)}.cooling-remove-row{grid-column:2/4;justify-self:start}}
@media(max-width:420px){.cooling-input-grid{grid-template-columns:1fr}.cooling-observation-row{grid-template-columns:1fr 1fr}.cooling-observation-row>strong,.cooling-remove-row{grid-column:1/-1}}
`;

function Field({label,value,onChange,unit,type="number",hint}:{label:string;value:string;onChange:(value:string)=>void;unit?:string;type?:"number"|"text";hint?:string}){
  return <label>{label}<input aria-label={label} type={type} min={type==="number"?"0":undefined} step={type==="number"?"any":undefined} value={value} onChange={event=>onChange(event.target.value)}/>{unit&&<small>{unit}</small>}{hint&&<small>{hint}</small>}</label>;
}
function graphCoordinates(points:Array<{x:number;y:number}>,width=560,height=250){
  const left=58,right=16,top=18,bottom=44;
  const xValues=points.map(p=>p.x),yValues=points.map(p=>p.y);
  let minX=Math.min(0,...xValues),maxX=Math.max(...xValues),minY=Math.min(...yValues),maxY=Math.max(...yValues);
  if(maxX===minX)maxX=minX+1;
  if(maxY===minY)maxY=minY+1;
  const pad=(maxY-minY)*0.12;minY-=pad;maxY+=pad;
  const plotWidth=width-left-right,plotHeight=height-top-bottom;
  const project=(point:{x:number;y:number})=>({x:left+(point.x-minX)/(maxX-minX)*plotWidth,y:top+(maxY-point.y)/(maxY-minY)*plotHeight});
  return {left,right,top,bottom,width,height,project,minX,maxX,minY,maxY};
}
function CoolingGraph({title,xLabel,yLabel,points,fit}:{title:string;xLabel:string;yLabel:string;points:Array<{x:number;y:number}>;fit?:{slope:number;intercept:number}}){
  const chart=graphCoordinates(points),projected=points.map(chart.project);
  const fitStart=fit?chart.project({x:chart.minX,y:fit.intercept+fit.slope*chart.minX}):null;
  const fitEnd=fit?chart.project({x:chart.maxX,y:fit.intercept+fit.slope*chart.maxX}):null;
  return <div className="cooling-graph-card"><h3>{title}</h3>
    <svg className="cooling-graph" viewBox={"0 0 "+chart.width+" "+chart.height} role="img" aria-label={title+" graph"}>
      <line x1={chart.left} y1={chart.top} x2={chart.left} y2={chart.height-chart.bottom} className="cooling-axis"/>
      <line x1={chart.left} y1={chart.height-chart.bottom} x2={chart.width-chart.right} y2={chart.height-chart.bottom} className="cooling-axis"/>
      <text x={chart.left} y={chart.height-chart.bottom+16} className="cooling-tick">{formatCoolingValue(chart.minX,0)}</text>
      <text x={chart.width-chart.right} y={chart.height-chart.bottom+16} textAnchor="end" className="cooling-tick">{formatCoolingValue(chart.maxX,0)}</text>
      <text x={chart.left-8} y={chart.top+4} textAnchor="end" className="cooling-tick">{formatCoolingValue(chart.maxY,2)}</text>
      <text x={chart.left-8} y={chart.height-chart.bottom} textAnchor="end" className="cooling-tick">{formatCoolingValue(chart.minY,2)}</text>
      <text x={(chart.left+chart.width-chart.right)/2} y={chart.height-5} textAnchor="middle" className="cooling-axis-label">{xLabel}</text>
      <text transform={"translate(14 "+(chart.top+(chart.height-chart.bottom)/2)+") rotate(-90)"} textAnchor="middle" className="cooling-axis-label">{yLabel}</text>
      {fitStart&&fitEnd&&<line x1={fitStart.x} y1={fitStart.y} x2={fitEnd.x} y2={fitEnd.y} className="cooling-fit-line"/>}
      <polyline points={projected.map(p=>p.x+","+p.y).join(" ")} className="cooling-data-line"/>
      {projected.map((p,index)=><circle key={index} cx={p.x} cy={p.y} r="4" className="cooling-data-point"/>)}
    </svg>
  </div>;
}

export default function CoolingCurveCalculator({onTransfer}:{onTransfer:InstrumentTransferHandler}){
  const [enclosureStart,setEnclosureStart]=useState(""),[enclosureEnd,setEnclosureEnd]=useState("");
  const [hotLeastCount,setHotLeastCount]=useState(""),[enclosureLeastCount,setEnclosureLeastCount]=useState("");
  const [stopwatchLeastCount,setStopwatchLeastCount]=useState(""),[thermometerRange,setThermometerRange]=useState("");
  const [readings,setReadings]=useState<ReadingDraft[]>(Array.from({length:8},blankReading));
  const [checks,setChecks]=useState<SetupChecks>(initialChecks),[transferStatus,setTransferStatus]=useState("");
  const parsed=useMemo(()=>{
    const fields=[enclosureStart,enclosureEnd,hotLeastCount,enclosureLeastCount,stopwatchLeastCount,thermometerRange];
    if(fields.some(value=>value.trim()==="")||readings.some(row=>row.time.trim()===""||row.temperature.trim()===""))return {kind:"incomplete" as const};
    const observations:CoolingCurveObservation[]=readings.map(row=>({timeSeconds:numberOf(row.time),temperatureC:numberOf(row.temperature)}));
    const calculation=calculateCoolingCurve({
      enclosureTemperatureStartC:numberOf(enclosureStart),enclosureTemperatureEndC:numberOf(enclosureEnd),
      hotThermometerLeastCountC:numberOf(hotLeastCount),enclosureThermometerLeastCountC:numberOf(enclosureLeastCount),
      stopwatchLeastCountSeconds:numberOf(stopwatchLeastCount),readings:observations
    });
    return calculation.valid?{kind:"valid" as const,result:calculation.result}:{kind:"invalid" as const,error:calculation.error};
  },[enclosureStart,enclosureEnd,hotLeastCount,enclosureLeastCount,stopwatchLeastCount,thermometerRange,readings]);
  const result=parsed.kind==="valid"?parsed.result:null;
  const updateReading=(index:number,key:keyof ReadingDraft,value:string)=>setReadings(current=>current.map((row,i)=>i===index?{...row,[key]:value}:row));
  const updateCheck=(key:keyof SetupChecks,value:boolean)=>setChecks(current=>({...current,[key]:value}));
  const allChecks=Object.values(checks).every(Boolean);
  const notebookNotes=(value:CoolingCurveResult)=>[
    "RBSE-XI-PHY-EXP-14 learner-entered cooling-curve analysis. RBSE source confirms task title only; comparable method: NCERT 2025-26 Class XI Physics Laboratory Manual Experiment 14, printed pp.104-107. Not RBSE method approval.",
    "Mean enclosure θ0="+formatCoolingValue(value.ambientTemperatureC,3)+" °C; T2 start/end="+enclosureStart+"/"+enclosureEnd+" °C; signed drift="+formatCoolingValue(value.enclosureTemperatureDriftC,3)+" °C. T1 LC="+hotLeastCount+" °C; T2 LC="+enclosureLeastCount+" °C; stopwatch LC="+stopwatchLeastCount+" s; stated T1 range="+thermometerRange+".",
    "t(s):T1(°C):excess(°C):log10(excess): "+value.points.map(p=>[formatCoolingValue(p.timeSeconds,2),formatCoolingValue(p.temperatureC,2),formatCoolingValue(p.excessTemperatureC,2),formatCoolingValue(p.log10ExcessTemperature,4)].join(":")).join("; "),
    "log10 fit: slope="+formatCoolingValue(value.log10SlopePerSecond,8)+" s^-1; intercept="+formatCoolingValue(value.log10Intercept,6)+"; R2="+(value.rSquared===null?"not defined":formatCoolingValue(value.rSquared,6))+"; k'="+formatCoolingValue(value.coolingConstantPerSecond,8)+" s^-1. R2 and enclosure drift are diagnostics; no pass threshold assumed.",
    "Student-entered deterministic calculation only: no live sensor, confirmed sample geometry, physical stock, calibration, safety approval, uncertainty propagation or RBSE procedure equivalence is claimed."
  ].join("\n");
  const save=()=>{
    if(!result)return;
    const notes=notebookNotes(result);
    if(notes.length>1900){setTransferStatus("Shorten the thermometer range/reference note so all raw readings fit the Observation Notebook.");return;}
    onTransfer(createInstrumentTransfer("cooling-curve","RBSE-XI-PHY-EXP-14",[
      {label:"Newton cooling constant k′",value:formatCoolingValue(result.coolingConstantPerSecond,8),unit:"s⁻¹",notes},
      {label:"Mean enclosure temperature θ₀",value:formatCoolingValue(result.ambientTemperatureC,3),unit:"°C",notes},
      {label:"log10 excess-temperature fit R²",value:result.rSquared===null?"not defined":formatCoolingValue(result.rSquared,6),unit:"dimensionless",notes}
    ]));
    setTransferStatus("Cooling-curve fit and all measured time–temperature rows sent to the local Observation Notebook.");
  };
  const notesLength=result?notebookNotes(result).length:0;
  const canTransfer=Boolean(result)&&allChecks&&notesLength<=1900;
  return <section className="panel cooling-calculator" aria-labelledby="cooling-title"><style>{coolingStyles}</style>
    <div className="cooling-heading"><div><span className="cooling-kicker">PHASE 3 · PHYSICS · CLASS XI · EXP-14</span><h2 id="cooling-title">Cooling Curve — Newton’s Law of Cooling</h2>
      <p>Enter your own measured observations. The worksheet calculates excess temperature, builds both graphs and fits the logarithmic cooling trend.</p></div><span className="cooling-source-tag">Student-entered model</span></div>
    <div className="cooling-method-note"><strong>Method and evidence boundary</strong>
      <p>Comparable method: NCERT 2025–26 Class XI Physics Laboratory Manual, Experiment 14, printed pp.104–107. RBSE confirms the practical title, not that this NCERT procedure is RBSE-approved. The NCERT method describes two thermometers: one for the hot body and one for the enclosure water. Actual ranges, least counts and availability must be checked locally.</p>
    </div>
    <div className="cooling-section"><h3>1. Instrument and enclosure readings</h3>
      <div className="cooling-input-grid">
        <Field label="Enclosure-water temperature at start" value={enclosureStart} onChange={setEnclosureStart} unit="°C (measured T2)"/>
        <Field label="Enclosure-water temperature at end" value={enclosureEnd} onChange={setEnclosureEnd} unit="°C (measured T2)"/>
        <Field label="Hot-body thermometer least count" value={hotLeastCount} onChange={setHotLeastCount} unit="°C (measured T1 LC)"/>
        <Field label="Enclosure thermometer least count" value={enclosureLeastCount} onChange={setEnclosureLeastCount} unit="°C (measured T2 LC)"/>
        <Field label="Stopwatch least count" value={stopwatchLeastCount} onChange={setStopwatchLeastCount} unit="seconds"/>
        <Field label="Hot-body thermometer range / scale reference" value={thermometerRange} onChange={setThermometerRange} type="text" hint="Enter the exact instrument marking and how it was verified; do not guess."/>
      </div>
      {result&&<p className="cooling-inline-result">Mean enclosure temperature θ₀ = <strong>{formatCoolingValue(result.ambientTemperatureC,3)} °C</strong>; signed enclosure drift = {formatCoolingValue(result.enclosureTemperatureDriftC,3)} °C (review this rather than assuming the enclosure stayed constant).</p>}
    </div>
    <div className="cooling-section">
      <div className="cooling-row-heading"><div><h3>2. Time and hot-body temperature observations</h3><p>Record elapsed time and T1 reading together. Use actual observations, not example values.</p></div><span>{readings.length}/20 rows</span></div>
      <div className="cooling-observation-list">{readings.map((row,index)=><div className="cooling-observation-row" key={index}>
        <strong>Reading {index+1}</strong>
        <Field label={"Elapsed time "+(index+1)} value={row.time} onChange={value=>updateReading(index,"time",value)} unit="seconds"/>
        <Field label={"Hot-body temperature "+(index+1)} value={row.temperature} onChange={value=>updateReading(index,"temperature",value)} unit="°C (measured T1)"/>
        {index>=5&&<button type="button" className="cooling-remove-row" onClick={()=>setReadings(current=>current.filter((_,i)=>i!==index))} aria-label={"Remove reading "+(index+1)}>Remove</button>}
      </div>)}</div>
      <button type="button" className="cooling-add-row" disabled={readings.length>=20} onClick={()=>setReadings(current=>[...current,blankReading()])}>Add observation row</button>
      <small>Enter 5–20 readings. The five-reading minimum is a worksheet fitting requirement, not an official RBSE acceptance rule.</small>
    </div>
    {parsed.kind==="invalid"&&<p className="cooling-alert" role="alert">{parsed.error}</p>}
    {parsed.kind==="incomplete"&&<p className="cooling-placeholder">Complete instrument details and at least five valid measured rows. No result is generated from missing or assumed values.</p>}
    {result&&<div className="cooling-results"><h3>3. Calculated observations and analysis</h3>
      <div className="cooling-summary-grid">
        <div><span>Mean enclosure θ₀</span><strong>{formatCoolingValue(result.ambientTemperatureC,3)} °C</strong></div>
        <div><span>Cooling constant k′</span><strong>{formatCoolingValue(result.coolingConstantPerSecond,6)} s⁻¹</strong></div>
        <div><span>Fit R² (diagnostic)</span><strong>{result.rSquared===null?"—":formatCoolingValue(result.rSquared,5)}</strong></div>
        <div><span>Excess temperature change</span><strong>{formatCoolingValue(result.initialExcessTemperatureC,2)} → {formatCoolingValue(result.finalExcessTemperatureC,2)} °C</strong></div>
      </div>
      {result.nonMonotonicReadingNumbers.length>0&&<p className="cooling-warning">Temperature rises by more than the entered hot-thermometer least count at reading(s) {result.nonMonotonicReadingNumbers.join(", ")}. Check stirring, timing and measurement noise; readings are retained.</p>}
      <div className="cooling-graphs">
        <CoolingGraph title="Cooling curve: excess temperature vs time" xLabel="Time (s)" yLabel="Excess temperature θ−θ₀ (°C)" points={result.points.map(p=>({x:p.timeSeconds,y:p.excessTemperatureC}))}/>
        <CoolingGraph title="Logarithmic cooling fit" xLabel="Time (s)" yLabel="log₁₀(θ−θ₀)" points={result.points.map(p=>({x:p.timeSeconds,y:p.log10ExcessTemperature}))} fit={{slope:result.log10SlopePerSecond,intercept:result.log10Intercept}}/>
      </div>
      <div className="cooling-table-wrap"><table className="cooling-table"><thead><tr><th>Time (s)</th><th>T1 (°C)</th><th>θ−θ₀ (°C)</th><th>log₁₀(θ−θ₀)</th></tr></thead>
        <tbody>{result.points.map((p,index)=><tr key={index}><td>{formatCoolingValue(p.timeSeconds,2)}</td><td>{formatCoolingValue(p.temperatureC,2)}</td><td>{formatCoolingValue(p.excessTemperatureC,3)}</td><td>{formatCoolingValue(p.log10ExcessTemperature,4)}</td></tr>)}</tbody>
      </table></div>
      <p className="cooling-fit-note">Fit uses log₁₀(θ−θ₀) = intercept + slope × t. The displayed cooling constant is k′ = −2.303 × slope. R² and enclosure drift are reported for inspection; neither is a universal pass/fail threshold.</p>
    </div>}
    <div className="cooling-safety"><h3>4. Evidence and supervision checks</h3>
      {([
        ["enclosureRecorded","The enclosure-water temperature was measured at the start and end; its drift has been reviewed."],
        ["thermometerRangesConfirmed","The actual range and least count of both thermometers were read from the instruments and checked by the teacher."],
        ["simultaneousTiming","Each elapsed-time reading and hot-body temperature reading were taken together and recorded from the real apparatus."],
        ["enclosurePrepared","The enclosure / surrounding-water condition and apparatus setup were checked by qualified lab staff."],
        ["heatingHandledByStaff","Heating, hot-water transfer and heater/burner handling were performed by qualified lab staff; the learner only observes the approved setup."],
        ["teacherReviewed","A qualified Physics teacher reviewed the measurement plan, sample and cooling conditions; this checkbox is not a safety or method certification."]
      ] as const).map(([key,label])=><label key={key}><input type="checkbox" checked={checks[key]} onChange={event=>updateCheck(key,event.target.checked)}/>{label}</label>)}
      <p>These checks record declarations only. LabVerse cannot inspect equipment, confirm calibration, approve hot-water handling or validate the RBSE method.</p>
    </div>
    <div className="cooling-save-actions"><button type="button" disabled={!canTransfer} onClick={save}>Save cooling curve and raw readings to Observation Notebook</button>
      <small>Local browser storage only. All setup checks and complete raw observations are required.</small>
      {transferStatus&&<p role="status">{transferStatus}</p>}
      {result&&notesLength>1900&&<p role="alert">The Notebook evidence is too long. Shorten the thermometer range/reference field so all raw readings fit.</p>}
    </div>
  </section>;
}
