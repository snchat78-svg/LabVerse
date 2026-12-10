import { useMemo, useState } from "react";
import { createInstrumentTransfer, type InstrumentTransferHandler } from "./instrumentTransfer";
import {
  calculateInclinedPlaneTrial,
  fitInclinedPlaneForceLine,
  formatInclinedPlaneValue,
  type InclinedPlaneTrial
} from "./inclinedPlane";

type TrialMethod = "steady" | "bracket";
type TrialDraft = {
  id: number;
  angle: string;
  method: TrialMethod;
  steadyAddedMass: string;
  downThresholdMass: string;
  upThresholdMass: string;
};
type TrialState =
  | { kind: "empty" }
  | { kind: "incomplete"; error: string }
  | { kind: "invalid"; error: string }
  | {
      kind: "valid";
      rawAngle: string;
      rawAddedMass: string;
      method: TrialMethod;
      downMass?: string;
      upMass?: string;
      result: InclinedPlaneTrial;
    };
type SetupChecks = {
  levelBase: boolean;
  freePulley: boolean;
  alignedString: boolean;
  hangingPanClear: boolean;
  smoothConstantMotion: boolean;
};

function makeTrial(id: number): TrialDraft {
  return { id, angle: "", method: "steady", steadyAddedMass: "", downThresholdMass: "", upThresholdMass: "" };
}

function numeric(value: string): number {
  return value.trim() === "" ? Number.NaN : Number(value);
}

export default function InclinedPlaneCalculator({ onTransfer }: { onTransfer: InstrumentTransferHandler }) {
  const [rollerMass, setRollerMass] = useState("");
  const [emptyPanMass, setEmptyPanMass] = useState("");
  const [localGravity, setLocalGravity] = useState("");
  const [surfaceNote, setSurfaceNote] = useState("");
  const [measurementNote, setMeasurementNote] = useState("");
  const [trials, setTrials] = useState<TrialDraft[]>(Array.from({ length: 3 }, (_, index) => makeTrial(index + 1)));
  const [nextId, setNextId] = useState(4);
  const [checks, setChecks] = useState<SetupChecks>({
    levelBase: false, freePulley: false, alignedString: false, hangingPanClear: false, smoothConstantMotion: false
  });

  const common = { roller: numeric(rollerMass), pan: numeric(emptyPanMass), gravity: numeric(localGravity) };
  const commonFilled = [rollerMass, emptyPanMass, localGravity].every(value => value.trim() !== "") &&
    surfaceNote.trim().length > 0;
  const commonValid = commonFilled && [common.roller, common.pan, common.gravity].every(Number.isFinite) &&
    common.roller > 0 && common.pan > 0 && common.gravity > 0 && surfaceNote.trim().length <= 120 &&
    measurementNote.trim().length <= 120;

  const states = useMemo<TrialState[]>(() => trials.map(trial => {
    const otherValuesBlank = trial.steadyAddedMass.trim() === "" &&
      trial.downThresholdMass.trim() === "" && trial.upThresholdMass.trim() === "";
    if (trial.angle.trim() === "" && otherValuesBlank) return { kind: "empty" };
    if (trial.angle.trim() === "") return { kind: "incomplete", error: "Enter the measured inclination angle." };
    const angle = numeric(trial.angle);
    if (!Number.isFinite(angle) || angle < 0 || angle > 90) {
      return { kind: "invalid", error: "Inclination must be between 0° and 90°." };
    }
    if (!commonValid) return { kind: "incomplete", error: "Complete the roller, pan, gravity and surface details first." };

    let addedMass = Number.NaN;
    let rawAddedMass = "";
    let downMass: string | undefined;
    let upMass: string | undefined;
    if (trial.method === "steady") {
      if (trial.steadyAddedMass.trim() === "") return { kind: "incomplete", error: "Enter M3 when the roller moves down at constant velocity." };
      if (trial.downThresholdMass.trim() !== "" || trial.upThresholdMass.trim() !== "") {
        return { kind: "invalid", error: "Use either the constant-velocity mass or the two threshold masses, not both." };
      }
      addedMass = numeric(trial.steadyAddedMass);
      rawAddedMass = trial.steadyAddedMass;
      if (!Number.isFinite(addedMass) || addedMass < 0) {
        return { kind: "invalid", error: "Added pan mass M3 must be zero or positive." };
      }
    } else {
      if (trial.steadyAddedMass.trim() !== "") {
        return { kind: "invalid", error: "Clear the constant-velocity M3 field when using the threshold-pair method." };
      }
      if (trial.downThresholdMass.trim() === "" || trial.upThresholdMass.trim() === "") {
        return { kind: "incomplete", error: "Enter both downward-verge and upward-verge added masses." };
      }
      const down = numeric(trial.downThresholdMass), up = numeric(trial.upThresholdMass);
      if (![down, up].every(Number.isFinite) || down < 0 || up < 0 || down > up) {
        return { kind: "invalid", error: "Threshold masses must be non-negative and M3-down must not exceed M3-up." };
      }
      addedMass = (down + up) / 2;
      rawAddedMass = "mean of " + trial.downThresholdMass + " and " + trial.upThresholdMass;
      downMass = trial.downThresholdMass;
      upMass = trial.upThresholdMass;
    }

    const result = calculateInclinedPlaneTrial(common.roller, common.pan, addedMass, angle, common.gravity);
    return result
      ? { kind: "valid", rawAngle: trial.angle, rawAddedMass, method: trial.method, downMass, upMass, result }
      : { kind: "invalid", error: "These entries do not produce finite forces." };
  }), [trials, common.roller, common.pan, common.gravity, commonValid]);

  const validStates = states.filter((state): state is Extract<TrialState, { kind: "valid" }> => state.kind === "valid");
  const distinctAngles = new Set(validStates.map(state => state.result.angleDegrees)).size;
  const allValid = commonValid && states.length >= 3 && states.every(state => state.kind === "valid") && distinctAngles >= 3;
  const points = validStates.map(state => ({ x: state.result.sinTheta, y: state.result.measuredTensionN }));
  const fit = allValid ? fitInclinedPlaneForceLine(points) : null;
  const theorySlope = commonValid ? common.roller / 1000 * common.gravity : 0;
  const slopeMassKg = fit && common.gravity > 0 ? fit.slopeNPerSin / common.gravity : null;
  const slopeDeviationPercent = fit && theorySlope > 0
    ? ((fit.slopeNPerSin - theorySlope) / theorySlope) * 100 : null;
  const checksReady = Object.values(checks).every(Boolean);
  const commonError = !commonFilled
    ? "Enter roller mass M1, empty pan mass M2, local g and the actual roller/plane surface pair."
    : !commonValid
      ? "Use positive roller/pan masses and local g; keep surface and measurement notes within 120 characters."
      : "";
  const canTransfer = Boolean(fit) && checksReady && notes.length <= 1900;
  const notes = fit ? [
    "RBSE-XI-PHY-EXP-08 inclined-plane worksheet; all readings were entered by the learner.",
    "Comparable source: NCERT Class XI Physics Laboratory Manual 2025-26, Experiment 8, printed pp.74-76; not RBSE method approval.",
    "M1 roller=" + rollerMass + " g; M2 empty pan=" + emptyPanMass + " g; g=" + localGravity + " m/s2.",
    "Roller/plane surface pair: " + surfaceNote.trim() + ". Mass measurement note: " + (measurementNote.trim() || "not supplied") + ".",
    "For each reading W=(M2+M3)g/1000 N; gravity component along plane=M1g sin(theta); constant-velocity balance is W=M1g sin(theta)-fr in the ideal pulley model.",
    "Readings (theta deg, sin(theta), M3 effective g, W N, M1g sin(theta) N, difference N):",
    ...validStates.map((state, index) => {
      const r = state.result;
      const method = state.method === "steady"
        ? "steady M3=" + state.rawAddedMass + " g"
        : "threshold pair M3-down=" + state.downMass + " g, M3-up=" + state.upMass + " g; average used";
      return (index + 1) + ": " + state.rawAngle + ", " + formatInclinedPlaneValue(r.sinTheta, 6) + ", " +
        method + ", " + formatInclinedPlaneValue(r.measuredTensionN, 6) + ", " +
        formatInclinedPlaneValue(r.gravityComponentN, 6) + ", " +
        formatInclinedPlaneValue(r.rollingResistanceDifferenceN, 6);
    }),
    "W-versus-sin(theta) least-squares slope=" + formatInclinedPlaneValue(fit.slopeNPerSin, 6) +
      " N; intercept=" + formatInclinedPlaneValue(fit.interceptN, 6) + " N; R2=" +
      (fit.rSquared === null ? "not defined" : formatInclinedPlaneValue(fit.rSquared, 6)) + ".",
    "Reference slope M1g=" + formatInclinedPlaneValue(theorySlope, 6) + " N; slope-equivalent roller mass=" +
      (slopeMassKg === null ? "not available" : formatInclinedPlaneValue(slopeMassKg, 6) + " kg") +
      "; slope deviation=" + (slopeDeviationPercent === null ? "not available" : formatInclinedPlaneValue(slopeDeviationPercent, 3) + "%") + ".",
    "Intercept and M1g sin(theta)-W differences are diagnostics, not calibrated rolling-friction measurements. Pulley drag, roller slip, non-uniform surface and uncertain constant velocity affect readings. Apparatus is not sensed."
  ].join("\n") : "";

  const updateTrial = (id: number, field: keyof Omit<TrialDraft, "id">, value: string) =>
    setTrials(current => current.map(trial => trial.id === id ? { ...trial, [field]: value } : trial));
  const updateCheck = (key: keyof SetupChecks, value: boolean) => setChecks(current => ({ ...current, [key]: value }));
  const addTrial = () => {
    if (trials.length >= 8) return;
    setTrials(current => [...current, makeTrial(nextId)]);
    setNextId(current => current + 1);
  };
  const removeTrial = (id: number) => {
    if (trials.length <= 3) return;
    setTrials(current => current.filter(trial => trial.id !== id));
  };
  const save = () => {
    if (!canTransfer || !fit) return;
    onTransfer(createInstrumentTransfer("inclined-plane", "RBSE-XI-PHY-EXP-08", [
      { label: "Slope of measured W versus sin(theta) graph", value: formatInclinedPlaneValue(fit.slopeNPerSin, 6), unit: "N", notes },
      { label: "Intercept of measured W versus sin(theta) graph", value: formatInclinedPlaneValue(fit.interceptN, 6), unit: "N", notes },
      { label: "R-squared of W versus sin(theta) fit", value: fit.rSquared === null ? "Not defined" : formatInclinedPlaneValue(fit.rSquared, 6), unit: "1", notes }
    ]));
  };

  const width = 480, height = 280, left = 62, right = 18, top = 18, bottom = 48;
  const xMax = Math.max(0.2, Math.min(1, points.length ? Math.max(...points.map(point => point.x)) * 1.08 : 1));
  const fitEnd = fit ? fit.interceptN + fit.slopeNPerSin * xMax : 0;
  const yMax = Math.max(0.2, ...points.map(point => point.y), ...validStates.map(state => state.result.gravityComponentN),
    fit ? fit.interceptN : 0, fitEnd, theorySlope * xMax) * 1.12;
  const innerWidth = width - left - right, innerHeight = height - top - bottom;
  const xPixel = (value: number) => left + (value / xMax) * innerWidth;
  const yPixel = (value: number) => top + innerHeight - (Math.max(0, value) / yMax) * innerHeight;
  const fitPath = fit
    ? "M " + xPixel(0) + " " + yPixel(fit.interceptN) + " L " + xPixel(xMax) + " " + yPixel(fitEnd)
    : "";
  const theoryPath = "M " + xPixel(0) + " " + yPixel(0) + " L " + xPixel(xMax) + " " + yPixel(theorySlope * xMax);

  return (
    <section className="panel pendulum-calculator incline-calculator" aria-labelledby="incline-title">
      <div className="screw-heading">
        <div>
          <div className="eyebrow">CLASS XI PHYSICS · RBSE-XI-PHY-EXP-08</div>
          <h2 id="incline-title">Inclined Plane — W versus sin θ</h2>
          <p>Enter measured roller, pan, angle and hanging-mass observations. No live apparatus values are generated.</p>
        </div>
        <span className="screw-tool-tag">Observation and graph worksheet</span>
      </div>
      <div className="pendulum-principle">
        <strong>Principle and calculation</strong>
        <p>Gravity component down the plane = M₁g sin θ. For steady downward motion with an ideal pulley, W = M₁g sin θ − fᵣ. The graph plots measured W on Y against sin θ on X.</p>
        <small>W = (M₂ + M₃)g. Enter masses in grams and g in m/s²; the calculator converts grams to kilograms. If exact constant velocity is difficult to judge, the manual's optional bracket method averages the downward- and upward-verge tensions.</small>
      </div>
      <div className="pendulum-common-inputs incline-common-inputs">
        <label>Roller mass M1 (g)<input aria-label="Roller mass M1 grams" type="number" min="0" step="any" value={rollerMass} onChange={event => setRollerMass(event.target.value)} /></label>
        <label>Empty pan mass M2 (g)<input aria-label="Empty pan mass M2 grams" type="number" min="0" step="any" value={emptyPanMass} onChange={event => setEmptyPanMass(event.target.value)} /></label>
        <label>Local gravity (m/s²)<input aria-label="Local gravity metres per second squared" type="number" min="0" step="any" value={localGravity} onChange={event => setLocalGravity(event.target.value)} /></label>
        <label>Roller / plane surface pair<input aria-label="Roller and plane surface pair" type="text" maxLength={120} value={surfaceNote} onChange={event => setSurfaceNote(event.target.value)} placeholder="Record the actual roller and plane surfaces" /></label>
        <label>Mass measurement instrument / least count (optional)<input aria-label="Mass measurement note" type="text" maxLength={120} value={measurementNote} onChange={event => setMeasurementNote(event.target.value)} placeholder="e.g. physical balance, 1 g least count" /></label>
      </div>
      {commonError && <p className="pendulum-inline-warning" role="status">{commonError}</p>}
      <div className="pendulum-setup-checks incline-setup-checks">
        <h3>Before recording — confirm the observed setup</h3>
        <label><input type="checkbox" checked={checks.levelBase} onChange={event => updateCheck("levelBase", event.target.checked)} />The horizontal base is level (checked with a spirit level).</label>
        <label><input type="checkbox" checked={checks.freePulley} onChange={event => updateCheck("freePulley", event.target.checked)} />The pulley turns freely; residual pulley and string friction was checked.</label>
        <label><input type="checkbox" checked={checks.alignedString} onChange={event => updateCheck("alignedString", event.target.checked)} />The string is taut, aligned along the plane and does not rub against an edge.</label>
        <label><input type="checkbox" checked={checks.hangingPanClear} onChange={event => setChecks(current => ({ ...current, hangingPanClear: event.target.checked }))} />The hanging pan is free and does not touch the table or other objects.</label>
        <label><input type="checkbox" checked={checks.smoothConstantMotion} onChange={event => updateCheck("smoothConstantMotion", event.target.checked)} />The roller rolls smoothly without slipping; constant velocity was judged carefully.</label>
        {!checksReady && <p role="status">Confirm all five setup observations before saving.</p>}
      </div>
      <div className="pendulum-trials incline-trials">
        {trials.map((trial, index) => {
          const state = states[index];
          return (
            <section className="pendulum-trial-card incline-trial-card" key={trial.id} aria-label={"Inclined-plane observation " + (index + 1)}>
              <div className="pendulum-trial-heading">
                <h3>Observation {index + 1}</h3>
                <button type="button" onClick={() => removeTrial(trial.id)} disabled={trials.length <= 3}
                  aria-label={"Remove inclined-plane observation " + (index + 1)}>Remove</button>
              </div>
              <div className="incline-row-inputs">
                <label>Inclination θ (degrees)
                  <input aria-label={"Inclination theta degrees " + (index + 1)} type="number" min="0" max="90" step="any" value={trial.angle} onChange={event => updateTrial(trial.id, "angle", event.target.value)} />
                </label>
                <label>Mass-reading method
                  <select aria-label={"Mass reading method " + (index + 1)} value={trial.method} onChange={event => updateTrial(trial.id, "method", event.target.value as TrialMethod)}>
                    <option value="steady">Constant-velocity reading</option>
                    <option value="bracket">Down/up threshold average</option>
                  </select>
                </label>
                {trial.method === "steady" ? (
                  <label>Added pan mass M3 at steady velocity (g)
                    <input aria-label={"Added pan mass M3 grams " + (index + 1)} type="number" min="0" step="any" value={trial.steadyAddedMass} onChange={event => updateTrial(trial.id, "steadyAddedMass", event.target.value)} />
                  </label>
                ) : (
                  <>
                    <label>Added mass at downward verge M3-down (g)
                      <input aria-label={"Added pan mass M3 down grams " + (index + 1)} type="number" min="0" step="any" value={trial.downThresholdMass} onChange={event => updateTrial(trial.id, "downThresholdMass", event.target.value)} />
                    </label>
                    <label>Added mass at upward verge M3-up (g)
                      <input aria-label={"Added pan mass M3 up grams " + (index + 1)} type="number" min="0" step="any" value={trial.upThresholdMass} onChange={event => updateTrial(trial.id, "upThresholdMass", event.target.value)} />
                    </label>
                  </>
                )}
              </div>
              <div className="pendulum-trial-result incline-trial-result">
                {state.kind === "valid" ? <>
                  <div><span>sin θ</span><strong>{formatInclinedPlaneValue(state.result.sinTheta, 5)}</strong></div>
                  <div><span>Measured tension W</span><strong>{formatInclinedPlaneValue(state.result.measuredTensionN, 4)} N</strong></div>
                  <div><span>Gravity component M1g sin θ</span><strong>{formatInclinedPlaneValue(state.result.gravityComponentN, 4)} N</strong></div>
                  <div><span>Difference (diagnostic)</span><strong>{formatInclinedPlaneValue(state.result.rollingResistanceDifferenceN, 4)} N</strong></div>
                </> : <p>{state.kind === "empty" ? "Enter angle and the measured added pan mass." : state.error}</p>}
              </div>
            </section>
          );
        })}
      </div>
      <div className="pendulum-actions">
        <button type="button" onClick={addTrial} disabled={trials.length >= 8}>Add observation</button>
        <small>At least three complete observations at different angles are required; up to eight rows are supported.</small>
      </div>
      {fit ? <>
        <div className="pendulum-summary-results incline-summary-results">
          <div><span>Graph slope</span><strong>{formatInclinedPlaneValue(fit.slopeNPerSin, 5)} N</strong><small>Measured W versus sin θ; theoretical reference M1g = {formatInclinedPlaneValue(theorySlope, 5)} N.</small></div>
          <div><span>Graph intercept</span><strong>{formatInclinedPlaneValue(fit.interceptN, 5)} N</strong><small>Offset diagnostic; not a calibrated rolling-friction measurement.</small></div>
          <div><span>Linear-fit R²</span><strong>{fit.rSquared === null ? "Not defined" : formatInclinedPlaneValue(fit.rSquared, 5)}</strong><small>Fit diagnostic, not a pass/fail score.</small></div>
        </div>
        <p className="incline-fit-note">Slope-equivalent roller mass: {slopeMassKg === null ? "not available" : formatInclinedPlaneValue(slopeMassKg, 5) + " kg"}; deviation from M1g reference slope: {slopeDeviationPercent === null ? "not available" : formatInclinedPlaneValue(slopeDeviationPercent, 2) + "%"}. Rolling resistance can vary with angle, so these are comparisons, not an automatic accuracy verdict.</p>
        <div className="pendulum-graphs incline-graphs">
          <section className="pendulum-graph-card">
            <h3>Measured W versus sin θ</h3>
            <svg className="pendulum-graph incline-graph" viewBox={"0 0 " + width + " " + height} role="img" aria-label="Measured tension W against sine of the inclination with fitted and theoretical reference lines">
              <line x1={left} y1={top + innerHeight} x2={left + innerWidth} y2={top + innerHeight} className="pendulum-axis" />
              <line x1={left} y1={top} x2={left} y2={top + innerHeight} className="pendulum-axis" />
              {[0, xMax / 2, xMax].map((value, index) => <g key={"ix-" + index}>
                <line x1={xPixel(value)} y1={top + innerHeight} x2={xPixel(value)} y2={top + innerHeight + 5} className="pendulum-axis" />
                <text x={xPixel(value)} y={top + innerHeight + 18} textAnchor="middle" className="pendulum-tick-label">{value.toFixed(2)}</text>
              </g>)}
              {[0, yMax / 2, yMax].map((value, index) => <g key={"iy-" + index}>
                <line x1={left - 5} y1={yPixel(value)} x2={left} y2={yPixel(value)} className="pendulum-axis" />
                <text x={left - 8} y={yPixel(value) + 3} textAnchor="end" className="pendulum-tick-label">{value.toFixed(2)}</text>
              </g>)}
              <path d={theoryPath} className="incline-theory-line" />
              <path d={fitPath} className="incline-fit-line" />
              {points.map((point, index) => <circle key={index} cx={xPixel(point.x)} cy={yPixel(point.y)} r="4.5" className="incline-measured-point" />)}
              <text x={left + innerWidth / 2} y={height - 8} textAnchor="middle" className="pendulum-axis-label">sin θ</text>
              <text x="15" y={top + innerHeight / 2} textAnchor="middle" transform={"rotate(-90 15 " + (top + innerHeight / 2) + ")"} className="pendulum-axis-label">W (N)</text>
            </svg>
            <div className="incline-legend"><span><i className="incline-legend-measured" />Learner measurements</span><span><i className="incline-legend-fit" />Least-squares fit</span><span><i className="incline-legend-theory" />M1g sin θ reference</span></div>
          </section>
        </div>
      </> : (
        <div className="pendulum-summary-placeholder">Complete at least three different-angle observations to calculate the W–sin θ line and compare its slope with M1g.</div>
      )}
      <div className="pendulum-actions incline-save-actions">
        <button type="button" onClick={save} disabled={!canTransfer}>Save inclined-plane graph results and readings to Observation Notebook</button>
        {!checksReady && <p>Complete all five observed setup confirmations before saving.</p>}
      </div>
    </section>
  );
}
