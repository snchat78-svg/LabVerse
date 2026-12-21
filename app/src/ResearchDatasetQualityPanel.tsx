import {useMemo} from "react";
import {reviewResearchDataset} from "./researchDataQuality.js";
import type {ResearchDatasetQualityInput} from "./researchDataQuality.js";

type Props = {dataset: ResearchDatasetQualityInput};

export default function ResearchDatasetQualityPanel({dataset}: Props) {
  const quality = useMemo(() => reviewResearchDataset(dataset), [dataset]);
  return (
    <section className="research-protocol-section" aria-labelledby="research-dataset-quality-heading">
      <div className="research-protocol-heading">
        <div className="eyebrow">AUTOMATED DATA-QUALITY SCREEN — REVIEW REQUIRED</div>
        <h3 id="research-dataset-quality-heading">Data quality review</h3>
      </div>
      <p>Checks entry completeness, exact numeric duplicate pairs, repeated X settings and distribution-based outlier candidates. Source-backed expected ranges are considered only when the variable name, operational definition and exact unit all match.</p>
      <div className="protocol-readiness" id="research-dataset-quality" role="status" aria-live="polite">
        <div className="protocol-readiness-head">
          <strong>
            {quality.status === "NO_DATA" && "No complete numeric observations yet"}
            {quality.status === "ENTRY_ISSUES" && "Data entry needs attention"}
            {quality.status === "REVIEW_FLAGS" && "Review the flagged observations"}
            {quality.status === "NO_AUTOMATIC_FLAGS" && "No automatic flags in the current screen"}
          </strong>
          <span>{quality.completePairCount} complete / {quality.rowCount} rows</span>
        </div>
        <p>
          {quality.completePairCount} complete numeric pairs · {quality.emptyRows.length} blank rows · {quality.incompleteRows.length} half-filled rows · {quality.invalidRows.length} invalid numeric rows · {quality.duplicatePairs.length} duplicate pairs · {quality.outliers.length} potential outliers
        </p>
        {quality.warnings.length > 0 ? (
          <ul>{quality.warnings.map((warning, index) => <li key={index}><span>{warning}</span></li>)}</ul>
        ) : (
          <p>No incomplete, invalid, duplicate or IQR outlier flags were found by these checks.</p>
        )}
        {quality.notes.map((note, index) => <p key={index}>{note}</p>)}
        {quality.repeatedXGroups.length > 0 && (
          <p>Repeated X values are retained as possible replicates; they are not treated as duplicates unless both X and Y repeat numerically.</p>
        )}
      </div>
      <section aria-labelledby="research-expected-range-heading">
        <h4 id="research-expected-range-heading">Expected-range review</h4>
        {(["x", "y"] as const).map(axis => {
          const review = quality.expectedRanges[axis];
          const hasMatches = review.exactMatches.length + review.possibleMatches.length > 0;
          return (
            <div key={axis}>
              <strong>{axis.toUpperCase()} — {review.status}</strong>
              {review.exactMatches.map((match, index) => (
                <p key={match.recordId || index}>
                  {match.sourceTitle}: {match.eligible
                    ? match.lower + "–" + match.upper + " " + match.unit + "; review rows " + (match.outOfRangeRows?.join(", ") || "none")
                    : "not applied: " + match.blockers.join("; ")}
                  . {match.sourceCitation}; {match.sourceLocator}.
                </p>
              ))}
              {review.possibleMatches.map((match, index) => (
                <p key={match.recordId || index}>
                  Possible only — {match.sourceTitle}: {match.mismatchReasons?.join("; ")}.
                </p>
              ))}
              {!hasMatches && <p>{review.status === "INSUFFICIENT_METADATA"
                ? "Enter exact variable name, operational definition and unit."
                : "No matching source-backed range record is registered."}</p>}
            </div>
          );
        })}
      </section>
      <p className="protocol-safety-boundary">Exact name, definition and unit must match. Possible matches are not applied; units are not converted. Keep all source links. Source, rights, method, domain and hazard gates must pass. Outside readings prompt human review; raw data are unchanged and never auto-rejected.</p>
    </section>
  );
}
