import {useMemo} from "react";
import {summarizeResearchMeasurement} from "./researchDataQuality.js";
import type {ResearchDatasetQualityInput, ResearchMeasurementSummary} from "./researchDataQuality.js";

function formatNumber(value: number): string {
  return Number.isFinite(value) ? Number(value.toPrecision(5)).toString() : "not available";
}

export default function ResearchMeasurementSummaryPanel({dataset}: {dataset: ResearchDatasetQualityInput}) {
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
  return (
    <section className="research-protocol-section" aria-labelledby="research-repeatability-heading">
      <div className="research-protocol-heading">
        <h3 id="research-repeatability-heading">Declared instrument precision & repeated-reading summary</h3>
      </div>
      <p>Only user-entered instrument uncertainty is displayed. It is not inferred from scale divisions, converted, verified or combined with the spread of readings.</p>
      {renderInstrument("X instrument", summary.xInstrument)}
      {renderInstrument("Y instrument", summary.yInstrument)}
      <div className="protocol-readiness" role="status">
        <strong>Repeatability summary — {repeatability.status.replaceAll("_", " ")}</strong>
        {repeatability.status === "DESCRIPTIVE_REPEATED_READINGS" ? (
          <>
            {repeatability.groups.map((group, index) => (
              <p key={index}>
                X={formatNumber(group.x)}: rows {group.rows.join(", ")}; n={group.count};
                mean Y={formatNumber(group.meanY)}; sample SD={formatNumber(group.sampleStandardDeviation)};
                observed range={formatNumber(group.range)} {summary.yInstrument.unit}.
              </p>
            ))}
          </>
        ) : (
          <ul>
            {repeatability.blockers.map((blocker, index) => <li key={index}>{blocker}</li>)}
            {repeatability.notes.map((note, index) => <li key={index}>{note}</li>)}
          </ul>
        )}
        {repeatability.status === "DESCRIPTIVE_REPEATED_READINGS" &&
          <ul>{repeatability.notes.map((note, index) => <li key={index}>{note}</li>)}</ul>}
      </div>
    </section>
  );
}
