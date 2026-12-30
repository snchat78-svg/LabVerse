import test from "node:test";
import assert from "node:assert/strict";
import {buildResearchAnalysisReport} from "../src/researchAnalysisReport.js";
import {discoverCandidateEmpiricalModel} from "../src/researchModelDiscovery.js";
const dataset={
 origin:"LEARNER_ENTERED",xVariableName:"Light intensity",
 xVariableDefinition:"Illuminance incident on the declared sample plane.",xUnit:"lux",
 yVariableName:"Oxygen production rate",yVariableDefinition:"Oxygen volume recorded per elapsed minute.",yUnit:"mL/min",
 sourceMethodReference:"Synthetic fixture source; authenticity not verified.",provenanceStatus:"REFERENCE_RECORDED_NOT_VERIFIED",
 xInstrumentName:"Synthetic digital lux meter",xInstrumentUncertainty:"0.5",xInstrumentReference:"Synthetic fixture note, section 2.",
 yInstrumentName:"Synthetic gas-volume sensor",yInstrumentUncertainty:"0.01",yInstrumentReference:"Synthetic fixture note, section 3.",
 pairs:[{x:"120.0",y:"3.50"},{x:"240.0",y:"4.00"},{x:"360.0",y:"4.20"},{x:"480.0",y:"4.80"},{x:"600.0",y:"30.0"},{x:"240.00",y:"4.000"},{x:"240",y:"4.1"}]
};
test("report preserves every raw row and labels the fit exploratory",()=>{
 const r=buildResearchAnalysisReport(dataset,"2026-12-25T00:00:00.000Z");
 assert.match(r,/Generated: 2026-12-25T00:00:00.000Z/);
 assert.match(r,/\| 1 \| 120\.0 \| 3\.50 \|/);assert.match(r,/\| 7 \| 240 \| 4\.1 \|/);
 assert.match(r,/Complete pairs: 7 \/ 7/);assert.match(r,/EXPLORATORY FIT ONLY/);
 assert.match(r,/does not validate a method/);assert.match(r,/does not prove causation/);
});
test("duplicate and IQR flags are reported without deleting raw entries",()=>{
 const r=buildResearchAnalysisReport(dataset);assert.match(r,/Duplicate pair flags/);assert.match(r,/Rows 2 and 6/);
 assert.match(r,/Potential statistical outlier flags/);assert.match(r,/\| 5 \| 600\.0 \| 30\.0 \|/);
});
test("declared instrument precision stays recorded but unverified",()=>{
 const r=buildResearchAnalysisReport(dataset);assert.match(r,/RECORDED_NOT_VERIFIED/);assert.match(r,/0\.5 lux/);
 assert.match(r,/0\.01 mL\/min/);assert.match(r,/not been independently authenticated/);
});
test("missing source/instrument metadata withholds repeatability",()=>{
 const d={...dataset,sourceMethodReference:"",provenanceStatus:"NOT_PROVIDED",xInstrumentName:"",xInstrumentUncertainty:"",xInstrumentReference:""};
 const r=buildResearchAnalysisReport(d);assert.match(r,/BLOCKED_INCOMPLETE_METADATA/);assert.match(r,/method\/source reference/);
 assert.match(r,/instrument name\/model is missing/);
});
test("same-X groups remain candidates until the user confirms independent repeats and shared conditions",()=>{
 const candidate=buildResearchAnalysisReport(dataset);
 assert.match(candidate,/CANDIDATE_REPEAT_GROUPS_NOT_CONFIRMED/);
 assert.match(candidate,/NOT_CONFIRMED/);
 const confirmed=buildResearchAnalysisReport({...dataset,repeatabilityConditionsConfirmed:true});
 assert.match(confirmed,/USER_CONFIRMED_REPEAT_GROUPS_NOT_VERIFIED/);
 assert.match(confirmed,/not independently verified/i);
});
test("empty dataset produces a review-only report with no fit",()=>{
 const r=buildResearchAnalysisReport({...dataset,pairs:[]});assert.match(r,/No fit was produced/);
 assert.match(r,/Complete pairs: 0 \/ 0/);assert.match(r,/Raw paired observations/);
});

test("report includes cross-validated candidate-pattern comparison without claiming a law",()=>{
 const r=buildResearchAnalysisReport({...dataset,pairs:[
  {x:"1",y:"3"},{x:"2",y:"5"},{x:"3",y:"7"},
  {x:"4",y:"9"},{x:"5",y:"11"},{x:"6",y:"13"}
 ]});
 assert.match(r,/Candidate empirical pattern discovery/);
 assert.match(r,/CANDIDATE_NEEDS_CONFIRMATION/);
 assert.match(r,/independent confirmation required/i);
 assert.match(r,/leave-one-out RMSE/i);
 assert.match(r,/not a scientific law/i);
});

test("report includes frozen independent validation without changing the discovery fit",()=>{
 const training={...dataset,pairs:[
  {x:"1",y:"3"},{x:"2",y:"5"},{x:"3",y:"7"},
  {x:"4",y:"9"},{x:"5",y:"11"},{x:"6",y:"13"}
 ]};
 const result=discoverCandidateEmpiricalModel(training);
 const validation={...training,sourceMethodReference:"Separate validation record V-01; not authenticated.",
  pairs:[{x:"1.5",y:"4"},{x:"2.5",y:"6"}]};
 const context={
  frozenCandidate:{frozenAt:"2026-12-30T00:00:00.000Z",discoveryDataset:training,candidate:result.candidate},
  validationDataset:validation,
  validationDatasetId:"REPORT-VALIDATION-01",
  validationIndependenceConfirmed:true
 };
 const r=buildResearchAnalysisReport(training,"2026-12-30T00:00:00.000Z",context);
 assert.match(r,/Independent frozen-candidate validation/);
 assert.match(r,/REPORT-VALIDATION-01/);
 assert.match(r,/EVALUATED_NOT_VERIFIED/);
 assert.match(r,/Validation RMSE/);
 assert.match(r,/external authentication/i);
});
