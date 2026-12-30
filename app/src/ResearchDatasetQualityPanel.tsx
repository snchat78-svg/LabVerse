import {lazy, Suspense, useMemo, useState} from "react";
import {fitExploratoryLinearTrend, reviewResearchDataset} from "./researchDataQuality.js";
import type {
  ResearchDatasetQualityInput,
} from "./researchDataQuality.js";
import type {FrozenResearchCandidate} from "./researchModelValidation.js";
import type {CandidateEmpiricalModel} from "./researchModelDiscovery.js";

type InstrumentMetadataField =
  | "xInstrumentName" | "xInstrumentUncertainty" | "xInstrumentReference"
  | "yInstrumentName" | "yInstrumentUncertainty" | "yInstrumentReference";
type ValidationDatasetTextField =
  | "xVariableName" | "xVariableDefinition" | "xUnit"
  | "yVariableName" | "yVariableDefinition" | "yUnit"
  | "sourceMethodReference"
  | "xInstrumentName" | "xInstrumentUncertainty" | "xInstrumentReference"
  | "yInstrumentName" | "yInstrumentUncertainty" | "yInstrumentReference";
type Props = {
  dataset: ResearchDatasetQualityInput & {
    xInstrumentName: string; xInstrumentUncertainty: string; xInstrumentReference: string;
    yInstrumentName: string; yInstrumentUncertainty: string; yInstrumentReference: string;
  };
  onInstrumentChange: (field: InstrumentMetadataField, value: string) => void;
  onRepeatabilityConfirmationChange: (confirmed: boolean) => void;
  maxReferenceLength: number;
  frozenCandidate: FrozenResearchCandidate | null;
  onFreezeCandidate: (candidate: CandidateEmpiricalModel) => void;
  validationDataset: ResearchDatasetQualityInput & {
    xVariableName:string; xVariableDefinition:string; xUnit:string;
    yVariableName:string; yVariableDefinition:string; yUnit:string;
    sourceMethodReference:string; provenanceStatus:"NOT_PROVIDED"|"REFERENCE_RECORDED_NOT_VERIFIED";
    xInstrumentName:string; xInstrumentUncertainty:string; xInstrumentReference:string;
    yInstrumentName:string; yInstrumentUncertainty:string; yInstrumentReference:string;
    origin:"LEARNER_ENTERED"|"IMPORTED"; repeatabilityConditionsConfirmed:boolean;
  };
  validationDatasetId:string;
  validationIndependenceConfirmed:boolean;
  onValidationDatasetIdChange:(value:string)=>void;
  onValidationIndependenceChange:(value:boolean)=>void;
  onValidationTextChange:(field:ValidationDatasetTextField,value:string)=>void;
  onValidationOriginChange:(value:"LEARNER_ENTERED"|"IMPORTED")=>void;
  onValidationPairChange:(index:number,field:"x"|"y",value:string)=>void;
  onAddValidationPair:()=>void;
  onRemoveValidationPair:(index:number)=>void;
  onCopyValidationIdentity:()=>void;
};
const ResearchInstrumentMetadataFields = lazy(() => import("./ResearchInstrumentMetadataFields"));
const ResearchMeasurementSummaryPanel = lazy(() => import("./ResearchMeasurementSummaryPanel"));
const ResearchExploratoryFitPanel = lazy(() => import("./ResearchExploratoryFitPanel"));
const ResearchModelDiscoveryPanel = lazy(() => import("./ResearchModelDiscoveryPanel"));
const ResearchIndependentValidationPanel = lazy(() => import("./ResearchIndependentValidationPanel"));

async function downloadResearchAnalysisReport(dataset: ResearchDatasetQualityInput, validationContext: {
  frozenCandidate: FrozenResearchCandidate | null;
  validationDataset: Props["validationDataset"];
  validationDatasetId: string;
  validationIndependenceConfirmed: boolean;
}): Promise<void> {
  const {buildResearchAnalysisReport} = await import("./researchAnalysisReport.js");
  const report = buildResearchAnalysisReport(dataset, undefined, validationContext);
  const blob = new Blob([report], {type:"text/markdown;charset=utf-8"});
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement("a");
  anchor.href = url;
  anchor.download = "labverse-research-analysis-report-" + new Date().toISOString().slice(0, 10) + ".md";
  document.body.appendChild(anchor);
  anchor.click();
  anchor.remove();
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}

export default function ResearchDatasetQualityPanel({
  dataset, onInstrumentChange, onRepeatabilityConfirmationChange, maxReferenceLength,
  frozenCandidate, onFreezeCandidate, validationDataset, validationDatasetId,
  validationIndependenceConfirmed, onValidationDatasetIdChange, onValidationIndependenceChange,
  onValidationTextChange, onValidationOriginChange, onValidationPairChange,
  onAddValidationPair, onRemoveValidationPair, onCopyValidationIdentity
}: Props) {
  const [showModelDiscovery, setShowModelDiscovery] = useState(false);
  const [showIndependentValidation, setShowIndependentValidation] = useState(false);
  const [showIndependentValidation, setShowIndependentValidation] = useState(false);
  // Repeatability confirmation stays in the lazy measurement summary.
  // The dataset owner clears the learner assertion on protocol/data edits.
  const quality = useMemo(() => reviewResearchDataset(dataset), [dataset]);
  const trend = useMemo(() => fitExploratoryLinearTrend(dataset), [dataset]);
  return (
    <section className="research-protocol-section" aria-labelledby="research-dataset-quality-heading">
      <div className="research-protocol-heading">
        <h3 id="research-dataset-quality-heading">Data quality review</h3>
        <button type="button" className="export-draft-button" onClick={() => { void downloadResearchAnalysisReport(dataset, {frozenCandidate, validationDataset, validationDatasetId, validationIndependenceConfirmed}); }} aria-label="Download analysis report (.md)"
          title="Export raw observations and clearly labelled exploratory analysis">
          Download analysis report (.md)
        </button>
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
      <Suspense fallback={<p role="status">Loading exploratory fit…</p>}>
        <ResearchExploratoryFitPanel dataset={dataset} trend={trend}/>
      </Suspense>
      <button id="research-model-discovery-toggle" type="button" className="export-draft-button"
        aria-expanded={showModelDiscovery}
        onClick={() => setShowModelDiscovery(value => !value)}>
        {showModelDiscovery ? "Hide candidate rule discovery" : "Open candidate rule discovery"}
      </button>
      {showModelDiscovery && (
        <Suspense fallback={<p role="status">Loading candidate model comparison…</p>}>
          <ResearchModelDiscoveryPanel dataset={dataset} frozenCandidate={frozenCandidate} onFreeze={onFreezeCandidate}/>
        </Suspense>
      )}
      <button id="research-independent-validation-toggle" type="button" className="export-draft-button"
        aria-expanded={showIndependentValidation}
        onClick={() => setShowIndependentValidation(value => !value)}>
        {showIndependentValidation ? "Hide independent validation" : "Open independent validation"}
      </button>
      {showIndependentValidation && (
        <Suspense fallback={<p role="status">Loading independent validation tools…</p>}>
          <ResearchIndependentValidationPanel
            dataset={validationDataset}
            datasetId={validationDatasetId}
            independenceConfirmed={validationIndependenceConfirmed}
            frozenCandidate={frozenCandidate}
            onDatasetIdChange={onValidationDatasetIdChange}
            onIndependenceChange={onValidationIndependenceChange}
            onTextChange={onValidationTextChange}
            onOriginChange={onValidationOriginChange}
            onPairChange={onValidationPairChange}
            onAddPair={onAddValidationPair}
            onRemovePair={onRemoveValidationPair}
            onCopyVariableIdentity={onCopyValidationIdentity}
          />
        </Suspense>
      )}
      <Suspense fallback={<p role="status">Loading instrument precision fields…</p>}>
        <ResearchInstrumentMetadataFields
          dataset={dataset}
          onChange={onInstrumentChange}
          maxReferenceLength={maxReferenceLength}
        />
      </Suspense>
      <Suspense fallback={<p role="status">Loading instrument precision summary…</p>}>
        <ResearchMeasurementSummaryPanel dataset={dataset} onRepeatabilityConfirmationChange={onRepeatabilityConfirmationChange}/>
      </Suspense>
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
