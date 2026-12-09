import { useMemo, useState } from "react";
import { createInstrumentTransfer, type InstrumentTransferHandler } from "./instrumentTransfer";
import {
  calculateEffectiveLengthCm,
  calculateMeanElapsedTime,
  calculatePendulumPeriod,
  formatPendulumValue,
  summarizeSimplePendulum,
  type PendulumReading
} from "./simplePendulum";

type TrialDraft = {
  id: number;
  stringLength: string;
  oscillations: string;
  time1: string;
  time2: string;
  time3: string;
};

type TrialState =
  | { kind: "empty" }
  | { kind: "incomplete"; error: string }
  | { kind: "invalid"; error: string }
  | {
      kind: "valid";
      stringLengthCm: number;
      effectiveLengthCm: number;
      oscillations: number;
      times: [number, number, number];
      meanElapsedSeconds: number;
      periodSeconds: number;
      periodSquaredSeconds: number;
    };

type SetupChecks = {
  smallAngle: boolean;
  planarMotion: boolean;
  standSecure: boolean;
  freeClearSwing: boolean;
};

type PlotPoint = { x: number; y: number };

function makeTrial(id: number): TrialDraft {
  return { id, stringLength: "", oscillations: "25", time1: "", time2: "", time3: "" };
}

function evaluateTrial(
  trial: TrialDraft,
  bobRadiusCm: number,
  hookLengthCm: number
): TrialState {
  const required = [trial.stringLength, trial.oscillations, trial.time1, trial.time2, trial.time3];
  if (required.every(value => value.trim() === "")) return { kind: "empty" };
  if (required.some(value => value.trim() === "")) {
    return { kind: "incomplete", error: "Enter string length, oscillation count and all three elapsed-time readings." };
  }
  const stringLengthCm = Number(trial.stringLength);
  const oscillations = Number(trial.oscillations);
  const times = [Number(trial.time1), Number(trial.time2), Number(trial.time3)] as [number, number, number];
  if (!Number.isFinite(stringLengthCm) || stringLengthCm <= 0 ||
      !Number.isInteger(oscillations) || oscillations <= 0 ||
      times.some(time => !Number.isFinite(time) || time <= 0)) {
    return { kind: "invalid", error: "Length and all elapsed times must be positive; n must be a positive whole number." };
  }
  const effectiveLengthCm = calculateEffectiveLengthCm(stringLengthCm, bobRadiusCm, hookLengthCm);
  const meanElapsedSeconds = calculateMeanElapsedTime(times);
  if (effectiveLengthCm === null || meanElapsedSeconds === null) {
    return { kind: "invalid", error: "Check bob radius and hook length, then enter three valid elapsed-time readings." };
  }
  const periodSeconds = calculatePendulumPeriod(meanElapsedSeconds, oscillations);
  if (periodSeconds === null) return { kind: "invalid", error: "The time period could not be calculated." };
  return {
    kind: "valid",
    stringLengthCm,
    effectiveLengthCm,
    oscillations,
    times,
    meanElapsedSeconds,
    periodSeconds,
    periodSquaredSeconds: periodSeconds * periodSeconds
  };
}

function buildNotes(
  states: TrialState[],
  radius: number,
  hookLength: number,
  meterLeastCountMm: number,
  stopwatchLeastCount: number,
  checks: SetupChecks,
  summary: ReturnType<typeof summarizeSimplePendulum>
): string {
  const setup = [
    "Small angular displacement not more than 15 degrees: " + (checks.smallAngle ? "confirmed" : "not confirmed"),
    "Motion in one vertical plane; no bob spin, vertical bob motion or elliptical path: " + (checks.planarMotion ? "confirmed" : "not confirmed"),
    "Clamp stand and split-cork support are firm: " + (checks.standSecure ? "confirmed" : "not confirmed"),
    "Bob swings freely without touching the table or floor: " + (checks.freeClearSwing ? "confirmed" : "not confirmed")
  ];
  const observations = states.flatMap((state, index) => state.kind === "valid" ? [
    "Reading " + (index + 1) + ": string l=" + formatPendulumValue(state.stringLengthCm, 3) +
      " cm; effective L=" + formatPendulumValue(state.effectiveLengthCm, 3) + " cm; n=" +
      state.oscillations + "; repeated t=" + state.times.map(value => formatPendulumValue(value, 3)).join("/") +
      " s; mean t=" + formatPendulumValue(state.meanElapsedSeconds, 3) + " s; T=" +
      formatPendulumValue(state.periodSeconds) + " s; T2=" +
      formatPendulumValue(state.periodSquaredSeconds) + " s2"
  ] : []);
  if (!summary) return "";
  return [
    "Practical: RBSE-XI-PHY-EXP-06 — simple pendulum L–T and L–T2 graphs; seconds pendulum effective length.",
    "Comparable method: NCERT Manual of Secondary Stage Physics Laboratory Kit, Experiment 6, printed pages 23–26; not an RBSE procedure approval.",
    "Effective length L = string length l + bob radius r + hook length e. Period T = mean elapsed time for n oscillations divided by n.",
    "Common inputs: bob radius r=" + formatPendulumValue(radius, 3) + " cm; hook length e=" +
      formatPendulumValue(hookLength, 3) + " cm; metre-scale least count=" +
      formatPendulumValue(meterLeastCountMm, 3) + " mm; stopwatch least count=" +
      formatPendulumValue(stopwatchLeastCount, 4) + " s.",
    ...setup,
    "Raw readings and derived values:",
    ...observations,
    "T2 versus L linear fit: slope=" + formatPendulumValue(summary.regression.slope) +
      " s2/m; intercept=" + formatPendulumValue(summary.regression.intercept) +
      " s2; R2=" + formatPendulumValue(summary.regression.rSquared) + ".",
    "Seconds-pendulum effective length at T2=4 s2: " +
      formatPendulumValue(summary.secondsPendulumLengthMetres * 100, 3) + " cm (" +
      (summary.withinMeasuredLengthRange ? "within measured length span" : "outside measured length span; extrapolated") + ").",
    "Apparent g derived from the simple-pendulum model and the fitted slope: " +
      formatPendulumValue(summary.apparentGravity, 4) + " m/s2. It is a fit-derived estimate, not a local gravity reference measurement.",
    "Model assumptions: small-angle approximation; air buoyancy and viscous damping can affect the measured period. All times and lengths are learner-entered; the app does not sense an apparatus."
  ].join("\n");
}

function PendulumGraph({
  title,
  points,
  fit,
  curve
}: {
  title: string;
  points: PlotPoint[];
  fit: { slope: number; intercept: number } | null;
  curve: "period" | "squared";
}) {
  const width = 480, height = 280;
  const left = 56, right = 18, top = 18, bottom = 48;
  const innerWidth = width - left - right, innerHeight = height - top - bottom;
  const minX = Math.min(...points.map(point => point.x));
  const maxX = Math.max(...points.map(point => point.x));
  const maxY = Math.max(...points.map(point => point.y), 0);
  const yMax = maxY > 0 ? maxY * 1.16 : 1;
  const xSpan = maxX > minX ? maxX - minX : 1;
  const x = (value: number) => left + ((value - minX) / xSpan) * innerWidth;
  const y = (value: number) => top + innerHeight - (value / yMax) * innerHeight;
  const orderedPoints = [...points].sort((a, b) => a.x - b.x);
  const pointString = orderedPoints.map(point => x(point.x) + "," + y(point.y)).join(" ");
  const xTicks = [minX, (minX + maxX) / 2, maxX];
  const yTicks = [0, yMax / 2, yMax];
  const fitPath = fit ? Array.from({length: 51}, (_, index) => {
    const xValue = minX + (xSpan * index) / 50;
    const linearValue = Math.max(0, fit.intercept + fit.slope * xValue);
    const yValue = curve === "period" ? Math.sqrt(linearValue) : linearValue;
    return (index === 0 ? "M " : "L ") + x(xValue) + " " + y(yValue);
  }).join(" ") : "";

  return (
    <section className="pendulum-graph-card">
      <h3>{title}</h3>
      <svg className={"pendulum-graph pendulum-graph-" + curve} viewBox={"0 0 " + width + " " + height}
        role="img" aria-label={title + " using six or more measured points"}>
        <line x1={left} y1={top + innerHeight} x2={left + innerWidth} y2={top + innerHeight} className="pendulum-axis" />
        <line x1={left} y1={top} x2={left} y2={top + innerHeight} className="pendulum-axis" />
        {xTicks.map((value, index) => (
          <g key={"x-tick-" + index}>
            <line x1={x(value)} y1={top + innerHeight} x2={x(value)} y2={top + innerHeight + 5} className="pendulum-axis" />
            <text x={x(value)} y={top + innerHeight + 18} textAnchor="middle" className="pendulum-tick-label">{value.toFixed(2)}</text>
          </g>
        ))}
        {yTicks.map((value, index) => (
          <g key={"y-tick-" + index}>
            <line x1={left - 5} y1={y(value)} x2={left} y2={y(value)} className="pendulum-axis" />
            <text x={left - 8} y={y(value) + 3} textAnchor="end" className="pendulum-tick-label">{value.toFixed(2)}</text>
          </g>
        ))}
        {fitPath && <path d={fitPath} className="pendulum-fit-curve" />}
        <polyline points={pointString} className="pendulum-data-line" />
        {orderedPoints.map((point, index) => <circle key={index} cx={x(point.x)} cy={y(point.y)} r="4" className="pendulum-data-point" />)}
        <text x={left + innerWidth / 2} y={height - 9} textAnchor="middle" className="pendulum-axis-label">Effective length L (m)</text>
        <text x="14" y={top + innerHeight / 2} transform={"rotate(-90 14 " + (top + innerHeight / 2) + ")"} textAnchor="middle" className="pendulum-axis-label">
          {curve === "period" ? "Period T (s)" : "Period squared T² (s²)"}
        </text>
      </svg>
      <p>{curve === "period"
        ? "Measured L–T points with the smooth square-root trend implied by the fitted T²–L relation."
        : "Measured L–T² points and the least-squares straight-line fit."}</p>
    </section>
  );
}

export default function SimplePendulumCalculator({ onTransfer }: { onTransfer: InstrumentTransferHandler }) {
  const [bobRadius, setBobRadius] = useState("");
  const [hookLength, setHookLength] = useState("");
  const [meterLeastCount, setMeterLeastCount] = useState("");
  const [stopwatchLeastCount, setStopwatchLeastCount] = useState("");
  const [trials, setTrials] = useState<TrialDraft[]>(Array.from({length: 6}, (_, index) => makeTrial(index + 1)));
  const [nextId, setNextId] = useState(7);
  const [checks, setChecks] = useState<SetupChecks>({
    smallAngle: false, planarMotion: false, standSecure: false, freeClearSwing: false
  });

  const common = {
    radius: Number(bobRadius),
    hook: Number(hookLength),
    meterLc: Number(meterLeastCount),
    stopwatchLc: Number(stopwatchLeastCount)
  };
  const commonReady = [bobRadius, hookLength, meterLeastCount, stopwatchLeastCount].every(value => value.trim() !== "") &&
    Number.isFinite(common.radius) && common.radius > 0 &&
    Number.isFinite(common.hook) && common.hook > 0 &&
    Number.isFinite(common.meterLc) && common.meterLc > 0 &&
    Number.isFinite(common.stopwatchLc) && common.stopwatchLc > 0;

  const states = useMemo(() => trials.map(trial =>
    evaluateTrial(trial, common.radius, common.hook)
  ), [trials, common.radius, common.hook]);
  const validStates = states.filter((state): state is Extract<TrialState, {kind:"valid"}> => state.kind === "valid");
  const allValid = commonReady && states.length >= 6 && states.every(state => state.kind === "valid");
  const distinctLengths = new Set(validStates.map(state => state.effectiveLengthCm)).size;
  const lengthResolutionCm = commonReady ? common.meterLc / 10 : 0;
  const uniqueLengthSpacingReady = allValid && validStates.every((state, index) =>
    index === 0 || Math.abs(state.effectiveLengthCm - validStates[index - 1].effectiveLengthCm) > lengthResolutionCm
  );
  const readings: PendulumReading[] = validStates.map(state => ({
    lengthMetres: state.effectiveLengthCm / 100,
    periodSeconds: state.periodSeconds,
    periodSquaredSeconds: state.periodSquaredSeconds
  }));
  const summary = allValid && distinctLengths >= 6 && uniqueLengthSpacingReady
    ? summarizeSimplePendulum(readings)
    : null;
  const checksReady = Object.values(checks).every(Boolean);
  const notes = summary ? buildNotes(states, common.radius, common.hook, common.meterLc, common.stopwatchLc, checks, summary) : "";
  const canTransfer = Boolean(summary) && checksReady && notes.length <= 1750;
  const minimumElapsed = validStates.length > 0
    ? Math.min(...validStates.map(state => state.meanElapsedSeconds)) : null;

  const updateTrial = (id: number, field: keyof Omit<TrialDraft, "id">, value: string) => {
    setTrials(current => current.map(trial => trial.id === id ? { ...trial, [field]: value } : trial));
  };
  const updateCheck = (key: keyof SetupChecks, value: boolean) =>
    setChecks(current => ({...current, [key]: value}));
  const addTrial = () => {
    if (trials.length >= 10) return;
    setTrials(current => [...current, makeTrial(nextId)]);
    setNextId(current => current + 1);
  };
  const removeTrial = (id: number) => {
    if (trials.length <= 6) return;
    setTrials(current => current.filter(trial => trial.id !== id));
  };
  const save = () => {
    if (!summary || !canTransfer) return;
    const notesWithBoundary = notes + "\nThis is an offline student-input calculation. It is not a calibrated instrument result or a certified local value of g.";
    onTransfer(createInstrumentTransfer("simple-pendulum", "RBSE-XI-PHY-EXP-06", [
      {
        label: "Effective length of second's pendulum from L–T² graph",
        value: formatPendulumValue(summary.secondsPendulumLengthMetres * 100, 3),
        unit: "cm",
        notes: notesWithBoundary
      },
      {
        label: "Apparent g from fitted T²–L slope",
        value: formatPendulumValue(summary.apparentGravity, 4),
        unit: "m/s²",
        notes: notesWithBoundary
      },
      {
        label: "Linear-fit R² for T² versus L",
        value: formatPendulumValue(summary.regression.rSquared, 6),
        unit: "1",
        notes: notesWithBoundary
      }
    ]));
  };

  const graphPointsLT = validStates.map(state => ({
    x: state.effectiveLengthCm / 100, y: state.periodSeconds
  }));
  const graphPointsLT2 = validStates.map(state => ({
    x: state.effectiveLengthCm / 100, y: state.periodSquaredSeconds
  }));

  return (
    <section className="panel pendulum-calculator" aria-labelledby="pendulum-title">
      <div className="screw-heading">
        <div>
          <div className="eyebrow">CLASS XI PHYSICS · RBSE-XI-PHY-EXP-06</div>
          <h2 id="pendulum-title">Simple Pendulum — L–T and L–T² Graphs</h2>
          <p>Enter the measured string length and repeated timing observations for at least six different effective lengths.</p>
        </div>
        <span className="screw-tool-tag">Graph and observation calculator</span>
      </div>

      <div className="pendulum-principle">
        <strong>Observation and graph relations</strong>
        <p>Effective length: L = l + r + e. Time period: T = mean time for n oscillations ÷ n.</p>
        <p>For a small-angle simple pendulum, T² is proportional to L. The L–T² graph is fitted with a straight line; the second-pendulum effective length is read at T² = 4 s².</p>
        <small>l: string length to the top of the bob hook; r: bob radius; e: hook length. All entered lengths are in centimetres before conversion to metres for the fit.</small>
      </div>

      <div className="pendulum-common-inputs">
        <label>Bob radius r (cm)
          <input aria-label="Bob radius r centimetres" type="number" min="0" step="any" value={bobRadius} onChange={event => setBobRadius(event.target.value)} />
        </label>
        <label>Hook length e (cm)
          <input aria-label="Hook length e centimetres" type="number" min="0" step="any" value={hookLength} onChange={event => setHookLength(event.target.value)} />
        </label>
        <label>Metre-scale least count (mm)
          <input aria-label="Metre scale least count millimetres" type="number" min="0" step="any" value={meterLeastCount} onChange={event => setMeterLeastCount(event.target.value)} />
        </label>
        <label>Stopwatch least count (s)
          <input aria-label="Stopwatch least count seconds" type="number" min="0" step="any" value={stopwatchLeastCount} onChange={event => setStopwatchLeastCount(event.target.value)} />
        </label>
      </div>

      {!commonReady && <p className="pendulum-inline-warning" role="status">Enter the bob radius, hook length and actual least counts before reviewing calculated effective lengths.</p>}

      <div className="pendulum-setup-checks">
        <h3>Before recording — confirm the source-method setup</h3>
        <label><input type="checkbox" checked={checks.smallAngle} onChange={event => updateCheck("smallAngle", event.target.checked)} />Angular displacement is not more than 15° from the vertical.</label>
        <label><input type="checkbox" checked={checks.planarMotion} onChange={event => updateCheck("planarMotion", event.target.checked)} />The bob moves in one vertical plane without spinning, up/down motion or an elliptical path.</label>
        <label><input type="checkbox" checked={checks.standSecure} onChange={event => updateCheck("standSecure", event.target.checked)} />The clamp stand and split-cork support are firm and the bob hangs vertically.</label>
        <label><input type="checkbox" checked={checks.freeClearSwing} onChange={event => updateCheck("freeClearSwing", event.target.checked)} />The bob swings freely without touching the table or floor.</label>
        {!checksReady && <p role="status">Confirm all four setup conditions before transferring the calculated observations.</p>}
      </div>

      <div className="pendulum-trials">
        {trials.map((trial, index) => {
          const state = states[index];
          return (
            <section className="pendulum-trial-card" key={trial.id} aria-label={"Pendulum length reading " + (index + 1)}>
              <div className="pendulum-trial-heading">
                <h3>Length reading {index + 1}</h3>
                <button type="button" onClick={() => removeTrial(trial.id)} disabled={trials.length <= 6}
                  aria-label={"Remove pendulum length reading " + (index + 1)}>Remove</button>
              </div>
              <div className="pendulum-row-inputs">
                <label>String length l (cm)
                  <input type="number" min="0" step="any" inputMode="decimal" aria-label={"String length l centimetres " + (index + 1)}
                    value={trial.stringLength} onChange={event => updateTrial(trial.id, "stringLength", event.target.value)} />
                </label>
                <label>Oscillations counted n
                  <input type="number" min="1" step="1" inputMode="numeric" aria-label={"Oscillations counted n " + (index + 1)}
                    value={trial.oscillations} onChange={event => updateTrial(trial.id, "oscillations", event.target.value)} />
                </label>
                {[1, 2, 3].map(repeat => {
                  const field = ("time" + repeat) as "time1" | "time2" | "time3";
                  return (
                    <label key={repeat}>Elapsed time t{repeat} (s)
                      <input type="number" min="0" step="any" inputMode="decimal"
                        aria-label={"Elapsed time trial " + (index + 1) + " repeat " + repeat + " seconds"}
                        value={trial[field]} onChange={event => updateTrial(trial.id, field, event.target.value)} />
                    </label>
                  );
                })}
              </div>
              <div className="pendulum-trial-result" aria-live="polite">
                {state.kind === "valid" ? (
                  <>
                    <div><span>Effective length L = l + r + e</span><strong>{formatPendulumValue(state.effectiveLengthCm, 3)} cm</strong></div>
                    <div><span>Mean time for n oscillations</span><strong>{formatPendulumValue(state.meanElapsedSeconds, 3)} s</strong></div>
                    <div><span>Time period T = mean t / n</span><strong>{formatPendulumValue(state.periodSeconds)} s</strong></div>
                    <div><span>T²</span><strong>{formatPendulumValue(state.periodSquaredSeconds)} s²</strong></div>
                    {state.meanElapsedSeconds < 50 && <p className="pendulum-inline-warning">Mean elapsed time is under 50 s; increase n when practical to improve timing precision.</p>}
                    {state.oscillations < 20 && <p className="pendulum-inline-warning">NCERT illustrates about 20–25 or more oscillations per timing set.</p>}
                  </>
                ) : <p>{state.kind === "empty" ? "Enter this length and three timing repeats to calculate T." : state.error}</p>}
              </div>
            </section>
          );
        })}
      </div>

      <div className="pendulum-actions">
        <button type="button" onClick={addTrial} disabled={trials.length >= 10}>Add length reading</button>
        <small>Use six or more different effective lengths. For each length, repeat timing three times with the same n. NCERT recommends choosing n so the elapsed time is about 50 s or more.</small>
        {allValid && distinctLengths >= 6 && !uniqueLengthSpacingReady &&
          <p role="status">Make each effective length differ by more than the entered metre-scale least count.</p>}
      </div>

      {summary ? (
        <>
          <div className="pendulum-summary-results">
            <div><span>Seconds-pendulum effective length (T² = 4 s²)</span><strong id="pendulum-second-length">{formatPendulumValue(summary.secondsPendulumLengthMetres * 100, 3)} cm</strong><small>{summary.withinMeasuredLengthRange ? "Within measured length range" : "Outside measured range — extrapolated from the fit"}</small></div>
            <div><span>Apparent g from T²–L slope</span><strong id="pendulum-fit-gravity">{formatPendulumValue(summary.apparentGravity, 4)} m/s²</strong><small>Fit-derived estimate; not a local gravity reference measurement</small></div>
            <div><span>Linear fit R² for T² versus L</span><strong id="pendulum-fit-r2">{formatPendulumValue(summary.regression.rSquared, 6)}</strong><small>Slope: {formatPendulumValue(summary.regression.slope)} s²/m</small></div>
          </div>
          <div className="pendulum-graphs">
            <PendulumGraph title="L–T graph" points={graphPointsLT} fit={summary.regression} curve="period" />
            <PendulumGraph title="L–T² graph" points={graphPointsLT2} fit={summary.regression} curve="squared" />
          </div>
        </>
      ) : (
        <div className="pendulum-summary-placeholder">
          Complete six distinct length readings to calculate the L–T / L–T² graphs and seconds-pendulum effective length.
        </div>
      )}

      {minimumElapsed !== null && minimumElapsed < 50 &&
        <p className="pendulum-inline-warning" role="status">At least one average elapsed time is below the 50 s precision recommendation. Increase the oscillation count for that length and repeat the timing where practical.</p>}

      {notes.length > 1750 && <p className="pendulum-inline-warning" role="status">Notebook note is too long to save. Remove extra reading rows or reduce unnecessary precision in the entered values.</p>}

      <div className="pendulum-transfer">
        <button type="button" className="setup-button instrument-transfer-button" onClick={save} disabled={!canTransfer}>
          Save pendulum graph results and readings to Observation Notebook
        </button>
        <small>Two calculated results and the R² fit statistic are saved with all raw timing values and setup notes on this device.</small>
      </div>

      <div className="screw-source-note">
        Method basis: NCERT Manual of Secondary Stage Physics Laboratory Kit, Experiment 6, printed pages 23–26.
        <a href="https://ncert.gov.in/division/dek/pdf/Manual_Secondary_Stage_Physics_Laboratory_Kit-11%2612_EN.pdf" target="_blank" rel="noreferrer"> Open official manual</a>
      </div>
      <p className="screw-boundary">
        This is a student-input observation and graph-fit aid, not a physical pendulum simulation or calibrated gravity measurement. The existing apparatus candidates remain unpromoted; source/procurement equivalence, timing accuracy, asset rights and qualified Physics review remain open. Air buoyancy, viscous drag and small-angle assumptions can influence measured periods.
      </p>
    </section>
  );
}
