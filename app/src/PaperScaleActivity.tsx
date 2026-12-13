import { useMemo, useState } from "react";
import { calculatePaperScaleReading, evaluatePaperScaleSegment, type PaperScaleLeastCount } from "./paperScale";
import { createInstrumentTransfer, type InstrumentTransferHandler } from "./instrumentTransfer";

type CheckKey = "built02" | "built05" | "referenceCompared" | "objectMeasured" | "parallax";
const checksText: Record<CheckKey, string> = {
  built02: "I physically drew the 0.2 cm paper scale and can identify its full-centimetre and fine graduations.",
  built05: "I physically drew the 0.5 cm paper scale and can identify its full-centimetre and half-centimetre graduations.",
  referenceCompared: "I counted the fine intervals on each 5 cm segment and measured both paper segments against the separate reference ruler.",
  objectMeasured: "I measured the same real object with both paper scales and entered my own readings.",
  parallax: "I aligned one end with a full-centimetre mark and viewed the other end directly from above to reduce parallax."
};

function NumberField({ label, value, onChange, step = "1", hint }: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  step?: string;
  hint?: string;
}) {
  return (
    <label className="ps-field">
      <span>{label}</span>
      <input aria-label={label} type="number" min="0" step={step} value={value} onChange={event => onChange(event.target.value)} />
      {hint && <small>{hint}</small>}
    </label>
  );
}

function ScaleCheckCard({ title, kind, subdivisions, span, onSubdivisions, onSpan, result }: {
  title: string;
  kind: PaperScaleLeastCount;
  subdivisions: string;
  span: string;
  onSubdivisions: (value: string) => void;
  onSpan: (value: string) => void;
  result: ReturnType<typeof evaluatePaperScaleSegment>;
}) {
  return (
    <section className="ps-card">
      <h4>{title}</h4>
      <p>Count the small intervals between the 0 cm and 5 cm marks on the paper scale. The expected count is <strong>{result.expectedDivisions}</strong>.</p>
      <NumberField label={title + ": small intervals counted across 5 cm"} value={subdivisions} onChange={onSubdivisions} hint="Count spaces between lines, not the lines themselves." />
      <NumberField label={title + ": measured 5 cm segment length"} value={span} onChange={onSpan} step="any" hint="Read the paper scale's 5 cm span using the separate reference ruler; enter the observed length in cm." />
      {result.complete && (
        <div className={result.countMatches ? "ps-result ps-result-neutral" : "ps-result ps-result-warning"} role="status">
          <strong>{result.countMatches ? "Division-count check matches" : "Division-count check does not match"}</strong>
          <span>Observed {result.observedDivisions} intervals; expected {result.expectedDivisions}.</span>
          <span>Mean interval from the entered physical comparison: {result.meanDivisionCm?.toFixed(3)} cm (nominal {kind} cm).</span>
          <span>Mean-spacing difference: {result.meanDivisionDeviationPercent?.toFixed(2)}% — recorded for review, not an automatic pass/fail tolerance.</span>
        </div>
      )}
    </section>
  );
}

export default function PaperScaleActivity({ onTransfer }: { onTransfer: InstrumentTransferHandler }) {
  const [objectName, setObjectName] = useState("Pencil");
  const [whole02, setWhole02] = useState("");
  const [fraction02, setFraction02] = useState("");
  const [whole05, setWhole05] = useState("");
  const [fraction05, setFraction05] = useState("");
  const [referenceTool, setReferenceTool] = useState("");
  const [referenceLeastCount, setReferenceLeastCount] = useState("");
  const [divisions02, setDivisions02] = useState("");
  const [span02, setSpan02] = useState("");
  const [divisions05, setDivisions05] = useState("");
  const [span05, setSpan05] = useState("");
  const [checks, setChecks] = useState<Record<CheckKey, boolean>>({
    built02: false, built05: false, referenceCompared: false, objectMeasured: false, parallax: false
  });
  const [transferStatus, setTransferStatus] = useState("");

  const reading02 = calculatePaperScaleReading("0.2", whole02, fraction02);
  const reading05 = calculatePaperScaleReading("0.5", whole05, fraction05);
  const check02 = useMemo(() => evaluatePaperScaleSegment("0.2", divisions02, span02, referenceLeastCount), [divisions02, span02, referenceLeastCount]);
  const check05 = useMemo(() => evaluatePaperScaleSegment("0.5", divisions05, span05, referenceLeastCount), [divisions05, span05, referenceLeastCount]);
  const complete = objectName.trim().length > 0 && objectName.trim().length <= 80 &&
    referenceTool.trim().length > 0 && referenceTool.trim().length <= 120 &&
    reading02 !== null && reading05 !== null &&
    check02.complete && check02.countMatches && check05.complete && check05.countMatches &&
    Object.values(checks).every(Boolean);
  const updateCheck = (key: CheckKey, value: boolean) => {
    setChecks(current => ({ ...current, [key]: value }));
    setTransferStatus("");
  };
  const save = () => {
    if (!complete || reading02 === null || reading05 === null) return;
    const common = [
      "RBSE-XI-PHY-ACT-A01; RBSE Class XI Syllabus 2026-27 user-uploaded PDF, page 118: title specifies 0.2 cm and 0.5 cm only.",
      "Comparable construction source: NCERT Class XI Physics Laboratory Manual 2025-26, Activity 1, PDF pp.1-2 / printed pp.126-127, https://ncert.nic.in/pdf/publication/sciencelaboratorymanuals/classXI/physics/kelm108.pdf. Comparable method only; not an RBSE method approval.",
      "Object recorded: " + objectName.trim() + ". Reference instrument: " + referenceTool.trim() + "; reference instrument least count=" + referenceLeastCount + " cm."
    ];
    const notes02 = [
      ...common,
      "Paper scale A: nominal least count 0.2 cm; full-centimetre mark=" + whole02 + " cm; fractional intervals beyond that mark=" + fraction02 + "; reading=" + reading02.toFixed(1) + " cm.",
      "Five-centimetre paper segment: fine intervals counted=" + check02.observedDivisions + " (expected 25); measured paper span=" + check02.measuredSpanCm + " cm; mean interval=" + check02.meanDivisionCm + " cm; mean-spacing difference from nominal=" + check02.meanDivisionDeviationPercent + "%."
    ].join("\n");
    const notes05 = [
      ...common,
      "Paper scale B: nominal least count 0.5 cm; full-centimetre mark=" + whole05 + " cm; fractional half-centimetre intervals beyond that mark=" + fraction05 + "; reading=" + reading05.toFixed(1) + " cm.",
      "Five-centimetre paper segment: fine intervals counted=" + check05.observedDivisions + " (expected 10); measured paper span=" + check05.measuredSpanCm + " cm; mean interval=" + check05.meanDivisionCm + " cm; mean-spacing difference from nominal=" + check05.meanDivisionDeviationPercent + "%."
    ].join("\n");
    const combined = [
      "0.2 cm paper scale: count " + check02.observedDivisions + "/" + check02.expectedDivisions + "; measured 5 cm segment=" + check02.measuredSpanCm + " cm; mean division=" + check02.meanDivisionCm + " cm.",
      "0.5 cm paper scale: count " + check05.observedDivisions + "/" + check05.expectedDivisions + "; measured 5 cm segment=" + check05.measuredSpanCm + " cm; mean division=" + check05.meanDivisionCm + " cm.",
      "Reference ruler least count=" + referenceLeastCount + " cm; instrument=" + referenceTool.trim() + ".",
      "Comparison only: a matching division count and entered span do not certify traceable calibration or line-placement accuracy. Line thickness, paper distortion, ruler calibration and parallax remain possible errors.",
      "Student confirmations: both paper scales physically drawn; both paper segments compared with the separate ruler; same object measured; eye positioned over graduations."
    ].join("\n");
    onTransfer(createInstrumentTransfer("paper-scale", "RBSE-XI-PHY-ACT-A01", [
      {label: "Object length using 0.2 cm paper scale", value: reading02.toFixed(1), unit: "cm", notes: notes02},
      {label: "Object length using 0.5 cm paper scale", value: reading05.toFixed(1), unit: "cm", notes: notes05},
      {label: "Paper-scale division and reference comparison", value: "0.2 cm: " + check02.observedDivisions + "/" + check02.expectedDivisions + "; 0.5 cm: " + check05.observedDivisions + "/" + check05.expectedDivisions, unit: "check", notes: combined}
    ]));
    setTransferStatus("Both paper-scale readings and the reference-comparison record were sent to the local Observation Notebook.");
  };

  return (
    <section className="paper-scale-activity" aria-labelledby="paper-scale-heading">
      <style>{".paper-scale-activity{display:grid;gap:13px;margin:16px 0}.ps-heading{display:grid;gap:5px}.ps-kicker{font-size:8px;font-weight:900;letter-spacing:1px;color:#718398}.ps-heading h2{margin:0;color:#263f5b;font-size:18px}.ps-heading p,.ps-copy,.ps-card p,.ps-muted{font-size:9px;line-height:1.6;color:#718398}.ps-note{padding:11px;border-left:3px solid #6f8eac;background:#f6f9fc;color:#526b85;font-size:9px;line-height:1.6}.ps-note strong{color:#344f6b}.ps-section{display:grid;gap:9px}.ps-section h3{font-size:12px;color:#304a64;margin:0}.ps-steps{display:grid;gap:8px;padding-left:22px;margin:0}.ps-steps li{font-size:9px;line-height:1.6;color:#5c7188;padding-left:3px}.ps-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}.ps-card{display:grid;align-content:start;gap:8px;border:1px solid #e1e8ef;border-radius:9px;background:#fbfcfe;padding:12px;min-width:0}.ps-card h4{font-size:11px;color:#314b67;margin:0}.ps-field{display:grid;gap:5px;min-width:0;color:#536980;font-size:9px;font-weight:750}.ps-field input{width:100%;min-width:0;border:1px solid #dce5ed;border-radius:7px;background:#fff;padding:9px;color:#293f56;font:inherit;font-size:10px}.ps-field small{font-size:8px;line-height:1.5;font-weight:400;color:#8090a1}.ps-result{display:grid;gap:4px;padding:9px;border-radius:8px;font-size:8px;line-height:1.5}.ps-result-neutral{border:1px solid #dfe8ef;background:#f7fafc;color:#526b85}.ps-result-warning{border:1px solid #edd7bd;background:#fff9f2;color:#855a32}.ps-result strong{font-size:9px}.ps-eq{border:1px solid #e2eaf0;border-radius:8px;background:#fff;padding:10px;color:#526981;font-size:9px;line-height:1.6}.ps-eq strong{color:#314d68}.ps-checks{display:grid;gap:8px}.ps-checks label{display:flex;gap:8px;align-items:flex-start;color:#5c7187;font-size:9px;line-height:1.5}.ps-checks input{margin-top:2px;flex:0 0 auto}.ps-readout{padding:10px;border:1px solid #dce8ef;border-radius:8px;background:#f7fafc;color:#425d77;font-size:9px;line-height:1.6}.ps-save{display:flex;align-items:center;gap:10px;flex-wrap:wrap}.ps-save button{border:0;border-radius:8px;background:#355f83;color:#fff;padding:10px 13px;font-size:9px;font-weight:800;cursor:pointer}.ps-save button:disabled{opacity:.45;cursor:not-allowed}.ps-save span{font-size:8px;color:#718398;line-height:1.5}.ps-boundary{padding:10px;border-left:3px solid #c28a3c;background:#fff8ea;color:#775b31;font-size:8px;line-height:1.6}.ps-field-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:9px}@media(max-width:760px){.ps-grid{grid-template-columns:1fr}.ps-field-grid{grid-template-columns:1fr}}"} </style>
      <div className="ps-heading">
        <div className="ps-kicker">RBSE CLASS XI PHYSICS · ACTIVITY A01</div>
        <h2 id="paper-scale-heading">Make a Paper Scale — 0.2 cm and 0.5 cm</h2>
        <p>Build both paper scales, check their marked intervals against a separate ruler, then record the same object's length with each scale.</p>
      </div>

      <div className="ps-note">
        <strong>Source boundary:</strong> the RBSE 2026–27 syllabus lists the activity and the two least counts, but not the detailed construction procedure. The steps below are paraphrased from the NCERT 2025–26 Class XI Physics Laboratory Manual Activity 1 as comparable teaching guidance, not a separate RBSE approval.
      </div>

      <section className="ps-section">
        <h3>Materials listed in the comparable NCERT method</h3>
        <p className="ps-copy">Thick drawing/ivory sheet, white paper, sharp pencil, sharpener, eraser, metre ruler and a fine-tip pen. Use a teacher-supervised safe cutting method only if a paper edge needs trimming.</p>
      </section>

      <section className="ps-section">
        <h3>Construction steps</h3>
        <ol className="ps-steps">
          <li>Fold the white sheet lengthwise. Draw a straight baseline AB of 30 cm on one half. Mark A as 0, then mark every 1 cm from 0 to 30 cm.</li>
          <li>At each 1 cm point, draw a fine perpendicular guide line 5 cm long. Keep the baseline and guide lines thin and sharp.</li>
          <li><strong>For 0.2 cm:</strong> draw five parallel guide lines at 1, 2, 3, 4 and 5 cm above AB. Join the top-left point D on the 5 cm guide to the 1 cm point on AB. Its intersections with the four lower guides define 0.2, 0.4, 0.6 and 0.8 cm subdivisions.</li>
          <li><strong>For 0.5 cm:</strong> on the other half, draw a new 30 cm baseline and repeat the 1 cm marks and perpendicular guides. Draw only two parallel guides at 1 and 2 cm, then join the top-left point D to the 1 cm point on AB. The middle guide provides the half-centimetre subdivision.</li>
          <li>Label the main centimetre marks and fine subdivisions clearly with a fine-tip pen. Keep each 5 cm construction strip aligned with its corresponding 1 cm baseline intervals.</li>
          <li>To measure an object, align one end with a full-centimetre mark. Read the other end on the diagonal subdivision, viewing directly from above to reduce parallax.</li>
        </ol>
      </section>

      <section className="ps-section">
        <h3>Record the object measurements</h3>
        <label className="ps-field">Object measured
          <input aria-label="Object measured" type="text" maxLength={80} value={objectName} onChange={event => {setObjectName(event.target.value); setTransferStatus("");}} />
        </label>
        <div className="ps-grid">
          <section className="ps-card">
            <h4>Paper scale A · least count 0.2 cm</h4>
            <div className="ps-field-grid">
              <NumberField label="0.2 cm scale: full-centimetre mark" value={whole02} onChange={value => {setWhole02(value); setTransferStatus("");}} />
              <NumberField label="0.2 cm scale: fractional divisions beyond that mark" value={fraction02} onChange={value => {setFraction02(value); setTransferStatus("");}} hint="Enter 0–4 small divisions." />
            </div>
            <div className="ps-readout" aria-live="polite">
              {reading02 === null ? "Enter a whole-centimetre mark and 0–4 fractional divisions." : "Length = " + whole02 + " + (" + fraction02 + " × 0.2) = " + reading02.toFixed(1) + " cm"}
            </div>
          </section>
          <section className="ps-card">
            <h4>Paper scale B · least count 0.5 cm</h4>
            <div className="ps-field-grid">
              <NumberField label="0.5 cm scale: full-centimetre mark" value={whole05} onChange={value => {setWhole05(value); setTransferStatus("");}} />
              <NumberField label="0.5 cm scale: fractional divisions beyond that mark" value={fraction05} onChange={value => {setFraction05(value); setTransferStatus("");}} hint="Enter 0–1 half-centimetre divisions." />
            </div>
            <div className="ps-readout" aria-live="polite">
              {reading05 === null ? "Enter a whole-centimetre mark and 0–1 fractional divisions." : "Length = " + whole05 + " + (" + fraction05 + " × 0.5) = " + reading05.toFixed(1) + " cm"}
            </div>
          </section>
        </div>
      </section>

      <section className="ps-section">
        <h3>Record the physical spacing comparison</h3>
        <p className="ps-copy">Use a separate ruler with a known least count. Measure the 0–5 cm major-mark span on each paper scale, then count the fine intervals across that same span. Enter what you actually observe; do not copy sample values.</p>
        <label className="ps-field">Reference ruler identity / description
          <input aria-label="Reference ruler identity / description" type="text" maxLength={120} value={referenceTool} onChange={event => {setReferenceTool(event.target.value); setTransferStatus("");}} />
        </label>
        <NumberField label="Reference ruler least count" value={referenceLeastCount} onChange={value => {setReferenceLeastCount(value); setTransferStatus("");}} step="any" hint="Enter in cm, e.g. 0.1 only when that is the actual instrument least count." />
        <div className="ps-grid">
          <ScaleCheckCard title="0.2 cm scale" kind="0.2" subdivisions={divisions02} span={span02}
            onSubdivisions={value => {setDivisions02(value); setTransferStatus("");}}
            onSpan={value => {setSpan02(value); setTransferStatus("");}} result={check02} />
          <ScaleCheckCard title="0.5 cm scale" kind="0.5" subdivisions={divisions05} span={span05}
            onSubdivisions={value => {setDivisions05(value); setTransferStatus("");}}
            onSpan={value => {setSpan05(value); setTransferStatus("");}} result={check05} />
        </div>
      </section>

      <section className="ps-section">
        <h3>Before saving your observation</h3>
        <div className="ps-checks">
          {(Object.keys(checksText) as CheckKey[]).map(key => (
            <label key={key}><input type="checkbox" checked={checks[key]} onChange={event => updateCheck(key, event.target.checked)} />{checksText[key]}</label>
          ))}
        </div>
      </section>

      <div className="ps-boundary">A matching count and your entered span only document a construction check. LabVerse cannot see the paper, test line thickness or certify accuracy/calibration. Paper stretch, inaccurate drawing, reference-ruler uncertainty and parallax can still affect the result.</div>

      <div className="ps-save">
        <button type="button" onClick={save} disabled={!complete}>Save both readings and comparison to Observation Notebook</button>
        <span>{transferStatus || (!complete ? "Complete both readings, both 5 cm interval checks, the reference-ruler details and all physical-observation confirmations before saving." : "Ready to save learner-entered observations.")}</span>
      </div>
    </section>
  );
}
