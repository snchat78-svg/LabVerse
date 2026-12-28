import {useMemo} from "react";
import {summarizeResearchMeasurement} from "./researchDataQuality.js";
import type {ResearchDatasetQualityInput, ResearchMeasurementSummary} from "./researchDataQuality.js";

function formatNumber(value: number): string {
  return Number.isFinite(value) ? Number(value.toPrecision(5)).toString() : "not available";
}

export default function ResearchMeasurementSummaryPanel({dataset, onRepeatabilityConfirmationChange}: {
  dataset: ResearchDatasetQualityInput;
  onRepeatabilityConfirmationChange: (confirmed: boolean) => void;
}) {
  const summary = useMemo(() => summarizeResearchMeasurement(dataset), [dataset]);
  const renderInstrument = (label: string, item: ResearchMeasurementSummary["xInstrument"]) => (
    <div className="protocol-readiness">
      <strong>{label} — {item.status.replaceAll("_", " ")}</strong>
      {item.status === "RECORDED_NOT_VERIFIED" ? (
        <>
          <p>{item.instrumentName}: ±{formatNumber(item.uncertainty ?? 0)} {item.unit} (entered value; not independently verified)</p>
          <p>Reference: {item.instrumentReference}</p>
        </>
      ) : (
        <ul>{item.blockers.map((blocker, index) => <li key={index}>{blocker}</li>)}</ul>
      )}
    </div>
  );
  const repeatability = summary.repeatability;
  const hasCandidateGroups = repeatability.groups.length > 0 &&
    repeatability.status !== "BLOCKED_INCOMPLETE_METADATA" &&
    repeatability.status !== "NO_REPEATED_X_GROUPS";
  return (
    <section className="research-protocol-section" aria-labelledby="research-repeatability-heading">
      <div className="research-protocol-heading">
        <h3 id="research-repeatability-heading">Declared instrument precision & repeated-reading summary</h3>
      </div>
      <p>Only user-entered instrument uncertainty is displayed. It is not inferred from scale divisions, converted, verified or combined with this scatter.</p>
      {renderInstrument("X instrument", summary.xInstrument)}
      {renderInstrument("Y instrument", summary.yInstrument)}
      <div className="protocol-readiness">
        <label htmlFor="research-repeatability-confirmation">
          <input
            id="research-repeatability-confirmation"
            type="checkbox"
            checked={hasCandidateGroups && dataset.repeatabilityConditionsConfirmed === true}
            disabled={!hasCandidateGroups}
            onChange={event => onRepeatabilityConfirmationChange(event.target.checked)}
          />
          I confirm all currently displayed same-X groups are independent repeat readings taken using the same method and conditions.
        </label>
        <p>Confirmation is your assertion only, not independent verification. Any edit to readings, variables, units, instrument declarations, method reference or relevant protocol conditions clears it.</p>
      </div>
      <div className="protocol-readiness" role="status">
        <strong>Same-X grouping — {repeatability.status.replaceAll("_", " ")}</strong>
        {hasCandidateGroups ? (
          <>
            {repeatability.groups.map((group, index) => (
              <p key={index}>
                X={formatNumber(group.x)}: rows {group.rows.join(", ")}; n={group.count};
                mean Y={formatNumber(group.meanY)}; sample SD={formatNumber(group.sampleStandardDeviation)};
                observed range={formatNumber(group.range)} {summary.yInstrument.unit}.
              </p>
            ))}
            <ul>{repeatability.notes.map((note, index) => <li key={index}>{note}</li>)}</ul>
          </>
        ) : (
          <ul>
            {repeatability.blockers.map((blocker, index) => <li key={index}>{blocker}</li>)}
            {repeatability.notes.map((note, index) => <li key={index}>{note}</li>)}
          </ul>
        )}
      </div>
    </section>
  );
}
