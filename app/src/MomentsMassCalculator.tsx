import { useMemo, useState } from "react";
import { createInstrumentTransfer, type InstrumentTransferHandler } from "./instrumentTransfer";
import {
  calculateMomentMassMean,
  evaluateMomentTrial,
  formatMomentMass,
  makeMomentTrial,
  MAXIMUM_MOMENT_TRIALS,
  METRE_SCALE_LENGTH_CM,
  MINIMUM_MOMENT_TRIALS,
  type MomentTrialDraft,
  type MomentTrialState,
  type UnknownMassSide
} from "./momentsMass";

type SetupChecks = {
  scaleBalancedAlone: boolean;
  supportChecked: boolean;
  oppositeLoads: boolean;
  balanceLineAligned: boolean;
  knownLoadIncluded: boolean;
  teacherChecked: boolean;
};

const checkLabels: Record<keyof SetupChecks, string> = {
  scaleBalancedAlone: "मैंने खाली मीटर स्केल को wedge पर संतुलित करके उसका centre-of-gravity स्थान चिन्हित किया है।",
  supportChecked: "शिक्षक ने मजबूत raised support, wedge की स्थिरता और spirit level से क्षैतिज स्थिति जाँच ली है।",
  oppositeLoads: "अज्ञात वस्तु और ज्ञात standard load को pivot के विपरीत ओर हल्के, मजबूत धागे से लटकाया है।",
  balanceLineAligned: "हर reading में metre scale क्षैतिज है और चिन्हित centre-of-gravity line ठीक wedge के ऊपर है।",
  knownLoadIncluded: "ज्ञात तरफ के सभी प्रभावी लटकते standard masses का कुल द्रव्यमान दर्ज किया है; अज्ञात tare को अनुमान से नहीं जोड़ा।",
  teacherChecked: "शिक्षक ने apparatus arrangement और वास्तविक observations देखे हैं।"
};

function NumberField({ label, value, onChange, step = "any", hint }: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  step?: string;
  hint?: string;
}) {
  return (
    <label className="mm-field">
      <span>{label}</span>
      <input aria-label={label} type="number" min="0" step={step} value={value} onChange={event => onChange(event.target.value)} />
      {hint && <small>{hint}</small>}
    </label>
  );
}

function TrialCard({ index, trial, state, onChange }: {
  index: number;
  trial: MomentTrialDraft;
  state: MomentTrialState;
  onChange: (field: keyof Omit<MomentTrialDraft, "id">, value: string) => void;
}) {
  return (
    <section className="mm-trial-card">
      <div className="mm-trial-head"><strong>Reading {index + 1}</strong><span>Known load and lever arms</span></div>
      <div className="mm-trial-grid">
        <NumberField label={"Reading " + (index + 1) + ": known suspended mass"} value={trial.knownMassG}
          onChange={value => onChange("knownMassG", value)} hint="Total known-side suspended mass in g." />
        <NumberField label={"Reading " + (index + 1) + ": known mass arm"} value={trial.knownArmCm}
          onChange={value => onChange("knownArmCm", value)} hint="Distance from G to the known-mass loop, in cm." />
        <NumberField label={"Reading " + (index + 1) + ": unknown body arm"} value={trial.unknownArmCm}
          onChange={value => onChange("unknownArmCm", value)} hint="Distance from G to the unknown-body loop, in cm." />
      </div>
      {state.kind === "valid" && (
        <div className="mm-trial-result" role="status">
          <strong>Estimated unknown mass: {formatMomentMass(state.unknownMassG)} g</strong>
          <span>Known moment = {formatMomentMass(state.knownMassG)} × {formatMomentMass(state.knownArmCm)} = {formatMomentMass(state.knownMomentGcm)} g·cm</span>
        </div>
      )}
      {state.kind === "incomplete" && <p className="mm-inline-error">{state.error}</p>}
      {state.kind === "invalid" && <p className="mm-inline-error" role="alert">{state.error}</p>}
    </section>
  );
}

function ScaleDiagram({ unknownSide }: { unknownSide: UnknownMassSide }) {
  const leftUnknown = unknownSide === "left";
  return (
    <svg className="mm-diagram" viewBox="0 0 620 176" role="img" aria-label="Metre scale on a wedge, with unknown mass and known standard mass hanging on opposite sides of centre of gravity G">
      <line x1="66" y1="55" x2="554" y2="55" stroke="#46627c" strokeWidth="8" strokeLinecap="round" />
      <line x1="66" y1="43" x2="66" y2="68" stroke="#46627c" strokeWidth="2" />
      <line x1="554" y1="43" x2="554" y2="68" stroke="#46627c" strokeWidth="2" />
      <g stroke="#91a5b7" strokeWidth="1.2">
        {Array.from({length: 21}, (_, i) => <line key={i} x1={66 + i * 24.4} y1="51" x2={66 + i * 24.4} y2={i % 5 === 0 ? 65 : 60} />)}
      </g>
      <path d="M286 112 L334 112 L310 62 Z" fill="#cbd8e4" stroke="#6e879f" strokeWidth="2" />
      <line x1="310" y1="29" x2="310" y2="121" stroke="#168b79" strokeWidth="2" strokeDasharray="5 4" />
      <text x="310" y="20" textAnchor="middle" fontSize="13" fill="#168b79" fontWeight="700">G · centre of gravity</text>
      <g stroke="#71879c" strokeWidth="2" fill="none">
        <line x1={leftUnknown ? 166 : 454} y1="59" x2={leftUnknown ? 166 : 454} y2="99" />
        <line x1={leftUnknown ? 454 : 166} y1="59" x2={leftUnknown ? 454 : 166} y2="99" />
      </g>
      <g fill="#f0ba62" stroke="#a97832" strokeWidth="1.5">
        <rect x={leftUnknown ? 147 : 435} y="99" width="38" height="28" rx="4" />
      </g>
      <g fill="#86b9d1" stroke="#47768c" strokeWidth="1.5">
        <rect x={leftUnknown ? 435 : 147} y="99" width="38" height="28" rx="4" />
      </g>
      <text x={leftUnknown ? 166 : 454} y="145" textAnchor="middle" fontSize="13" fill="#526b83">Unknown mass</text>
      <text x={leftUnknown ? 454 : 166} y="145" textAnchor="middle" fontSize="13" fill="#526b83">Known mass</text>
      <text x="310" y="166" textAnchor="middle" fontSize="11" fill="#8192a4">Schematic only — not to scale</text>
    </svg>
  );
}

export default function MomentsMassCalculator({ onTransfer }: { onTransfer: InstrumentTransferHandler }) {
  const [objectName, setObjectName] = useState("Unknown body");
  const [pivotPosition, setPivotPosition] = useState("50");
  const [unknownSide, setUnknownSide] = useState<UnknownMassSide>("left");
  const [knownLoadDescription, setKnownLoadDescription] = useState("");
  const [trials, setTrials] = useState<MomentTrialDraft[]>([
    makeMomentTrial(1), makeMomentTrial(2), makeMomentTrial(3)
  ]);
  const [nextId, setNextId] = useState(4);
  const [checks, setChecks] = useState<SetupChecks>({
    scaleBalancedAlone: false, supportChecked: false, oppositeLoads: false,
    balanceLineAligned: false, knownLoadIncluded: false, teacherChecked: false
  });
  const [transferStatus, setTransferStatus] = useState("");

  const centre = pivotPosition.trim() === "" ? Number.NaN : Number(pivotPosition);
  const states = useMemo(() => trials.map(trial => evaluateMomentTrial(trial, centre, unknownSide)), [trials, centre, unknownSide]);
  const summary = useMemo(() => calculateMomentMassMean(states), [states]);
  const validStates = states.filter((state): state is Extract<MomentTrialState, {kind:"valid"}> => state.kind === "valid");
  const allComplete = states.length >= MINIMUM_MOMENT_TRIALS && validStates.length === states.length;
  const pivotValid = Number.isFinite(centre) && centre > 0 && centre < METRE_SCALE_LENGTH_CM;
  const ready = summary.ok && allComplete && pivotValid &&
    objectName.trim().length > 0 && objectName.trim().length <= 80 &&
    knownLoadDescription.trim().length > 0 && knownLoadDescription.trim().length <= 160 &&
    Object.values(checks).every(Boolean);

  const updateTrial = (id: number, field: keyof Omit<MomentTrialDraft, "id">, value: string) => {
    setTrials(current => current.map(trial => trial.id === id ? {...trial, [field]: value} : trial));
    setTransferStatus("");
  };
  const updateCheck = (key: keyof SetupChecks, value: boolean) => {
    setChecks(current => ({...current, [key]: value}));
    setTransferStatus("");
  };

  const save = () => {
    if (!ready || !summary.ok) return;
    const sourceNote = [
      "Practical: RBSE-XI-PHY-ACT-A02 — determine mass with a metre scale by moments.",
      "RBSE 2026–27 uploaded syllabus, page 118: activity title only; the page does not specify the detailed method.",
      "Comparable method: NCERT Class XI Physics Laboratory Manual 2025–26, Activity 2, printed pp.128–131 / PDF pages 4–6, https://ncert.nic.in/pdf/publication/sciencelaboratorymanuals/classXI/physics/kelm108.pdf. Comparable method only; not RBSE method approval.",
      "Principle: clockwise moment = anticlockwise moment; M2 = (M1 × l1) / l2. M1 is the known suspended mass at arm l1; M2 is the unknown object at opposite arm l2."
    ].join(" ");
    const trialLines = validStates.map((state, index) =>
      "Trial " + (index + 1) + ": known mass M1=" + formatMomentMass(state.knownMassG) +
      " g; known arm l1=" + formatMomentMass(state.knownArmCm) +
      " cm; unknown arm l2=" + formatMomentMass(state.unknownArmCm) +
      " cm; estimated M2=" + formatMomentMass(state.unknownMassG) + " g."
    );
    const setupNotes = [
      "Unknown object: " + objectName.trim() + ".",
      "Centre-of-gravity mark: " + formatMomentMass(centre) + " cm from the zero end of the metre scale.",
      "Unknown object side: " + unknownSide + "; known standard load is on the opposite side.",
      "Known-side load description: " + knownLoadDescription.trim() + ".",
      "Setup confirmations: bare scale balanced to find G; teacher checked stable raised support and horizontal wedge; loads hang on opposite sides; G line remains above wedge and scale horizontal; all known suspended components included only when their mass is known; teacher checked setup.",
      "Mean experimental estimate = " + formatMomentMass(summary.meanMassG) + " g across " + summary.trialCount +
        " trials; trial minimum=" + formatMomentMass(summary.minimumMassG) + " g; trial maximum=" + formatMomentMass(summary.maximumMassG) + " g.",
      "Distances are measured from the marked centre-of-gravity line, not from the metre-scale end.",
      "The scale's own weight is excluded from the moment equation only when its centre of gravity is directly over the pivot line.",
      "Learner-entered observations only. LabVerse does not sense the physical balance, verify certified standard masses, calibrate the ruler or certify accuracy. Wedge/pivot identity and kit procurement remain unverified.",
      "Existing candidate IDs remain not promoted; spirit-level item NCERT-PHY-KIT-038 is an existing review-only candidate, not an approved RBSE link."
    ];
    const commonNotes = [sourceNote, ...trialLines, ...setupNotes].join("\n");
    onTransfer(createInstrumentTransfer("moments-mass", "RBSE-XI-PHY-ACT-A02", [
      {label: "Mean estimated mass of unknown body", value: formatMomentMass(summary.meanMassG), unit: "g", notes: commonNotes},
      {label: "Trial-wise unknown-mass estimates", value: summary.trialCount + " readings", unit: "trials", notes: [sourceNote, ...trialLines].join("\n")},
      {label: "Centre-of-gravity and apparatus record", value: formatMomentMass(centre) + " cm", unit: "setup", notes: setupNotes.join("\n")}
    ]));
    setTransferStatus("Mass estimate, individual readings and setup/source notes sent to the local Observation Notebook.");
  };

  return (
    <section className="moments-mass" aria-labelledby="moments-mass-heading">
      <style>{".moments-mass{display:grid;gap:14px;margin:16px 0}.mm-heading{display:grid;gap:5px}.mm-kicker{font-size:8px;font-weight:900;letter-spacing:1px;color:#718398}.mm-heading h2{margin:0;color:#263f5b;font-size:18px}.mm-heading p,.mm-copy,.mm-muted{font-size:9px;line-height:1.6;color:#718398}.mm-note{padding:11px;border-left:3px solid #6f8eac;background:#f6f9fc;color:#526b85;font-size:9px;line-height:1.6}.mm-note strong{color:#344f6b}.mm-note-warning{border-left-color:#c28a3c;background:#fff8ea;color:#775b31}.mm-section{display:grid;gap:9px}.mm-section h3{font-size:12px;color:#304a64;margin:0}.mm-field{display:grid;gap:5px;min-width:0;color:#536980;font-size:9px;font-weight:750}.mm-field input,.mm-field select{width:100%;min-width:0;border:1px solid #dce5ed;border-radius:7px;background:#fff;padding:9px;color:#293f56;font:inherit;font-size:10px}.mm-field small{font-size:8px;line-height:1.5;font-weight:400;color:#8090a1}.mm-field-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}.mm-diagram{display:block;width:100%;max-height:190px;border:1px solid #e2eaf0;border-radius:9px;background:#fbfcfe}.mm-trials{display:grid;grid-template-columns:1fr;gap:9px}.mm-trial-card{display:grid;gap:9px;border:1px solid #e1e8ef;border-radius:9px;background:#fbfcfe;padding:12px;min-width:0}.mm-trial-head{display:flex;justify-content:space-between;gap:10px;align-items:center}.mm-trial-head strong{font-size:10px;color:#314b67}.mm-trial-head span{font-size:8px;color:#8292a2}.mm-trial-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:9px}.mm-trial-result{display:grid;gap:4px;border:1px solid #dce8ef;border-radius:8px;background:#f7fafc;padding:9px;color:#526b85;font-size:8px;line-height:1.5}.mm-trial-result strong{font-size:10px;color:#315c7b}.mm-inline-error{margin:0;padding:8px;border-radius:7px;background:#fff8f2;color:#8a5a34;font-size:8px;line-height:1.5}.mm-table-wrap{overflow-x:auto}.mm-table{width:100%;border-collapse:collapse;min-width:520px;font-size:8px}.mm-table th,.mm-table td{border:1px solid #e2eaf0;padding:7px;text-align:left;white-space:nowrap}.mm-table th{background:#f3f7fa;color:#596f85}.mm-table td{color:#415a74}.mm-summary{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px}.mm-summary>div{display:grid;gap:4px;border:1px solid #dfe8ef;border-radius:8px;background:#fff;padding:10px}.mm-summary span{font-size:8px;color:#7b8da0}.mm-summary strong{font-size:13px;color:#304a64;overflow-wrap:anywhere}.mm-checks{display:grid;gap:8px}.mm-checks label{display:flex;gap:8px;align-items:flex-start;color:#5c7187;font-size:9px;line-height:1.5}.mm-checks input{margin-top:2px;flex:0 0 auto}.mm-error{padding:10px;border:1px solid #edd7bd;border-radius:8px;background:#fff9f2;color:#855a32;font-size:9px;line-height:1.5}.mm-warning{padding:10px;border-left:3px solid #c28a3c;background:#fff8ea;color:#775b31;font-size:8px;line-height:1.6}.mm-actions{display:flex;gap:10px;align-items:center;flex-wrap:wrap}.mm-actions button{border:0;border-radius:8px;background:#355f83;color:#fff;padding:10px 13px;font-size:9px;font-weight:800;cursor:pointer}.mm-actions button:disabled{opacity:.45;cursor:not-allowed}.mm-actions .mm-secondary{border:1px solid #dce5ed;background:#fff;color:#46627d}.mm-actions span{font-size:8px;color:#718398;line-height:1.5}@media(max-width:760px){.mm-field-grid,.mm-trial-grid{grid-template-columns:1fr}.mm-summary{grid-template-columns:1fr 1fr}}"} </style>
      <div className="mm-heading">
        <div className="mm-kicker">RBSE CLASS XI PHYSICS · ACTIVITY A02</div>
        <h2 id="moments-mass-heading">Determine Mass Using a Metre Scale and Moments</h2>
        <p>Balance a known suspended mass against the unknown body at opposite distances from the metre scale’s centre of gravity.</p>
      </div>

      <div className="mm-note">
        <strong>Source boundary:</strong> the RBSE 2026–27 syllabus lists this activity but does not set out the detailed procedure on its activity page. This guide follows the comparable NCERT 2025–26 Class XI Physics Laboratory Manual Activity 2 (printed pages 128–131). It is not separate RBSE method approval.
      </div>

      <section className="mm-section">
        <h3>Apparatus described in the comparable NCERT method</h3>
        <p className="mm-copy">Uniform wooden metre scale, sharp-edged wedge, stable raised platform, weight box/known masses, light thread loops (about 30 cm) and a spirit level. The wedge must be supported safely and kept horizontal; work under a Physics teacher’s supervision.</p>
        <ScaleDiagram unknownSide={unknownSide} />
      </section>

      <section className="mm-section">
        <h3>Mark the pivot and choose the arrangement</h3>
        <div className="mm-field-grid">
          <label className="mm-field">Object whose mass is being determined
            <input aria-label="Unknown object for moments" type="text" maxLength={80} value={objectName} onChange={event => {setObjectName(event.target.value);setTransferStatus("");}} />
          </label>
          <NumberField label="Centre of gravity G position on metre scale" value={pivotPosition}
            onChange={value => {setPivotPosition(value);setTransferStatus("");}}
            hint="Actual position in cm measured from the zero end (0–100 cm)." />
          <label className="mm-field">Side on which the unknown body hangs
            <select aria-label="Unknown body side" value={unknownSide} onChange={event => {setUnknownSide(event.target.value as UnknownMassSide);setTransferStatus("");}}>
              <option value="left">Left of G (known mass right)</option>
              <option value="right">Right of G (known mass left)</option>
            </select>
          </label>
          <label className="mm-field">Known suspended-load description
            <input aria-label="Known suspended load description" type="text" maxLength={160} value={knownLoadDescription}
              onChange={event => {setKnownLoadDescription(event.target.value);setTransferStatus("");}}
              placeholder="e.g. 20 g + 50 g slotted masses" />
            <small>Record what was actually suspended. Include holder/pan mass only when it is known and part of the load.</small>
          </label>
        </div>
      </section>

      <section className="mm-section">
        <h3>Enter at least three balanced observations</h3>
        <p className="mm-copy">Keep the object on one side of G. On the opposite side, adjust the known suspended mass/loop until the scale is horizontal. Use three different known loads (lighter, near and heavier); measure both lever arms from G, not from the scale end.</p>
        <div className="mm-trials">
          {trials.map((trial,index) => (
            <TrialCard key={trial.id} index={index} trial={trial} state={states[index]}
              onChange={(field,value) => updateTrial(trial.id,field,value)} />
          ))}
        </div>
        <div className="mm-actions">
          <button type="button" className="mm-secondary" disabled={trials.length >= MAXIMUM_MOMENT_TRIALS}
            onClick={() => {setTrials(current => [...current,makeMomentTrial(nextId)]);setNextId(current => current+1);setTransferStatus("");}}>
            Add another reading ({trials.length}/{MAXIMUM_MOMENT_TRIALS})
          </button>
          {trials.length > MINIMUM_MOMENT_TRIALS && (
            <button type="button" className="mm-secondary" onClick={() => {setTrials(current => current.slice(0,-1));setTransferStatus("");}}>Remove last reading</button>
          )}
        </div>
      </section>

      <section className="mm-section">
        <h3>Calculation and trial summary</h3>
        <div className="mm-note">
          <strong>Principle of moments:</strong> clockwise moment = anticlockwise moment. If M1 is the known mass at arm l1 and M2 is the unknown mass at arm l2, then M1 × l1 = M2 × l2 and M2 = (M1 × l1) / l2.
        </div>
        {summary.ok ? (
          <>
            <div className="mm-table-wrap">
              <table className="mm-table">
                <thead><tr><th>Reading</th><th>Known mass M1 (g)</th><th>Known arm l1 (cm)</th><th>Unknown arm l2 (cm)</th><th>Unknown mass M2 (g)</th></tr></thead>
                <tbody>{validStates.map((state,index)=><tr key={trials[index].id}><td>{index+1}</td><td>{formatMomentMass(state.knownMassG)}</td><td>{formatMomentMass(state.knownArmCm)}</td><td>{formatMomentMass(state.unknownArmCm)}</td><td>{formatMomentMass(state.unknownMassG)}</td></tr>)}</tbody>
              </table>
            </div>
            <div className="mm-summary">
              <div><span>Mean estimated mass</span><strong>{formatMomentMass(summary.meanMassG)} g</strong></div>
              <div><span>Lowest trial estimate</span><strong>{formatMomentMass(summary.minimumMassG)} g</strong></div>
              <div><span>Highest trial estimate</span><strong>{formatMomentMass(summary.maximumMassG)} g</strong></div>
            </div>
          </>
        ) : (
          <div className="mm-error" role="status">{summary.error || "Complete valid readings to calculate the mass."}</div>
        )}
        {!allComplete && <p className="mm-muted">Every visible row must be complete and valid. The pivot position also has to leave enough scale length for both loops.</p>}
      </section>

      <section className="mm-section">
        <h3>Before saving the practical record</h3>
        <div className="mm-checks">
          {(Object.keys(checkLabels) as (keyof SetupChecks)[]).map(key=>(
            <label key={key}><input type="checkbox" checked={checks[key]} onChange={event=>updateCheck(key,event.target.checked)} />{checkLabels[key]}</label>
          ))}
        </div>
      </section>

      <div className="mm-warning">The calculated mean uses learner-entered masses and distances. It does not correct for a non-uniform metre scale, an incorrectly marked centre of gravity, wedge friction, a tilted scale, thread alignment or unverified standard masses. No certified mass uncertainty/calibration is claimed.</div>
      <div className="mm-actions">
        <button type="button" onClick={save} disabled={!ready}>Save mass estimate and raw readings to Observation Notebook</button>
        <span>{transferStatus || (!ready ? "Enter three distinct valid known masses, both lever arms, the actual G position, load description and all setup confirmations before saving." : "Ready to save the learner-entered result and evidence notes.")}</span>
      </div>
    </section>
  );
}
