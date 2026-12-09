import { useMemo, useState } from "react";
import {
  calculateLeastCount,
  calculatePitch,
  calculateSignedZeroError,
  calculateScrewGaugeReading,
  convertScrewAreaText,
  convertScrewMeasurementText,
  formatScrewMeasurement,
  meanMeasurement,
  type ScrewMeasurementUnit,
  type ScrewZeroDirection,
  type ScrewGaugeReadingResult
} from "./screwGauge";
import { createInstrumentTransfer, type InstrumentTransferHandler, type InstrumentTransferObservation } from "./instrumentTransfer";

type MeasurementMode = "wire" | "sheet" | "lamina";
type WireAxis = "d1" | "d2";
type ReadingDraft = {
  id: number;
  point: string;
  axis: WireAxis;
  linearScaleReading: string;
  circularScaleDivision: string;
};
type RowState =
  | { kind: "empty" }
  | { kind: "incomplete"; error: string }
  | { kind: "invalid"; error: string }
  | { kind: "valid"; result: Extract<ScrewGaugeReadingResult, {ok:true}> };

function createRows(mode: MeasurementMode): ReadingDraft[] {
  if (mode === "wire") {
    return Array.from({length:8}, (_, index) => ({
      id:index+1,
      point:String(Math.floor(index/2)+1),
      axis:index%2===0 ? "d1" : "d2",
      linearScaleReading:"",
      circularScaleDivision:""
    }));
  }
  return Array.from({length:5}, (_, index) => ({
    id:index+1,
    point:String(index+1),
    axis:"d1" as WireAxis,
    linearScaleReading:"",
    circularScaleDivision:""
  }));
}

function withUnit(value: number, unit: ScrewMeasurementUnit): string {
  return formatScrewMeasurement(value) + " " + unit;
}

export default function ScrewGaugeCalculator({ onTransfer }: { onTransfer: InstrumentTransferHandler }) {
  const [unit, setUnit] = useState<ScrewMeasurementUnit>("mm");
  const [mode, setMode] = useState<MeasurementMode>("wire");
  const [smallestLinearDivision, setSmallestLinearDivision] = useState("1");
  const [distanceMoved, setDistanceMoved] = useState("10");
  const [completeRotations, setCompleteRotations] = useState("10");
  const [circularDivisionCount, setCircularDivisionCount] = useState("100");
  const [zeroDirection, setZeroDirection] = useState<ScrewZeroDirection>("none");
  const [zeroAlignedDivision, setZeroAlignedDivision] = useState("5");
  const [laminaArea, setLaminaArea] = useState("");
  const [rows, setRows] = useState<ReadingDraft[]>(() => createRows("wire"));
  const [nextRowId, setNextRowId] = useState(9);

  const pitch = calculatePitch(Number(distanceMoved), Number(completeRotations));
  const divisions = Number(circularDivisionCount);
  const leastCount = pitch === null ? null : calculateLeastCount(pitch, divisions);
  const zeroError = leastCount === null
    ? null
    : calculateSignedZeroError(leastCount, zeroDirection, Number(zeroAlignedDivision), divisions);
  const configValid = pitch !== null && leastCount !== null && zeroError !== null;

  const rowStates: RowState[] = useMemo(() => {
    const seen = new Set<string>();
    return rows.map(row => {
      const linearText = row.linearScaleReading.trim();
      const circularText = row.circularScaleDivision.trim();
      if (!linearText && !circularText) return {kind:"empty"};
      if (!linearText || !circularText) return {kind:"incomplete",error:"Enter both scale readings."};
      if (mode === "wire" && (!/^([1-9]\d*)$/.test(row.point) ||
          Number(row.point) < 1 || Number(row.point) > 100)) {
        return {kind:"invalid",error:"Position must be a whole number from 1 to 100."};
      }
      const point = Number(row.point);
      const key = String(point) + ":" + row.axis;
      if (mode === "wire" && seen.has(key)) {
        return {kind:"invalid",error:"This position/direction already has a reading."};
      }
      if (mode === "wire") seen.add(key);
      if (!configValid || leastCount === null || zeroError === null) {
        return {kind:"invalid",error:"Correct the instrument configuration above first."};
      }
      const result = calculateScrewGaugeReading(
        Number(smallestLinearDivision),
        leastCount,
        zeroError,
        divisions,
        {
          linearScaleReading:Number(linearText),
          circularScaleDivision:Number(circularText)
        }
      );
      return result.ok ? {kind:"valid",result} : {kind:"invalid",error:result.error};
    });
  }, [rows, mode, smallestLinearDivision, leastCount, zeroError, divisions, configValid]);

  const anyRowErrors = rowStates.some(state => state.kind === "incomplete" || state.kind === "invalid");
  const validRows = rowStates.flatMap((state, index) =>
    state.kind === "valid" ? [{row:rows[index],result:state.result}] : []
  );

  const summary = useMemo(() => {
    if (!configValid || anyRowErrors) return null;
    if (mode === "wire") {
      const pairs = new Map<number, {d1:number;d2:number}>();
      for (const item of validRows) {
        const point = Number(item.row.point);
        const pair = pairs.get(point) ?? {d1:NaN,d2:NaN};
        pair[item.row.axis] = item.result.correctedReading;
        pairs.set(point,pair);
      }
      const completePairs = Array.from(pairs.values())
        .filter(pair => Number.isFinite(pair.d1) && Number.isFinite(pair.d2));
      if (completePairs.length < 4) return null;
      const pairMeans = completePairs.map(pair => (pair.d1 + pair.d2) / 2);
      return {mean:meanMeasurement(pairMeans,4),count:completePairs.length};
    }
    if (validRows.length < 5) return null;
    return {
      mean:meanMeasurement(validRows.map(item => item.result.correctedReading),5),
      count:validRows.length
    };
  }, [configValid, anyRowErrors, mode, validRows]);

  const updateRow = (
    id:number,
    field:"point"|"axis"|"linearScaleReading"|"circularScaleDivision",
    value:string
  ) => {
    setRows(current => current.map(row => row.id === id ? {...row,[field]:value} : row));
  };

  const addRow = () => {
    if (rows.length >= 20) return;
    const last = rows[rows.length-1];
    let point = Number(last?.point || "0");
    let axis:WireAxis = "d1";
    if (mode === "wire") {
      if (last?.axis === "d1") axis = "d2";
      else point += 1;
    } else {
      point += 1;
    }
    setRows(current => [...current,{
      id:nextRowId,point:String(Math.max(1,point)),axis,
      linearScaleReading:"",circularScaleDivision:""
    }]);
    setNextRowId(current => current+1);
  };

  const removeRow = (id:number) => {
    setRows(current => current.length > (mode === "wire" ? 8 : 5)
      ? current.filter(row => row.id !== id)
      : current);
  };

  const resetRows = () => {
    setRows(createRows(mode));
    setNextRowId(mode === "wire" ? 9 : 6);
  };

  const changeMode = (nextMode:MeasurementMode) => {
    setMode(nextMode);
    setRows(createRows(nextMode));
    setNextRowId(nextMode === "wire" ? 9 : 6);
  };

  const changeUnit = (nextUnit:ScrewMeasurementUnit) => {
    if (nextUnit === unit) return;
    setSmallestLinearDivision(value => convertScrewMeasurementText(value,unit,nextUnit));
    setDistanceMoved(value => convertScrewMeasurementText(value,unit,nextUnit));
    setRows(current => current.map(row => ({
      ...row,
      linearScaleReading:convertScrewMeasurementText(row.linearScaleReading,unit,nextUnit)
    })));
    setLaminaArea(value => convertScrewAreaText(value,unit,nextUnit));
    setUnit(nextUnit);
  };

  const resultLabel = mode === "wire" ? "Mean corrected diameter" : "Mean corrected thickness";
  const requiredCount = mode === "wire"
    ? "4 complete positions · d₁ and d₂ at 90°"
    : "At least 5 positions";
  const areaValue = Number(laminaArea);
  const volume = mode === "lamina" && summary?.mean !== null && summary?.mean !== undefined &&
    Number.isFinite(areaValue) && areaValue > 0
      ? summary.mean * areaValue
      : null;
  const transferNotes = [
    "Instrument: Screw gauge",
    "Measurement mode: " + (mode === "wire" ? "wire diameter" : mode === "sheet" ? "sheet thickness" : "irregular lamina"),
    "Smallest linear-scale division: " + formatScrewMeasurement(Number(smallestLinearDivision)) + " " + unit,
    "Pitch distance: " + distanceMoved + " " + unit + " over " + completeRotations +
      " complete rotations; calculated pitch: " + (pitch === null ? "invalid" : formatScrewMeasurement(pitch) + " " + unit),
    "Circular-scale divisions: " + divisions + "; least count: " +
      (leastCount === null ? "invalid" : formatScrewMeasurement(leastCount) + " " + unit),
    "Zero check: " + zeroDirection + "; aligned circular division: " + zeroAlignedDivision +
      "; signed zero error: " + (zeroError === null ? "invalid" : formatScrewMeasurement(zeroError) + " " + unit),
    "Formula: corrected = linear scale + (circular division × LC) − signed zero error.",
    "Entered readings:",
    ...validRows.map(item => mode === "wire"
      ? "Position " + item.row.point + " " + item.row.axis + ": linear=" + item.row.linearScaleReading + " " + unit +
        "; circular division=" + item.row.circularScaleDivision +
        "; observed=" + formatScrewMeasurement(item.result.observedReading) + " " + unit +
        "; corrected=" + formatScrewMeasurement(item.result.correctedReading) + " " + unit
      : "Position " + item.row.point + ": linear=" + item.row.linearScaleReading + " " + unit +
        "; circular division=" + item.row.circularScaleDivision +
        "; observed=" + formatScrewMeasurement(item.result.observedReading) + " " + unit +
        "; corrected=" + formatScrewMeasurement(item.result.correctedReading) + " " + unit)
  ];
  if (mode === "lamina") {
    transferNotes.push("Graph-paper outline area: " + laminaArea + " " + unit + "²");
    transferNotes.push("Volume = separately measured graph-paper area × corrected mean thickness.");
  }
  const notesForTransfer = transferNotes.join("\\n");
  const canTransfer = summary?.mean !== null && summary?.mean !== undefined &&
    !anyRowErrors && configValid && (mode !== "lamina" || volume !== null) &&
    notesForTransfer.length <= 1970;
  const transferObservations: InstrumentTransferObservation[] = summary?.mean === null || summary?.mean === undefined
    ? []
    : [{
        label: mode === "wire" ? "Mean corrected wire diameter (Screw Gauge)" :
          mode === "sheet" ? "Mean corrected sheet thickness (Screw Gauge)" :
            "Mean corrected lamina thickness (Screw Gauge)",
        value: formatScrewMeasurement(summary.mean),
        unit,
        notes: notesForTransfer
      }];
  if (mode === "lamina" && volume !== null) {
    transferObservations.push({
      label: "Calculated irregular lamina volume (Screw Gauge)",
      value: formatScrewMeasurement(volume),
      unit: unit + "³",
      notes: notesForTransfer
    });
  }
  const saveToNotebook = () => {
    if (!canTransfer) return;
    onTransfer(createInstrumentTransfer("screw-gauge", "RBSE-XI-PHY-EXP-02", transferObservations));
  };

  return (
    <section className="panel screw-gauge-calculator" aria-labelledby="screw-gauge-title">
      <div className="screw-heading">
        <div>
          <div className="eyebrow">CLASS XI PHYSICS · RBSE-XI-PHY-EXP-02</div>
          <h2 id="screw-gauge-title">Screw Gauge Calculator</h2>
          <p>Enter the markings and readings from your own instrument. The example settings are editable.</p>
        </div>
        <span className="screw-tool-tag">Calculation tool</span>
      </div>

      <div className="screw-config-grid">
        <label htmlFor="screw-unit">Reading unit
          <select id="screw-unit" value={unit} onChange={event => changeUnit(event.target.value as ScrewMeasurementUnit)}>
            <option value="mm">Millimetre (mm)</option>
            <option value="cm">Centimetre (cm)</option>
          </select>
        </label>
        <label htmlFor="screw-measurement-type">Practical calculation
          <select id="screw-measurement-type" value={mode} onChange={event => changeMode(event.target.value as MeasurementMode)}>
            <option value="wire">Wire diameter</option>
            <option value="sheet">Sheet thickness</option>
            <option value="lamina">Irregular lamina volume</option>
          </select>
        </label>
        <label htmlFor="screw-linear-division">Smallest linear-scale division
          <div className="screw-input-with-unit">
            <input id="screw-linear-division" type="number" min="0.000001" step="any"
              value={smallestLinearDivision} onChange={event => setSmallestLinearDivision(event.target.value)} />
            <span>{unit}</span>
          </div>
        </label>
        <label htmlFor="screw-pitch-distance">Distance moved in complete rotations (y)
          <div className="screw-input-with-unit">
            <input id="screw-pitch-distance" type="number" min="0.000001" step="any"
              value={distanceMoved} onChange={event => setDistanceMoved(event.target.value)} />
            <span>{unit}</span>
          </div>
        </label>
        <label htmlFor="screw-complete-rotations">Number of complete rotations (x)
          <input id="screw-complete-rotations" type="number" min="1" max="10000" step="1"
            value={completeRotations} onChange={event => setCompleteRotations(event.target.value)} />
        </label>
        <label htmlFor="screw-circular-divisions">Total circular-scale divisions
          <input id="screw-circular-divisions" type="number" min="2" max="10000" step="1"
            value={circularDivisionCount} onChange={event => setCircularDivisionCount(event.target.value)} />
        </label>
        <label htmlFor="screw-zero-direction">Zero position when faces touch
          <select id="screw-zero-direction" value={zeroDirection}
            onChange={event => setZeroDirection(event.target.value as ScrewZeroDirection)}>
            <option value="none">Zero marks coincide — no error</option>
            <option value="positive">Positive — reference line crosses a positive division</option>
            <option value="negative">Negative — count divisions back to circular zero</option>
          </select>
        </label>
        <label htmlFor="screw-zero-division">Circular division aligned with reference line at zero check
          <input id="screw-zero-division" type="number" min="1"
            max={Number.isInteger(divisions) && divisions > 1 ? divisions-1 : 1}
            step="1" disabled={zeroDirection === "none"} value={zeroAlignedDivision}
            onChange={event => setZeroAlignedDivision(event.target.value)} />
        </label>
      </div>

      {!configValid ? (
        <p className="screw-alert" role="alert">
          Enter a positive measured distance, a whole number of complete rotations, 2–10,000 circular divisions and a valid zero check.
        </p>
      ) : (
        <div className="screw-calibration-summary" aria-live="polite">
          <div><span>Measured pitch</span><strong>{withUnit(pitch!,unit)}</strong><small>Pitch = distance moved (y) ÷ complete rotations (x)</small></div>
          <div><span>Least count (LC)</span><strong>{withUnit(leastCount!,unit)}</strong><small>LC = pitch ÷ circular-scale divisions</small></div>
          <div><span>Signed zero error</span><strong>{zeroError! > 0 ? "+" : ""}{withUnit(zeroError!,unit)}</strong><small>Corrected reading = observed reading − signed zero error</small></div>
        </div>
      )}

      <div className="screw-guidance">
        {mode === "wire"
          ? "Wire: record d₁ and d₂ after turning the wire through 90° at each of at least four positions."
          : mode === "sheet"
            ? "Sheet: take thickness readings at five different positions and use their mean."
            : "Lamina: enter five thickness readings and the area measured separately from the graph-paper outline."}
        <span>Use the ratchet gently until it clicks; avoid excess pressure and take readings in one screw direction to reduce backlash.</span>
      </div>

      {mode === "lamina" && (
        <div className="screw-area-input">
          <label htmlFor="screw-lamina-area">Area from graph-paper outline ({unit}²)
            <input id="screw-lamina-area" type="number" min="0.000001" step="any"
              value={laminaArea} onChange={event => setLaminaArea(event.target.value)} />
          </label>
          <small>Count complete squares and the accepted partial squares inside the outline; enter the resulting area in the selected squared unit.</small>
        </div>
      )}

      <div className="screw-readings-heading">
        <div><h3>Observation table</h3><p>{requiredCount}. Partial or invalid rows block the mean.</p></div>
        <div className="screw-table-actions">
          <button type="button" className="export-draft-button" onClick={resetRows}>Clear readings</button>
          <button type="button" className="setup-button" onClick={addRow} disabled={rows.length >= 20}>Add reading</button>
        </div>
      </div>

      <div className="screw-table-wrap">
        <table className="screw-reading-table">
          <thead><tr>
            <th scope="col">No.</th><th scope="col">Position</th>
            {mode === "wire" && <th scope="col">Direction</th>}
            <th scope="col">Linear scale M</th><th scope="col">Circular division n</th>
            <th scope="col">Circular reading</th><th scope="col">Observed reading</th>
            <th scope="col">Corrected reading</th><th scope="col"><span className="visually-hidden">Remove row</span></th>
          </tr></thead>
          <tbody>
            {rows.map((row,index) => {
              const state = rowStates[index];
              return <tr key={row.id} className={state.kind === "valid" ? "screw-row-valid" : ""}>
                <th scope="row">{index+1}</th>
                <td><input className="screw-reading-input screw-position-input" type="number" min="1" max="100" step="1"
                  aria-label={"Reading " + (index+1) + " position"} value={row.point}
                  onChange={event => updateRow(row.id,"point",event.target.value)} /></td>
                {mode === "wire" && <td>
                  <select className="screw-reading-input screw-axis-input" aria-label={"Reading " + (index+1) + " direction"}
                    value={row.axis} onChange={event => updateRow(row.id,"axis",event.target.value as WireAxis)}>
                    <option value="d1">d₁</option><option value="d2">d₂ (90°)</option>
                  </select>
                </td>}
                <td><input className="screw-reading-input" type="number" min="0" step="any"
                  aria-label={"Reading " + (index+1) + " linear scale reading in " + unit}
                  value={row.linearScaleReading}
                  onChange={event => updateRow(row.id,"linearScaleReading",event.target.value)} /></td>
                <td><input className="screw-reading-input screw-count-input" type="number" min="0"
                  max={Number.isInteger(divisions) && divisions > 0 ? divisions-1 : 0} step="1"
                  aria-label={"Reading " + (index+1) + " circular scale division"}
                  value={row.circularScaleDivision}
                  onChange={event => updateRow(row.id,"circularScaleDivision",event.target.value)} /></td>
                <td>{state.kind === "valid" ? withUnit(state.result.circularScaleReading,unit) : "—"}</td>
                <td>{state.kind === "valid" ? withUnit(state.result.observedReading,unit) : "—"}</td>
                <td className="screw-corrected-value">
                  {state.kind === "valid" ? withUnit(state.result.correctedReading,unit) : "—"}
                  {(state.kind === "invalid" || state.kind === "incomplete") && <small className="screw-row-error">{state.error}</small>}
                </td>
                <td><button type="button" className="screw-remove-row" aria-label={"Remove reading " + (index+1)}
                  onClick={() => removeRow(row.id)} disabled={rows.length <= (mode === "wire" ? 8 : 5)}>×</button></td>
              </tr>;
            })}
          </tbody>
        </table>
      </div>

      <div className="screw-mean-result" aria-live="polite">
        <div><span>{resultLabel}</span>
          {summary?.mean !== null && summary?.mean !== undefined
            ? <strong>{withUnit(summary.mean,unit)}</strong>
            : <strong className="screw-mean-pending">
                {mode === "wire" ? (String(summary?.count ?? 0) + " / 4 complete positions") : (String(validRows.length) + " / 5 valid readings")}
              </strong>}
        </div>
        <p>{summary?.mean !== null && summary?.mean !== undefined
          ? "Arithmetic mean after signed zero correction from " + summary.count + (mode === "wire" ? " paired positions." : " readings.")
          : anyRowErrors ? "Resolve incomplete or invalid rows before using a mean."
            : mode === "wire" ? "Complete d₁ and d₂ at four positions to calculate a mean diameter."
              : "Enter at least five complete valid readings to calculate a mean thickness."}</p>
        <button type="button" className="setup-button instrument-transfer-button"
          onClick={saveToNotebook} disabled={!canTransfer}>
          Save corrected result to Observation Notebook
        </button>
        {summary?.mean !== null && summary?.mean !== undefined && notesForTransfer.length > 1970 &&
          <small className="instrument-transfer-warning">Instrument details exceed the notebook note limit. Export or reduce entries before transfer.</small>}
      </div>

      {mode === "lamina" && (
        <div className="screw-volume-result" aria-live="polite">
          <span>Corrected lamina volume</span>
          <strong>{volume === null ? "Area + 5 valid thickness readings required" : formatScrewMeasurement(volume) + " " + unit + "³"}</strong>
          <small>Volume = graph-paper area × corrected mean thickness. The area is a separate manual measurement.</small>
        </div>
      )}

      <div className="screw-formula-panel">
        <strong>Calculation steps</strong>
        <p>Pitch: p = y / x</p><p>Least count: LC = p / N</p>
        <p>Total observed reading: M + n × LC</p>
        <p>Corrected reading: observed reading − signed zero error</p>
        {mode === "wire" && <p>At each position: d = (d₁ + d₂) / 2, then take the mean of the position means.</p>}
        {mode === "lamina" && <p>Lamina volume: V = A × corrected mean thickness</p>}
      </div>
      <div className="screw-source-note">
        Method basis: NCERT Class XI Physics Laboratory Manual, Experiment 2, printed pages 33–41.
        <a href="https://www.ncert.nic.in/pdf/publication/sciencelaboratorymanuals/classXI/physics/kelm102.pdf" target="_blank" rel="noreferrer"> Open official manual</a>
      </div>
      <p className="screw-boundary">
        The 10 mm / 10-turn / 100-division settings are editable demonstration values, not a universal screw-gauge specification. This tool calculates entered observations only; it does not establish instrument range, calibration, uncertainty, backlash correction or physical experiment approval.
      </p>
    </section>
  );
}
