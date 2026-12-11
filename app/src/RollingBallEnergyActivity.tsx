import { useMemo, useState } from "react";
import { createInstrumentTransfer, type InstrumentTransferHandler } from "./instrumentTransfer";
import {
  formatRollingBallEnergyNumber,
  ROLLING_BALL_MAX_SETTINGS,
  validateRollingBallEnergy,
  type RollingBallEnergyInput,
  type RollingBallEnergySettingDraft
} from "./rollingBallEnergy";

const SOURCE_NOTE = "RBSE Class XI 2026–27 syllabus page 118 lists the ACT-A06 title but does not provide the detailed procedure. Comparable guidance only: NCERT Class XI Physics Laboratory Manual 2025–26, Activity 6, printed pages 144–147, describes a ball rolling on a double-inclined track and comparing its release height with the highest return height. This is not RBSE method approval. Source: https://ncert.nic.in/pdf/publication/sciencelaboratorymanuals/classXI/physics/kelm109.pdf.";

type SetupChecks = {
  sameDatum: boolean;
  levelSurface: boolean;
  stableTrack: boolean;
  cleanTrackBall: boolean;
  turningPoint: boolean;
};

function blankSetting(id: number): RollingBallEnergySettingDraft {
  return {
    id, releaseMark: "", oppositeSlopeCondition: "", initialHeightCm: "",
    returnHeight1Cm: "", returnHeight2Cm: "", returnHeight3Cm: ""
  };
}

function RollingBallHeightPlot({readings}: {
  readings: Array<{id:number; releaseMark:string; initialHeightCm:number; meanReturnHeightCm:number}>
}) {
  const width = 760;
  const height = 430;
  const left = 78;
  const right = 34;
  const top = 28;
  const bottom = 72;
  const plotWidth = width - left - right;
  const plotHeight = height - top - bottom;
  const maximum = Math.max(1, ...readings.flatMap(row => [row.initialHeightCm, row.meanReturnHeightCm])) * 1.12;
  const xPixel = (value:number) => left + value / maximum * plotWidth;
  const yPixel = (value:number) => top + (1 - value / maximum) * plotHeight;

  return (
    <div className="rbe-plot-wrap">
      <svg className="rbe-plot" viewBox={"0 0 " + width + " " + height} role="img"
        aria-label="Graph of measured release height against mean maximum return height">
        {Array.from({length:5},(_,index)=>{
          const value = maximum * index / 4;
          const x = xPixel(value);
          const y = yPixel(value);
          return <g key={"grid-" + index}>
            <line x1={x} x2={x} y1={top} y2={top+plotHeight} className="rbe-grid"/>
            <line x1={left} x2={left+plotWidth} y1={y} y2={y} className="rbe-grid"/>
            <text x={x} y={top+plotHeight+22} textAnchor="middle" className="rbe-tick">{formatRollingBallEnergyNumber(value)}</text>
            <text x={left-12} y={y+4} textAnchor="end" className="rbe-tick">{formatRollingBallEnergyNumber(value)}</text>
          </g>;
        })}
        <line x1={left} x2={left+plotWidth} y1={top+plotHeight} y2={top+plotHeight} className="rbe-axis"/>
        <line x1={left} x2={left} y1={top} y2={top+plotHeight} className="rbe-axis"/>
        <line x1={xPixel(0)} y1={yPixel(0)} x2={xPixel(maximum)} y2={yPixel(maximum)} className="rbe-equality"/>
        {readings.map((reading,index)=>{
          const x = xPixel(reading.initialHeightCm);
          const y = yPixel(reading.meanReturnHeightCm);
          return <g key={reading.id} className="rbe-point">
            <circle cx={x} cy={y} r="6"/>
            <text x={x+9} y={y-9} className="rbe-point-label">S{index+1}</text>
            <title>{"Setting " + (index+1) + ": release " + formatRollingBallEnergyNumber(reading.initialHeightCm) +
              " cm, mean return " + formatRollingBallEnergyNumber(reading.meanReturnHeightCm) + " cm"}</title>
          </g>;
        })}
        <text x={left+plotWidth/2} y={height-18} textAnchor="middle" className="rbe-axis-title">Release height (cm)</text>
        <text x="22" y={top+plotHeight/2} textAnchor="middle" className="rbe-axis-title"
          transform={"rotate(-90 22 " + (top+plotHeight/2) + ")"}>Mean maximum return height (cm)</text>
      </svg>
      <p className="rbe-caption">Measured settings only. The diagonal is the equal-height reference, not a fitted or predicted result.</p>
    </div>
  );
}

export default function RollingBallEnergyActivity({onTransfer}: {onTransfer: InstrumentTransferHandler}) {
  const [dataSource,setDataSource] = useState("");
  const [trackDescription,setTrackDescription] = useState("");
  const [ballDescription,setBallDescription] = useState("");
  const [heightInstrument,setHeightInstrument] = useState("");
  const [heightLeastCountCm,setHeightLeastCountCm] = useState("");
  const [settings,setSettings] = useState<RollingBallEnergySettingDraft[]>([blankSetting(1)]);
  const [nextId,setNextId] = useState(2);
  const [checks,setChecks] = useState<SetupChecks>({
    sameDatum:false, levelSurface:false, stableTrack:false, cleanTrackBall:false, turningPoint:false
  });
  const [transferStatus,setTransferStatus] = useState("");

  const input: RollingBallEnergyInput = {
    dataSource, trackDescription, ballDescription, heightInstrument, heightLeastCountCm, settings
  };
  const validation = useMemo(
    () => validateRollingBallEnergy(input),
    [dataSource, trackDescription, ballDescription, heightInstrument, heightLeastCountCm, settings]
  );
  const ready = validation.ok && Object.values(checks).every(Boolean);

  const updateSetting = (
    id:number,
    field:keyof Omit<RollingBallEnergySettingDraft,"id">,
    value:string
  ) => {
    setSettings(current => current.map(setting => setting.id === id ? {...setting,[field]:value} : setting));
    setTransferStatus("");
  };
  const updateCheck = (field:keyof SetupChecks,value:boolean) => setChecks(current => ({...current,[field]:value}));
  const addSetting = () => {
    if (settings.length >= ROLLING_BALL_MAX_SETTINGS) return;
    setSettings(current => [...current,blankSetting(nextId)]);
    setNextId(current => current+1);
    setTransferStatus("");
  };
  const removeSetting = (id:number) => {
    if (settings.length <= 1) return;
    setSettings(current => current.filter(setting => setting.id !== id));
    setTransferStatus("");
  };

  const save = () => {
    if (!ready || !validation.heightLeastCountCm) return;
    const summary = validation.readings.map((reading,index) =>
      "Setting " + (index+1) + " (" + reading.releaseMark + "): release height=" +
      formatRollingBallEnergyNumber(reading.initialHeightCm) + " cm; mean maximum return height=" +
      formatRollingBallEnergyNumber(reading.meanReturnHeightCm) + " cm; endpoint height difference (release - return mean)=" +
      formatRollingBallEnergyNumber(reading.heightDeficitCm) + " cm; endpoint GPE height-ratio proxy=" +
      formatRollingBallEnergyNumber(reading.endpointHeightRatioPercent) + "%."
    ).join("\n");
    const rawReadings = validation.readings.map((reading,index) =>
      "Setting " + (index+1) + "; release mark=" + reading.releaseMark +
      "; opposite-arm condition=" + reading.oppositeSlopeCondition +
      "; initial height=" + formatRollingBallEnergyNumber(reading.initialHeightCm) +
      " cm; return repeats=" + reading.returnHeightsCm.map(formatRollingBallEnergyNumber).join(", ") +
      " cm; mean=" + formatRollingBallEnergyNumber(reading.meanReturnHeightCm) + " cm."
    ).join("\n");
    const setupNotes = "Track actually used: " + trackDescription.trim() +
      ". Ball actually used: " + ballDescription.trim() +
      ". Height instrument: " + heightInstrument.trim() +
      "; declared least count=" + formatRollingBallEnergyNumber(validation.heightLeastCountCm) +
      " cm. Data source: " + dataSource.trim() +
      ". Setup checks: same datum=" + checks.sameDatum +
      "; level surface=" + checks.levelSurface +
      "; stable track=" + checks.stableTrack +
      "; clean/dry track and ball=" + checks.cleanTrackBall +
      "; return turning point observed=" + checks.turningPoint +
      ". " + SOURCE_NOTE +
      " This worksheet is not a construction or safety approval. No candidate inventory item, procurement/stock, calibration or RBSE method approval is implied."

    onTransfer(createInstrumentTransfer("rolling-ball-energy","RBSE-XI-PHY-ACT-A06",[
      {
        label:"ACT-A06 endpoint height comparison",
        value:validation.readings.length + " settings",
        unit:"settings",
        notes:summary + "\n\nThe ratio is mean return height / release height × 100. For the same ball measured at rest at both endpoints, it is only a gravitational-potential-energy ratio proxy; it is not a total-energy or joule measurement. " + SOURCE_NOTE
      },
      {
        label:"ACT-A06 repeated height observations",
        value:validation.readings.length + " configurations",
        unit:"rows",
        notes:rawReadings + "\nThree learner-entered return-height repeats are retained for each setting. No readings are generated by LabVerse."
      },
      {
        label:"ACT-A06 apparatus, measurement and provenance",
        value:trackDescription.trim().slice(0,120),
        unit:"setup",
        notes:setupNotes
      }
    ]));
    setTransferStatus("Measured height observations, endpoint calculations and source notes sent to the local Observation Notebook.");
  };

  return (
    <section className="rolling-ball-energy" aria-labelledby="rolling-ball-energy-heading">
      <style>{".rolling-ball-energy{display:grid;gap:14px;margin:16px 0;color:#38516b}.rbe-heading{display:grid;gap:5px}.rbe-heading h2{margin:0;color:#263f5b;font-size:18px}.rbe-heading p,.rbe-copy,.rbe-muted{font-size:9px;line-height:1.6;color:#718398}.rbe-kicker{font-size:8px;font-weight:900;letter-spacing:1px;color:#718398}.rbe-note{padding:11px;border-left:3px solid #6f8eac;background:#f6f9fc;color:#526b85;font-size:9px;line-height:1.6}.rbe-warning{border-left-color:#c28a3c;background:#fff8ea;color:#775b31}.rbe-section{display:grid;gap:9px}.rbe-section h3{font-size:12px;color:#304a64;margin:0}.rbe-fields{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}.rbe-field{display:grid;gap:5px;min-width:0;color:#536980;font-size:9px;font-weight:750}.rbe-field input{width:100%;min-width:0;border:1px solid #dce5ed;border-radius:7px;background:#fff;padding:9px;color:#293f56;font:inherit;font-size:10px}.rbe-setting{display:grid;gap:10px;padding:12px;border:1px solid #e2eaf0;border-radius:10px;background:#fff}.rbe-setting-head{display:flex;justify-content:space-between;align-items:center;gap:10px;color:#344e68;font-size:10px;font-weight:800}.rbe-return-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px}.rbe-checks{display:grid;gap:8px}.rbe-checks label{display:flex;gap:8px;align-items:flex-start;color:#5c7187;font-size:9px;line-height:1.5}.rbe-checks input{margin-top:2px;flex:0 0 auto}.rbe-actions{display:flex;gap:10px;align-items:center;flex-wrap:wrap}.rbe-button{border:0;border-radius:8px;background:#355f83;color:#fff;padding:9px 12px;font-size:9px;font-weight:800;cursor:pointer}.rbe-button:disabled{opacity:.45;cursor:not-allowed}.rbe-secondary{background:#fff;color:#46627d;border:1px solid #dce5ed}.rbe-errors,.rbe-result{padding:10px;border-radius:8px;font-size:9px;line-height:1.6}.rbe-errors{border:1px solid #edd7bd;background:#fff9f2;color:#855a32}.rbe-result{border-left:3px solid #477f69;background:#f3faf6;color:#426957}.rbe-status{font-size:8px;color:#718398;line-height:1.5}.rbe-plot-wrap{border:1px solid #e2eaf0;border-radius:10px;background:#fff;padding:8px;overflow:auto}.rbe-plot{display:block;width:100%;min-width:520px;height:auto}.rbe-grid{stroke:#e0e8ef;stroke-width:1}.rbe-axis{stroke:#314b66;stroke-width:1.8}.rbe-equality{stroke:#b38447;stroke-width:2;stroke-dasharray:7 5}.rbe-tick{font-size:11px;fill:#62778c}.rbe-axis-title{font-size:13px;font-weight:700;fill:#3e5871}.rbe-point circle{fill:#315f83;stroke:#fff;stroke-width:1.3}.rbe-point-label{font-size:10px;fill:#315f83;font-weight:800}.rbe-caption{margin:6px 2px;color:#718398;font-size:8px;line-height:1.5}@media(max-width:720px){.rbe-fields{grid-template-columns:1fr}.rbe-return-grid{grid-template-columns:1fr}}"} </style>
      <div className="rbe-heading">
        <div className="rbe-kicker">RBSE CLASS XI PHYSICS · ACTIVITY A06</div>
        <h2 id="rolling-ball-energy-heading">Study Energy Conservation of a Ball on a Double-Inclined Plane</h2>
        <p>Enter release heights and repeated maximum return-height observations from the setup or source record you actually used.</p>
      </div>
      <div className="rbe-note">
        <strong>Source boundary:</strong> RBSE 2026–27 page 118 confirms the activity title only. Comparable NCERT 2025–26 Activity 6 describes a ball on a double-inclined track and comparison of release and return heights. This is not an RBSE-prescribed procedure, approved apparatus list or verified school-stock record.
      </div>
      <div className="rbe-warning rbe-note">
        This is a student-input worksheet, not a live ball/track simulation. No heights are pre-filled. LabVerse does not measure motion, speed, mass, angle or friction, and does not calculate energy in joules. Use physical apparatus only under appropriate laboratory supervision; this worksheet is not a construction or safety approval.
      </div>

      <section className="rbe-section">
        <h3>1. Identify the actual setup and data source</h3>
        <div className="rbe-fields">
          <label className="rbe-field">Practical record / data source
            <input aria-label="Rolling-ball data source" maxLength={120} value={dataSource} onChange={event=>setDataSource(event.target.value)} placeholder="Record book, observation ID or teacher-provided data"/>
          </label>
          <label className="rbe-field">Double-inclined track / channel actually used
            <input aria-label="Actual double-inclined track description" maxLength={120} value={trackDescription} onChange={event=>setTrackDescription(event.target.value)} placeholder="Describe the actual two-arm track; do not infer stock"/>
          </label>
          <label className="rbe-field">Ball actually used
            <input aria-label="Actual rolling ball description" maxLength={80} value={ballDescription} onChange={event=>setBallDescription(event.target.value)} placeholder="Record material / identity only when known"/>
          </label>
          <label className="rbe-field">Vertical-height measuring instrument
            <input aria-label="Rolling-ball height instrument" maxLength={80} value={heightInstrument} onChange={event=>setHeightInstrument(event.target.value)} placeholder="Instrument named in the actual record"/>
          </label>
          <label className="rbe-field">Instrument least count (cm)
            <input aria-label="Height instrument least count cm" type="number" min="0" step="any" value={heightLeastCountCm} onChange={event=>setHeightLeastCountCm(event.target.value)} placeholder="Declared least count in cm"/>
          </label>
        </div>
      </section>

      <section className="rbe-section">
        <h3>2. Record each release and opposite-arm configuration</h3>
        <p className="rbe-muted">Use one row for each changed track condition or release setting. Measure vertical heights from the same horizontal datum. Enter three separate observed return heights at the ball's highest point; leave no assumed values.</p>
        {settings.map((setting,index)=><div className="rbe-setting" key={setting.id}>
          <div className="rbe-setting-head">
            <span>Configuration {index+1}</span>
            <button type="button" className="rbe-button rbe-secondary" aria-label={"Remove rolling-ball configuration " + (index+1)} disabled={settings.length<=1} onClick={()=>removeSetting(setting.id)}>Remove</button>
          </div>
          <div className="rbe-fields">
            <label className="rbe-field">Release mark / position
              <input aria-label={"Release mark or position " + (index+1)} maxLength={40} value={setting.releaseMark} onChange={event=>updateSetting(setting.id,"releaseMark",event.target.value)} placeholder="Actual mark / position"/>
            </label>
            <label className="rbe-field">Opposite-arm slope / setup condition
              <input aria-label={"Opposite-arm slope condition " + (index+1)} maxLength={80} value={setting.oppositeSlopeCondition} onChange={event=>updateSetting(setting.id,"oppositeSlopeCondition",event.target.value)} placeholder="Describe the actual changed condition"/>
            </label>
            <label className="rbe-field">Initial vertical release height (cm)
              <input aria-label={"Initial vertical height cm " + (index+1)} type="number" min="0" step="any" value={setting.initialHeightCm} onChange={event=>updateSetting(setting.id,"initialHeightCm",event.target.value)} placeholder="Observed height above datum"/>
            </label>
          </div>
          <div className="rbe-return-grid">
            <label className="rbe-field">Return height — repeat 1 (cm)
              <input aria-label={"Return height cm " + (index+1) + " repeat 1"} type="number" min="0" step="any" value={setting.returnHeight1Cm} onChange={event=>updateSetting(setting.id,"returnHeight1Cm",event.target.value)} placeholder="Observed height"/>
            </label>
            <label className="rbe-field">Return height — repeat 2 (cm)
              <input aria-label={"Return height cm " + (index+1) + " repeat 2"} type="number" min="0" step="any" value={setting.returnHeight2Cm} onChange={event=>updateSetting(setting.id,"returnHeight2Cm",event.target.value)} placeholder="Observed height"/>
            </label>
            <label className="rbe-field">Return height — repeat 3 (cm)
              <input aria-label={"Return height cm " + (index+1) + " repeat 3"} type="number" min="0" step="any" value={setting.returnHeight3Cm} onChange={event=>updateSetting(setting.id,"returnHeight3Cm",event.target.value)} placeholder="Observed height"/>
            </label>
          </div>
        </div>)}
        <div className="rbe-actions">
          <button type="button" className="rbe-button rbe-secondary" disabled={settings.length>=ROLLING_BALL_MAX_SETTINGS} onClick={addSetting}>Add track configuration</button>
          <span className="rbe-status">{settings.length} / {ROLLING_BALL_MAX_SETTINGS} configurations</span>
        </div>
      </section>

      {validation.errors.length>0 && <div className="rbe-errors" role="alert"><strong>Complete or correct the observation record</strong><ul>{validation.errors.map((error,index)=><li key={index}>{error}</li>)}</ul></div>}
      {validation.ok && <div className="rbe-result" role="status">
        {validation.readings.map((reading,index)=><p key={reading.id}>Setting {index+1}: mean return height <strong>{formatRollingBallEnergyNumber(reading.meanReturnHeightCm)} cm</strong>; endpoint height difference <strong>{formatRollingBallEnergyNumber(reading.heightDeficitCm)} cm</strong>; endpoint GPE height-ratio proxy <strong>{formatRollingBallEnergyNumber(reading.endpointHeightRatioPercent)}%</strong>.</p>)}
      </div>}

      <section className="rbe-section">
        <h3>3. Compare measured release height with mean return height</h3>
        {validation.ok ? <RollingBallHeightPlot readings={validation.readings}/> : <p className="rbe-muted">The graph appears after all three return-height readings are entered for each configuration.</p>}
      </section>

      <section className="rbe-section">
        <h3>4. Confirm how the observations were obtained</h3>
        <div className="rbe-checks">
          <label><input type="checkbox" checked={checks.sameDatum} onChange={event=>updateCheck("sameDatum",event.target.checked)}/>The release and return heights use the same horizontal reference datum.</label>
          <label><input type="checkbox" checked={checks.levelSurface} onChange={event=>updateCheck("levelSurface",event.target.checked)}/>The supporting surface / table levelling condition was checked and recorded.</label>
          <label><input type="checkbox" checked={checks.stableTrack} onChange={event=>updateCheck("stableTrack",event.target.checked)}/>The track was secured and did not move between the readings.</label>
          <label><input type="checkbox" checked={checks.cleanTrackBall} onChange={event=>updateCheck("cleanTrackBall",event.target.checked)}/>The ball and track contact path were checked and their condition recorded.</label>
          <label><input type="checkbox" checked={checks.turningPoint} onChange={event=>updateCheck("turningPoint",event.target.checked)}/>Each return height was read at the observed highest point (turning point).</label>
        </div>
      </section>

      <div className="rbe-actions">
        <button type="button" className="rbe-button" disabled={!ready} onClick={save}>Save ACT-A06 observations to Notebook</button>
        <span className="rbe-status">{transferStatus || (!ready ? "Enter the source, actual setup, instrument, all readings and setup confirmations before saving." : "Ready to save three traceable records locally.")}</span>
      </div>
    </section>
  );
}
