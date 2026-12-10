import { useMemo, useState } from "react";
import { createInstrumentTransfer, type InstrumentTransferHandler } from "./instrumentTransfer";
import { calculateLimitingFrictionTrial, fitLimitingFrictionLine, formatLimitingFriction, type LimitingFrictionTrial } from "./friction";

type TrialDraft = { id: number; blockLoad: string; panLoad: string };
type TrialState =
  | { kind: "empty" }
  | { kind: "incomplete"; error: string }
  | { kind: "invalid"; error: string }
  | { kind: "valid"; rawBlockLoad: string; rawPanLoad: string; result: LimitingFrictionTrial };
type SetupChecks = { levelSurface: boolean; horizontalString: boolean; pulleyChecked: boolean; centredLoadAndGentleTap: boolean };
function makeTrial(id: number): TrialDraft { return { id, blockLoad: "", panLoad: "" }; }

export default function LimitingFrictionCalculator({ onTransfer }: { onTransfer: InstrumentTransferHandler }) {
  const [blockMass, setBlockMass] = useState("");
  const [panMass, setPanMass] = useState("");
  const [localGravity, setLocalGravity] = useState("");
  const [springRange, setSpringRange] = useState("");
  const [springLeastCount, setSpringLeastCount] = useState("");
  const [surfacePair, setSurfacePair] = useState("");
  const [trials, setTrials] = useState<TrialDraft[]>(Array.from({ length: 5 }, (_, index) => makeTrial(index + 1)));
  const [nextId, setNextId] = useState(6);
  const [checks, setChecks] = useState<SetupChecks>({
    levelSurface: false, horizontalString: false, pulleyChecked: false, centredLoadAndGentleTap: false
  });
  const common = { block: Number(blockMass), pan: Number(panMass), gravity: Number(localGravity), range: Number(springRange), leastCount: Number(springLeastCount) };
  const commonFilled = [blockMass, panMass, localGravity, springRange, springLeastCount].every(value => value.trim() !== "") &&
    surfacePair.trim().length > 0;
  const commonValid = commonFilled &&
    [common.block, common.pan, common.gravity, common.range, common.leastCount].every(Number.isFinite) &&
    common.block > 0 && common.pan > 0 && common.gravity > 0 && common.range > 0 && common.leastCount > 0 &&
    common.block <= common.range && common.pan <= common.range && surfacePair.trim().length <= 100;

  const states = useMemo<TrialState[]>(() => trials.map(trial => {
    if (trial.blockLoad.trim() === "" && trial.panLoad.trim() === "") return { kind: "empty" };
    if (trial.blockLoad.trim() === "" || trial.panLoad.trim() === "") return { kind: "incomplete", error: "Enter both added masses for this reading." };
    const blockLoad = Number(trial.blockLoad), panLoad = Number(trial.panLoad);
    if (!Number.isFinite(blockLoad) || !Number.isFinite(panLoad) || blockLoad < 0 || panLoad < 0) {
      return { kind: "invalid", error: "Added masses must be zero or positive values in grams." };
    }
    if (!commonValid) return { kind: "incomplete", error: "Complete the common instrument and mass settings first." };
    const result = calculateLimitingFrictionTrial(common.block, common.pan, blockLoad, panLoad, common.gravity);
    return result ? { kind: "valid", rawBlockLoad: trial.blockLoad, rawPanLoad: trial.panLoad, result }
      : { kind: "invalid", error: "These values do not produce a finite positive force." };
  }), [trials, common.block, common.pan, common.gravity, commonValid]);

  const validStates = states.filter((state): state is Extract<TrialState, { kind: "valid" }> => state.kind === "valid");
  const distinctBlockLoads = new Set(validStates.map(state => state.result.blockLoadG)).size;
  const allValid = commonValid && states.length >= 5 && states.every(state => state.kind === "valid");
  const points = validStates.map(state => ({ x: state.result.normalReactionN, y: state.result.limitingFrictionN }));
  const fit = allValid && distinctBlockLoads >= 5 ? fitLimitingFrictionLine(points) : null;
  const meanCoefficient = validStates.length
    ? validStates.reduce((sum, state) => sum + state.result.coefficient, 0) / validStates.length : null;
  const checksReady = Object.values(checks).every(Boolean);
  const commonError = !commonFilled
    ? "Enter all measured masses, local g, spring-balance range and least count, plus the actual surface pair."
    : !commonValid
      ? "Check positive values, ensure measured block and pan masses do not exceed the stated spring-balance range, and keep the surface note within 100 characters."
      : "";

  const notes = fit && meanCoefficient !== null ? [
    "RBSE-XI-PHY-EXP-07 limiting-friction worksheet; learner-entered data only.",
    "Comparable source: NCERT Class XI Physics Laboratory Manual, Experiment 7, printed pp.67–71 (2025–26); not RBSE approval.",
    "Surface pair / condition: " + surfacePair.trim() + ".",
    "Measured M=" + blockMass + " g; pan m=" + panMass + " g; local g=" + localGravity + " m/s2.",
    "Spring balance max range=" + springRange + " g; least count=" + springLeastCount + " g.",
    "R=(M+p)g/1000 N; FL=(m+q)g/1000 N; mu=FL/R. q is added pan mass; m is empty pan mass.",
    "Setup: clean/dry/level=" + (checks.levelSurface ? "yes" : "no") + "; horizontal string=" + (checks.horizontalString ? "yes" : "no") +
      "; pulley friction checked/reduced=" + (checks.pulleyChecked ? "yes" : "no") +
      "; load centred/gentle tap=" + (checks.centredLoadAndGentleTap ? "yes" : "no") + ".",
    "Readings (p g, q g, R N, FL N, mu):",
    ...validStates.map((state, index) => (index + 1) + ": " + state.rawBlockLoad + ", " + state.rawPanLoad + ", " +
      formatLimitingFriction(state.result.normalReactionN, 5) + ", " +
      formatLimitingFriction(state.result.limitingFrictionN, 5) + ", " + formatLimitingFriction(state.result.coefficient, 5)),
    "Mean table mu=" + formatLimitingFriction(meanCoefficient, 6) + "; graph slope=" + formatLimitingFriction(fit.slope, 6) +
      "; intercept=" + formatLimitingFriction(fit.intercept, 6) + " N; R2=" +
      (fit.rSquared === null ? "not defined (no y variation)" : formatLimitingFriction(fit.rSquared, 6)) + ".",
    "Inspect whether the fit is consistent with a near-origin line; no automatic pass/fail threshold is applied.",
    "Limits: user-entered values; pulley drag, string elasticity, surface condition, tapping and balance uncertainty affect results. No apparatus is sensed."
  ].join("\n") : "";
  const canTransfer = Boolean(fit) && meanCoefficient !== null && checksReady && notes.length <= 1970;
  const updateTrial = (id: number, field: "blockLoad" | "panLoad", value: string) =>
    setTrials(current => current.map(trial => trial.id === id ? { ...trial, [field]: value } : trial));
  const updateCheck = (key: keyof SetupChecks, value: boolean) => setChecks(current => ({ ...current, [key]: value }));
  const addTrial = () => {
    if (trials.length >= 8) return;
    setTrials(current => [...current, makeTrial(nextId)]);
    setNextId(current => current + 1);
  };
  const removeTrial = (id: number) => {
    if (trials.length <= 5) return;
    setTrials(current => current.filter(trial => trial.id !== id));
  };
  const save = () => {
    if (!canTransfer || !fit || meanCoefficient === null) return;
    onTransfer(createInstrumentTransfer("limiting-friction", "RBSE-XI-PHY-EXP-07", [
      { label: "Mean coefficient from observation table", value: formatLimitingFriction(meanCoefficient, 6), unit: "1", notes },
      { label: "Coefficient from Fₗ–R graph slope", value: formatLimitingFriction(fit.slope, 6), unit: "1", notes },
      { label: "R² of Fₗ versus R fit", value: fit.rSquared === null ? "Not defined" : formatLimitingFriction(fit.rSquared, 6), unit: "1", notes }
    ]));
  };

  const width = 480, height = 280, left = 62, right = 18, top = 18, bottom = 48;
  const xMax = points.length ? Math.max(...points.map(point => point.x)) * 1.08 : 1;
  const fitEndY = fit ? fit.intercept + fit.slope * xMax : 0;
  const yMax = Math.max(1, ...points.map(point => point.y), fit ? fit.intercept : 0, fitEndY) * 1.15;
  const innerWidth = width - left - right, innerHeight = height - top - bottom;
  const xPixel = (value: number) => left + (value / xMax) * innerWidth;
  const yPixel = (value: number) => top + innerHeight - (Math.max(0, value) / yMax) * innerHeight;
  const fitPath = fit ? "M " + xPixel(0) + " " + yPixel(fit.intercept) + " L " +
    xPixel(xMax) + " " + yPixel(fitEndY) : "";

  return (
    <section className="panel pendulum-calculator friction-calculator" aria-labelledby="friction-title">
      <div className="screw-heading">
        <div>
          <div className="eyebrow">CLASS XI PHYSICS · RBSE-XI-PHY-EXP-07</div>
          <h2 id="friction-title">Limiting Friction — Fₗ versus R</h2>
          <p>Record at least five trials with different block loads. All calculations use the values you measure.</p>
        </div>
        <span className="screw-tool-tag">Observation and graph worksheet</span>
      </div>
      <div className="pendulum-principle">
        <strong>Principle and calculation</strong>
        <p>Fₗ = μₗR; μₗ = Fₗ/R. The slope of the Fₗ (Y-axis) versus R (X-axis) graph estimates the coefficient for the entered surface pair.</p>
        <small>R = (M + p)g and Fₗ = (m + q)g. Convert grams to kilograms before calculating newtons. M is block mass, m is pan mass, p is added block load and q is added pan load.</small>
      </div>
      <div className="pendulum-common-inputs">
        <label>Block + hooks mass M (g)<input aria-label="Block mass M grams" type="number" min="0" step="any" value={blockMass} onChange={event => setBlockMass(event.target.value)} /></label>
        <label>Empty pan mass m (g)<input aria-label="Pan mass m grams" type="number" min="0" step="any" value={panMass} onChange={event => setPanMass(event.target.value)} /></label>
        <label>Local acceleration g (m/s²)<input aria-label="Local gravity metres per second squared" type="number" min="0" step="any" value={localGravity} onChange={event => setLocalGravity(event.target.value)} /></label>
        <label>Spring-balance maximum range (g)<input aria-label="Spring balance maximum range grams" type="number" min="0" step="any" value={springRange} onChange={event => setSpringRange(event.target.value)} /></label>
        <label>Spring-balance least count (g)<input aria-label="Spring balance least count grams" type="number" min="0" step="any" value={springLeastCount} onChange={event => setSpringLeastCount(event.target.value)} /></label>
        <label>Surface pair / condition<input aria-label="Surface pair condition" type="text" maxLength={100} value={surfacePair} onChange={event => setSurfacePair(event.target.value)} placeholder="Enter the actual block and plane surfaces" /></label>
      </div>
      {commonError && <p className="pendulum-inline-warning" role="status">{commonError}</p>}
      <div className="pendulum-setup-checks">
        <h3>Before recording — confirm the observed setup</h3>
        <label><input type="checkbox" checked={checks.levelSurface} onChange={event => updateCheck("levelSurface", event.target.checked)} />Contact surfaces are clean, dry and the plane is horizontal.</label>
        <label><input type="checkbox" checked={checks.horizontalString} onChange={event => updateCheck("horizontalString", event.target.checked)} />The string between the pulley and block hook is horizontal.</label>
        <label><input type="checkbox" checked={checks.pulleyChecked} onChange={event => updateCheck("pulleyChecked", event.target.checked)} />Pulley movement was checked and friction reduced where possible.</label>
        <label><input type="checkbox" checked={checks.centredLoadAndGentleTap} onChange={event => updateCheck("centredLoadAndGentleTap", event.target.checked)} />Added block load is centred; gentle tapping was used to identify the onset of sliding.</label>
        {!checksReady && <p role="status">Confirm all four setup observations before saving the results.</p>}
      </div>
      <div className="pendulum-trials">
        {trials.map((trial, index) => {
          const state = states[index];
          return (
            <section className="pendulum-trial-card" key={trial.id} aria-label={"Friction observation " + (index + 1)}>
              <div className="pendulum-trial-heading">
                <h3>Observation {index + 1}</h3>
                <button type="button" onClick={() => removeTrial(trial.id)} disabled={trials.length <= 5}
                  aria-label={"Remove friction observation " + (index + 1)}>Remove</button>
              </div>
              <div className="pendulum-row-inputs">
                <label>Added mass on block p (g)<input aria-label={"Block added mass p grams " + (index + 1)} type="number" min="0" step="any" value={trial.blockLoad} onChange={event => updateTrial(trial.id, "blockLoad", event.target.value)} /></label>
                <label>Added mass on pan q (g)<input aria-label={"Pan added mass q grams " + (index + 1)} type="number" min="0" step="any" value={trial.panLoad} onChange={event => updateTrial(trial.id, "panLoad", event.target.value)} /></label>
              </div>
              <div className="pendulum-trial-result">
                {state.kind === "valid" ? <>
                  <div><span>Normal reaction R</span><strong>{formatLimitingFriction(state.result.normalReactionN, 4)} N</strong></div>
                  <div><span>Limiting friction Fₗ</span><strong>{formatLimitingFriction(state.result.limitingFrictionN, 4)} N</strong></div>
                  <div><span>Coefficient μₗ</span><strong>{formatLimitingFriction(state.result.coefficient, 5)}</strong></div>
                  <div><span>Observation state</span><strong>Recorded</strong></div>
                </> : <p>{state.kind === "empty" ? "Enter p and q masses for this observation." : state.error}</p>}
              </div>
            </section>
          );
        })}
      </div>
      <div className="pendulum-actions">
        <button type="button" onClick={addTrial} disabled={trials.length >= 8}>Add observation</button>
        <small>Five complete observations with distinct p values are required; up to eight rows are supported.</small>
      </div>
      {fit && meanCoefficient !== null ? <>
        <div className="pendulum-summary-results">
          <div><span>Mean table coefficient</span><strong>{formatLimitingFriction(meanCoefficient, 5)}</strong><small>Mean of the individual Fₗ/R ratios</small></div>
          <div><span>Coefficient from graph slope</span><strong>{formatLimitingFriction(fit.slope, 5)}</strong><small>Least-squares Fₗ versus R slope</small></div>
          <div><span>Linear-fit R²</span><strong>{fit.rSquared === null ? "Not defined" : formatLimitingFriction(fit.rSquared, 5)}</strong><small>Fit diagnostic, not a pass/fail score</small></div>
        </div>
        <div className="pendulum-graphs">
          <section className="pendulum-graph-card">
            <h3>Fₗ versus R graph</h3>
            <svg className="pendulum-graph" viewBox={"0 0 " + width + " " + height} role="img" aria-label="Limiting friction versus normal reaction graph with learner-entered points and fitted line">
              <line x1={left} y1={top + innerHeight} x2={left + innerWidth} y2={top + innerHeight} className="pendulum-axis" />
              <line x1={left} y1={top} x2={left} y2={top + innerHeight} className="pendulum-axis" />
              {[0, xMax / 2, xMax].map((value, index) => <g key={"fx-" + index}>
                <line x1={xPixel(value)} y1={top + innerHeight} x2={xPixel(value)} y2={top + innerHeight + 5} className="pendulum-axis" />
                <text x={xPixel(value)} y={top + innerHeight + 18} textAnchor="middle" className="pendulum-tick-label">{value.toFixed(2)}</text>
              </g>)}
              {[0, yMax / 2, yMax].map((value, index) => <g key={"fy-" + index}>
                <line x1={left - 5} y1={yPixel(value)} x2={left} y2={yPixel(value)} className="pendulum-axis" />
                <text x={left - 8} y={yPixel(value) + 3} textAnchor="end" className="pendulum-tick-label">{value.toFixed(2)}</text>
              </g>)}
              <path d={fitPath} className="pendulum-fit-curve" />
              {points.map((point, index) => <circle key={index} cx={xPixel(point.x)} cy={yPixel(point.y)} r="4" className="pendulum-data-point" />)}
              <text x={left + innerWidth / 2} y={height - 9} textAnchor="middle" className="pendulum-axis-label">Normal reaction R (N)</text>
              <text x="14" y={top + innerHeight / 2} transform={"rotate(-90 14 " + (top + innerHeight / 2) + ")"} textAnchor="middle" className="pendulum-axis-label">Limiting friction Fₗ (N)</text>
            </svg>
            <p>The intercept and R² are diagnostics. Compare the fitted line with the expected near-origin trend; no acceptance threshold is used.</p>
          </section>
          <section className="pendulum-graph-card">
            <h3>Observation table</h3>
            <div className="beam-table-wrap"><table className="beam-reading-table">
              <thead><tr><th scope="col">No.</th><th scope="col">R (N)</th><th scope="col">Fₗ (N)</th><th scope="col">μₗ</th></tr></thead>
              <tbody>{validStates.map((state, index) => <tr key={index}>
                <th scope="row">{index + 1}</th><td>{formatLimitingFriction(state.result.normalReactionN, 4)}</td>
                <td>{formatLimitingFriction(state.result.limitingFrictionN, 4)}</td><td>{formatLimitingFriction(state.result.coefficient, 5)}</td>
              </tr>)}</tbody>
            </table></div>
          </section>
        </div>
      </> : <div className="pendulum-summary-placeholder">
        Complete common measurements and at least five valid observations with distinct block loads to calculate coefficients and fit the Fₗ–R graph.
        {validStates.length > 0 ? " Current valid rows: " + validStates.length + "." : ""}
      </div>}
      <div className="pendulum-transfer">
        <button type="button" disabled={!canTransfer} onClick={save}>Save friction results and readings to Observation Notebook</button>
        <small>Saving requires five readings, distinct block loads and all setup confirmations. Records are stored locally.</small>
        {!canTransfer && <p role="status">Complete valid readings and all setup confirmations before saving.</p>}
      </div>
    </section>
  );
}
