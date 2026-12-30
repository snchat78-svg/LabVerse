import {useMemo} from "react";
import {evaluateFrozenCandidate} from "./researchModelValidation.js";
import type {FrozenResearchCandidate} from "./researchModelValidation.js";
import type {ResearchDatasetQualityInput} from "./researchDataQuality.js";

type Dataset = ResearchDatasetQualityInput & {
  xVariableName:string; xVariableDefinition:string; xUnit:string;
  yVariableName:string; yVariableDefinition:string; yUnit:string;
  origin:"LEARNER_ENTERED"|"IMPORTED";
  sourceMethodReference:string;
  provenanceStatus:"NOT_PROVIDED"|"REFERENCE_RECORDED_NOT_VERIFIED";
  xInstrumentName:string; xInstrumentUncertainty:string; xInstrumentReference:string;
  yInstrumentName:string; yInstrumentUncertainty:string; yInstrumentReference:string;
  repeatabilityConditionsConfirmed:boolean;
};
type TextField =
  | "xVariableName"|"xVariableDefinition"|"xUnit"|"yVariableName"|"yVariableDefinition"|"yUnit"
  | "sourceMethodReference"|"xInstrumentName"|"xInstrumentUncertainty"|"xInstrumentReference"
  | "yInstrumentName"|"yInstrumentUncertainty"|"yInstrumentReference";
type Props = {
  dataset:Dataset; datasetId:string; independenceConfirmed:boolean;
  frozenCandidate:FrozenResearchCandidate|null;
  onDatasetIdChange:(value:string)=>void;
  onIndependenceChange:(value:boolean)=>void;
  onTextChange:(field:TextField,value:string)=>void;
  onOriginChange:(value:"LEARNER_ENTERED"|"IMPORTED")=>void;
  onPairChange:(index:number,field:"x"|"y",value:string)=>void;
  onAddPair:()=>void; onRemovePair:(index:number)=>void;
  onCopyVariableIdentity:()=>void;
};
function fmt(value:number):string {
  return Number.isFinite(value)?Number(value.toPrecision(5)).toString():"not available";
}
export default function ResearchIndependentValidationPanel(props:Props) {
  const result=useMemo(
    ()=>evaluateFrozenCandidate(props.frozenCandidate,props.dataset,props.datasetId,props.independenceConfirmed),
    [props.frozenCandidate,props.dataset,props.datasetId,props.independenceConfirmed]
  );
  return (
    <details id="research-independent-validation" className="research-protocol-section">
      <summary><strong>Independent validation dataset</strong> — evaluate a frozen candidate on new observations</summary>
      <p>Use a separately collected dataset. This screen never refits the frozen candidate; it checks prediction residuals only within the discovery X range. A learner attestation is not external authentication.</p>
      <div className="research-protocol-grid">
        <label>Validation dataset ID / record reference
          <input id="research-validation-dataset-id" maxLength={200} value={props.datasetId}
            onChange={event=>props.onDatasetIdChange(event.target.value)}/>
        </label>
        <label>Validation data origin
          <select id="research-validation-origin" value={props.dataset.origin} onChange={event=>props.onOriginChange(event.target.value as "LEARNER_ENTERED"|"IMPORTED")}>
            <option value="LEARNER_ENTERED">New learner-entered readings</option>
            <option value="IMPORTED">Separately imported dataset</option>
          </select>
        </label>
        <label>Validation method/source reference
          <input id="research-validation-source-reference" maxLength={5000} value={props.dataset.sourceMethodReference}
            onChange={event=>props.onTextChange("sourceMethodReference",event.target.value)}/>
        </label>
      </div>
      <button type="button" className="export-draft-button" onClick={props.onCopyVariableIdentity}>
        Copy exact variable definitions and units from discovery dataset
      </button>
      <div className="research-protocol-grid">
        <label>X variable name<input id="research-validation-x-name" value={props.dataset.xVariableName} onChange={event=>props.onTextChange("xVariableName",event.target.value)}/></label>
        <label>X operational definition<input id="research-validation-x-definition" value={props.dataset.xVariableDefinition} onChange={event=>props.onTextChange("xVariableDefinition",event.target.value)}/></label>
        <label>X exact unit<input id="research-validation-x-unit" value={props.dataset.xUnit} onChange={event=>props.onTextChange("xUnit",event.target.value)}/></label>
        <label>Y variable name<input id="research-validation-y-name" value={props.dataset.yVariableName} onChange={event=>props.onTextChange("yVariableName",event.target.value)}/></label>
        <label>Y operational definition<input id="research-validation-y-definition" value={props.dataset.yVariableDefinition} onChange={event=>props.onTextChange("yVariableDefinition",event.target.value)}/></label>
        <label>Y exact unit<input id="research-validation-y-unit" value={props.dataset.yUnit} onChange={event=>props.onTextChange("yUnit",event.target.value)}/></label>
      </div>
      <div className="research-protocol-grid">
        <label>X instrument name<input id="research-validation-x-instrument" value={props.dataset.xInstrumentName} onChange={event=>props.onTextChange("xInstrumentName",event.target.value)}/></label>
        <label>X uncertainty<input id="research-validation-x-uncertainty" value={props.dataset.xInstrumentUncertainty} onChange={event=>props.onTextChange("xInstrumentUncertainty",event.target.value)}/></label>
        <label>X instrument reference<input id="research-validation-x-reference" value={props.dataset.xInstrumentReference} onChange={event=>props.onTextChange("xInstrumentReference",event.target.value)}/></label>
        <label>Y instrument name<input id="research-validation-y-instrument" value={props.dataset.yInstrumentName} onChange={event=>props.onTextChange("yInstrumentName",event.target.value)}/></label>
        <label>Y uncertainty<input id="research-validation-y-uncertainty" value={props.dataset.yInstrumentUncertainty} onChange={event=>props.onTextChange("yInstrumentUncertainty",event.target.value)}/></label>
        <label>Y instrument reference<input id="research-validation-y-reference" value={props.dataset.yInstrumentReference} onChange={event=>props.onTextChange("yInstrumentReference",event.target.value)}/></label>
      </div>
      <div className="research-dataset-pairs">
        <h4>Validation observations — separate from discovery data</h4>
        {props.dataset.pairs.map((pair,index)=>(
          <div className="research-variable-grid" key={index}>
            <label htmlFor={`research-validation-pair-${index}-x`}>Validation {index+1} — X ({props.dataset.xVariableName||"X"})
              <input id={`research-validation-pair-${index}-x`} inputMode="decimal" value={pair.x} onChange={event=>props.onPairChange(index,"x",event.target.value)}/>
            </label>
            <label htmlFor={`research-validation-pair-${index}-y`}>Validation {index+1} — Y ({props.dataset.yVariableName||"Y"})
              <input id={`research-validation-pair-${index}-y`} inputMode="decimal" value={pair.y} onChange={event=>props.onPairChange(index,"y",event.target.value)}/>
            </label>
            <button type="button" className="clear-draft-button" aria-label={`Remove validation pair ${index+1}`} onClick={()=>props.onRemovePair(index)}>Remove pair</button>
          </div>
        ))}
        <button type="button" className="setup-button" onClick={props.onAddPair} disabled={props.dataset.pairs.length>=500}>
          Add validation pair ({props.dataset.pairs.length}/500)
        </button>
      </div>
      <label className="protocol-safety-boundary">
        <input id="research-validation-independent-confirmation" type="checkbox" checked={props.independenceConfirmed}
          onChange={event=>props.onIndependenceChange(event.target.checked)}/>
        I confirm these are separately collected observations and were not used to fit the frozen candidate. This is my declaration; LabVerse has not authenticated the dataset's independence.
      </label>
      <div id="research-validation-results" className="protocol-readiness" role="status" aria-live="polite">
        <div className="protocol-readiness-head"><strong>{result.status.replaceAll("_"," ")}</strong><span>{result.inDomainCount} validation readings evaluated</span></div>
        {result.blockers.length>0 && <ul>{result.blockers.map((item,index)=><li key={index}>{item}</li>)}</ul>}
        {result.metrics && (
          <>
            <div className="research-model-comparisons">
              <p>Validation RMSE: {fmt(result.metrics.rmse)}</p>
              <p>Mean absolute error: {fmt(result.metrics.meanAbsoluteError)}</p>
              <p>Mean residual (observed − predicted): {fmt(result.metrics.meanResidual)}</p>
              <p>Maximum absolute residual: {fmt(result.metrics.maximumAbsoluteResidual)}</p>
            </div>
            <div className="research-dataset-pairs"><h4>Frozen-model validation residuals</h4>
              <table><thead><tr><th>Row</th><th>X</th><th>Observed Y</th><th>Predicted Y</th><th>Residual</th></tr></thead>
                <tbody>{result.rows.map(row=><tr key={row.row}><td>{row.row}</td><td>{fmt(row.x)}</td><td>{fmt(row.observedY)}</td><td>{fmt(row.predictedY)}</td><td>{fmt(row.residual)}</td></tr>)}</tbody>
              </table>
            </div>
          </>
        )}
        {result.outOfDomainRows.length>0 && <p>Rows outside the frozen discovery X interval were not evaluated: {result.outOfDomainRows.join(", ")}.</p>}
        <ul>{result.notes.map((note,index)=><li key={index}>{note}</li>)}</ul>
      </div>
      <p className="protocol-safety-boundary">An evaluated residual table is not a pass, law verification or independent scientific recognition. Acceptance limits must come from a cited, domain-appropriate method; expert review and additional replication may still be required.</p>
    </details>
  );
}
