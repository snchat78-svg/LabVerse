import { useMemo, useState } from "react";
import {
  calculateLeastCount,
  calculateSignedZeroError,
  calculateVernierReading,
  convertMeasurementText,
  formatMeasurement,
  meanCorrectedReading,
  type MeasurementUnit,
  type VernierConfiguration,
  type VernierReadingResult,
  type ZeroErrorDirection
} from "./VernierCaliperCoreCalculator";
import { createInstrumentTransfer, type InstrumentTransferHandler } from "./instrumentTransfer";

type ReadingDraft = {
  id: number;
  mainScaleReading: string;
  vernierCoincidence: string;
};
type ReadingRowState =
  | { kind: "empty" }
  | { kind: "incomplete"; error: string }
  | { kind: "invalid"; error: string }
  | { kind: "valid"; result: Extract<VernierReadingResult, { ok: true }> };

function emptyRows(): ReadingDraft[] {
  return [1, 2, 3].map(id => ({ id, mainScaleReading: "", vernierCoincidence: "" }));
}

function withUnit(value: number, unit: MeasurementUnit): string {
  return `${formatMeasurement(value)} ${unit}`;
}

export default function VernierCaliperCalculator({ onTransfer }: { onTransfer: InstrumentTransferHandler }) {
  const [unit, setUnit] = useState<MeasurementUnit>("mm");
  const [mainScaleDivision, setMainScaleDivision] = useState("1");
  const [vernierDivisionCount, setVernierDivisionCount] = useState("10");
  const [zeroErrorDirection, setZeroErrorDirection] = useState<ZeroErrorDirection>("none");
  const [zeroErrorCoincidence, setZeroErrorCoincidence] = useState("0");
  const [readings, setReadings] = useState<ReadingDraft[]>(emptyRows);
  const [nextReadingId, setNextReadingId] = useState(4);

  const divisionCount = Number(vernierDivisionCount);
  const mainDivision = Number(mainScaleDivision);
  const leastCount = useMemo(
    () => calculateLeastCount(mainDivision, divisionCount),
    [mainDivision, divisionCount]
  );
  const zeroErrorDivision = Number(zeroErrorCoincidence);
  const zeroError = leastCount === null
    ? null
    : calculateSignedZeroError(leastCount, zeroErrorDirection, zeroErrorDivision, divisionCount);
  const configuration: VernierConfiguration = {
    mainScaleDivision: mainDivision,
    vernierDivisionCount: divisionCount,
    zeroErrorDirection,
    zeroErrorCoincidence: zeroErrorDivision
  };

  const rowStates: ReadingRowState[] = useMemo(() => readings.map(reading => {
    const mainText = reading.mainScaleReading.trim();
    const coincidenceText = reading.vernierCoincidence.trim();
    if (!mainText && !coincidenceText) return { kind: "empty" };
    if (!mainText || !coincidenceText) {
      return { kind: "incomplete", error: "Enter both readings for this row." };
    }
    const mainValue = Number(mainText);
    const coincidence = Number(coincidenceText);
    const result = calculateVernierReading(configuration, {
      mainScaleReading: mainValue,
      vernierCoincidence: coincidence
    });
    return result.ok
      ? { kind: "valid", result }
      : { kind: "invalid", error: result.error };
  }), [
    readings,
    mainDivision,
    divisionCount,
    zeroErrorDirection,
    zeroErrorDivision
  ]);

  const validReadings = rowStates.filter(
    (state): state is Extract<ReadingRowState, { kind: "valid" }> => state.kind === "valid"
  );
  const mean = meanCorrectedReading(validReadings.map(state => state.result.correctedReading));
  const hasRowErrors = rowStates.some(state => state.kind === "incomplete" || state.kind === "invalid");
  const transferNotes = [
    "Instrument: Vernier caliper",
    "Main-scale division: " + formatMeasurement(mainDivision) + " " + unit,
    "Vernier divisions: " + divisionCount,
    "Zero check: " + zeroErrorDirection + "; aligned division " + zeroErrorDivision +
      "; signed zero error " + (zeroError === null ? "invalid" : formatMeasurement(zeroError) + " " + unit),
    "Least count: " + (leastCount === null ? "invalid" : formatMeasurement(leastCount) + " " + unit),
    "Formula: corrected = MSR + (coinciding division × LC) − signed zero error.",
    "Entered readings:",
    ...readings.flatMap((reading, index) => {
      const state = rowStates[index];
      if (state.kind !== "valid") return [];
      return [(index + 1) + ". MSR=" + reading.mainScaleReading + " " + unit +
        "; V.S. division=" + reading.vernierCoincidence +
        "; observed=" + formatMeasurement(state.result.observedReading) + " " + unit +
        "; corrected=" + formatMeasurement(state.result.correctedReading) + " " + unit];
    })
  ].join("\n");
  const canTransfer = mean !== null && !hasRowErrors && zeroError !== null && leastCount !== null &&
    validReadings.length >= 3 && transferNotes.length <= 1970;
  const saveToNotebook = () => {
    if (!canTransfer || mean === null) return;
    onTransfer(createInstrumentTransfer("vernier-caliper", "RBSE-XI-PHY-EXP-01", [{
      label: "Mean corrected dimension (Vernier caliper)",
      value: formatMeasurement(mean),
      unit,
      notes: transferNotes
    }]));
  };

  const updateReading = (id: number, field: "mainScaleReading" | "vernierCoincidence", value: string) => {
    setReadings(current => current.map(reading =>
      reading.id === id ? { ...reading, [field]: value } : reading
    ));
  };

  const addReading = () => {
    if (readings.length >= 20) return;
    setReadings(current => [...current, {
      id: nextReadingId,
      mainScaleReading: "",
      vernierCoincidence: ""
    }]);
    setNextReadingId(current => current + 1);
  };

  const removeReading = (id: number) => {
    setReadings(current => current.length > 1 ? current.filter(reading => reading.id !== id) : current);
  };

  const changeUnit = (nextUnit: MeasurementUnit) => {
    if (nextUnit === unit) return;
    setMainScaleDivision(current => convertMeasurementText(current, unit, nextUnit));
    setReadings(current => current.map(reading => ({
      ...reading,
      mainScaleReading: convertMeasurementText(reading.mainScaleReading, unit, nextUnit)
    })));
    setUnit(nextUnit);
  };

  const resetReadings = () => {
    setReadings(emptyRows());
    setNextReadingId(4);
  };

  return (
    <section className="panel vernier-calculator" aria-labelledby="vernier-calculator-title">
      <div className="vernier-heading">
        <div>
          <div className="eyebrow">CLASS XI PHYSICS · MEASUREMENT</div>
          <h2 id="vernier-calculator-title">Vernier Caliper Calculator</h2>
          <p>Enter the scale divisions marked on your instrument and record each observed reading.</p>
        </div>
        <span className="vernier-tool-tag">Calculation tool</span>
      </div>

      <div className="vernier-config-grid">
        <label htmlFor="vernier-unit">Reading unit
          <select id="vernier-unit" value={unit} onChange={event => changeUnit(event.target.value as MeasurementUnit)}>
            <option value="mm">Millimetre (mm)</option>
            <option value="cm">Centimetre (cm)</option>
          </select>
        </label>
        <label htmlFor="vernier-main-division">Smallest main-scale division
          <div className="vernier-input-with-unit">
            <input id="vernier-main-division" type="number" min="0.000001" step="any"
              value={mainScaleDivision} onChange={event => setMainScaleDivision(event.target.value)} />
            <span>{unit}</span>
          </div>
        </label>
        <label htmlFor="vernier-division-count">Total vernier divisions
          <input id="vernier-division-count" type="number" min="2" max="1000" step="1"
            value={vernierDivisionCount} onChange={event => setVernierDivisionCount(event.target.value)} />
        </label>
        <label htmlFor="vernier-zero-direction">Zero position when jaws are closed
          <select id="vernier-zero-direction" value={zeroErrorDirection}
            onChange={event => setZeroErrorDirection(event.target.value as ZeroErrorDirection)}>
            <option value="none">Zeros coincide — no error</option>
            <option value="positive">Vernier zero is to the right — positive</option>
            <option value="negative">Vernier zero is to the left — negative</option>
          </select>
        </label>
        <label htmlFor="vernier-zero-coincidence">Coinciding vernier division for zero check
          <input id="vernier-zero-coincidence" type="number" min="0"
            max={Number.isInteger(divisionCount) && divisionCount > 0 ? divisionCount - 1 : 0}
            step="1" disabled={zeroErrorDirection === "none"}
            value={zeroErrorCoincidence}
            onChange={event => setZeroErrorCoincidence(event.target.value)} />
        </label>
      </div>

      {leastCount === null ? (
        <p className="vernier-alert" role="alert">
          Enter a positive main-scale division and an integer count of 2–1,000 vernier divisions.
        </p>
      ) : zeroError === null ? (
        <p className="vernier-alert" role="alert">
          Zero-error coincidence must be an integer from 0 to {divisionCount - 1}.
        </p>
      ) : (
        <div className="vernier-calibration-summary" aria-live="polite">
          <div>
            <span>Least count (LC)</span>
            <strong>{withUnit(leastCount, unit)}</strong>
            <small>LC = smallest main-scale division ÷ vernier divisions</small>
          </div>
          <div>
            <span>Signed zero error</span>
            <strong>{zeroError > 0 ? "+" : ""}{withUnit(zeroError, unit)}</strong>
            <small>Correction applied to every observed reading</small>
          </div>
        </div>
      )}

      <div className="vernier-readings-heading">
        <div>
          <h3>Observation table</h3>
          <p>MSR is the main-scale mark immediately to the left of the vernier zero.</p>
        </div>
        <div className="vernier-table-actions">
          <button type="button" className="export-draft-button" onClick={resetReadings}>Clear readings</button>
          <button type="button" className="setup-button" onClick={addReading} disabled={readings.length >= 20}>Add reading</button>
        </div>
      </div>

      <div className="vernier-table-wrap">
        <table className="vernier-reading-table">
          <thead>
            <tr>
              <th scope="col">No.</th>
              <th scope="col">Main scale (MSR)</th>
              <th scope="col">Coinciding V.S. division</th>
              <th scope="col">Vernier reading</th>
              <th scope="col">Observed reading</th>
              <th scope="col">Corrected reading</th>
              <th scope="col"><span className="visually-hidden">Remove row</span></th>
            </tr>
          </thead>
          <tbody>
            {readings.map((reading, index) => {
              const state = rowStates[index];
              return (
                <tr key={reading.id} className={state.kind === "valid" ? "vernier-row-valid" : ""}>
                  <th scope="row">{index + 1}</th>
                  <td>
                    <input className="vernier-reading-input" type="number" min="0" step="any"
                      aria-label={`Reading ${index + 1} main scale reading in ${unit}`}
                      value={reading.mainScaleReading}
                      onChange={event => updateReading(reading.id, "mainScaleReading", event.target.value)} />
                  </td>
                  <td>
                    <input className="vernier-reading-input vernier-count-input" type="number" min="0"
                      max={Number.isInteger(divisionCount) && divisionCount > 0 ? divisionCount - 1 : 0}
                      step="1" aria-label={`Reading ${index + 1} coinciding vernier division`}
                      value={reading.vernierCoincidence}
                      onChange={event => updateReading(reading.id, "vernierCoincidence", event.target.value)} />
                  </td>
                  <td>{state.kind === "valid" ? withUnit(state.result.vernierScaleReading, unit) : "—"}</td>
                  <td>{state.kind === "valid" ? withUnit(state.result.observedReading, unit) : "—"}</td>
                  <td className="vernier-corrected-value">
                    {state.kind === "valid" ? withUnit(state.result.correctedReading, unit) : "—"}
                    {state.kind === "invalid" || state.kind === "incomplete"
                      ? <small className="vernier-row-error">{state.error}</small>
                      : null}
                  </td>
                  <td>
                    <button type="button" className="vernier-remove-row"
                      aria-label={`Remove reading ${index + 1}`}
                      onClick={() => removeReading(reading.id)}
                      disabled={readings.length === 1}>×</button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      <div className="vernier-mean-result" aria-live="polite">
        <div>
          <span>Mean corrected reading</span>
          {mean !== null ? (
            <strong>{withUnit(mean, unit)}</strong>
          ) : (
            <strong className="vernier-mean-pending">{validReadings.length} / 3 valid readings</strong>
          )}
        </div>
        <p>
          {mean !== null
            ? `Arithmetic mean of ${validReadings.length} valid corrected readings.`
            : "Record at least three complete, valid readings to show the mean, as described in the NCERT practical method."}
        </p>
        <button type="button" className="setup-button instrument-transfer-button"
          onClick={saveToNotebook} disabled={!canTransfer}>
          Save corrected result to Observation Notebook
        </button>
        {mean !== null && transferNotes.length > 1970 && <small className="instrument-transfer-warning">Reading details exceed the notebook note limit. Export or reduce entries before transfer.</small>}
      </div>
      {hasRowErrors && (
        <p className="vernier-alert" role="status">
          One or more rows need attention. Invalid or incomplete rows are excluded from the mean.
        </p>
      )}

      <div className="vernier-formula-panel">
        <h3>How the calculation works</h3>
        <ol>
          <li><strong>Least count:</strong> LC = smallest main-scale division ÷ total vernier divisions.</li>
          <li><strong>Vernier reading:</strong> coinciding vernier division × LC.</li>
          <li><strong>Observed reading:</strong> MSR + vernier reading.</li>
          <li><strong>Zero error:</strong> signed zero-check division × LC.</li>
          <li><strong>Corrected reading:</strong> observed reading − signed zero error.</li>
        </ol>
        <p>Assumption: this tool uses the direct Vernier arrangement described by NCERT, where n V.S.D. = (n − 1) M.S.D. Do not use this least-count formula for a different scale relationship.</p>
        <p>A positive zero error is subtracted. A negative zero error is also subtracted with its sign, so it increases the corrected value. After checking your instrument and readings, enter the corrected mean in the Observation Notebook below.</p>
      </div>

      <div className="vernier-source-note">
        <strong>Source and instrument boundary</strong>
        <p>
          Method reference: NCERT Class XI Physics Laboratory Manual, Experiment 1, printed pages 24–27 (2025–26).
          Its worked example uses a 1 mm main-scale division and 10 vernier divisions; that example is not a universal
          specification for every school instrument. Use the markings on the actual caliper. The catalogue does not
          establish the supplied instrument's range, calibration or tolerance.
        </p>
        <a href="https://www.ncert.nic.in/pdf/publication/sciencelaboratorymanuals/classXI/physics/kelm102.pdf#page=4"
          target="_blank" rel="noreferrer">Open NCERT manual — least count and zero error pages</a>
      </div>
      <p className="vernier-safety-boundary">
        Educational calculator only. It calculates the values entered; it does not inspect or calibrate a physical instrument,
        confirm kit procurement, estimate measurement uncertainty, or approve a practical. Keep the observation record and
        external instrument checks separate.
      </p>
    </section>
  );
}
