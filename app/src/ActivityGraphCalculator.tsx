import { useMemo, useState } from "react";
import {
  ACTIVITY_GRAPH_MAX_POINTS, ACTIVITY_GRAPH_MIN_POINTS,
  activityGraphTickValues, formatActivityGraphNumber, validateActivityGraph,
  type ActivityGraphAxisDraft, type ActivityGraphInput, type ActivityGraphRow
} from "./activityGraph";
import { createInstrumentTransfer, type InstrumentTransferHandler } from "./instrumentTransfer";

const SOURCE_NOTE = "RBSE Class XI Physics 2026-27 syllabus page 118 lists Activity A03 by title; it does not provide a data table, measurement uncertainties or graph scales. Method guidance is comparable NCERT Class XI Physics Laboratory Manual 2025-26 Activity 3, printed pp.132-136; this is not RBSE method approval. The learner-entered data source and device precision remain responsible for the supplied values.";

type Checks = { dataProvenance: boolean; devicePrecision: boolean; labelsAndScale: boolean };

function blankRow(id: number): ActivityGraphRow {
  return {id, x:"", deltaX:"", y:"", deltaY:""};
}

const blankAxis: ActivityGraphAxisDraft = {
  label:"", unit:"", minimum:"", maximum:"", majorStep:"", minorDivisions:"10"
};

function ActivityGraphPlot({input}: {input: ActivityGraphInput}) {
  const validation = useMemo(() => validateActivityGraph(input), [input]);
  if (!validation.ok || !validation.xAxis || !validation.yAxis) return null;

  const xAxis = validation.xAxis;
  const yAxis = validation.yAxis;
  const width = 820;
  const height = 540;
  const left = 88;
  const right = 28;
  const top = 36;
  const bottom = 76;
  const plotWidth = width - left - right;
  const plotHeight = height - top - bottom;
  const xPixel = (value: number) => left + ((value - xAxis.minimum) / (xAxis.maximum - xAxis.minimum)) * plotWidth;
  const yPixel = (value: number) => top + ((yAxis.maximum - value) / (yAxis.maximum - yAxis.minimum)) * plotHeight;
  const xMajor = activityGraphTickValues(xAxis);
  const yMajor = activityGraphTickValues(yAxis);
  const xMinor = Array.from({length:xAxis.majorIntervals * xAxis.minorDivisions + 1}, (_, index) =>
    xAxis.minimum + index * (xAxis.majorStep / xAxis.minorDivisions)
  );
  const yMinor = Array.from({length:yAxis.majorIntervals * yAxis.minorDivisions + 1}, (_, index) =>
    yAxis.minimum + index * (yAxis.majorStep / yAxis.minorDivisions)
  );

  return (
    <div className="ag-plot-wrap">
      <svg className="ag-plot" viewBox={`0 0 ${width} ${height}`} role="img"
        aria-label={`Graph of ${yAxis.label} against ${xAxis.label} with horizontal and vertical instrument uncertainty bars`}>
        {xMinor.map((value, index) => <line key={"xgrid-"+index} x1={xPixel(value)} x2={xPixel(value)} y1={top} y2={top+plotHeight} className={index % xAxis.minorDivisions === 0 ? "ag-grid-major" : "ag-grid-minor"} />)}
        {yMinor.map((value, index) => <line key={"ygrid-"+index} x1={left} x2={left+plotWidth} y1={yPixel(value)} y2={yPixel(value)} className={index % yAxis.minorDivisions === 0 ? "ag-grid-major" : "ag-grid-minor"} />)}
        <line x1={left} x2={left+plotWidth} y1={top+plotHeight} y2={top+plotHeight} className="ag-axis-line" />
        <line x1={left} x2={left} y1={top} y2={top+plotHeight} className="ag-axis-line" />
        {xMajor.map((value,index)=><text key={"xtick-"+index} x={xPixel(value)} y={top+plotHeight+22} className="ag-tick-label" textAnchor="middle">{formatActivityGraphNumber(value)}</text>)}
        {yMajor.map((value,index)=><text key={"ytick-"+index} x={left-12} y={yPixel(value)+4} className="ag-tick-label" textAnchor="end">{formatActivityGraphNumber(value)}</text>)}
        {validation.points.map((point,index)=>{
          const px=xPixel(point.x), py=yPixel(point.y);
          const x1=xPixel(point.x-point.deltaX), x2=xPixel(point.x+point.deltaX);
          const y1=yPixel(point.y+point.deltaY), y2=yPixel(point.y-point.deltaY);
          return <g key={point.id} className="ag-data-point">
            <line x1={x1} x2={x2} y1={py} y2={py} className="ag-error-bar" />
            <line x1={x1} x2={x1} y1={py-6} y2={py+6} className="ag-error-cap" />
            <line x1={x2} x2={x2} y1={py-6} y2={py+6} className="ag-error-cap" />
            <line x1={px} x2={px} y1={y1} y2={y2} className="ag-error-bar" />
            <line x1={px-6} x2={px+6} y1={y1} y2={y1} className="ag-error-cap" />
            <line x1={px-6} x2={px+6} y1={y2} y2={y2} className="ag-error-cap" />
            <circle cx={px} cy={py} r="4.5" className="ag-point-dot" />
            <title>{`Reading ${index+1}: (${formatActivityGraphNumber(point.x)}, ${formatActivityGraphNumber(point.y)}) with declared error bars ±${formatActivityGraphNumber(point.deltaX)} and ±${formatActivityGraphNumber(point.deltaY)}`}</title>
          </g>;
        })}
        <text x={left+plotWidth/2} y={height-19} className="ag-axis-title" textAnchor="middle">{xAxis.label} ({xAxis.unit})</text>
        <text x="22" y={top+plotHeight/2} className="ag-axis-title" textAnchor="middle"
          transform={`rotate(-90 22 ${top+plotHeight/2})`}>{yAxis.label} ({yAxis.unit})</text>
      </svg>
      <div className="ag-scale-summary">
        <span>x: {formatActivityGraphNumber(xAxis.majorStep)} {xAxis.unit} per major square · {xAxis.minorDivisions} minor divisions</span>
        <span>y: {formatActivityGraphNumber(yAxis.majorStep)} {yAxis.unit} per major square · {yAxis.minorDivisions} minor divisions</span>
      </div>
    </div>
  );
}

export default function ActivityGraphCalculator({onTransfer}: {onTransfer: InstrumentTransferHandler}) {
  const [title,setTitle]=useState("");
  const [dataSource,setDataSource]=useState("");
  const [xInstrument,setXInstrument]=useState("");
  const [xLeastCount,setXLeastCount]=useState("");
  const [yInstrument,setYInstrument]=useState("");
  const [yLeastCount,setYLeastCount]=useState("");
  const [xAxis,setXAxis]=useState<ActivityGraphAxisDraft>(blankAxis);
  const [yAxis,setYAxis]=useState<ActivityGraphAxisDraft>(blankAxis);
  const [rows,setRows]=useState<ActivityGraphRow[]>([blankRow(1),blankRow(2),blankRow(3)]);
  const [nextId,setNextId]=useState(4);
  const [checks,setChecks]=useState<Checks>({dataProvenance:false,devicePrecision:false,labelsAndScale:false});
  const [transferStatus,setTransferStatus]=useState("");

  const input: ActivityGraphInput = {title,dataSource,xInstrument,xLeastCount,yInstrument,yLeastCount,xAxis,yAxis,rows};
  const validation=useMemo(()=>validateActivityGraph(input),[input]);
  const ready=validation.ok && Object.values(checks).every(Boolean);

  const updateAxis=(axis:"x"|"y",field:keyof ActivityGraphAxisDraft,value:string)=>{
    (axis==="x"?setXAxis:setYAxis)(current=>({...current,[field]:value}));
    setTransferStatus("");
  };
  const updateRow=(id:number,field:keyof Omit<ActivityGraphRow,"id">,value:string)=>{
    setRows(current=>current.map(row=>row.id===id?{...row,[field]:value}:row));
    setTransferStatus("");
  };
  const updateCheck=(field:keyof Checks,value:boolean)=>setChecks(current=>({...current,[field]:value}));
  const addRow=()=>{
    if(rows.length>=ACTIVITY_GRAPH_MAX_POINTS)return;
    setRows(current=>[...current,blankRow(nextId)]);
    setNextId(current=>current+1);
  };
  const removeRow=(id:number)=>{
    if(rows.length<=ACTIVITY_GRAPH_MIN_POINTS)return;
    setRows(current=>current.filter(row=>row.id!==id));
    setTransferStatus("");
  };

  const save=()=>{
    if(!ready||!validation.xAxis||!validation.yAxis)return;
    const x=validation.xAxis,y=validation.yAxis;
    const precisionNotes=[
      "x instrument: "+xInstrument.trim()+"; declared least count="+formatActivityGraphNumber(Number(xLeastCount))+" "+x.unit+".",
      "y instrument: "+yInstrument.trim()+"; declared least count="+formatActivityGraphNumber(Number(yLeastCount))+" "+y.unit+".",
      "Each plotted Δx and Δy is learner-entered from the instrument/source; no half-least-count or statistical rule is silently assumed."
    ].join(" ");
    const rowsNote=validation.points.map((point,index)=>
      (index+1)+": x="+formatActivityGraphNumber(point.x)+" ± "+formatActivityGraphNumber(point.deltaX)+" "+x.unit+
      "; y="+formatActivityGraphNumber(point.y)+" ± "+formatActivityGraphNumber(point.deltaY)+" "+y.unit+"."
    ).join("\n");
    const scaleNotes=[
      "x range "+formatActivityGraphNumber(x.minimum)+" to "+formatActivityGraphNumber(x.maximum)+" "+x.unit+
      "; major step "+formatActivityGraphNumber(x.majorStep)+" "+x.unit+"; smallest grid division "+formatActivityGraphNumber(validation.xSmallestDivision??0)+" "+x.unit+".",
      "y range "+formatActivityGraphNumber(y.minimum)+" to "+formatActivityGraphNumber(y.maximum)+" "+y.unit+
      "; major step "+formatActivityGraphNumber(y.majorStep)+" "+y.unit+"; smallest grid division "+formatActivityGraphNumber(validation.ySmallestDivision??0)+" "+y.unit+".",
      validation.warnings.length? "Scale/precision warnings: "+validation.warnings.join(" "):"All declared error bars are at least one smallest grid division and fit inside the selected axes.",
      "The plot shows instrument-declared horizontal and vertical uncertainty bars. No statistical uncertainty, regression, slope, R-squared or automatic best-fit curve is calculated."
    ].join(" ");
    onTransfer(createInstrumentTransfer("activity-graph","RBSE-XI-PHY-ACT-A03",[
      {label:"Graph data source and instrument precision",value:title.trim(),unit:"graph",notes:SOURCE_NOTE+" Data source: "+dataSource.trim()+". "+precisionNotes},
      {label:"Raw x-y data with declared error intervals",value:validation.points.length+" data pairs",unit:"pairs",notes:rowsNote},
      {label:"Graph axes, units and scale",value:"x "+formatActivityGraphNumber(x.minimum)+"–"+formatActivityGraphNumber(x.maximum)+"; y "+formatActivityGraphNumber(y.minimum)+"–"+formatActivityGraphNumber(y.maximum),unit:"scale",notes:"Graph title: "+title.trim()+". x axis: "+x.label+" ("+x.unit+"). y axis: "+y.label+" ("+y.unit+"). "+scaleNotes}
    ]));
    setTransferStatus("Graph title, raw data, instrument precision and selected graph scales sent to the local Observation Notebook.");
  };

  return (
    <section className="activity-graph" aria-labelledby="activity-graph-heading">
      <style>{".activity-graph{display:grid;gap:14px;margin:16px 0;color:#38516b}.ag-heading{display:grid;gap:5px}.ag-kicker{font-size:8px;font-weight:900;letter-spacing:1px;color:#718398}.ag-heading h2{margin:0;color:#263f5b;font-size:18px}.ag-heading p,.ag-copy,.ag-muted{font-size:9px;line-height:1.6;color:#718398}.ag-note{padding:11px;border-left:3px solid #6f8eac;background:#f6f9fc;color:#526b85;font-size:9px;line-height:1.6}.ag-note-warning{border-left-color:#c28a3c;background:#fff8ea;color:#775b31}.ag-section{display:grid;gap:9px}.ag-section h3{font-size:12px;color:#304a64;margin:0}.ag-fields{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}.ag-field{display:grid;gap:5px;min-width:0;color:#536980;font-size:9px;font-weight:750}.ag-field input,.ag-field select{width:100%;min-width:0;border:1px solid #dce5ed;border-radius:7px;background:#fff;padding:9px;color:#293f56;font:inherit;font-size:10px}.ag-field small{font-size:8px;line-height:1.5;font-weight:400;color:#8090a1}.ag-table-wrap{overflow-x:auto}.ag-table{width:100%;border-collapse:collapse;min-width:650px;font-size:9px}.ag-table th,.ag-table td{border:1px solid #e2eaf0;padding:6px;text-align:left}.ag-table th{background:#f3f7fa;color:#596f85}.ag-table input{width:100%;min-width:74px;border:1px solid #dce5ed;border-radius:6px;padding:8px;color:#293f56;font:inherit;font-size:10px}.ag-row-actions{display:flex;gap:8px;flex-wrap:wrap}.ag-button{border:0;border-radius:8px;background:#355f83;color:#fff;padding:9px 12px;font-size:9px;font-weight:800;cursor:pointer}.ag-button:disabled{opacity:.45;cursor:not-allowed}.ag-button-secondary{background:#fff;color:#46627d;border:1px solid #dce5ed}.ag-plot-wrap{border:1px solid #e2eaf0;border-radius:10px;background:#fff;padding:8px;overflow:auto}.ag-plot{display:block;width:100%;min-width:580px;height:auto}.ag-grid-major{stroke:#c9d4df;stroke-width:1}.ag-grid-minor{stroke:#e9eef3;stroke-width:.65}.ag-axis-line{stroke:#314b66;stroke-width:1.8}.ag-tick-label{font-size:11px;fill:#62778c}.ag-axis-title{font-size:13px;font-weight:700;fill:#3e5871}.ag-error-bar,.ag-error-cap{stroke:#a85d37;stroke-width:2;stroke-linecap:round}.ag-point-dot{fill:#315f83;stroke:#fff;stroke-width:1.3}.ag-scale-summary{display:flex;gap:8px 18px;flex-wrap:wrap;padding:7px 9px;color:#677d91;font-size:8px}.ag-checks{display:grid;gap:8px}.ag-checks label{display:flex;gap:8px;align-items:flex-start;color:#5c7187;font-size:9px;line-height:1.5}.ag-checks input{margin-top:2px;flex:0 0 auto}.ag-errors,.ag-warnings{padding:10px;border-radius:8px;font-size:9px;line-height:1.6}.ag-errors{border:1px solid #edd7bd;background:#fff9f2;color:#855a32}.ag-warnings{border-left:3px solid #c28a3c;background:#fff8ea;color:#775b31}.ag-status{font-size:8px;color:#718398;line-height:1.5}.ag-actions{display:flex;gap:10px;align-items:center;flex-wrap:wrap}@media(max-width:720px){.ag-fields{grid-template-columns:1fr}}"} </style>
      <div className="ag-heading">
        <div className="ag-kicker">RBSE CLASS XI PHYSICS · ACTIVITY A03</div>
        <h2 id="activity-graph-heading">Plot Data with Suitable Scale and Error Bars</h2>
        <p>Plot a supplied measurement set using instrument-based uncertainty on both axes.</p>
      </div>

      <div className="ag-note">
        <strong>Source boundary:</strong> RBSE 2026–27 page 118 gives this activity title but no data table, instrument values or scale. Comparable guidance is NCERT 2025–26 Class XI Physics Laboratory Manual Activity 3, printed pages 132–136; it is not separate RBSE method approval.
      </div>
      <div className="ag-note ag-note-warning">
        Enter actual observations from your practical record or teacher-provided data. No practice readings are pre-filled. Enter each ± uncertainty exactly as supported by the instrument/source; this worksheet does not assume half a least-count or calculate statistical errors. It does not fit a curve, slope or regression automatically.
      </div>

      <section className="ag-section">
        <h3>1. Data set and measurement source</h3>
        <div className="ag-fields">
          <label className="ag-field">Graph title
            <input aria-label="Graph title" maxLength={100} value={title} onChange={event=>setTitle(event.target.value)} placeholder="Example: Time period against pendulum length" />
          </label>
          <label className="ag-field">Data source / practical record
            <input aria-label="Data source or practical record" maxLength={180} value={dataSource} onChange={event=>setDataSource(event.target.value)} placeholder="Record book, experiment ID or teacher data sheet" />
          </label>
          <label className="ag-field">x-axis measuring instrument
            <input aria-label="x-axis measuring instrument" maxLength={100} value={xInstrument} onChange={event=>setXInstrument(event.target.value)} placeholder="Instrument name" />
          </label>
          <label className="ag-field">x-axis instrument least count
            <input aria-label="x-axis instrument least count" type="number" min="0" step="any" value={xLeastCount} onChange={event=>setXLeastCount(event.target.value)} placeholder="Positive value in x-axis units" />
          </label>
          <label className="ag-field">y-axis measuring instrument
            <input aria-label="y-axis measuring instrument" maxLength={100} value={yInstrument} onChange={event=>setYInstrument(event.target.value)} placeholder="Instrument name" />
          </label>
          <label className="ag-field">y-axis instrument least count
            <input aria-label="y-axis instrument least count" type="number" min="0" step="any" value={yLeastCount} onChange={event=>setYLeastCount(event.target.value)} placeholder="Positive value in y-axis units" />
          </label>
        </div>
      </section>

      <section className="ag-section">
        <h3>2. Axis names, units and graph scales</h3>
        <div className="ag-fields">
          {(["x","y"] as const).map(axis=><div key={axis} className="ag-section">
            <strong>{axis.toUpperCase()} axis</strong>
            <div className="ag-fields">
              <label className="ag-field">Quantity name
                <input aria-label={axis+" axis quantity name"} maxLength={64} value={(axis==="x"?xAxis:yAxis).label} onChange={event=>updateAxis(axis,"label",event.target.value)} placeholder="Physical quantity" />
              </label>
              <label className="ag-field">Unit
                <input aria-label={axis+" axis unit"} maxLength={24} value={(axis==="x"?xAxis:yAxis).unit} onChange={event=>updateAxis(axis,"unit",event.target.value)} placeholder="Unit symbol" />
              </label>
              <label className="ag-field">Axis minimum
                <input aria-label={axis+" axis minimum"} type="number" step="any" value={(axis==="x"?xAxis:yAxis).minimum} onChange={event=>updateAxis(axis,"minimum",event.target.value)} />
              </label>
              <label className="ag-field">Axis maximum
                <input aria-label={axis+" axis maximum"} type="number" step="any" value={(axis==="x"?xAxis:yAxis).maximum} onChange={event=>updateAxis(axis,"maximum",event.target.value)} />
              </label>
              <label className="ag-field">Value per major square
                <input aria-label={axis+" axis major square value"} type="number" min="0" step="any" value={(axis==="x"?xAxis:yAxis).majorStep} onChange={event=>updateAxis(axis,"majorStep",event.target.value)} />
              </label>
              <label className="ag-field">Small divisions per major square
                <input aria-label={axis+" axis minor divisions"} type="number" min="2" max="10" step="1" value={(axis==="x"?xAxis:yAxis).minorDivisions} onChange={event=>updateAxis(axis,"minorDivisions",event.target.value)} />
              </label>
            </div>
          </div>)}
        </div>
        <p className="ag-muted">The origin need not be zero. Choose limits that use the graph area well, and choose a scale that can display the declared uncertainty.</p>
      </section>

      <section className="ag-section">
        <h3>3. Enter paired observations and their uncertainty</h3>
        <div className="ag-table-wrap">
          <table className="ag-table">
            <thead><tr><th>Reading</th><th>x value</th><th>± Δx</th><th>y value</th><th>± Δy</th><th>Action</th></tr></thead>
            <tbody>{rows.map((row,index)=><tr key={row.id}>
              <th scope="row">{index+1}</th>
              <td><input aria-label={`Reading ${index+1}: x value`} type="number" step="any" value={row.x} onChange={event=>updateRow(row.id,"x",event.target.value)} /></td>
              <td><input aria-label={`Reading ${index+1}: x uncertainty`} type="number" min="0" step="any" value={row.deltaX} onChange={event=>updateRow(row.id,"deltaX",event.target.value)} /></td>
              <td><input aria-label={`Reading ${index+1}: y value`} type="number" step="any" value={row.y} onChange={event=>updateRow(row.id,"y",event.target.value)} /></td>
              <td><input aria-label={`Reading ${index+1}: y uncertainty`} type="number" min="0" step="any" value={row.deltaY} onChange={event=>updateRow(row.id,"deltaY",event.target.value)} /></td>
              <td><button type="button" className="ag-button ag-button-secondary" disabled={rows.length<=ACTIVITY_GRAPH_MIN_POINTS} onClick={()=>removeRow(row.id)} aria-label={`Remove reading ${index+1}`}>Remove</button></td>
            </tr>)}</tbody>
          </table>
        </div>
        <div className="ag-row-actions">
          <button type="button" className="ag-button ag-button-secondary" disabled={rows.length>=ACTIVITY_GRAPH_MAX_POINTS} onClick={addRow}>Add reading</button>
          <span className="ag-status">{rows.length} / {ACTIVITY_GRAPH_MAX_POINTS} paired readings · minimum {ACTIVITY_GRAPH_MIN_POINTS}</span>
        </div>
      </section>

      {validation.errors.length>0 && <div className="ag-errors" role="alert"><strong>Graph needs correction</strong><ul>{validation.errors.map((error,index)=><li key={index}>{error}</li>)}</ul></div>}
      {validation.ok && validation.warnings.length>0 && <div className="ag-warnings" role="status"><strong>Scale / precision review</strong><ul>{validation.warnings.map((warning,index)=><li key={index}>{warning}</li>)}</ul></div>}
      {validation.ok && validation.warnings.length===0 && <p className="ag-status" role="status">All error bars fit the selected axes and are at least one smallest graph division.</p>}

      <section className="ag-section">
        <h3>4. Graph preview</h3>
        {validation.ok ? <ActivityGraphPlot input={input} /> : <p className="ag-muted">Enter a complete data set and both axis scales to display the graph.</p>}
        <div className="ag-note">Brown horizontal and vertical bars show the declared ±Δx and ±Δy measurement intervals. The points remain the supplied central values. A curve is not auto-fitted; interpret or draw a curve through the uncertainty regions as instructed by the teacher/manual.</div>
      </section>

      <section className="ag-section">
        <h3>Before saving the graph record</h3>
        <div className="ag-checks">
          <label><input type="checkbox" checked={checks.dataProvenance} onChange={event=>updateCheck("dataProvenance",event.target.checked)} />The data set is copied from a real practical record or a teacher-provided source; it is not represented as measured by this app.</label>
          <label><input type="checkbox" checked={checks.devicePrecision} onChange={event=>updateCheck("devicePrecision",event.target.checked)} />I checked both instrument names, their least counts and the source of every ± uncertainty.</label>
          <label><input type="checkbox" checked={checks.labelsAndScale} onChange={event=>updateCheck("labelsAndScale",event.target.checked)} />I checked quantity names, units, axis limits and selected graph scales.</label>
        </div>
      </section>

      <div className="ag-actions">
        <button type="button" className="ag-button" disabled={!ready} onClick={save}>Save graph and raw data to Observation Notebook</button>
        <span className="ag-status">{transferStatus || (!ready ? "Complete both axes, instrument precision, at least two paired readings and all three confirmations before saving." : "Ready to save the learner-entered data and graph scale.")}</span>
      </div>
    </section>
  );
}
