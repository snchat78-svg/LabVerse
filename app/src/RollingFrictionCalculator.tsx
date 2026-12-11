import { useMemo, useState } from "react";
import { createInstrumentTransfer, type InstrumentTransferHandler } from "./instrumentTransfer";
import {
  ROLLING_FRICTION_MAX_READINGS, ROLLING_FRICTION_MIN_READINGS,
  formatRollingFrictionNumber, validateRollingFriction,
  type RollingFrictionDraft, type RollingFrictionInput
} from "./rollingFriction";

type SetupChecks = {
  levelPlane: boolean;
  rollersCleanAndParallel: boolean;
  lowFrictionPulley: boolean;
  horizontalString: boolean;
  panHangsFreely: boolean;
  loadCentred: boolean;
};

const SOURCE_NOTE = "RBSE Class XI Physics 2026-27 syllabus copy page 118 lists ACT-A04 by title only and does not specify its detailed apparatus or method. Comparable NCERT Class XI Physics Laboratory Manual 2025-26 Activity 4, printed pp.136-139, uses a wooden block on a layer of lead-shot rollers on a horizontal plane and a hanging pan over a low-friction pulley. A separate NCERT Secondary Stage Physics Laboratory Kit Activity 4 describes 10-11 cylindrical pencils as rollers. Record the medium actually used; these are comparable references only, not RBSE method approval, and the versions are not assumed identical.";

function blankReading(id: number): RollingFrictionDraft {
  return {id, addedBlockMassG:"", addedPanMassG:"", onsetConfirmed:false};
}

function RollingDiagram() {
  return (
    <div className="rf-diagram-wrap">
      <svg viewBox="0 0 760 245" className="rf-diagram" role="img" aria-label="Schematic of a wooden block on rollers pulled by a hanging pan over a pulley">
        <line x1="38" y1="174" x2="614" y2="174" className="rf-table-line"/>
        <rect x="34" y="176" width="583" height="17" rx="4" className="rf-table"/>
        <rect x="115" y="103" width="260" height="61" rx="8" className="rf-block"/>
        <rect x="174" y="79" width="140" height="22" rx="5" className="rf-load"/>
        {Array.from({length:8},(_,i)=><circle key={i} cx={132+i*30} cy="169" r="8" className="rf-roller"/>)}
        <line x1="375" y1="132" x2="614" y2="132" className="rf-string"/>
        <circle cx="625" cy="132" r="18" className="rf-pulley"/>
        <line x1="643" y1="132" x2="643" y2="184" className="rf-string"/>
        <path d="M624 188 L662 188 L657 224 L629 224 Z" className="rf-pan"/>
        <text x="245" y="137" className="rf-label" textAnchor="middle">Wooden block</text>
        <text x="245" y="94" className="rf-small-label" textAnchor="middle">Added load</text>
        <text x="242" y="215" className="rf-small-label" textAnchor="middle">Rollers / rolling medium</text>
        <text x="569" y="118" className="rf-small-label" textAnchor="middle">Thread</text>
        <text x="625" y="101" className="rf-small-label" textAnchor="middle">Pulley</text>
        <text x="679" y="208" className="rf-small-label" textAnchor="middle">Pan + masses</text>
        <text x="453" y="118" className="rf-small-label" textAnchor="middle">Pull</text>
      </svg>
      <p className="rf-diagram-note">Schematic only; show the actual rolling medium and apparatus used in your school laboratory.</p>
    </div>
  );
}

export default function RollingFrictionCalculator({onTransfer}:{onTransfer:InstrumentTransferHandler}) {
  const [dataSource,setDataSource]=useState("");
  const [blockMassG,setBlockMassG]=useState("");
  const [panMassG,setPanMassG]=useState("");
  const [gravity,setGravity]=useState("9.8");
  const [massInstrument,setMassInstrument]=useState("");
  const [massLeastCountG,setMassLeastCountG]=useState("");
  const [rollingMedium,setRollingMedium]=useState("Lead shots");
  const [rollingMediumDetail,setRollingMediumDetail]=useState("");
  const [blockSurface,setBlockSurface]=useState("Wooden block");
  const [planeSurface,setPlaneSurface]=useState("");
  const [rows,setRows]=useState<RollingFrictionDraft[]>(Array.from({length:ROLLING_FRICTION_MIN_READINGS},(_,index)=>blankReading(index+1)));
  const [nextId,setNextId]=useState(ROLLING_FRICTION_MIN_READINGS+1);
  const [checks,setChecks]=useState<SetupChecks>({
    levelPlane:false,rollersCleanAndParallel:false,lowFrictionPulley:false,
    horizontalString:false,panHangsFreely:false,loadCentred:false
  });
  const [transferStatus,setTransferStatus]=useState("");

  const input:RollingFrictionInput={
    dataSource,blockMassG,panMassG,gravity,massInstrument,massLeastCountG,
    rollingMedium,rollingMediumDetail,blockSurface,planeSurface,rows
  };
  const validation=useMemo(()=>validateRollingFriction(input),[input]);
  const checksReady=Object.values(checks).every(Boolean);
  const ready=validation.ok&&checksReady;
  const updateRow=(id:number,field:"addedBlockMassG"|"addedPanMassG"|"onsetConfirmed",value:string|boolean)=>{
    setRows(current=>current.map(row=>row.id===id?{...row,[field]:value}:row));
    setTransferStatus("");
  };
  const updateCheck=(field:keyof SetupChecks,value:boolean)=>setChecks(current=>({...current,[field]:value}));
  const addRow=()=>{
    if(rows.length>=ROLLING_FRICTION_MAX_READINGS)return;
    setRows(current=>[...current,blankReading(nextId)]);
    setNextId(current=>current+1);
  };
  const removeRow=(id:number)=>{
    if(rows.length<=ROLLING_FRICTION_MIN_READINGS)return;
    setRows(current=>current.filter(row=>row.id!==id));
    setTransferStatus("");
  };
  const save=()=>{
    if(!ready||validation.blockMassG===null||validation.panMassG===null||
       validation.gravity===null||validation.massLeastCountG===null)return;
    const medium=rollingMedium==="Other"?rollingMediumDetail.trim():rollingMedium;
    const readingsNote=validation.readings.map((reading,index)=>
      (index+1)+": added block load="+formatRollingFrictionNumber(reading.addedBlockMassG)+" g; added pan load="+
      formatRollingFrictionNumber(reading.addedPanMassG)+" g; total block mass="+
      formatRollingFrictionNumber(reading.totalBlockMassG)+" g; total hanging mass including pan="+
      formatRollingFrictionNumber(reading.totalPanMassG)+" g; R="+
      formatRollingFrictionNumber(reading.normalReactionN)+" N; onset pull F_LR="+
      formatRollingFrictionNumber(reading.limitingRollingForceN)+" N; block just began rolling."
    ).join("\n");
    const setupNotes=[
      "RBSE Class XI ACT-A04 task title is sourced from the 2026-27 syllabus copy page 118; the task title does not specify a method.",
      SOURCE_NOTE,
      "Learner data source: "+dataSource.trim()+".",
      "Rolling medium: "+medium+". Block surface/material: "+blockSurface.trim()+". Horizontal plane: "+planeSurface.trim()+".",
      "Measured wooden-block mass="+formatRollingFrictionNumber(validation.blockMassG)+" g; measured empty pan mass="+formatRollingFrictionNumber(validation.panMassG)+" g.",
      "Mass instrument="+massInstrument.trim()+"; stated least count="+formatRollingFrictionNumber(validation.massLeastCountG)+" g. g="+formatRollingFrictionNumber(validation.gravity)+" m/s2 (learner-entered).",
      "At threshold and with low pulley drag: F_LR=(pan mass + added hanging mass)g; R=(block mass + added block mass)g. Convert masses from grams to kilograms before multiplying by g.",
      "This measures the applied pull when the block-on-rollers system just begins to roll; it is not a sliding-friction reading or a steady-motion reading. Pulley resistance would overstate F_LR.",
      "No rolling-friction coefficient, graph slope or statistical average is calculated here; NCERT lists a F-versus-R coefficient graph as an additional activity.",
      "Setup observations: plane level="+(checks.levelPlane?"confirmed":"not confirmed")+
        "; rolling elements clean/dry/parallel="+(checks.rollersCleanAndParallel?"confirmed":"not confirmed")+
        "; pulley low-friction="+(checks.lowFrictionPulley?"confirmed":"not confirmed")+
        "; string horizontal="+(checks.horizontalString?"confirmed":"not confirmed")+
        "; pan hangs freely="+(checks.panHangsFreely?"confirmed":"not confirmed")+
        "; block load centred="+(checks.loadCentred?"confirmed":"not confirmed")+"."
    ].join("\n");
    const sourceObservations=[
      {label:"Rolling-friction apparatus and source boundary",value:medium,unit:"rolling medium",notes:setupNotes},
      {label:"Limiting rolling-friction observations",value:validation.readings.length+" threshold readings",unit:"observations",notes:readingsNote},
      {label:"Force model and setup confirmations",value:"F_LR and R calculated from measured masses",unit:"model",notes:"F_LR=(m_pan+m_hanging)g and R=(m_block+m_top)g. Masses are converted from grams to kilograms. "+setupNotes}
    ];
    onTransfer(createInstrumentTransfer("rolling-friction","RBSE-XI-PHY-ACT-A04",sourceObservations));
    setTransferStatus("Rolling-friction observations, threshold forces, apparatus details and source notes sent to the local Observation Notebook.");
  };

  return (
    <section className="rolling-friction" aria-labelledby="rolling-friction-heading">
      <style>{".rolling-friction{display:grid;gap:14px;margin:16px 0;color:#38516b}.rf-heading{display:grid;gap:5px}.rf-kicker{font-size:8px;font-weight:900;letter-spacing:1px;color:#718398}.rf-heading h2{margin:0;font-size:18px;color:#263f5b}.rf-heading p,.rf-muted{font-size:9px;line-height:1.6;color:#718398}.rf-note{padding:11px;border-left:3px solid #6f8eac;background:#f5f8fc;color:#526b85;font-size:9px;line-height:1.6}.rf-warning{border-left-color:#c28a3c;background:#fff8ea;color:#775b31}.rf-fields{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}.rf-section{display:grid;gap:9px}.rf-section h3{font-size:12px;margin:0;color:#304a64}.rf-field{display:grid;gap:5px;min-width:0;color:#536980;font-size:9px;font-weight:750}.rf-field input,.rf-field select{width:100%;min-width:0;border:1px solid #dce5ed;border-radius:7px;background:#fff;padding:9px;color:#293f56;font:inherit;font-size:10px}.rf-diagram-wrap{border:1px solid #e2eaf0;border-radius:10px;background:#fff;padding:8px}.rf-diagram{display:block;width:100%;height:auto}.rf-table-line{stroke:#71879a;stroke-width:2}.rf-table{fill:#eaf0f5}.rf-block{fill:#b7c8d7;stroke:#58758f;stroke-width:2}.rf-load{fill:#e9d6ae;stroke:#967a48;stroke-width:1.5}.rf-roller{fill:#d3dde5;stroke:#647e92;stroke-width:1.5}.rf-string{stroke:#5b738a;stroke-width:2.5;fill:none}.rf-pulley{fill:#e8edf2;stroke:#536b82;stroke-width:3}.rf-pan{fill:#d9c8a9;stroke:#937d59;stroke-width:1.5}.rf-label{font-size:14px;font-weight:800;fill:#38516b}.rf-small-label{font-size:11px;fill:#60758a}.rf-diagram-note{font-size:8px;margin:4px 0 0;color:#8090a1}.rf-row{border:1px solid #e2eaf0;border-radius:9px;padding:10px;display:grid;gap:8px}.rf-row-head{display:flex;justify-content:space-between;align-items:center}.rf-row-head h4{font-size:10px;margin:0;color:#3d5872}.rf-row-head button{border:1px solid #dce5ed;border-radius:6px;background:#fff;padding:6px 9px;color:#657b90;font-size:8px}.rf-row-fields{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:9px}.rf-row-result{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px;background:#f6f9fc;border-radius:7px;padding:8px}.rf-row-result div{display:grid;gap:3px}.rf-row-result span{font-size:8px;color:#76899b}.rf-row-result strong{font-size:11px;color:#34516e}.rf-row-result p{grid-column:1/-1;font-size:8px;color:#7b8e9f;margin:0}.rf-row-check{display:flex;align-items:flex-start;gap:7px;font-size:8px;color:#61768b;line-height:1.4}.rf-checks{display:grid;gap:8px}.rf-checks label{display:flex;gap:8px;align-items:flex-start;color:#5c7187;font-size:9px;line-height:1.5}.rf-errors,.rf-warnings{padding:10px;border-radius:8px;font-size:9px;line-height:1.6}.rf-errors{border:1px solid #edd7bd;background:#fff9f2;color:#855a32}.rf-warnings{border-left:3px solid #c28a3c;background:#fff8ea;color:#775b31}.rf-actions{display:flex;gap:10px;align-items:center;flex-wrap:wrap}.rf-button{border:0;border-radius:8px;background:#355f83;color:#fff;padding:9px 12px;font-size:9px;font-weight:800;cursor:pointer}.rf-button:disabled{opacity:.45;cursor:not-allowed}.rf-button-secondary{background:#fff;color:#46627d;border:1px solid #dce5ed}.rf-status{font-size:8px;color:#718398;line-height:1.5}@media(max-width:720px){.rf-fields,.rf-row-fields{grid-template-columns:1fr}}"} </style>

      <div className="rf-heading">
        <div className="rf-kicker">RBSE CLASS XI PHYSICS · ACTIVITY A04</div>
        <h2 id="rolling-friction-heading">Measure Limiting Rolling Friction</h2>
        <p>Record the pull needed for a wooden block resting on rollers to just begin rolling.</p>
      </div>

      <div className="rf-note">
        <strong>Source boundary:</strong> RBSE 2026–27 page 118 gives the activity title but not its detailed apparatus or method. Comparable NCERT Class XI Physics Laboratory Manual 2025–26 Activity 4, printed pp.136–139, uses a wooden block on lead-shot rollers and a hanging pan. A separate NCERT Secondary Stage Physics Laboratory Kit describes cylindrical pencils as rollers. Record what your school actually uses; these are not assumed identical or RBSE method approval.
      </div>
      <div className="rf-note rf-warning">
        <strong>Do not confuse with sliding friction.</strong> Record the threshold at which the block-on-rollers arrangement just begins to roll. Do not enter a sliding-block value or a steady-motion reading. Pulley drag can make the measured pull too high; the pulley and horizontal string must be checked.
      </div>

      <RollingDiagram />

      <section className="rf-section">
        <h3>1. Record apparatus and measured masses</h3>
        <div className="rf-fields">
          <label className="rf-field">Practical record / teacher-provided data source
            <input aria-label="Rolling friction data source" maxLength={180} value={dataSource} onChange={event=>setDataSource(event.target.value)} placeholder="Record book, experiment ID or teacher data sheet"/>
          </label>
          <label className="rf-field">Wooden block + hook mass (g)
            <input aria-label="Rolling block mass grams" type="number" min="0" step="any" value={blockMassG} onChange={event=>setBlockMassG(event.target.value)}/>
          </label>
          <label className="rf-field">Empty hanging pan mass (g)
            <input aria-label="Rolling pan mass grams" type="number" min="0" step="any" value={panMassG} onChange={event=>setPanMassG(event.target.value)}/>
          </label>
          <label className="rf-field">Acceleration due to gravity g (m/s²)
            <input aria-label="Rolling gravity metres per second squared" type="number" min="0" max="20" step="any" value={gravity} onChange={event=>setGravity(event.target.value)}/>
          </label>
          <label className="rf-field">Instrument used to measure masses
            <input aria-label="Rolling mass instrument" maxLength={100} value={massInstrument} onChange={event=>setMassInstrument(event.target.value)} placeholder="Balance / spring balance / other"/>
          </label>
          <label className="rf-field">Instrument least count (g)
            <input aria-label="Rolling mass instrument least count grams" type="number" min="0" step="any" value={massLeastCountG} onChange={event=>setMassLeastCountG(event.target.value)}/>
          </label>
          <label className="rf-field">Rolling medium actually used
            <select aria-label="Rolling medium" value={rollingMedium} onChange={event=>setRollingMedium(event.target.value)}>
              <option>Lead shots</option><option>Cylindrical pencils</option><option>Other</option>
            </select>
          </label>
          {rollingMedium==="Other" && <label className="rf-field">Describe rolling medium
            <input aria-label="Other rolling medium description" maxLength={80} value={rollingMediumDetail} onChange={event=>setRollingMediumDetail(event.target.value)} placeholder="Actual rollers used"/>
          </label>}
          <label className="rf-field">Block surface/material
            <input aria-label="Rolling block surface" maxLength={80} value={blockSurface} onChange={event=>setBlockSurface(event.target.value)}/>
          </label>
          <label className="rf-field">Horizontal plane/table surface
            <input aria-label="Rolling plane surface" maxLength={100} value={planeSurface} onChange={event=>setPlaneSurface(event.target.value)} placeholder="Material and surface condition"/>
          </label>
        </div>
      </section>

      <section className="rf-section">
        <h3>2. Confirm the real apparatus arrangement</h3>
        <div className="rf-checks">
          <label><input type="checkbox" checked={checks.levelPlane} onChange={event=>updateCheck("levelPlane",event.target.checked)}/>The plane/table has been checked horizontal with a spirit level.</label>
          <label><input type="checkbox" checked={checks.rollersCleanAndParallel} onChange={event=>updateCheck("rollersCleanAndParallel",event.target.checked)}/>The rolling elements and both contact surfaces are clean and dry; the rollers are arranged parallel.</label>
          <label><input type="checkbox" checked={checks.lowFrictionPulley} onChange={event=>updateCheck("lowFrictionPulley",event.target.checked)}/>Pulley movement and friction have been checked; the pulley moves freely.</label>
          <label><input type="checkbox" checked={checks.horizontalString} onChange={event=>updateCheck("horizontalString",event.target.checked)}/>The thread from the wooden block hook to the pulley is horizontal.</label>
          <label><input type="checkbox" checked={checks.panHangsFreely} onChange={event=>updateCheck("panHangsFreely",event.target.checked)}/>The hanging pan is free and does not touch the floor or any other object.</label>
          <label><input type="checkbox" checked={checks.loadCentred} onChange={event=>updateCheck("loadCentred",event.target.checked)}/>The added load on the block is centred and masses are added gently to the pan.</label>
        </div>
      </section>

      <section className="rf-section">
        <h3>3. Record the threshold at each block load</h3>
        <p className="rf-muted">For each observation, increase the pan load gently until the block just begins to roll. Enter the added mass in the pan only; the empty pan mass is already recorded above. Increase the added block load from one observation to the next.</p>
        {rows.map((row,index)=>{
          const reading=validation.readings.find(item=>item.id===row.id);
          return <section className="rf-row" key={row.id} aria-label={"Rolling friction observation "+(index+1)}>
            <div className="rf-row-head">
              <h4>Observation {index+1}</h4>
              <button type="button" disabled={rows.length<=ROLLING_FRICTION_MIN_READINGS} onClick={()=>removeRow(row.id)} aria-label={"Remove rolling observation "+(index+1)}>Remove</button>
            </div>
            <div className="rf-row-fields">
              <label className="rf-field">Added standard mass on block w (g)
                <input aria-label={"Rolling added block mass grams "+(index+1)} type="number" min="0" step="any" value={row.addedBlockMassG} onChange={event=>updateRow(row.id,"addedBlockMassG",event.target.value)}/>
              </label>
              <label className="rf-field">Added mass in hanging pan p (g)
                <input aria-label={"Rolling added pan mass grams "+(index+1)} type="number" min="0" step="any" value={row.addedPanMassG} onChange={event=>updateRow(row.id,"addedPanMassG",event.target.value)}/>
              </label>
            </div>
            <label className="rf-row-check"><input type="checkbox" checked={row.onsetConfirmed} onChange={event=>updateRow(row.id,"onsetConfirmed",event.target.checked)}/>I observed that the block just began rolling at this threshold; it was not merely sliding or already accelerating.</label>
            <div className="rf-row-result">
              {reading ? <>
                <div><span>Normal reaction R</span><strong>{formatRollingFrictionNumber(reading.normalReactionN)} N</strong></div>
                <div><span>Limiting rolling pull F<sub>LR</sub></span><strong>{formatRollingFrictionNumber(reading.limitingRollingForceN)} N</strong></div>
              </> : <p>Enter both added masses to calculate this observation. The recorded onset confirmation is required before saving.</p>}
            </div>
          </section>;
        })}
        <div className="rf-actions">
          <button type="button" className="rf-button rf-button-secondary" onClick={addRow} disabled={rows.length>=ROLLING_FRICTION_MAX_READINGS}>Add observation</button>
          <span className="rf-status">{rows.length} / {ROLLING_FRICTION_MAX_READINGS} observations · minimum {ROLLING_FRICTION_MIN_READINGS} with different increasing block loads</span>
        </div>
      </section>

      {validation.errors.length>0 && <div className="rf-errors" role="alert"><strong>Observation needs correction</strong><ul>{validation.errors.map((error,index)=><li key={index}>{error}</li>)}</ul></div>}
      {validation.warnings.length>0 && <div className="rf-warnings" role="status"><strong>Check the measurement</strong><ul>{validation.warnings.map((warning,index)=><li key={index}>{warning}</li>)}</ul></div>}

      <section className="rf-note">
        <strong>Calculation model:</strong> at the onset threshold, with a low-friction pulley and horizontal thread,
        F<sub>LR</sub> = (empty pan mass + added pan mass) × g; R = (wooden-block mass + added block mass) × g.
        Convert grams to kilograms for newtons. The Activity 4 coefficient graph is only an additional experiment; this worksheet does not calculate a rolling-friction coefficient or fit F–R data.
      </section>

      <div className="rf-actions">
        <button type="button" className="rf-button" disabled={!ready} onClick={save}>Save rolling-friction observations to Notebook</button>
        <span className="rf-status">{transferStatus || (!validation.ok ? "Complete the source, measured masses, apparatus details and four threshold observations first." : !checksReady ? "Confirm every apparatus/setup observation before saving." : "Ready to save the threshold readings and source details.")}</span>
      </div>
    </section>
  );
}
