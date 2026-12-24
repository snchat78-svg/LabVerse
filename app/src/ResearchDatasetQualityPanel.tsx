import {lazy, Suspense, useMemo} from "react";
import {
  fitExploratoryLinearTrend,
  reviewResearchDataset,
  summarizeResearchMeasurement
} from "./researchDataQuality.js";
import type {
  ExploratoryLinearTrend,
  ResearchDatasetQualityInput,
  ResearchMeasurementSummary
} from "./researchDataQuality.js";

type InstrumentMetadataField =
  | "xInstrumentName" | "xInstrumentUncertainty" | "xInstrumentReference"
  | "yInstrumentName" | "yInstrumentUncertainty" | "yInstrumentReference";
type Props = {
  dataset: ResearchDatasetQualityInput & {
    xInstrumentName: string; xInstrumentUncertainty: string; xInstrumentReference: string;
    yInstrumentName: string; yInstrumentUncertainty: string; yInstrumentReference: string;
  };
  onInstrumentChange: (field: InstrumentMetadataField, value: string) => void;
  maxReferenceLength: number;
};
const ResearchInstrumentMetadataFields = lazy(() => import("./ResearchInstrumentMetadataFields"));

function formatNumber(value: number): string {
  return Number.isFinite(value) ? Number(value.toPrecision(5)).toString() : "not available";
}

function ExploratoryFitPlot({
  trend,
  xLabel,
  xUnit,
  yLabel,
  yUnit
}: {
  trend: ExploratoryLinearTrend;
  xLabel: string;
  xUnit: string;
  yLabel: string;
  yUnit: string;
}) {
  if (trend.status !== "READY" || !trend.line || !trend.points?.length) return null;
  const width = 760, height = 300;
  const left = 72, right = 22, top = 20, bottom = 54;
  const plotWidth = width - left - right;
  const plotHeight = height - top - bottom;
  const xMinimum = trend.line.x1, xMaximum = trend.line.x2;
  const observedY = trend.points.map(point => point.y);
  const yMinimumRaw = Math.min(...observedY, trend.line.y1, trend.line.y2);
  const yMaximumRaw = Math.max(...observedY, trend.line.y1, trend.line.y2);
  const yRange = yMaximumRaw - yMinimumRaw;
  const yPadding = yRange > 0 ? yRange * 0.08 : Math.max(Math.abs(yMinimumRaw) * 0.05, 1);
  const yMinimum = yMinimumRaw - yPadding;
  const yMaximum = yMaximumRaw + yPadding;
  const xPixel = (value: number) => left + ((value - xMinimum) / (xMaximum - xMinimum)) * plotWidth;
  const yPixel = (value: number) => top + ((yMaximum - value) / (yMaximum - yMinimum)) * plotHeight;
  const yTicks = Array.from({length: 5}, (_, index) => yMinimum + (yMaximum - yMinimum) * index / 4);

  return (
    <div style={{border:"1px solid #e2eaf0",borderRadius:10,background:"#fff",padding:8,overflowX:"auto"}}>
      <svg viewBox={`0 0 ${width} ${height}`} role="img"
        aria-label={`Exploratory scatter plot of ${yLabel} against ${xLabel}, with a least-squares line across the observed X range only`}
        style={{display:"block",width:"100%",minWidth:540,height:"auto"}}>
        <title>Observed pairs and exploratory linear fit</title>
        <desc>Every complete numeric pair is displayed. The fitted line is restricted to the minimum and maximum observed X values; it is not extrapolated.</desc>
        {yTicks.map((tick,index)=><g key={index}>
          <line x1={left} x2={left+plotWidth} y1={yPixel(tick)} y2={yPixel(tick)} stroke="#e7edf3" strokeWidth="1"/>
          <text x={left-10} y={yPixel(tick)+4} textAnchor="end" fontSize="11" fill="#63788d">{formatNumber(tick)}</text>
        </g>)}
        <line x1={left} x2={left+plotWidth} y1={top+plotHeight} y2={top+plotHeight} stroke="#405b75" strokeWidth="1.6"/>
        <line x1={left} x2={left} y1={top} y2={top+plotHeight} stroke="#405b75" strokeWidth="1.6"/>
        <line x1={xPixel(trend.line.x1)} y1={yPixel(trend.line.y1)}
          x2={xPixel(trend.line.x2)} y2={yPixel(trend.line.y2)}
          stroke="#b36b36" strokeWidth="2.4"/>
        {trend.points.map(point=><circle key={point.row} cx={xPixel(point.x)} cy={yPixel(point.y)} r="4.2"
          fill="#315f83" stroke="#fff" strokeWidth="1.2">
          <title>{`Row ${point.row}: X=${formatNumber(point.x)} ${xUnit}; Y=${formatNumber(point.y)} ${yUnit}`}</title>
        </circle>)}
        <text x={left+plotWidth/2} y={height-12} textAnchor="middle" fontSize="12" fontWeight="700" fill="#405b75">{xLabel} ({xUnit || "unit not specified"})</text>
        <text x="18" y={top+plotHeight/2} textAnchor="middle" fontSize="12" fontWeight="700" fill="#405b75"
          transform={`rotate(-90 18 ${top+plotHeight/2})`}>{yLabel} ({yUnit || "unit not specified"})</text>
      </svg>
      <p style={{margin:"4px 8px",fontSize:9,color:"#718398"}}>Blue points: entered observations. Orange line: descriptive least-squares fit, shown only inside the observed X interval.</p>
    </div>
  );
}

function ExploratoryLinearFit({dataset, trend}: {dataset: ResearchDatasetQualityInput; trend: ExploratoryLinearTrend}) {
  const xLabel = dataset.xVariableName?.trim() || "X";
  const yLabel = dataset.yVariableName?.trim() || "Y";
  const xUnit = dataset.xUnit?.trim() || "";
  const yUnit = dataset.yUnit?.trim() || "";
  const slopeUnit = yUnit && xUnit ? `${yUnit}/${xUnit}` : "Y unit per X unit (units incomplete)";
  return (
    <section id="research-linear-fit" className="research-protocol-section" aria-labelledby="research-linear-fit-heading">
      <div className="research-protocol-heading">
        <h3 id="research-linear-fit-heading">Exploratory linear-fit analysis</h3>
      </div>
      <p>Descriptive ordinary least-squares analysis of the entered X–Y observations. It is a mathematical summary, not a validated scientific law or causal model.</p>
      {trend.status !== "READY" ? (
        <div className="protocol-readiness" role="status">
          <strong>{trend.status.replaceAll("_", " ")}</strong>
          <p>{trend.notes.join(" ")}</p>
          <span>{trend.sampleCount} complete pair(s) available.</span>
        </div>
      ) : (
        <>
          <div className="protocol-readiness" role="status">
            <div className="protocol-readiness-head">
              <strong>EXPLORATORY FIT — NOT LAW VERIFICATION</strong>
              <span>{trend.sampleCount} pairs included</span>
            </div>
            <p>Fit equation: y = {formatNumber(trend.slope ?? 0)}x {((trend.intercept ?? 0) < 0) ? "−" : "+"} {formatNumber(Math.abs(trend.intercept ?? 0))}</p>
            <p>Every complete numeric pair is retained, including duplicate pairs and IQR-flagged observations.</p>
          </div>
          <div className="research-protocol-grid" aria-label="Exploratory fit metrics">
            <div><strong>Slope</strong><p>{formatNumber(trend.slope ?? 0)} {slopeUnit}</p></div>
            <div><strong>Intercept</strong><p>{formatNumber(trend.intercept ?? 0)} {yUnit || "Y units"}</p></div>
            <div><strong>Pearson correlation (r)</strong><p>{trend.pearsonR === null ? "Undefined — Y has no variation" : formatNumber(trend.pearsonR ?? 0)}</p></div>
            <div><strong>R²</strong><p>{trend.rSquared === null ? "Undefined — Y has no variation" : formatNumber(trend.rSquared ?? 0)}</p></div>
            <div><strong>RMSE</strong><p>{formatNumber(trend.rmse ?? 0)} {yUnit || "Y units"}</p></div>
            <div><strong>Rows excluded from fit</strong><p>{trend.excludedRows.length ? trend.excludedRows.join(", ") : "None"}</p></div>
          </div>
          <ExploratoryFitPlot trend={trend} xLabel={xLabel} xUnit={xUnit} yLabel={yLabel} yUnit={yUnit}/>
          <details>
            <summary>View residuals (observed Y − fitted Y)</summary>
            <div style={{maxHeight:240,overflow:"auto",marginTop:8}}>
              <table style={{width:"100%",borderCollapse:"collapse",fontSize:9}}>
                <thead><tr><th>Row</th><th>X</th><th>Observed Y</th><th>Fitted Y</th><th>Residual</th></tr></thead>
                <tbody>{(trend.points ?? []).slice(0,50).map(point=><tr key={point.row}>
                  <td>{point.row}</td><td>{formatNumber(point.x)}</td><td>{formatNumber(point.y)}</td>
                  <td>{formatNumber(point.predictedY)}</td><td>{formatNumber(point.residual)}</td>
                </tr>)}</tbody>
              </table>
            </div>
            {(trend.points?.length ?? 0) > 50 && <p>Showing the first 50 of {trend.points?.length ?? 0} residual rows.</p>}
          </details>
          <ul>{trend.notes.map((note,index)=><li key={index}>{note}</li>)}</ul>
        </>
      )}
      <p className="protocol-safety-boundary">No predictions, extrapolation, confidence intervals, p-values, causal claims or law verification are produced. Inspect raw observations, source provenance, instrument uncertainty and domain review separately.</p>
    </section>
  );
}

function InstrumentPrecisionAndRepeatability({summary}: {summary: ResearchMeasurementSummary}) {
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

export default function ResearchDatasetQualityPanel({dataset, onInstrumentChange, maxReferenceLength}: Props) {
  const quality = useMemo(() => reviewResearchDataset(dataset), [dataset]);
  const trend = useMemo(() => fitExploratoryLinearTrend(dataset), [dataset]);
  const measurementSummary = useMemo(() => summarizeResearchMeasurement(dataset), [dataset]);
  return (
    <section className="research-protocol-section" aria-labelledby="research-dataset-quality-heading">
      <div className="research-protocol-heading">
        <h3 id="research-dataset-quality-heading">Data quality review</h3>
      </div>
      <p>Checks entry, duplicate and IQR issues. Ranges require exact variable names, definitions and units.</p>
      <div className="protocol-readiness" id="research-dataset-quality" role="status" aria-live="polite">
        <div className="protocol-readiness-head">
          <strong>{quality.status.replaceAll("_", " ")}</strong>
          <span>{quality.completePairCount} complete / {quality.rowCount} rows</span>
        </div>
        <p>
          {quality.completePairCount} complete numeric pairs · {quality.emptyRows.length} blank rows · {quality.incompleteRows.length} half-filled rows · {quality.invalidRows.length} invalid numeric rows · {quality.duplicatePairs.length} duplicate pairs · {quality.outliers.length} potential outliers
        </p>
        {quality.warnings.length > 0 ? (
          <ul>{quality.warnings.map((warning, index) => <li key={index}><span>{warning}</span></li>)}</ul>
        ) : (
          <p>No automatic flags.</p>
        )}
        {quality.notes.map((note, index) => <p key={index}>{note}</p>)}
      </div>
      <ExploratoryLinearFit dataset={dataset} trend={trend}/>
      <Suspense fallback={<p role="status">Loading instrument precision fields…</p>}>
        <ResearchInstrumentMetadataFields
          dataset={dataset}
          onChange={onInstrumentChange}
          maxReferenceLength={maxReferenceLength}
        />
      </Suspense>
      <InstrumentPrecisionAndRepeatability summary={measurementSummary}/>
      <section aria-labelledby="research-expected-range-heading">
        <h4 id="research-expected-range-heading">Expected ranges</h4>
        {(["x", "y"] as const).map(axis => {
          const review = quality.expectedRanges[axis];
          const hasMatches = review.exactMatches.length + review.possibleMatches.length > 0;
          return (
            <div key={axis}>
              <strong>{axis.toUpperCase()} — {review.status}</strong>
              {review.exactMatches.map((match, index) => (
                <p key={match.recordId || index}>
                  {match.sourceTitle}: {match.eligible
                    ? match.lower + "–" + match.upper + " " + match.unit + "; rows " + (match.outOfRangeRows?.join(", ") || "none")
                    : "blocked: " + match.blockers.join("; ")}
                  {" "}({match.sourceCitation}; {match.sourceLocator})
                </p>
              ))}
              {review.possibleMatches.map((match, index) => (
                <p key={match.recordId || index}>
                  Possible only — {match.sourceTitle}: {match.mismatchReasons?.join("; ")}
                </p>
              ))}
              {!hasMatches && <p>{review.status === "INSUFFICIENT_METADATA"
                ? "Enter exact name, definition and unit."
                : "No matching source-backed range record is registered."}</p>}
            </div>
          );
        })}
      </section>
      <p className="protocol-safety-boundary">No conversion or auto-rejection. Source, rights, method, domain and hazard gates apply. Outside readings need human review.</p>
    </section>
  );
}
