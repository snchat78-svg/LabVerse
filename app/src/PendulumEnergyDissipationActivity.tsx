import { useMemo, useState } from "react";
import { createInstrumentTransfer, type InstrumentTransferHandler } from "./instrumentTransfer";
import {
  formatPendulumDissipationValue,
  PENDULUM_DISSIPATION_MAX_OBSERVATIONS,
  validatePendulumDissipation,
  type PendulumDissipationInput,
  type PendulumDissipationObservationDraft
} from "./pendulumEnergyDissipation";

const SOURCE_NOTE = "RBSE evidence: the uploaded 2026–27 syllabus copy, page 118, confirms the A07 title only; official PDF byte identity/revision remains unverified. Comparable source only: NCERT Manual 13164 Activity 7 (2018; reprints through Aug 2024), printed pp.79–81. It uses A² versus cycle count n, not elapsed seconds, and its printed E_n−E_0 loss header has the opposite sign to a positive loss. This is not RBSE method approval. NCERT source: https://ncert.nic.in/division/dek/pdf/Manual_Secondary_Stage_Physics_Laboratory_Kit-11%2612_EN.pdf.";

type SetupChecks = {
  releaseWithoutPush: boolean;
  sameSwingPlane: boolean;
  readAtTurningPoint: boolean;
  instrumentPlaneRecorded: boolean;
};

type PlotPoint = { id: string; x: number; y: number; label: string };

function blankObservation(id: number): PendulumDissipationObservationDraft {
  return { id, elapsedSeconds: "", completedOscillations: "", amplitudeCm: "" };
}

function PendulumDissipationGraph({
  title,
  xAxisLabel,
  points
}: {
  title: string;
  xAxisLabel: string;
  points: PlotPoint[];
}) {
  const width = 720;
  const height = 370;
  const left = 76;
  const right = 28;
  const top = 24;
  const bottom = 66;
  const plotWidth = width - left - right;
  const plotHeight = height - top - bottom;
  const maxX = Math.max(1, ...points.map(point => point.x)) * 1.12;
  const maxY = Math.max(1, ...points.map(point => point.y)) * 1.12;
  const xPixel = (value: number) => left + (value / maxX) * plotWidth;
  const yPixel = (value: number) => top + (1 - value / maxY) * plotHeight;

  return (
    <div className="peda-plot-wrap">
      <h4>{title}</h4>
      <svg className="peda-plot" viewBox={"0 0 " + width + " " + height} role="img"
        aria-label={title + "; student-entered amplitude-squared points only"}>
        {[0, 1, 2, 3, 4].map(index => {
          const xValue = maxX * index / 4;
          const yValue = maxY * index / 4;
          const x = xPixel(xValue);
          const y = yPixel(yValue);
          return <g key={"grid-" + index}>
            <line x1={x} x2={x} y1={top} y2={top + plotHeight} className="peda-grid" />
            <line x1={left} x2={left + plotWidth} y1={y} y2={y} className="peda-grid" />
            <text x={x} y={top + plotHeight + 20} textAnchor="middle" className="peda-tick">
              {formatPendulumDissipationValue(xValue)}
            </text>
            <text x={left - 10} y={y + 4} textAnchor="end" className="peda-tick">
              {formatPendulumDissipationValue(yValue)}
            </text>
          </g>;
        })}
        <line x1={left} x2={left + plotWidth} y1={top + plotHeight} y2={top + plotHeight} className="peda-axis" />
        <line x1={left} x2={left} y1={top} y2={top + plotHeight} className="peda-axis" />
        {points.map(point => (
          <g key={point.id} className="peda-point">
            <circle cx={xPixel(point.x)} cy={yPixel(point.y)} r="6" />
            <text x={xPixel(point.x) + 9} y={yPixel(point.y) - 8} className="peda-point-label">{point.label}</text>
            <title>{point.label}: x={formatPendulumDissipationValue(point.x)}, A²={formatPendulumDissipationValue(point.y)} cm²</title>
          </g>
        ))}
        <text x={left + plotWidth / 2} y={height - 16} textAnchor="middle" className="peda-axis-title">{xAxisLabel}</text>
        <text x="20" y={top + plotHeight / 2} textAnchor="middle" className="peda-axis-title"
          transform={"rotate(-90 20 " + (top + plotHeight / 2) + ")"}>Amplitude squared A² (cm²)</text>
      </svg>
      <p className="peda-muted">Measured points only. No fitted decay curve, damping coefficient or interpolated observation is generated.</p>
    </div>
  );
}

export default function PendulumEnergyDissipationActivity({
  onTransfer
}: {
  onTransfer: InstrumentTransferHandler;
}) {
  const [dataSource, setDataSource] = useState("");
  const [initialAmplitudeCm, setInitialAmplitudeCm] = useState("");
  const [amplitudeInstrument, setAmplitudeInstrument] = useState("");
  const [amplitudeLeastCountCm, setAmplitudeLeastCountCm] = useState("");
  const [timingInstrument, setTimingInstrument] = useState("");
  const [timingLeastCountSeconds, setTimingLeastCountSeconds] = useState("");
  const [bobMassGrams, setBobMassGrams] = useState("");
  const [massInstrument, setMassInstrument] = useState("");
  const [massLeastCountGrams, setMassLeastCountGrams] = useState("");
  const [stringLengthCm, setStringLengthCm] = useState("");
  const [bobRadiusCm, setBobRadiusCm] = useState("");
  const [lengthInstrument, setLengthInstrument] = useState("");
  const [lengthLeastCountCm, setLengthLeastCountCm] = useState("");
  const [localGravity, setLocalGravity] = useState("");
  const [gravitySource, setGravitySource] = useState("");
  const [initialAngleDegrees, setInitialAngleDegrees] = useState("");
  const [observations, setObservations] = useState<PendulumDissipationObservationDraft[]>([blankObservation(1)]);
  const [nextObservationId, setNextObservationId] = useState(2);
  const [showCycleGraph, setShowCycleGraph] = useState(false);
  const [checks, setChecks] = useState<SetupChecks>({
    releaseWithoutPush: false,
    sameSwingPlane: false,
    readAtTurningPoint: false,
    instrumentPlaneRecorded: false
  });
  const [transferStatus, setTransferStatus] = useState("");

  const input: PendulumDissipationInput = {
    dataSource, initialAmplitudeCm, amplitudeInstrument, amplitudeLeastCountCm,
    timingInstrument, timingLeastCountSeconds, bobMassGrams, massInstrument,
    massLeastCountGrams, stringLengthCm, bobRadiusCm, lengthInstrument,
    lengthLeastCountCm, localGravity, gravitySource, initialAngleDegrees,
    observations
  };
  const validation = useMemo(() => validatePendulumDissipation(input), [
    dataSource, initialAmplitudeCm, amplitudeInstrument, amplitudeLeastCountCm,
    timingInstrument, timingLeastCountSeconds, bobMassGrams, massInstrument,
    massLeastCountGrams, stringLengthCm, bobRadiusCm, lengthInstrument,
    lengthLeastCountCm, localGravity, gravitySource, initialAngleDegrees, observations
  ]);
  const readyToSave = validation.ok && Object.values(checks).every(Boolean);

  const updateObservation = (
    id: number,
    field: keyof Omit<PendulumDissipationObservationDraft, "id">,
    value: string
  ) => {
    setObservations(current => current.map(row => row.id === id ? { ...row, [field]: value } : row));
    setTransferStatus("");
  };

  const addObservation = () => {
    if (observations.length >= PENDULUM_DISSIPATION_MAX_OBSERVATIONS) return;
    setObservations(current => [...current, blankObservation(nextObservationId)]);
    setNextObservationId(current => current + 1);
    setTransferStatus("");
  };

  const removeObservation = (id: number) => {
    if (observations.length <= 1) return;
    setObservations(current => current.filter(row => row.id !== id));
    setTransferStatus("");
  };

  const updateCheck = (field: keyof SetupChecks, checked: boolean) => {
    setChecks(current => ({ ...current, [field]: checked }));
  };

  const save = () => {
    if (!readyToSave || validation.initialAmplitudeCm === null) return;
    const baseline = "Release baseline (time origin, not a stopwatch reading): t=0 s; completed cycles n=0; A0=" +
      formatPendulumDissipationValue(validation.initialAmplitudeCm) + " cm; A0²=" +
      formatPendulumDissipationValue(validation.initialAmplitudeCm ** 2) + " cm².";
    const rawReadings = [
      baseline,
      ...validation.observations.map((reading, index) =>
        "Observation " + (index + 1) + ": actual elapsed time=" +
        formatPendulumDissipationValue(reading.elapsedSeconds) + " s; completed oscillations n=" +
        reading.completedOscillations + "; measured amplitude=" +
        formatPendulumDissipationValue(reading.amplitudeCm) + " cm; A²=" +
        formatPendulumDissipationValue(reading.amplitudeSquaredCm2) + " cm²."
      )
    ].join("\n");

    const energyNotes = validation.energy
      ? "Small-angle estimate only: L=l+r=" +
        formatPendulumDissipationValue(validation.energy.effectiveLengthMetres) + " m; m=" +
        formatPendulumDissipationValue(validation.energy.massKg) + " kg; g=" +
        formatPendulumDissipationValue(validation.energy.localGravity) + " m/s²; E0=" +
        formatPendulumDissipationValue(validation.energy.initialEnergyJ) + " J. For each entered point, positive signed energy reduction is E0−En; values are not clamped if the measured amplitude rises. " +
        validation.energy.readings.slice(1).map((reading, index) =>
          "n=" + reading.completedOscillations + ", t=" +
          formatPendulumDissipationValue(reading.elapsedSeconds) + " s: En=" +
          formatPendulumDissipationValue(reading.remainingEnergyJ) + " J, E0−En=" +
          formatPendulumDissipationValue(reading.positiveEnergyDissipatedJ) + " J"
        ).join("; ") + "."
      : "Energy estimate withheld: " + validation.energyErrors.join(" ");
    const summaryNotes = "A²-versus-time graph uses the learner's actual elapsed seconds. The separate optional A²-versus-n graph uses completed-cycle counts; n is never converted into seconds. " +
      energyNotes + " No decay fit or damping coefficient is estimated.";
    const provenanceNotes = "Data source: " + dataSource.trim() +
      ". Amplitude instrument / least count: " + amplitudeInstrument.trim() + " / " +
      amplitudeLeastCountCm + " cm. Time instrument / least count: " +
      timingInstrument.trim() + " / " + timingLeastCountSeconds + " s. " +
      "Bob mass: " + (bobMassGrams.trim() || "not entered") + " g; instrument / least count: " +
      (massInstrument.trim() || "not entered") + " / " + (massLeastCountGrams.trim() || "not entered") +
      " g. String length l (suspension to top of bob): " + (stringLengthCm.trim() || "not entered") +
      " cm; bob radius r: " + (bobRadiusCm.trim() || "not entered") + " cm; length instrument / least count: " +
      (lengthInstrument.trim() || "not entered") + " / " + (lengthLeastCountCm.trim() || "not entered") +
      " cm. Local g: " + (localGravity.trim() || "not entered") + " m/s²; source: " +
      (gravitySource.trim() || "not entered") + ". Initial angle: " +
      (initialAngleDegrees.trim() || "not entered") + "°. Setup confirmations: release without push=" +
      checks.releaseWithoutPush + "; same swing plane=" + checks.sameSwingPlane +
      "; read amplitude at turning point=" + checks.readAtTurningPoint +
      "; measuring scale/instrument in swing plane=" + checks.instrumentPlaneRecorded +
      ". " + SOURCE_NOTE +
      " Candidate equipment IDs remain unverified; no school stock, procurement, calibration, RBSE method approval or safety approval is implied.";

    onTransfer(createInstrumentTransfer("pendulum-energy-dissipation", "RBSE-XI-PHY-ACT-A07", [
      {
        label: "ACT-A07 amplitude and energy summary",
        value: validation.observations.length + " observations",
        unit: "rows",
        notes: summaryNotes
      },
      {
        label: "ACT-A07 raw time, cycle and amplitude readings",
        value: validation.observations.length + 1 + " points incl. baseline",
        unit: "points",
        notes: rawReadings
      },
      {
        label: "ACT-A07 instrument, geometry and provenance",
        value: validation.energy ? "Small-angle estimate calculated" : "Energy estimate withheld",
        unit: "setup",
        notes: provenanceNotes
      }
    ]));
    setTransferStatus("Raw amplitude, elapsed-time, cycle-count and provenance records sent to the local Observation Notebook.");
  };

  const plotPoints: PlotPoint[] = validation.ok && validation.initialAmplitudeCm !== null
    ? [
        {
          id: "baseline",
          x: 0,
          y: validation.initialAmplitudeCm ** 2,
          label: "n=0"
        },
        ...validation.observations.map((reading, index) => ({
          id: String(reading.id),
          x: reading.elapsedSeconds,
          y: reading.amplitudeSquaredCm2,
          label: "R" + (index + 1)
        }))
      ]
    : [];
  const cyclePlotPoints: PlotPoint[] = plotPoints.map((point, index) => ({
    ...point,
    x: index === 0 ? 0 : validation.observations[index - 1].completedOscillations
  }));

  return (
    <section className="pendulum-dissipation" aria-labelledby="pendulum-dissipation-heading">
      <style>{".pendulum-dissipation{display:grid;gap:14px;margin:16px 0;color:#38516b}.peda-heading{display:grid;gap:5px}.peda-heading h2{margin:0;color:#263f5b;font-size:18px}.peda-heading p,.peda-muted,.peda-copy{font-size:9px;line-height:1.6;color:#718398}.peda-kicker{font-size:8px;font-weight:900;letter-spacing:1px;color:#718398}.peda-note{padding:11px;border-left:3px solid #6f8eac;background:#f6f9fc;color:#526b85;font-size:9px;line-height:1.6}.peda-warning{border-left-color:#c28a3c;background:#fff8ea;color:#775b31}.peda-section{display:grid;gap:9px}.peda-section h3{font-size:12px;color:#304a64;margin:0}.peda-section h4{margin:2px 0 8px;font-size:11px;color:#304a64}.peda-fields{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}.peda-field{display:grid;gap:5px;min-width:0;color:#536980;font-size:9px;font-weight:750}.peda-field input{width:100%;min-width:0;box-sizing:border-box;border:1px solid #dce5ed;border-radius:7px;background:#fff;padding:9px;color:#293f56;font:inherit;font-size:10px}.peda-observation{display:grid;gap:10px;padding:12px;border:1px solid #e2eaf0;border-radius:10px;background:#fff}.peda-observation-head{display:flex;justify-content:space-between;align-items:center;gap:10px;color:#344e68;font-size:10px;font-weight:800}.peda-actions{display:flex;gap:10px;align-items:center;flex-wrap:wrap}.peda-button{border:0;border-radius:8px;background:#355f83;color:#fff;padding:9px 12px;font-size:9px;font-weight:800;cursor:pointer}.peda-button:disabled{opacity:.45;cursor:not-allowed}.peda-secondary{background:#fff;color:#46627d;border:1px solid #dce5ed}.peda-errors,.peda-result{padding:10px;border-radius:8px;font-size:9px;line-height:1.6}.peda-errors{border:1px solid #edd7bd;background:#fff9f2;color:#855a32}.peda-result{border-left:3px solid #477f69;background:#f3faf6;color:#426957}.peda-checks{display:grid;gap:8px}.peda-checks label{display:flex;gap:8px;align-items:flex-start;color:#5c7187;font-size:9px;line-height:1.5}.peda-checks input{margin-top:2px;flex:0 0 auto}.peda-plot-wrap{border:1px solid #e2eaf0;border-radius:10px;background:#fff;padding:8px;overflow:auto}.peda-plot{display:block;width:100%;min-width:480px;height:auto}.peda-grid{stroke:#e0e8ef;stroke-width:1}.peda-axis{stroke:#314b66;stroke-width:1.8}.peda-tick{font-size:10px;fill:#62778c}.peda-axis-title{font-size:12px;font-weight:700;fill:#3e5871}.peda-point circle{fill:#315f83;stroke:#fff;stroke-width:1.3}.peda-point-label{font-size:10px;fill:#315f83;font-weight:800}.peda-status{font-size:8px;color:#718398;line-height:1.5}@media(max-width:720px){.peda-fields{grid-template-columns:1fr}}"} </style>

      <div className="peda-heading">
        <div className="peda-kicker">RBSE CLASS XI PHYSICS · ACTIVITY A07</div>
        <h2 id="pendulum-dissipation-heading">Study Energy Dissipation of a Simple Pendulum over Time</h2>
        <p>Record your own amplitude readings with their actual elapsed seconds and completed-cycle counts as separate measurements.</p>
      </div>

      <div className="peda-note">
        <strong>Source boundary:</strong> the uploaded RBSE 2026–27 syllabus copy, page 118, confirms the activity title only. The NCERT Manual 13164 Activity 7 is comparable guidance, not an RBSE-approved method. It plots amplitude squared against cycle count n, not seconds. The elapsed-time graph below therefore uses only the stopwatch times you actually enter.
      </div>
      <div className="peda-note peda-warning">
        This is a student-input worksheet, not a live pendulum, sensor, damping solver or 3D apparatus. No readings are prefilled. The NCERT small-angle energy expression is only an approximation; energy is withheld until every required measured input and source detail is present. This worksheet is not an instruction or approval to perform a physical experiment.
      </div>

      <section className="peda-section">
        <h3>1. Observation source and measuring instruments</h3>
        <div className="peda-fields">
          <label className="peda-field">Practical record / data source
            <input aria-label="Pendulum energy data source" maxLength={120} value={dataSource} onChange={event => {setDataSource(event.target.value);setTransferStatus("");}} placeholder="Record book / observation ID / sourced dataset" />
          </label>
          <label className="peda-field">Amplitude instrument actually used
            <input aria-label="Pendulum amplitude instrument" maxLength={80} value={amplitudeInstrument} onChange={event => {setAmplitudeInstrument(event.target.value);setTransferStatus("");}} placeholder="Instrument used for amplitude" />
          </label>
          <label className="peda-field">Amplitude instrument least count (cm)
            <input aria-label="Pendulum amplitude least count cm" type="number" min="0" step="any" value={amplitudeLeastCountCm} onChange={event => {setAmplitudeLeastCountCm(event.target.value);setTransferStatus("");}} placeholder="Declared least count" />
          </label>
          <label className="peda-field">Elapsed-time instrument actually used
            <input aria-label="Pendulum time instrument" maxLength={80} value={timingInstrument} onChange={event => {setTimingInstrument(event.target.value);setTransferStatus("");}} placeholder="Instrument used for actual elapsed time" />
          </label>
          <label className="peda-field">Time instrument least count (s)
            <input aria-label="Pendulum time least count s" type="number" min="0" step="any" value={timingLeastCountSeconds} onChange={event => {setTimingLeastCountSeconds(event.target.value);setTransferStatus("");}} placeholder="Declared least count" />
          </label>
          <label className="peda-field">Initial amplitude A₀ (cm)
            <input aria-label="Pendulum initial amplitude cm" type="number" min="0" step="any" value={initialAmplitudeCm} onChange={event => {setInitialAmplitudeCm(event.target.value);setTransferStatus("");}} placeholder="Actual starting amplitude; no example is prefilled" />
          </label>
        </div>
      </section>

      <section className="peda-section">
        <h3>2. Later observations — keep seconds and cycles separate</h3>
        <p className="peda-muted">Elapsed time is measured from the release time origin. Enter the completed oscillations counted at that reading as a separate whole number. The worksheet does not convert n into seconds or force amplitude to decrease monotonically.</p>
        {observations.map((row, index) => (
          <div className="peda-observation" key={row.id}>
            <div className="peda-observation-head">
              <span>Observation {index + 1}</span>
              <button type="button" className="peda-button peda-secondary" aria-label={"Remove pendulum observation " + (index + 1)} disabled={observations.length <= 1} onClick={() => removeObservation(row.id)}>Remove</button>
            </div>
            <div className="peda-fields">
              <label className="peda-field">Actual elapsed time (seconds)
                <input aria-label={"Pendulum elapsed seconds " + (index + 1)} type="number" min="0" step="any" maxLength={24} value={row.elapsedSeconds} onChange={event => updateObservation(row.id, "elapsedSeconds", event.target.value)} placeholder="Measured t in s" />
              </label>
              <label className="peda-field">Completed oscillations n (count)
                <input aria-label={"Pendulum completed oscillations " + (index + 1)} type="number" min="1" step="1" value={row.completedOscillations} onChange={event => updateObservation(row.id, "completedOscillations", event.target.value)} placeholder="Counted n" />
              </label>
              <label className="peda-field">Measured amplitude Aₙ (cm)
                <input aria-label={"Pendulum measured amplitude cm " + (index + 1)} type="number" min="0" step="any" value={row.amplitudeCm} onChange={event => updateObservation(row.id, "amplitudeCm", event.target.value)} placeholder="Actual measured amplitude" />
              </label>
            </div>
          </div>
        ))}
        <div className="peda-actions">
          <button type="button" className="peda-button peda-secondary" disabled={observations.length >= PENDULUM_DISSIPATION_MAX_OBSERVATIONS} onClick={addObservation}>Add observation</button>
          <span className="peda-status">{observations.length} / {PENDULUM_DISSIPATION_MAX_OBSERVATIONS} later observations</span>
        </div>
      </section>

      {validation.errors.length > 0 && (
        <div className="peda-errors" role="alert">
          <strong>Complete or correct the observation record</strong>
          <ul>{validation.errors.map((error, index) => <li key={index}>{error}</li>)}</ul>
        </div>
      )}

      <section className="peda-section">
        <h3>3. Measured amplitude-squared graph</h3>
        {validation.ok ? (
          <>
            <PendulumDissipationGraph
              title="A² against actual elapsed time"
              xAxisLabel="Measured elapsed time t (s)"
              points={plotPoints}
            />
            <label className="peda-checks">
              <span><input type="checkbox" checked={showCycleGraph} onChange={event => setShowCycleGraph(event.target.checked)} /> Show separate NCERT-comparable A² versus completed-cycle-count n graph</span>
            </label>
            {showCycleGraph && (
              <PendulumDissipationGraph
                title="A² against completed oscillation count (NCERT-comparable x-axis)"
                xAxisLabel="Completed oscillations n (count)"
                points={cyclePlotPoints}
              />
            )}
          </>
        ) : (
          <p className="peda-muted">The graph appears after the source, instrument resolutions, initial amplitude and at least one complete later observation are entered.</p>
        )}
      </section>

      <section className="peda-section">
        <h3>4. Optional small-angle energy estimate — no defaults are assumed</h3>
        <p className="peda-muted">For this approximation, L = l + r, where l is measured from the suspension point to the top of the bob and r is the bob radius. Eₙ = ½(mg/L)Aₙ². Convert m to kg and L and A to metres. A measured starting angle no greater than 15° is required for this comparison. The energy estimate is withheld if any input or its source/instrument record is missing.</p>
        <div className="peda-fields">
          <label className="peda-field">Measured bob mass (g)
            <input aria-label="Pendulum bob mass g" type="number" min="0" step="any" value={bobMassGrams} onChange={event => {setBobMassGrams(event.target.value);setTransferStatus("");}} placeholder="Actual measured mass" />
          </label>
          <label className="peda-field">Mass instrument actually used
            <input aria-label="Pendulum mass instrument" maxLength={80} value={massInstrument} onChange={event => {setMassInstrument(event.target.value);setTransferStatus("");}} placeholder="Balance / spring balance named in record" />
          </label>
          <label className="peda-field">Mass instrument least count (g)
            <input aria-label="Pendulum mass least count g" type="number" min="0" step="any" value={massLeastCountGrams} onChange={event => {setMassLeastCountGrams(event.target.value);setTransferStatus("");}} placeholder="Declared least count" />
          </label>
          <label className="peda-field">String length l — suspension point to bob top (cm)
            <input aria-label="Pendulum string length cm" type="number" min="0" step="any" value={stringLengthCm} onChange={event => {setStringLengthCm(event.target.value);setTransferStatus("");}} placeholder="Measured length l" />
          </label>
          <label className="peda-field">Bob radius r (cm)
            <input aria-label="Pendulum bob radius cm" type="number" min="0" step="any" value={bobRadiusCm} onChange={event => {setBobRadiusCm(event.target.value);setTransferStatus("");}} placeholder="Measured radius r" />
          </label>
          <label className="peda-field">Length instrument actually used
            <input aria-label="Pendulum length instrument" maxLength={80} value={lengthInstrument} onChange={event => {setLengthInstrument(event.target.value);setTransferStatus("");}} placeholder="Instrument used for l and r" />
          </label>
          <label className="peda-field">Length instrument least count (cm)
            <input aria-label="Pendulum length least count cm" type="number" min="0" step="any" value={lengthLeastCountCm} onChange={event => {setLengthLeastCountCm(event.target.value);setTransferStatus("");}} placeholder="Declared least count" />
          </label>
          <label className="peda-field">Local gravitational acceleration g (m/s²)
            <input aria-label="Pendulum local gravity" type="number" min="0" step="any" value={localGravity} onChange={event => {setLocalGravity(event.target.value);setTransferStatus("");}} placeholder="Enter a sourced value; no default" />
          </label>
          <label className="peda-field">Source/version for local g
            <input aria-label="Pendulum gravity source" maxLength={120} value={gravitySource} onChange={event => {setGravitySource(event.target.value);setTransferStatus("");}} placeholder="Source, version or teacher-provided record" />
          </label>
          <label className="peda-field">Measured initial angular displacement (degrees)
            <input aria-label="Pendulum initial angle degrees" type="number" min="0" max="15" step="any" value={initialAngleDegrees} onChange={event => {setInitialAngleDegrees(event.target.value);setTransferStatus("");}} placeholder="Measured angle, ≤15°" />
          </label>
        </div>
        {validation.energy ? (
          <div className="peda-result" role="status">
            <p>Small-angle approximation only: L = <strong>{formatPendulumDissipationValue(validation.energy.effectiveLengthMetres)} m</strong>; m = <strong>{formatPendulumDissipationValue(validation.energy.massKg)} kg</strong>; g = <strong>{formatPendulumDissipationValue(validation.energy.localGravity)} m/s²</strong>.</p>
            <p>Initial energy E₀ = <strong>{formatPendulumDissipationValue(validation.energy.initialEnergyJ)} J</strong>.</p>
            {validation.energy.readings.slice(1).map((reading, index) => (
              <p key={reading.id}>Observation {index + 1}: Eₙ = <strong>{formatPendulumDissipationValue(reading.remainingEnergyJ)} J</strong>; signed change Eₙ−E₀ = <strong>{formatPendulumDissipationValue(reading.signedEnergyChangeJ)} J</strong>; positive-loss definition E₀−Eₙ = <strong>{formatPendulumDissipationValue(reading.positiveEnergyDissipatedJ)} J</strong>.
                {reading.positiveEnergyDissipatedJ < 0 ? " Negative signed result: this entered amplitude is above the baseline; it is retained, not clamped to zero." : ""}
              </p>
            ))}
          </div>
        ) : (
          <div className="peda-note" role="note">
            <strong>Energy calculation withheld.</strong>
            <ul>{validation.energyErrors.map((error, index) => <li key={index}>{error}</li>)}</ul>
          </div>
        )}
      </section>

      <section className="peda-section">
        <h3>5. Confirm how the observations were recorded</h3>
        <div className="peda-checks">
          <label><input type="checkbox" checked={checks.releaseWithoutPush} onChange={event => updateCheck("releaseWithoutPush", event.target.checked)} />The baseline source record states that the bob was released without an added push.</label>
          <label><input type="checkbox" checked={checks.sameSwingPlane} onChange={event => updateCheck("sameSwingPlane", event.target.checked)} />The observed swing stayed in one plane for the recorded readings.</label>
          <label><input type="checkbox" checked={checks.readAtTurningPoint} onChange={event => updateCheck("readAtTurningPoint", event.target.checked)} />Amplitude readings were taken at the recorded turning points.</label>
          <label><input type="checkbox" checked={checks.instrumentPlaneRecorded} onChange={event => updateCheck("instrumentPlaneRecorded", event.target.checked)} />The amplitude instrument position/scale plane is described in the source record.</label>
        </div>
      </section>

      <div className="peda-actions">
        <button type="button" className="peda-button" disabled={!readyToSave} onClick={save}>Save ACT-A07 observations to Notebook</button>
        <span className="peda-status">{transferStatus || (!readyToSave ? "Enter all graph observations and source/instrument details, then confirm the observation-record checks." : "Ready to save three local, traceable records. Energy may remain withheld if its optional inputs are incomplete.")}</span>
      </div>
    </section>
  );
}
