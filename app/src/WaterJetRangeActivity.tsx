import { useMemo, useState } from "react";
import { createInstrumentTransfer, type InstrumentTransferHandler } from "./instrumentTransfer";
import {
  WATER_JET_MAX_READINGS, WATER_JET_MIN_READINGS,
  formatWaterJetRangeNumber, validateWaterJetRange,
  type WaterJetRangeDraft, type WaterJetRangeInput
} from "./waterJetRange";

const SOURCE_NOTE = "RBSE Class XI Physics 2026-27 syllabus page 118 lists Activity A05 by title only; it does not specify the detailed method, pressure head, nozzle dimensions or landing-height arrangement. Comparable method guidance is NCERT Class XI Physics Laboratory Manual 2025-26 Activity 5: vary the projection angle, keep water pressure steady, and measure horizontal range to the centre of the impact area. Its suggested 15° steps from 15° to 75° are optional comparison guidance, not an RBSE requirement or approval. Source: https://ncert.nic.in/pdf/publication/sciencelaboratorymanuals/classXI/physics/kelm108.pdf.";

type SetupChecks = {
  pressureStable: boolean;
  noLeakThinJet: boolean;
  sameLevel: boolean;
  angleMeasured: boolean;
  centreMethod: boolean;
};

function blankReading(id: number, angleDegrees = ""): WaterJetRangeDraft {
  return {id, angleDegrees, rangeCm:"", centreConfirmed:false};
}

function WaterJetPlot({readings}: {readings: Array<{id:number; angleDegrees:number; rangeCm:number}>}) {
  const width = 820;
  const height = 470;
  const left = 78;
  const right = 32;
  const top = 34;
  const bottom = 72;
  const plotWidth = width - left - right;
  const plotHeight = height - top - bottom;
  const maxRange = Math.max(...readings.map(reading => reading.rangeCm));
  const yMaximum = maxRange > 0 ? maxRange * 1.2 : 1;
  const xPixel = (angle:number) => left + angle / 90 * plotWidth;
  const yPixel = (range:number) => top + (1 - range / yMaximum) * plotHeight;

  return (
    <div className="wj-plot-wrap">
      <svg className="wj-plot" viewBox={\`0 0 \${width} \${height}\`} role="img" aria-label="Scatter graph of measured horizontal water-jet range against projection angle">
        {Array.from({length:5},(_,index)=>{
          const value = yMaximum * index / 4;
          const y = yPixel(value);
          return <g key={"y-"+index}>
            <line x1={left} x2={left+plotWidth} y1={y} y2={y} className="wj-grid"/>
            <text x={left-12} y={y+4} textAnchor="end" className="wj-tick">{formatWaterJetRangeNumber(value)}</text>
          </g>;
        })}
        {Array.from({length:7},(_,index)=>{
          const value = index * 15;
          const x = xPixel(value);
          return <g key={"x-"+index}>
            <line x1={x} x2={x} y1={top} y2={top+plotHeight} className="wj-grid"/>
            <text x={x} y={top+plotHeight+22} textAnchor="middle" className="wj-tick">{value}°</text>
          </g>;
        })}
        <line x1={left} x2={left+plotWidth} y1={top+plotHeight} y2={top+plotHeight} className="wj-axis"/>
        <line x1={left} x2={left} y1={top} y2={top+plotHeight} className="wj-axis"/>
        {readings.map((reading,index)=>{
          const x=xPixel(reading.angleDegrees), y=yPixel(reading.rangeCm);
          return <g key={reading.id} className="wj-point">
            <circle cx={x} cy={y} r="6"/>
            <title>{\`Observation \${index+1}: \${formatWaterJetRangeNumber(reading.angleDegrees)} degrees, \${formatWaterJetRangeNumber(reading.rangeCm)} cm\`}</title>
          </g>;
        })}
        <text x={left+plotWidth/2} y={height-18} textAnchor="middle" className="wj-axis-title">Projection angle (degrees)</text>
        <text x="22" y={top+plotHeight/2} textAnchor="middle" className="wj-axis-title"
          transform={\`rotate(-90 22 \${top+plotHeight/2})\`}>Measured horizontal range (cm)</text>
      </svg>
      <p className="wj-caption">Measured points only. No interpolated curve, fitted equation, launch speed or ideal-model prediction is generated.</p>
    </div>
  );
}

export default function WaterJetRangeActivity({onTransfer}: {onTransfer: InstrumentTransferHandler}) {
  const [dataSource,setDataSource]=useState("");
  const [pipeNozzle,setPipeNozzle]=useState("");
  const [waterSource,setWaterSource]=useState("");
  const [pressureControl,setPressureControl]=useState("");
  const [rangeInstrument,setRangeInstrument]=useState("");
  const [rangeLeastCountCm,setRangeLeastCountCm]=useState("");
  const [rows,setRows]=useState<WaterJetRangeDraft[]>([
    blankReading(1,"15"),blankReading(2,"30"),blankReading(3,"45"),
    blankReading(4,"60"),blankReading(5,"75")
  ]);
  const [nextId,setNextId]=useState(6);
  const [checks,setChecks]=useState<SetupChecks>({
    pressureStable:false,noLeakThinJet:false,sameLevel:false,angleMeasured:false,centreMethod:false
  });
  const [transferStatus,setTransferStatus]=useState("");

  const input:WaterJetRangeInput={dataSource,pipeNozzle,waterSource,pressureControl,rangeInstrument,rangeLeastCountCm,rows};
  const validation=useMemo(()=>validateWaterJetRange(input),[input]);
  const ready=validation.ok && Object.values(checks).every(Boolean);

  const updateRow=(id:number,field:keyof Omit<WaterJetRangeDraft,"id">,value:string|boolean)=>{
    setRows(current=>current.map(row=>row.id===id?{...row,[field]:value}:row));
    setTransferStatus("");
  };
  const updateCheck=(field:keyof SetupChecks,value:boolean)=>setChecks(current=>({...current,[field]:value}));
  const addRow=()=>{
    if(rows.length>=WATER_JET_MAX_READINGS)return;
    setRows(current=>[...current,blankReading(nextId)]);
    setNextId(current=>current+1);
    setTransferStatus("");
  };
  const removeRow=(id:number)=>{
    if(rows.length<=WATER_JET_MIN_READINGS)return;
    setRows(current=>current.filter(row=>row.id!==id));
    setTransferStatus("");
  };

  const save=()=>{
    if(!ready||!validation.maxObserved||!validation.rangeLeastCountCm)return;
    const rowsNote=validation.readings.map((reading,index)=>
      (index+1)+": angle="+formatWaterJetRangeNumber(reading.angleDegrees)+"°; measured horizontal range="+
      formatWaterJetRangeNumber(reading.rangeCm)+" cm; impact-centre confirmation recorded."
    ).join("\n");
    const summaryNote="Largest measured range among the entered angles was "+
      formatWaterJetRangeNumber(validation.maxObserved.rangeCm)+" cm at "+
      formatWaterJetRangeNumber(validation.maxObserved.angleDegrees)+"°. This is only the maximum of the supplied observations, not a claim of the continuous physical optimum.";
    const setupNote="Pipe/nozzle: "+pipeNozzle.trim()+". Water source: "+waterSource.trim()+
      ". Pressure-control observation: "+pressureControl.trim()+". Range instrument: "+rangeInstrument.trim()+
      "; declared least count="+formatWaterJetRangeNumber(validation.rangeLeastCountCm)+" cm. "+
      "The worksheet records student-entered observations; it does not sense pressure, angle, impact position or water motion.";
    onTransfer(createInstrumentTransfer("water-jet-range","RBSE-XI-PHY-ACT-A05",[
      {label:"Water-jet range summary",value:formatWaterJetRangeNumber(validation.maxObserved.rangeCm),unit:"cm",notes:SOURCE_NOTE+" "+summaryNote},
      {label:"Projection angles and measured ranges",value:validation.readings.length+" observations",unit:"readings",notes:rowsNote},
      {label:"Apparatus, pressure and measurement conditions",value:waterSource.trim(),unit:"setup",notes:setupNote+" Data source: "+dataSource.trim()+". Conditions confirmed: steady pressure/no leakage/thin jet="+checks.pressureStable+"/"+checks.noLeakThinJet+"; same launch and landing level="+checks.sameLevel+"; angles checked="+checks.angleMeasured+"; range to impact centre="+checks.centreMethod+". No candidate item or method approval is implied."}
    ]));
    setTransferStatus("Measured angle-range observations, setup notes and source boundary sent to the local Observation Notebook.");
  };

  return (
    <section className="water-jet-range" aria-labelledby="water-jet-range-heading">
      <style>{".water-jet-range{display:grid;gap:14px;margin:16px 0;color:#38516b}.wj-heading{display:grid;gap:5px}.wj-heading h2{margin:0;color:#263f5b;font-size:18px}.wj-heading p,.wj-copy,.wj-muted{font-size:9px;line-height:1.6;color:#718398}.wj-kicker{font-size:8px;font-weight:900;letter-spacing:1px;color:#718398}.wj-note{padding:11px;border-left:3px solid #6f8eac;background:#f6f9fc;color:#526b85;font-size:9px;line-height:1.6}.wj-warning{border-left-color:#c28a3c;background:#fff8ea;color:#775b31}.wj-section{display:grid;gap:9px}.wj-section h3{font-size:12px;color:#304a64;margin:0}.wj-fields{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}.wj-field{display:grid;gap:5px;min-width:0;color:#536980;font-size:9px;font-weight:750}.wj-field input{width:100%;min-width:0;border:1px solid #dce5ed;border-radius:7px;background:#fff;padding:9px;color:#293f56;font:inherit;font-size:10px}.wj-table-wrap{overflow-x:auto}.wj-table{width:100%;border-collapse:collapse;min-width:520px;font-size:9px}.wj-table th,.wj-table td{border:1px solid #e2eaf0;padding:7px;text-align:left}.wj-table th{background:#f3f7fa;color:#596f85}.wj-table input[type=number]{width:100%;min-width:80px;border:1px solid #dce5ed;border-radius:6px;padding:8px;color:#293f56;font:inherit;font-size:10px}.wj-checks{display:grid;gap:8px}.wj-checks label{display:flex;gap:8px;align-items:flex-start;color:#5c7187;font-size:9px;line-height:1.5}.wj-checks input{margin-top:2px;flex:0 0 auto}.wj-actions{display:flex;gap:10px;align-items:center;flex-wrap:wrap}.wj-button{border:0;border-radius:8px;background:#355f83;color:#fff;padding:9px 12px;font-size:9px;font-weight:800;cursor:pointer}.wj-button:disabled{opacity:.45;cursor:not-allowed}.wj-secondary{background:#fff;color:#46627d;border:1px solid #dce5ed}.wj-errors,.wj-result{padding:10px;border-radius:8px;font-size:9px;line-height:1.6}.wj-errors{border:1px solid #edd7bd;background:#fff9f2;color:#855a32}.wj-result{border-left:3px solid #477f69;background:#f3faf6;color:#426957}.wj-status{font-size:8px;color:#718398;line-height:1.5}.wj-plot-wrap{border:1px solid #e2eaf0;border-radius:10px;background:#fff;padding:8px;overflow:auto}.wj-plot{display:block;width:100%;min-width:560px;height:auto}.wj-grid{stroke:#e0e8ef;stroke-width:1}.wj-axis{stroke:#314b66;stroke-width:1.8}.wj-tick{font-size:11px;fill:#62778c}.wj-axis-title{font-size:13px;font-weight:700;fill:#3e5871}.wj-point circle{fill:#315f83;stroke:#fff;stroke-width:1.3}.wj-caption{margin:6px 2px;color:#718398;font-size:8px;line-height:1.5}@media(max-width:720px){.wj-fields{grid-template-columns:1fr}}"} </style>
      <div className="wj-heading">
        <div className="wj-kicker">RBSE CLASS XI PHYSICS · ACTIVITY A05</div>
        <h2 id="water-jet-range-heading">Study Water-Jet Range Against Projection Angle</h2>
        <p>Enter the horizontal ranges you actually measured at different projection angles and inspect the resulting scatter graph.</p>
      </div>
      <div className="wj-note">
        <strong>Source boundary:</strong> RBSE 2026–27 page 118 lists the activity title only. Comparable NCERT 2025–26 Activity 5 describes a variable-angle water jet with steady pressure and range measured to the centre of the impact area. Its 15°, 30°, 45°, 60° and 75° sequence is a suggested template only—not an RBSE-prescribed method, approved apparatus or confirmed school-stock list.
      </div>
      <div className="wj-note wj-warning">
        No water readings are pre-filled. This worksheet does not create a live jet, measure water pressure or infer launch speed. Use only data from an appropriately supervised practical record or teacher-provided source. Do not heat, pressurise or modify equipment using this worksheet.
      </div>

      <section className="wj-section">
        <h3>1. Record the actual apparatus and data source</h3>
        <div className="wj-fields">
          <label className="wj-field">Practical record / data source
            <input aria-label="Water-jet data source" maxLength={180} value={dataSource} onChange={event=>setDataSource(event.target.value)} placeholder="Record book, activity ID or teacher data" />
          </label>
          <label className="wj-field">Pipe and nozzle actually used
            <input aria-label="Water-jet pipe and nozzle" maxLength={140} value={pipeNozzle} onChange={event=>setPipeNozzle(event.target.value)} placeholder="Describe actual pipe/nozzle; do not guess dimensions" />
          </label>
          <label className="wj-field">Water source
            <input aria-label="Water-jet water source" maxLength={100} value={waterSource} onChange={event=>setWaterSource(event.target.value)} placeholder="Record actual source, e.g. tap or tank" />
          </label>
          <label className="wj-field">How was pressure kept steady?
            <input aria-label="Water-jet pressure control" maxLength={180} value={pressureControl} onChange={event=>setPressureControl(event.target.value)} placeholder="Record observed control or pressure variation" />
          </label>
          <label className="wj-field">Horizontal range measuring instrument
            <input aria-label="Water-jet range instrument" maxLength={100} value={rangeInstrument} onChange={event=>setRangeInstrument(event.target.value)} placeholder="Actual tape / scale used" />
          </label>
          <label className="wj-field">Instrument least count (cm)
            <input aria-label="Water-jet range least count" type="number" min="0" step="any" value={rangeLeastCountCm} onChange={event=>setRangeLeastCountCm(event.target.value)} placeholder="Measured least count in cm" />
          </label>
        </div>
      </section>

      <section className="wj-section">
        <h3>2. Enter measured angle and horizontal range</h3>
        <p className="wj-muted">The initial 15°–75° values are editable comparison angles from the NCERT activity. Enter the angles actually used in the practical. Measure the horizontal distance from the nozzle-origin reference to the centre of the impact area.</p>
        <div className="wj-table-wrap">
          <table className="wj-table">
            <thead><tr><th>Reading</th><th>Projection angle (°)</th><th>Horizontal range (cm)</th><th>Impact centre checked</th><th>Action</th></tr></thead>
            <tbody>{rows.map((row,index)=><tr key={row.id}>
              <th scope="row">{index+1}</th>
              <td><input aria-label={\`Water-jet angle degrees \${index+1}\`} type="number" min="0.1" max="89.9" step="any" value={row.angleDegrees} onChange={event=>updateRow(row.id,"angleDegrees",event.target.value)} /></td>
              <td><input aria-label={\`Water-jet horizontal range cm \${index+1}\`} type="number" min="0" step="any" value={row.rangeCm} onChange={event=>updateRow(row.id,"rangeCm",event.target.value)} /></td>
              <td><input aria-label={\`Water-jet impact centre confirmed \${index+1}\`} type="checkbox" checked={row.centreConfirmed} onChange={event=>updateRow(row.id,"centreConfirmed",event.target.checked)} /></td>
              <td><button type="button" className="wj-button wj-secondary" aria-label={\`Remove water-jet reading \${index+1}\`} disabled={rows.length<=WATER_JET_MIN_READINGS} onClick={()=>removeRow(row.id)}>Remove</button></td>
            </tr>)}</tbody>
          </table>
        </div>
        <div className="wj-actions">
          <button type="button" className="wj-button wj-secondary" disabled={rows.length>=WATER_JET_MAX_READINGS} onClick={addRow}>Add angle reading</button>
          <span className="wj-status">{rows.length} / {WATER_JET_MAX_READINGS} readings · minimum {WATER_JET_MIN_READINGS}</span>
        </div>
      </section>

      {validation.errors.length>0 && <div className="wj-errors" role="alert"><strong>Check the observation record</strong><ul>{validation.errors.map((error,index)=><li key={index}>{error}</li>)}</ul></div>}
      {validation.ok && validation.maxObserved && <div className="wj-result" role="status">
        Largest range among the entered observations: <strong>{formatWaterJetRangeNumber(validation.maxObserved.rangeCm)} cm</strong> at <strong>{formatWaterJetRangeNumber(validation.maxObserved.angleDegrees)}°</strong>. This is the largest recorded point only; it does not establish the continuous optimum.
      </div>}

      <section className="wj-section">
        <h3>3. Measured range-versus-angle graph</h3>
        {validation.ok ? <WaterJetPlot readings={validation.readings} /> : <p className="wj-muted">Enter at least two valid measured angle-range pairs to display the graph.</p>}
      </section>

      <section className="wj-section">
        <h3>4. Confirm the observed setup before saving</h3>
        <div className="wj-checks">
          <label><input type="checkbox" checked={checks.pressureStable} onChange={event=>updateCheck("pressureStable",event.target.checked)} />I recorded how the water pressure was kept steady or noted its variation.</label>
          <label><input type="checkbox" checked={checks.noLeakThinJet} onChange={event=>updateCheck("noLeakThinJet",event.target.checked)} />I checked for leaks and recorded that the jet/nozzle condition was suitable for observing the stream.</label>
          <label><input type="checkbox" checked={checks.sameLevel} onChange={event=>updateCheck("sameLevel",event.target.checked)} />The launch reference and landing plane were at the same measured height for this comparison.</label>
          <label><input type="checkbox" checked={checks.angleMeasured} onChange={event=>updateCheck("angleMeasured",event.target.checked)} />I checked the actual projection angle and the angle scale/protractor used.</label>
          <label><input type="checkbox" checked={checks.centreMethod} onChange={event=>updateCheck("centreMethod",event.target.checked)} />Each range was measured to the centre of the impact area, not its outer edge.</label>
        </div>
      </section>

      <div className="wj-actions">
        <button type="button" className="wj-button" disabled={!ready} onClick={save}>Save water-jet observations to Notebook</button>
        <span className="wj-status">{transferStatus || (!ready ? "Complete the data, instrument, setup and source checks before saving." : "Ready to save the measured observations and source notes locally.")}</span>
      </div>
    </section>
  );
}
