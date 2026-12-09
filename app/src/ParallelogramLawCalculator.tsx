import { useMemo, useState } from "react";
import { createInstrumentTransfer, type InstrumentTransferHandler } from "./instrumentTransfer";
import {
  calculateGraphicalWeight,
  calculateParallelogramResultant,
  formatParallelogramForce,
  meanParallelogramValue
} from "./parallelogramLaw";

type TrialDraft = {
  id: number;
  forceP: string;
  forceQ: string;
  angle: string;
  scale: string;
  diagonal: string;
  deviation: string;
};

type TrialState =
  | { kind: "empty" }
  | { kind: "incomplete"; error: string }
  | { kind: "invalid"; error: string }
  | {
      kind: "valid";
      forceP: number;
      forceQ: number;
      angle: number;
      scale: number;
      diagonal: number;
      deviation: number | null;
      theoretical: number;
      graphical: number;
      difference: number;
      percentageDifference: number;
    };

type SetupChecks = {
  boardVertical: boolean;
  pulleysAndKnot: boolean;
  freeStrings: boolean;
  forceWeightsRecorded: boolean;
};

function makeTrial(id: number): TrialDraft {
  return { id, forceP: "", forceQ: "", angle: "", scale: "", diagonal: "", deviation: "" };
}

function evaluateTrial(trial: TrialDraft): TrialState {
  const required = [trial.forceP, trial.forceQ, trial.angle, trial.scale, trial.diagonal];
  if (required.every(value => value.trim() === "") && trial.deviation.trim() === "") return { kind: "empty" };
  if (required.some(value => value.trim() === "")) {
    return { kind: "incomplete", error: "Enter P, Q, their angle, the graph scale and diagonal OC." };
  }
  const forceP = Number(trial.forceP);
  const forceQ = Number(trial.forceQ);
  const angle = Number(trial.angle);
  const scale = Number(trial.scale);
  const diagonal = Number(trial.diagonal);
  const deviation = trial.deviation.trim() === "" ? null : Number(trial.deviation);

  const resultant = calculateParallelogramResultant(forceP, forceQ, angle);
  if (!resultant.ok) return { kind: "invalid", error: resultant.error };
  const graphical = calculateGraphicalWeight(diagonal, scale);
  if (graphical === null) {
    return { kind: "invalid", error: "Scale and diagonal OC must both be positive values." };
  }
  if (deviation !== null && (!Number.isFinite(deviation) || deviation < 0 || deviation > 180)) {
    return { kind: "invalid", error: "Angle COC′ must be from 0° to 180°, or left blank." };
  }
  const difference = graphical - resultant.resultant;
  return {
    kind: "valid",
    forceP: resultant.forceP,
    forceQ: resultant.forceQ,
    angle: resultant.angleDegrees,
    scale,
    diagonal,
    deviation,
    theoretical: resultant.resultant,
    graphical,
    difference,
    percentageDifference: Math.abs(difference) / resultant.resultant * 100
  };
}

function notesForTrials(states: TrialState[], checks: SetupChecks, meanGraphical: number, meanTheory: number): string {
  const setup = [
    "Board vertical checked with a plumb line: " + (checks.boardVertical ? "confirmed" : "not confirmed"),
    "Pulleys rotate freely; no-friction knot position found by repeated settling: " + (checks.pulleysAndKnot ? "confirmed" : "not confirmed"),
    "Strings and hanging loads do not touch the board or table; directions marked using the mirror-strip no-parallax method: " + (checks.freeStrings ? "confirmed" : "not confirmed"),
    "Each P and Q entry includes its hanger plus slotted weights and is recorded in newtons: " + (checks.forceWeightsRecorded ? "confirmed" : "not confirmed")
  ];
  const rows = states.flatMap((state, index) => state.kind === "valid" ? [
    "Trial " + (index + 1) + ": P=" + formatParallelogramForce(state.forceP) + " N; Q=" +
      formatParallelogramForce(state.forceQ) + " N; theta=" + formatParallelogramForce(state.angle) +
      " deg; theoretical R=" + formatParallelogramForce(state.theoretical) + " N; scale=1 cm : " +
      formatParallelogramForce(state.scale) + " N; OC=" + formatParallelogramForce(state.diagonal) +
      " cm; Graphical block weight X=OC x scale=" + formatParallelogramForce(state.graphical) + " N; graphical-minus-theory=" +
      formatParallelogramForce(state.difference) + " N; COC-prime=" +
      (state.deviation === null ? "not entered" : formatParallelogramForce(state.deviation) + " deg")
  ] : []);
  const meanDifference = meanParallelogramValue(states.flatMap(state =>
    state.kind === "valid" ? [state.percentageDifference] : []
  ), 2);
  return [
    "Practical: RBSE-XI-PHY-EXP-05 — parallelogram law, weight of a wooden block.",
    "Method reference: NCERT Manual of Secondary Stage Physics Laboratory Kit, Experiment 5, printed pages 19–21; comparable method only, not an RBSE approval.",
    "Principle: R = sqrt(P^2 + Q^2 + 2PQ cos(theta)); at equilibrium the block weight balances the resultant.",
    "Graphical result: X = OC x scale, where scale is newtons represented by 1 cm.",
    ...setup,
    "Entered observations:",
    ...rows,
    "Mean graphical block weight: " + formatParallelogramForce(meanGraphical) + " N.",
    "Mean formula resultant cross-check: " + formatParallelogramForce(meanTheory) + " N.",
    "Mean absolute percentage difference between graphical and formula values: " +
      (meanDifference === null ? "not available" : formatParallelogramForce(meanDifference) + "%") + ".",
    "COC-prime is recorded as a direction/friction indicator; it is not used as an automatic correction.",
    "All values are derived from learner-entered readings; the app does not sense a physical apparatus."
  ].join("\n");
}

export default function ParallelogramLawCalculator({ onTransfer }: { onTransfer: InstrumentTransferHandler }) {
  const [trials, setTrials] = useState<TrialDraft[]>([makeTrial(1), makeTrial(2)]);
  const [nextId, setNextId] = useState(3);
  const [checks, setChecks] = useState<SetupChecks>({
    boardVertical: false,
    pulleysAndKnot: false,
    freeStrings: false,
    forceWeightsRecorded: false
  });

  const states = useMemo(() => trials.map(evaluateTrial), [trials]);
  const allValid = states.length >= 2 && states.every(state => state.kind === "valid");
  const validStates = states.filter((state): state is Extract<TrialState, { kind: "valid" }> => state.kind === "valid");
  const meanGraphical = allValid ? meanParallelogramValue(validStates.map(state => state.graphical), 2) : null;
  const meanTheory = allValid ? meanParallelogramValue(validStates.map(state => state.theoretical), 2) : null;
  const distinctLoadSetCount = new Set(validStates.map(state => state.forceP + "|" + state.forceQ)).size;
  const differentLoadSetsReady = distinctLoadSetCount >= 2;
  const meanPercentageDifference = allValid
    ? meanParallelogramValue(validStates.map(state => state.percentageDifference), 2)
    : null;
  const checksReady = Object.values(checks).every(Boolean);
  const notes = meanGraphical !== null && meanTheory !== null
    ? notesForTrials(states, checks, meanGraphical, meanTheory)
    : "";
  const canTransfer = allValid && differentLoadSetsReady && checksReady && meanGraphical !== null && meanTheory !== null &&
    notes.length <= 1750;

  const updateTrial = (id: number, field: keyof Omit<TrialDraft, "id">, value: string) => {
    setTrials(current => current.map(trial => trial.id === id ? { ...trial, [field]: value } : trial));
  };
  const updateCheck = (key: keyof SetupChecks, value: boolean) => {
    setChecks(current => ({ ...current, [key]: value }));
  };
  const addTrial = () => {
    if (trials.length >= 8) return;
    setTrials(current => [...current, makeTrial(nextId)]);
    setNextId(current => current + 1);
  };
  const removeTrial = (id: number) => {
    if (trials.length <= 2) return;
    setTrials(current => current.filter(trial => trial.id !== id));
  };
  const saveToNotebook = () => {
    if (!canTransfer || meanGraphical === null || meanTheory === null) return;
    onTransfer(createInstrumentTransfer("parallelogram-law", "RBSE-XI-PHY-EXP-05", [
      {
        label: "Mean graphical weight of wooden block",
        value: formatParallelogramForce(meanGraphical),
        unit: "N",
        notes
      },
      {
        label: "Mean analytical resultant cross-check",
        value: formatParallelogramForce(meanTheory),
        unit: "N",
        notes
      }
    ]));
  };

  return (
    <section className="panel parallelogram-calculator" aria-labelledby="parallelogram-title">
      <div className="screw-heading">
        <div>
          <div className="eyebrow">CLASS XI PHYSICS · RBSE-XI-PHY-EXP-05</div>
          <h2 id="parallelogram-title">Parallelogram Law — Weight of a Wooden Block</h2>
          <p>Enter the two measured forces and the graphical diagonal for each independent set of readings.</p>
        </div>
        <span className="screw-tool-tag">Observation calculator</span>
      </div>

      <div className="parallelogram-principle">
        <strong>Vector resultant and graphical measurement</strong>
        <p>R = √(P² + Q² + 2PQ cos θ). At equilibrium, the suspended block weight X balances the resultant R.</p>
        <p>From the drawn parallelogram, graphical X = OC × s, where OC is in centimetres and s is the force represented by 1 cm in N/cm.</p>
        <small>Enter P and Q as the total weight of each hanger plus its slotted masses, in newtons. Use the same units for every trial.</small>
      </div>

      <div className="parallelogram-setup-checks">
        <h3>Before recording — confirm the source-method setup</h3>
        <label><input type="checkbox" checked={checks.boardVertical}
          onChange={event => updateCheck("boardVertical", event.target.checked)} />The Gravesand board is vertical; its position was checked with a plumb line.</label>
        <label><input type="checkbox" checked={checks.pulleysAndKnot}
          onChange={event => updateCheck("pulleysAndKnot", event.target.checked)} />Both pulleys move freely and the no-friction knot position was found by repeated settling.</label>
        <label><input type="checkbox" checked={checks.freeStrings}
          onChange={event => updateCheck("freeStrings", event.target.checked)} />Threads and hanging loads do not touch the board or table; directions were marked with the mirror-strip no-parallax method.</label>
        <label><input type="checkbox" checked={checks.forceWeightsRecorded}
          onChange={event => updateCheck("forceWeightsRecorded", event.target.checked)} />P and Q include the hanger and slotted weights; their total forces are recorded in newtons.</label>
        {!checksReady && <p role="status">Confirm all four setup checks before saving these learner-entered observations.</p>}
      </div>

      <div className="parallelogram-trials">
        {trials.map((trial, index) => {
          const state = states[index];
          return (
            <section className="parallelogram-trial-card" key={trial.id} aria-label={"Force observation trial " + (index + 1)}>
              <div className="parallelogram-trial-heading">
                <h3>Reading {index + 1}</h3>
                <button type="button" onClick={() => removeTrial(trial.id)} disabled={trials.length <= 2}
                  aria-label={"Remove force reading " + (index + 1)}>Remove</button>
              </div>
              <div className="parallelogram-input-grid">
                <label>Force P (N)
                  <input type="number" min="0" step="any" inputMode="decimal"
                    aria-label={"Force P including hanger trial " + (index + 1)}
                    value={trial.forceP} onChange={event => updateTrial(trial.id, "forceP", event.target.value)} />
                </label>
                <label>Force Q (N)
                  <input type="number" min="0" step="any" inputMode="decimal"
                    aria-label={"Force Q including hanger trial " + (index + 1)}
                    value={trial.forceQ} onChange={event => updateTrial(trial.id, "forceQ", event.target.value)} />
                </label>
                <label>Angle θ between P and Q (°)
                  <input type="number" min="0" max="180" step="any" inputMode="decimal"
                    aria-label={"Angle between P and Q trial " + (index + 1)}
                    value={trial.angle} onChange={event => updateTrial(trial.id, "angle", event.target.value)} />
                </label>
                <label>Force represented by 1 cm (N/cm)
                  <input type="number" min="0" step="any" inputMode="decimal"
                    aria-label={"Graph scale newtons per centimetre trial " + (index + 1)}
                    value={trial.scale} onChange={event => updateTrial(trial.id, "scale", event.target.value)} />
                </label>
                <label>Parallelogram diagonal OC (cm)
                  <input type="number" min="0" step="any" inputMode="decimal"
                    aria-label={"Parallelogram diagonal OC centimetres trial " + (index + 1)}
                    value={trial.diagonal} onChange={event => updateTrial(trial.id, "diagonal", event.target.value)} />
                </label>
                <label>Angle COC′ (°), optional
                  <input type="number" min="0" max="180" step="any" inputMode="decimal"
                    aria-label={"Angle COC prime degrees trial " + (index + 1)}
                    value={trial.deviation} onChange={event => updateTrial(trial.id, "deviation", event.target.value)} />
                </label>
              </div>
              <div className="parallelogram-trial-result" aria-live="polite">
                {state.kind === "valid" ? (
                  <>
                    <div><span>Formula resultant R</span><strong id={"parallelogram-trial-" + trial.id + "-theory"}>{formatParallelogramForce(state.theoretical)} N</strong></div>
                    <div><span>Graphical block weight X = OC × s</span><strong id={"parallelogram-trial-" + trial.id + "-graphical"}>{formatParallelogramForce(state.graphical)} N</strong></div>
                    <div><span>Graphical − formula</span><strong>{formatParallelogramForce(state.difference)} N</strong></div>
                    <div><span>COC′ direction deviation</span><strong>{state.deviation === null ? "Not entered" : formatParallelogramForce(state.deviation) + "°"}</strong></div>
                  </>
                ) : (
                  <p>{state.kind === "empty" ? "Enter all five required values to calculate this reading." : state.error}</p>
                )}
              </div>
            </section>
          );
        })}
      </div>

      <div className="parallelogram-actions">
        <button type="button" onClick={addTrial} disabled={trials.length >= 8}>Add force reading</button>
        <small>At least two complete readings using different P/Q hanger-load sets are required. A blank or invalid row prevents saving.</small>
        {allValid && !differentLoadSetsReady && <p role="status">Change P or Q in at least one reading so the trials use two different hanger-load sets.</p>}
      </div>

      <div className="parallelogram-mean-results" aria-live="polite">
        <div><span>Mean graphical weight of the block</span><strong id="parallelogram-mean-graphical">{meanGraphical === null ? "Two complete readings required" : formatParallelogramForce(meanGraphical) + " N"}</strong></div>
        <div><span>Mean formula resultant cross-check</span><strong id="parallelogram-mean-theory">{meanTheory === null ? "Two complete readings required" : formatParallelogramForce(meanTheory) + " N"}</strong></div>
        <div><span>Mean absolute percentage difference</span><strong id="parallelogram-mean-difference">{meanPercentageDifference === null ? "—" : formatParallelogramForce(meanPercentageDifference) + "%"}</strong></div>
      </div>

      <div className="parallelogram-method-note">
        <strong>How to interpret COC′ and errors</strong>
        <p>The angle COC′ compares the drawn resultant direction with the vertical block-weight line. The NCERT manual describes it as an indicator of measurement error, including unequal pulley friction. It is recorded only; this calculator does not apply an automatic correction or pass/fail threshold.</p>
        <p>Keep the parallelogram drawing scale large enough to measure OC carefully. Slotted-weight accuracy, pulley friction and line-marking parallax can affect the observation.</p>
      </div>

      <div className="parallelogram-transfer">
        <button type="button" className="setup-button instrument-transfer-button" onClick={saveToNotebook} disabled={!canTransfer}>
          Save mean results and readings to Observation Notebook
        </button>
        <small>Both mean values and all entered trial conditions are saved together against RBSE-XI-PHY-EXP-05 on this device.</small>
      </div>

      <div className="screw-source-note">
        Method basis: NCERT Manual of Secondary Stage Physics Laboratory Kit, Experiment 5, printed pages 19–21.
        <a href="https://ncert.gov.in/division/dek/pdf/Manual_Secondary_Stage_Physics_Laboratory_Kit-11%2612_EN.pdf" target="_blank" rel="noreferrer"> Open official manual</a>
      </div>
      <p className="screw-boundary">
        This is a calculation and graphical-observation aid for learner-entered values, not a physical force-table simulation or calibrated result. The existing RBSE-to-NCERT item links remain candidates; procurement equivalence, pulley specifications, source rights and qualified Physics review are pending.
      </p>
    </section>
  );
}
