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
        <h4 id="research-expected-range-heading">Source-backed expected-range review</h4>
        {(["x", "y"] as const).map(axis => {
          const review = quality.expectedRanges[axis];
          const label = axis.toUpperCase();
          return (
            <div key={axis}>
              <p><strong>{label} — {review.status.replaceAll("_", " ").toLowerCase()}</strong></p>
              {review.exactMatches.length > 0 && (
                <ul>
                  {review.exactMatches.map((match, index) => (
                    <li key={match.recordId || index}>
                      <span>
                        Exact definition/unit match: {match.sourceTitle || "Source title missing"}.
                        {match.eligible
                          ? " Qualified range: " + match.lower + " to " + match.upper + " " + match.unit +
                            ". Outside rows for this source: " + (match.outOfRangeRows?.join(", ") || "none") + "."
                          : " Not applied: " + match.blockers.join("; ") + "."}
                        {" "}Citation: {match.sourceCitation || "missing"}; locator: {match.sourceLocator || "missing"}.
                      </span>
                    </li>
                  ))}
                </ul>
              )}
              {review.possibleMatches.length > 0 && (
                <ul>
                  {review.possibleMatches.map((match, index) => (
                    <li key={match.recordId || index}>
                      <span>
                        Possible match only: {match.sourceTitle || "Source title missing"}.
                        {" "}Not applied: {(match.mismatchReasons || []).join("; ")}.
                      </span>
                    </li>
                  ))}
                </ul>
              )}
              {review.exactMatches.length === 0 && review.possibleMatches.length === 0 && (
                <p>
                  {review.status === "INSUFFICIENT_METADATA"
                    ? "Enter the exact variable name, operational definition and unit to check for a match."
                    : "No matching source-backed range record is registered for this exact variable definition and unit."}
                </p>
              )}
            </div>
          );
        })}
      </section>
      <p className="protocol-safety-boundary">Possible matches are never applied and units are never converted. Exact matches remain one-to-many; conflicting sources are not silently selected. A qualified out-of-range reading is only a human-review prompt, never automatic rejection or deletion. No source record is treated as real until source content, reuse rights, method provenance, domain review and hazard review all pass.</p>
    </section>
  );
}
