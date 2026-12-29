import {useMemo} from "react";
import {discoverCandidateEmpiricalModel} from "./researchModelDiscovery.js";
import type {ResearchDatasetQualityInput} from "./researchDataQuality.js";
function numberText(value: number): string {
  return Number.isFinite(value) ? Number(value.toPrecision(5)).toString() : "not available";
}
export default function ResearchModelDiscoveryPanel({dataset}: {dataset: ResearchDatasetQualityInput}) {
  const result = useMemo(() => discoverCandidateEmpiricalModel(dataset), [dataset]);
  return (
    <section id="research-model-discovery" className="research-protocol-section" aria-labelledby="research-model-discovery-heading">
      <div className="research-protocol-heading"><h3 id="research-model-discovery-heading">Candidate rule discovery</h3></div>
      <p>Compares a constant baseline with linear and curved relationships using leave-one-out checks on the readings you entered. This is a model-finding aid, not automatic law creation.</p>
      <div className="protocol-readiness" role="status" aria-live="polite">
        <div className="protocol-readiness-head">
          <strong>{result.status.replaceAll("_", " ")}</strong>
          <span>{result.sampleCount} complete pairs · {result.uniqueXCount} distinct X values</span>
        </div>
        {result.candidate ? (
          <>
            <strong>{result.candidate.label} — independent confirmation required</strong>
            <p><b>Candidate equation:</b> {result.candidate.equation}</p>
            <p><b>Observed X domain:</b> {numberText(result.candidate.minimumX)} to {numberText(result.candidate.maximumX)}. Do not extrapolate.</p>
            <p><b>Candidate cross-validated RMSE:</b> {numberText(result.candidate.cvRmse)}</p>
          </>
        ) : <p>No new relationship is proposed from this dataset at present. Add enough real, correctly labelled readings or review the data quality flags.</p>}
        {result.comparisons.length > 0 && (
          <div className="research-model-comparisons" aria-label="Candidate model comparison">
            {result.comparisons.map(model => (
              <p key={model.id}>{model.label} — leave-one-out RMSE: {numberText(model.cvRmse)}</p>
            ))}
          </div>
        )}
        <ul>{result.notes.map((note, index) => <li key={index}>{note}</li>)}</ul>
        {result.excludedRows.length > 0 && <p>Incomplete/invalid raw rows excluded from this calculation only: {result.excludedRows.join(", ")}. The saved raw rows remain unchanged.</p>}
      </div>
      <p className="protocol-safety-boundary">A proposed pattern becomes a scientific rule only after independent replication, suitable controls, source/method review, domain-expert assessment and clear limits. LabVerse does not certify a discovery.</p>
    </section>
  );
}
