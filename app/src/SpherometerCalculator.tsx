import { useMemo, useState } from "react";
import {
  calculateSpherometerLeastCount,
  calculateSpherometerPitch,
  calculateSpherometerRadius,
  calculateSpherometerSagitta,
  calculateSpherometerScaleReading,
  convertSpherometerLengthText,
  formatSpherometerValue,
  meanSpherometerValue,
  type SpherometerScaleDirection,
  type SpherometerUnit
} from "./spherometer";
import { createInstrumentTransfer, type InstrumentTransferHandler } from "./instrumentTransfer";

type ReadingDraft = {
  id: number;
  sphericalMain: string;
  sphericalCircular: string;
  sphericalDirection: SpherometerScaleDirection;
  planeMain: string;
  planeCircular: string;
  planeDirection: SpherometerScaleDirection;
};
type ReadingState =
  | { kind: "empty" }
  | { kind: "incomplete"; error: string }
  | { kind: "invalid"; error: string }
  | { kind: "valid"; spherical: number; plane: number; signedDifference: number; sagitta: number };

function makeRows(count = 4): ReadingDraft[] {
  return Array.from({length: count}, (_, index) => ({
    id: index + 1,
    sphericalMain: "",
    sphericalCircular: "",
    sphericalDirection: "above",
    planeMain: "",
    planeCircular: "",
    planeDirection: "above"
  }));
}

function convertRows(rows: ReadingDraft[], from: SpherometerUnit, to: SpherometerUnit): ReadingDraft[] {
  return rows.map(row => ({
    ...row,
    sphericalMain: convertSpherometerLengthText(row.sphericalMain, from, to),
    planeMain: convertSpherometerLengthText(row.planeMain, from, to)
  }));
}

export default function SpherometerCalculator({onTransfer}: {onTransfer: InstrumentTransferHandler}) {
  const [unit, setUnit] = useState<SpherometerUnit>("mm");
  // Editable worked-example instrument settings; actual instrument markings must be entered.
  const [mainDivision, setMainDivision] = useState("1");
  const [pitchDistance, setPitchDistance] = useState("1");
  const [completeRotations, setCompleteRotations] = useState("1");
  const [circularDivisions, setCircularDivisions] = useState("100");
  const [sideAB, setSideAB] = useState("");
  const [sideBC, setSideBC] = useState("");
  const [sideCA, setSideCA] = useState("");
  const [rows, setRows] = useState<ReadingDraft[]>(makeRows);
  const [nextRowId, setNextRowId] = useState(5);

  const pitch = calculateSpherometerPitch(Number(pitchDistance), Number(completeRotations));
  const divisionCount = Number(circularDivisions);
  const leastCount = pitch === null ? null : calculateSpherometerLeastCount(pitch, divisionCount);
  const mainStep = Number(mainDivision);
  const configValid = leastCount !== null && Number.isFinite(mainStep) && mainStep > 0;

  const rowStates: ReadingState[] = useMemo(() => rows.map(row => {
    const values = [
      row.sphericalMain, row.sphericalCircular, row.planeMain, row.planeCircular
    ].map(value => value.trim());
    if (values.every(value => value === "")) return {kind: "empty"};
    if (values.some(value => value === "")) return {kind: "incomplete", error: "Enter both main and circular readings for the sphere and plane reference."};
    if (!configValid || leastCount === null) return {kind: "invalid", error: "Correct pitch, least count and main-scale division first."};
    const spherical = calculateSpherometerScaleReading(
      mainStep, Number(row.sphericalMain), Number(row.sphericalCircular),
      leastCount, divisionCount, row.sphericalDirection
    );
    const plane = calculateSpherometerScaleReading(
      mainStep, Number(row.planeMain), Number(row.planeCircular),
      leastCount, divisionCount, row.planeDirection
    );
    if (spherical === null || plane === null) {
      return {kind: "invalid", error: "Check scale values, circular division range and above/below-zero direction."};
    }
    const sagitta = calculateSpherometerSagitta(spherical, plane);
    if (sagitta === null) return {kind: "invalid", error: "Sphere and plane readings must give a non-zero sagitta."};
    return {
      kind: "valid",
      spherical,
      plane,
      signedDifference: spherical - plane,
      sagitta
    };
  }), [rows, configValid, leastCount, divisionCount, mainStep]);

  const hasRowErrors = rowStates.some(state => state.kind === "incomplete" || state.kind === "invalid");
  const validRows = rowStates.flatMap((state, index) => state.kind === "valid" ? [{row: rows[index], result: state}] : []);
  const sides = [sideAB, sideBC, sideCA].map(value => value.trim());
  const sideValues = sides.map(Number);
  const sidesComplete = sides.every(value => value !== "");
  const sidesValid = sidesComplete && sideValues.every(value => Number.isFinite(value) && value > 0);
  const meanLegSpacing = sidesValid ? meanSpherometerValue(sideValues, 3) : null;
  const meanSagitta = !hasRowErrors && validRows.length >= 4
    ? meanSpherometerValue(validRows.map(item => item.result.sagitta), 4)
    : null;
  const radius = meanLegSpacing !== null && meanSagitta !== null
    ? calculateSpherometerRadius(meanLegSpacing, meanSagitta)
    : null;
  const baseCircleRadius = meanLegSpacing !== null ? meanLegSpacing / Math.sqrt(3) : null;

  const notes = [
    "Instrument: Spherometer; task: RBSE-XI-PHY-EXP-03",
    "Unit: " + unit + "; main-scale smallest division: " + formatSpherometerValue(mainStep) + " " + unit,
    "Pitch distance: " + pitchDistance + " " + unit + " over " + completeRotations +
      " complete rotations; calculated pitch: " + (pitch === null ? "invalid" : formatSpherometerValue(pitch) + " " + unit),
    "Circular-scale divisions: " + divisionCount + "; least count: " +
      (leastCount === null ? "invalid" : formatSpherometerValue(leastCount) + " " + unit),
    "Leg-impression sides: AB=" + sideAB + " " + unit + "; BC=" + sideBC + " " + unit +
      "; CA=" + sideCA + " " + unit + "; mean l=" +
      (meanLegSpacing === null ? "not calculated" : formatSpherometerValue(meanLegSpacing) + " " + unit),
    "Method: h_i = |spherical-surface total reading − plane-glass total reading|; h = mean(h_i).",
    ...validRows.map((item, index) =>
      "Trial " + (index + 1) + ": sphere main=" + item.row.sphericalMain + " " + unit +
      ", circular=" + item.row.sphericalCircular + ", direction=" + item.row.sphericalDirection +
      ", total=" + formatSpherometerValue(item.result.spherical) + " " + unit +
      "; plane main=" + item.row.planeMain + " " + unit + ", circular=" + item.row.planeCircular +
      ", direction=" + item.row.planeDirection + ", total=" + formatSpherometerValue(item.result.plane) +
      " " + unit + "; signed h1-h2=" + formatSpherometerValue(item.result.signedDifference) +
      " " + unit + "; sagitta=" + formatSpherometerValue(item.result.sagitta) + " " + unit
    ),
    "Mean sagitta h: " + (meanSagitta === null ? "not calculated" : formatSpherometerValue(meanSagitta) + " " + unit),
    "Radius: R = l²/(6h) + h/2; use positive mean sagitta magnitude. Base-circle radius a = l/√3."
  ].join("\n");
  const canTransfer = radius !== null && !hasRowErrors && validRows.length >= 4 &&
    meanLegSpacing !== null && meanSagitta !== null && notes.length <= 1970;

  const saveToNotebook = () => {
    if (!canTransfer || radius === null) return;
    onTransfer(createInstrumentTransfer("spherometer", "RBSE-XI-PHY-EXP-03", [{
      label: "Radius of curvature (Spherometer)",
      value: formatSpherometerValue(radius),
      unit,
      notes
    }]));
  };

  const updateRow = (id: number, field: keyof Omit<ReadingDraft, "id">, value: string) => {
    setRows(current => current.map(row => {
      if (row.id !== id) return row;
      if (field === "sphericalDirection" || field === "planeDirection") {
        return {...row, [field]:value as SpherometerScaleDirection};
      }
      return {...row, [field]:value};
    }));
  };
  const addRow = () => {
    if (rows.length >= 20) return;
    setRows(current => [...current, {
      id: nextRowId, sphericalMain:"", sphericalCircular:"", sphericalDirection:"above",
      planeMain:"", planeCircular:"", planeDirection:"above"
    }]);
    setNextRowId(value => value + 1);
  };
  const removeRow = (id: number) => {
    setRows(current => current.length > 4 ? current.filter(row => row.id !== id) : current);
  };
  const resetRows = () => {
    setRows(makeRows());
    setNextRowId(5);
  };
  const changeUnit = (next: SpherometerUnit) => {
    if (next === unit) return;
    setMainDivision(value => convertSpherometerLengthText(value, unit, next));
    setPitchDistance(value => convertSpherometerLengthText(value, unit, next));
    setSideAB(value => convertSpherometerLengthText(value, unit, next));
    setSideBC(value => convertSpherometerLengthText(value, unit, next));
    setSideCA(value => convertSpherometerLengthText(value, unit, next));
    setRows(current => convertRows(current, unit, next));
    setUnit(next);
  };

  return (
    <section className="panel spherometer-calculator" aria-labelledby="spherometer-title">
      <div className="screw-heading">
        <div>
          <div className="eyebrow">CLASS XI PHYSICS · RBSE-XI-PHY-EXP-03</div>
          <h2 id="spherometer-title">Spherometer Calculator</h2>
          <p>Measure the three leg-impression sides and enter paired readings on the spherical surface and plane-glass reference.</p>
        </div>
        <span className="screw-tool-tag">Calculation tool</span>
      </div>

      <div className="screw-config-grid">
        <label htmlFor="spherometer-unit">Reading unit
          <select id="spherometer-unit" value={unit} onChange={event => changeUnit(event.target.value as SpherometerUnit)}>
            <option value="mm">Millimetre (mm)</option>
            <option value="cm">Centimetre (cm)</option>
          </select>
        </label>
        <label htmlFor="spherometer-main-division">Smallest main-scale division
          <div className="screw-input-with-unit">
            <input id="spherometer-main-division" type="number" min="0.000001" step="any" value={mainDivision}
              onChange={event => setMainDivision(event.target.value)} />
            <span>{unit}</span>
          </div>
        </label>
        <label htmlFor="spherometer-pitch-distance">Distance moved for pitch
          <div className="screw-input-with-unit">
            <input id="spherometer-pitch-distance" type="number" min="0.000001" step="any" value={pitchDistance}
              onChange={event => setPitchDistance(event.target.value)} />
            <span>{unit}</span>
          </div>
        </label>
        <label htmlFor="spherometer-rotations">Complete rotations
          <input id="spherometer-rotations" type="number" min="1" max="10000" step="1" value={completeRotations}
            onChange={event => setCompleteRotations(event.target.value)} />
        </label>
        <label htmlFor="spherometer-circular-divisions">Circular-scale divisions
          <input id="spherometer-circular-divisions" type="number" min="2" max="10000" step="1" value={circularDivisions}
            onChange={event => setCircularDivisions(event.target.value)} />
        </label>
      </div>

      {configValid ? (
        <div className="screw-calibration-summary" aria-live="polite">
          <div><span>Calculated pitch</span><strong>{formatSpherometerValue(pitch as number)} {unit}</strong><small>Measured travel ÷ complete rotations</small></div>
          <div><span>Least count</span><strong>{formatSpherometerValue(leastCount as number)} {unit}</strong><small>Pitch ÷ circular-scale divisions</small></div>
          <div><span>Readings</span><strong>{validRows.length} / 4+</strong><small>Four valid paired trials required</small></div>
        </div>
      ) : (
        <p className="screw-alert" role="alert">Enter a positive pitch distance, whole rotations, valid circular divisions and a positive main-scale division.</p>
      )}

      <div className="spherometer-geometry">
        <div className="screw-readings-heading">
          <div><h3>Three-leg geometry</h3><p>Measure AB, BC and CA between the three leg impressions on the plane surface.</p></div>
        </div>
        <div className="spherometer-side-grid">
          <label htmlFor="spherometer-leg-ab">Side AB ({unit})
            <input id="spherometer-leg-ab" type="number" min="0.000001" step="any" value={sideAB} onChange={event => setSideAB(event.target.value)} />
          </label>
          <label htmlFor="spherometer-leg-bc">Side BC ({unit})
            <input id="spherometer-leg-bc" type="number" min="0.000001" step="any" value={sideBC} onChange={event => setSideBC(event.target.value)} />
          </label>
          <label htmlFor="spherometer-leg-ca">Side CA ({unit})
            <input id="spherometer-leg-ca" type="number" min="0.000001" step="any" value={sideCA} onChange={event => setSideCA(event.target.value)} />
          </label>
        </div>
        <p className="spherometer-geometry-result" aria-live="polite">
          Mean leg spacing l: <strong>{meanLegSpacing === null ? "Enter three positive side lengths" : formatSpherometerValue(meanLegSpacing) + " " + unit}</strong>
          {baseCircleRadius !== null && <> · Base-circle radius a = <strong>{formatSpherometerValue(baseCircleRadius)} {unit}</strong></>}
        </p>
      </div>

      <div className="screw-readings-heading">
        <div><h3>Paired surface readings</h3><p>Record both readings for the same contact position. Use the same approach direction to limit backlash.</p></div>
        <div className="screw-table-actions">
          <button type="button" onClick={addRow} disabled={rows.length >= 20}>Add trial</button>
          <button type="button" onClick={resetRows}>Reset trials</button>
        </div>
      </div>
      <div className="screw-table-wrap spherometer-table-wrap">
        <table className="screw-reading-table spherometer-reading-table">
          <thead><tr>
            <th scope="col">Trial</th><th scope="col">Spherical MSR</th><th scope="col">Sphere circular division</th>
            <th scope="col">Sphere zero side</th><th scope="col">Plane MSR</th><th scope="col">Plane circular division</th>
            <th scope="col">Plane zero side</th><th scope="col">hᵢ ({unit})</th><th scope="col">Row</th>
          </tr></thead>
          <tbody>
            {rows.map((row, index) => {
              const state = rowStates[index];
              return (
                <tr key={row.id}>
                  <th scope="row">{index + 1}</th>
                  <td><input className="screw-reading-input" aria-label={"Spherical surface main scale reading " + (index + 1)}
                    type="number" min="0" step="any" value={row.sphericalMain} onChange={event => updateRow(row.id, "sphericalMain", event.target.value)} /></td>
                  <td><input className="screw-reading-input" aria-label={"Spherical surface circular division " + (index + 1)}
                    type="number" min="0" max={Math.max(0, divisionCount - 1)} step="1" value={row.sphericalCircular}
                    onChange={event => updateRow(row.id, "sphericalCircular", event.target.value)} /></td>
                  <td><select className="spherometer-direction" aria-label={"Spherical surface circular zero side " + (index + 1)}
                    value={row.sphericalDirection} onChange={event => updateRow(row.id, "sphericalDirection", event.target.value)}>
                    <option value="above">Above reference</option><option value="below">Below reference</option>
                  </select></td>
                  <td><input className="screw-reading-input" aria-label={"Plane reference main scale reading " + (index + 1)}
                    type="number" min="0" step="any" value={row.planeMain} onChange={event => updateRow(row.id, "planeMain", event.target.value)} /></td>
                  <td><input className="screw-reading-input" aria-label={"Plane reference circular division " + (index + 1)}
                    type="number" min="0" max={Math.max(0, divisionCount - 1)} step="1" value={row.planeCircular}
                    onChange={event => updateRow(row.id, "planeCircular", event.target.value)} /></td>
                  <td><select className="spherometer-direction" aria-label={"Plane reference circular zero side " + (index + 1)}
                    value={row.planeDirection} onChange={event => updateRow(row.id, "planeDirection", event.target.value)}>
                    <option value="above">Above reference</option><option value="below">Below reference</option>
                  </select></td>
                  <td className={state.kind === "valid" ? "screw-corrected-value" : ""}>
                    {state.kind === "valid" ? formatSpherometerValue(state.sagitta) : "—"}
                    {state.kind === "incomplete" || state.kind === "invalid" ? <small className="screw-row-error">{state.error}</small> : null}
                  </td>
                  <td><button type="button" className="screw-remove-row" aria-label={"Remove trial " + (index + 1)}
                    disabled={rows.length <= 4} onClick={() => removeRow(row.id)}>×</button></td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      <div className="screw-mean-result spherometer-mean-result" aria-live="polite">
        <div><span>Mean sagitta h = mean(|h₁ − h₂|)</span>
          <strong>{meanSagitta === null ? "Four valid paired trials required" : formatSpherometerValue(meanSagitta) + " " + unit}</strong></div>
        <div><span>Radius of curvature R</span>
          <strong>{radius === null ? "Complete geometry and readings" : formatSpherometerValue(radius) + " " + unit}</strong></div>
      </div>
      <div className="spherometer-transfer">
        <button type="button" className="setup-button instrument-transfer-button" onClick={saveToNotebook} disabled={!canTransfer}>
          Save radius of curvature to Observation Notebook
        </button>
        {radius !== null && notes.length > 1970 &&
          <small className="instrument-transfer-warning">Instrument details exceed the notebook note limit; reduce trials or export readings first.</small>}
      </div>

      <div className="screw-formula-panel">
        <strong>Calculation and observation method</strong>
        <p>Pitch: p = measured vertical travel / complete rotations</p>
        <p>Least count: LC = p / N</p>
        <p>Total reading = main-scale reading + signed circular-scale contribution (above: n × LC; below: (n − N) × LC).</p>
        <p>Mean leg spacing: l = (AB + BC + CA) / 3</p>
        <p>Each sagitta: hᵢ = |spherical-surface reading − plane-glass reading|; mean h = average of hᵢ.</p>
        <p>Radius: R = l² / (6h) + h / 2. Keep the h/2 term for the stated spherical-cap relation.</p>
      </div>
      <div className="screw-source-note">
        Method basis: NCERT Manual of Secondary Stage Physics Laboratory Kit, Experiment 3, printed pages 12–15.
        <a href="https://ncert.nic.in/division/dek/pdf/Manual_Secondary_Stage_Physics_Laboratory_Kit-11%2612_EN.pdf" target="_blank" rel="noreferrer"> Open official manual</a>
      </div>
      <p className="screw-boundary">
        The 1 mm pitch / 100-division setup is an editable worked example, not a universal instrument specification. This calculator uses student-entered markings and readings only; the supplied instrument's range, leg spacing, calibration, uncertainty and backlash characteristics are not established. The task's apparatus/method equivalence and scientific model still require Physics subject-expert review. This is not a calibrated physical simulation.
      </p>
    </section>
  );
}
