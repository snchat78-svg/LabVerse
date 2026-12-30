import assert from "node:assert/strict";
import {reviewResearchDataset, matchExpectedRanges, fitExploratoryLinearTrend, summarizeResearchMeasurement} from "../src/researchDataQuality.js";
import {SOURCE_BACKED_EXPECTED_RANGES} from "../src/expectedRangeRegistry.js";
import {discoverCandidateEmpiricalModel} from "../src/researchModelDiscovery.js";
import {evaluateFrozenCandidate} from "../src/researchModelValidation.js";

const empty = reviewResearchDataset({pairs:[]});
assert.equal(empty.status,"NO_DATA");
assert.equal(empty.completePairCount,0);

const entryIssues = reviewResearchDataset({pairs:[
  {x:"10",y:""}, {x:"not-a-number",y:"2"}, {x:"Infinity",y:"4"}
]});
assert.equal(entryIssues.status,"ENTRY_ISSUES");
assert.deepEqual(entryIssues.incompleteRows,[1]);
assert.deepEqual(entryIssues.invalidRows,[2,3]);
assert.equal(entryIssues.completePairCount,0);

const duplicate = reviewResearchDataset({pairs:[
  {x:"1.0",y:"2.00"}, {x:"1",y:"2"}, {x:"3",y:"4"}
]});
assert.equal(duplicate.status,"REVIEW_FLAGS");
assert.deepEqual(duplicate.duplicatePairs,[{firstRow:1,duplicateRow:2,x:1,y:2}]);
assert.match(duplicate.warnings.join(" "),/same numeric X–Y pair/);

const repeatedX = reviewResearchDataset({pairs:[
  {x:"10",y:"1"}, {x:"10.0",y:"1.5"}, {x:"20",y:"2"}
]});
assert.equal(repeatedX.status,"NO_AUTOMATIC_FLAGS");
assert.equal(repeatedX.duplicatePairs.length,0);
assert.deepEqual(repeatedX.repeatedXGroups,[{x:10,rows:[1,2],yValues:[1,1.5]}]);
assert.match(repeatedX.notes.join(" "),/may be a valid repeated trial/);

const outlierInput = {pairs:[
  {x:"120.0",y:"3.50"}, {x:"240",y:"4.00"}, {x:"360",y:"4.20"},
  {x:"480",y:"4.80"}, {x:"600",y:"30.0"}
]};
const before = structuredClone(outlierInput);
const outlier = reviewResearchDataset(outlierInput);
assert.equal(outlier.status,"REVIEW_FLAGS");
assert.deepEqual(outlier.outliers.map(item=>({axis:item.axis,row:item.row,value:item.value})),
  [{axis:"y",row:5,value:30}]);
assert.deepEqual(outlierInput,before,"quality review must never mutate raw input");
assert.match(outlier.warnings.join(" "),/Potential statistical outlier on Y at row 5/);
assert.match(outlier.notes.join(" "),/not a physical or domain-approved allowable range/);

const smallSample = reviewResearchDataset({pairs:[
  {x:"-2",y:"5"}, {x:"-1",y:"6"}, {x:"0",y:"7"}
]});
assert.equal(smallSample.outliers.length,0);
assert.match(smallSample.notes.join(" "),/fewer than four complete numeric pairs/);
assert.match(smallSample.notes.join(" "),/Units are kept separate/);

const zeroIqr = reviewResearchDataset({pairs:[
  {x:"1",y:"2"}, {x:"1",y:"2"}, {x:"1",y:"2"}, {x:"1",y:"20"}
]});
assert.ok(zeroIqr.notes.some(note=>/interquartile range is zero/.test(note)));

console.log("Research dataset quality unit tests: incomplete/invalid values, numeric duplicate detection, repeated-X replicate handling, IQR outlier prompts, small-sample and zero-IQR limits, non-mutating raw-data preservation PASS.");



const perfectLineInput = {pairs:[
  {x:"1",y:"3"}, {x:"2",y:"5"}, {x:"3",y:"7"}, {x:"4",y:"9"}, {x:"2.0",y:"5.00"}
]};
const perfectLineBefore = structuredClone(perfectLineInput);
const perfectLine = fitExploratoryLinearTrend(perfectLineInput);
assert.equal(perfectLine.status,"READY");
assert.equal(perfectLine.sampleCount,5,"all complete pairs, including a duplicate, remain in the fit");
assert.ok(Math.abs(perfectLine.slope - 2) < 1e-12);
assert.ok(Math.abs(perfectLine.intercept - 1) < 1e-12);
assert.ok(Math.abs(perfectLine.rSquared - 1) < 1e-12);
assert.ok(Math.abs(perfectLine.rmse) < 1e-12);
assert.deepEqual(perfectLineInput,perfectLineBefore,"exploratory fitting must never mutate raw observations");
assert.equal(perfectLine.points.length,5);
assert.equal(perfectLine.line.x1,1);
assert.equal(perfectLine.line.x2,4);
assert.match(perfectLine.notes.join(" "),/does not prove causation/);

const noisyLine = fitExploratoryLinearTrend({pairs:[
  {x:"1",y:"3"}, {x:"2",y:"4"}, {x:"3",y:"7"}, {x:"4",y:"8"}
]});
assert.equal(noisyLine.status,"READY");
assert.ok(Math.abs(noisyLine.slope - 1.8) < 1e-12);
assert.ok(Math.abs(noisyLine.intercept - 1) < 1e-12);
assert.ok(Math.abs(noisyLine.rSquared - (1 - 0.8 / 17)) < 1e-12);
assert.ok(Math.abs(noisyLine.rmse - Math.sqrt(0.2)) < 1e-12);

const excludedPairs = fitExploratoryLinearTrend({pairs:[
  {x:"1",y:"2"}, {x:"",y:""}, {x:"invalid",y:"3"},
  {x:"2",y:"4"}, {x:"3",y:"6"}
]});
assert.equal(excludedPairs.status,"READY");
assert.equal(excludedPairs.sampleCount,3);
assert.deepEqual(excludedPairs.excludedRows,[2,3]);
assert.ok(Math.abs(excludedPairs.slope - 2) < 1e-12);

const tooFewForFit = fitExploratoryLinearTrend({pairs:[
  {x:"1",y:"2"}, {x:"2",y:"4"}
]});
assert.equal(tooFewForFit.status,"INSUFFICIENT_DATA");
assert.equal(tooFewForFit.sampleCount,2);

const noXVariation = fitExploratoryLinearTrend({pairs:[
  {x:"2",y:"1"}, {x:"2",y:"3"}, {x:"2",y:"5"}
]});
assert.equal(noXVariation.status,"NO_X_VARIATION");

const constantY = fitExploratoryLinearTrend({pairs:[
  {x:"1",y:"7"}, {x:"2",y:"7"}, {x:"3",y:"7"}
]});
assert.equal(constantY.status,"READY");
assert.equal(constantY.pearsonR,null);
assert.equal(constantY.rSquared,null);
assert.match(constantY.notes.join(" "),/Y has zero variation/);

console.log("Exploratory linear trend unit tests: least-squares coefficients, R², Pearson r, RMSE, residuals, duplicate retention, excluded-row reporting and non-mutating raw data PASS.");

assert.deepEqual(SOURCE_BACKED_EXPECTED_RANGES, [],
  "production range registry stays empty until real source-level gates pass");

// TEST-ONLY fixtures exercise code paths. They are not external sources,
// methods, approvals, observations or production expected-range entries.
function qualifiedTestFixture(recordId, lower, upper) {
  return {
    recordId,
    variableName:"Elapsed time",
    operationalDefinition:"Elapsed time from the defined start event to the defined stop event.",
    unit:"s",
    lower, upper, lowerInclusive:true, upperInclusive:true,
    source:{
      sourceId:"TEST-ONLY-SOURCE",
      title:"Synthetic expected-range fixture; not a scientific source",
      canonicalUrl:"https://example.invalid/expected-range-fixture",
      locator:"Synthetic fixture section",
      citation:"TEST ONLY — no external evidence",
      contentStatus:"VERIFIED_FOR_USE",
      rightsStatus:"PERMITTED_FOR_THIS_USE"
    },
    method:{reference:"TEST ONLY — synthetic method fixture",provenanceStatus:"VERIFIED"},
    review:{
      domainReviewStatus:"APPROVED",
      hazardReviewStatus:"REVIEWED_NOT_APPLICABLE",
      reviewerReference:"TEST ONLY — synthetic reviewer",
      reviewedAt:"2026-12-20T00:00:00.000Z"
    }
  };
}
const rangeDataset = {
  xVariableName:"Elapsed time",
  xVariableDefinition:"Elapsed time from the defined start event to the defined stop event.",
  xUnit:"s",
  yVariableName:"Signal",
  yVariableDefinition:"Measured signal at the detector output.",
  yUnit:"mV",
  pairs:[{x:"1",y:"2"},{x:"3",y:"4"}]
};
const qualifiedA = qualifiedTestFixture("TEST-ONLY-RANGE-A", 2, 8);
const qualifiedB = qualifiedTestFixture("TEST-ONLY-RANGE-B", 4, 6);
const exactReview = reviewResearchDataset(rangeDataset, [qualifiedA, qualifiedB]);
assert.equal(exactReview.expectedRanges.x.status,"EXACT_MATCH");
assert.deepEqual(exactReview.expectedRanges.x.exactMatches.map(match=>match.recordId),
  ["TEST-ONLY-RANGE-A","TEST-ONLY-RANGE-B"],"preserve every exact one-to-many source match");
assert.deepEqual(exactReview.expectedRanges.x.exactMatches[0].outOfRangeRows,[1]);
assert.deepEqual(exactReview.expectedRanges.x.exactMatches[1].outOfRangeRows,[1,2]);
assert.equal(exactReview.expectedRanges.y.status,"NO_MATCH");
assert.equal(exactReview.status,"REVIEW_FLAGS");
assert.match(exactReview.warnings.join(" "),/not automatic rejection/);
assert.deepEqual(rangeDataset.pairs,[{x:"1",y:"2"},{x:"3",y:"4"}],
  "range review must never mutate raw observations");

const unitCandidate = matchExpectedRanges({
  variableName:"Elapsed time",
  operationalDefinition:qualifiedA.operationalDefinition,
  unit:"ms"
}, [{row:1,value:1000}], [qualifiedA]);
assert.equal(unitCandidate.status,"POSSIBLE_MATCH");
assert.equal(unitCandidate.possibleMatches.length,1);
assert.match(unitCandidate.possibleMatches[0].mismatchReasons.join(" "),/unit string is not an exact match/);
assert.equal(unitCandidate.possibleMatches[0].outOfRangeRows,undefined,
  "possible unit matches are not converted or compared");

const definitionCandidate = matchExpectedRanges({
  variableName:"Elapsed time",
  operationalDefinition:"A different operational definition.",
  unit:"s"
}, [{row:1,value:1000}], [qualifiedA]);
assert.equal(definitionCandidate.status,"POSSIBLE_MATCH");
assert.match(definitionCandidate.possibleMatches[0].mismatchReasons.join(" "),/operational definition is not an exact match/);

const blocked = qualifiedTestFixture("TEST-ONLY-UNQUALIFIED", 2, 8);
blocked.source.contentStatus = "CONTENT_INSPECTED";
blocked.source.rightsStatus = "UNKNOWN";
blocked.method.provenanceStatus = "REFERENCE_RECORDED_NOT_VERIFIED";
blocked.review.domainReviewStatus = "PENDING";
blocked.review.hazardReviewStatus = "NOT_REVIEWED";
const blockedReview = reviewResearchDataset(rangeDataset, [blocked]);
assert.equal(blockedReview.expectedRanges.x.status,"EXACT_MATCH_UNQUALIFIED");
const blockers = blockedReview.expectedRanges.x.exactMatches[0].blockers.join(" ");
assert.match(blockers,/source content is not verified/);
assert.match(blockers,/reuse rights are not documented/);
assert.match(blockers,/method provenance is not verified/);
assert.match(blockers,/domain review is not approved/);
assert.match(blockers,/hazard review is not passed/);
assert.equal(blockedReview.status,"REVIEW_FLAGS",
  "an exact identity match with incomplete provenance/review gates must remain visible for review");
assert.deepEqual(blockedReview.expectedRanges.x.exactMatches[0].outOfRangeRows,[],
  "an exact metadata match cannot be evaluated unless every evidence gate passes");

const measurementDataset = {
  xVariableName:"Applied temperature",
  xVariableDefinition:"Temperature recorded at the declared sample location before each reading.",
  xUnit:"°C",
  yVariableName:"Sample extension",
  yVariableDefinition:"Length change measured from the fixed reference mark.",
  yUnit:"mm",
  sourceMethodReference:"Synthetic test protocol reference; not external evidence.",
  provenanceStatus:"REFERENCE_RECORDED_NOT_VERIFIED",
  xInstrumentName:"Digital thermometer model T",
  xInstrumentUncertainty:"0.2",
  xInstrumentReference:"Synthetic instrument specification, section 2.",
  yInstrumentName:"Digital caliper model C",
  yInstrumentUncertainty:"0.01",
  yInstrumentReference:"Synthetic calibration note, entry 4.",
  pairs:[
    {x:"20",y:"2"},{x:"20.0",y:"4"},
    {x:"30",y:"6"},{x:"30",y:"8"}
  ]
};
const measurementBefore = structuredClone(measurementDataset);
const measurementSummary = summarizeResearchMeasurement(measurementDataset);
assert.equal(measurementSummary.xInstrument.status,"RECORDED_NOT_VERIFIED");
assert.equal(measurementSummary.yInstrument.status,"RECORDED_NOT_VERIFIED");
assert.equal(measurementSummary.xInstrument.uncertainty,0.2,
  "reported uncertainty must be kept exactly as entered, not halved as an assumed least count");
assert.equal(measurementSummary.yInstrument.uncertainty,0.01);
assert.equal(measurementSummary.repeatability.status,"CANDIDATE_REPEAT_GROUPS_NOT_CONFIRMED");
assert.match(measurementSummary.repeatability.notes.join(" "),/candidates only/);
const userConfirmedMeasurementSummary = summarizeResearchMeasurement({
  ...measurementDataset, repeatabilityConditionsConfirmed:true
});
assert.equal(userConfirmedMeasurementSummary.repeatability.status,"USER_CONFIRMED_REPEAT_GROUPS_NOT_VERIFIED");
assert.match(userConfirmedMeasurementSummary.repeatability.notes.join(" "),/not independently verified/);
assert.deepEqual(userConfirmedMeasurementSummary.repeatability.groups,measurementSummary.repeatability.groups);
assert.equal(measurementSummary.repeatability.groups.length,2);
assert.deepEqual(measurementSummary.repeatability.groups[0],{
  x:20,rows:[1,2],count:2,meanY:3,sampleStandardDeviation:Math.sqrt(2),range:2
});
assert.deepEqual(measurementSummary.repeatability.groups[1],{
  x:30,rows:[3,4],count:2,meanY:7,sampleStandardDeviation:Math.sqrt(2),range:2
});
assert.match(measurementSummary.repeatability.notes.join(" "),/not combined with this scatter/);
assert.match(measurementSummary.repeatability.notes.join(" "),/not independently authenticated/);
assert.deepEqual(measurementDataset,measurementBefore,"measurement summary must not mutate raw readings");

const missingInstrumentReference = summarizeResearchMeasurement({
  ...measurementDataset, yInstrumentReference:""
});
assert.equal(missingInstrumentReference.yInstrument.status,"INCOMPLETE_OR_INVALID");
assert.equal(missingInstrumentReference.yInstrument.uncertainty,null);
assert.equal(missingInstrumentReference.repeatability.status,"BLOCKED_INCOMPLETE_METADATA");

const zeroDeclaredUncertainty = summarizeResearchMeasurement({
  ...measurementDataset, yInstrumentUncertainty:"0"
});
assert.equal(zeroDeclaredUncertainty.yInstrument.status,"INCOMPLETE_OR_INVALID");
assert.ok(zeroDeclaredUncertainty.yInstrument.blockers.some(note=>/greater than zero/.test(note)));
assert.equal(zeroDeclaredUncertainty.repeatability.status,"BLOCKED_INCOMPLETE_METADATA");

const noMethodProvenance = summarizeResearchMeasurement({
  ...measurementDataset, sourceMethodReference:"", provenanceStatus:"NOT_PROVIDED"
});
assert.equal(noMethodProvenance.xInstrument.status,"INCOMPLETE_OR_INVALID");
assert.equal(noMethodProvenance.repeatability.status,"BLOCKED_INCOMPLETE_METADATA");

const noRepeatedX = summarizeResearchMeasurement({
  ...measurementDataset,
  pairs:[{x:"1",y:"2"},{x:"2",y:"3"},{x:"3",y:"4"}]
});
assert.equal(noRepeatedX.repeatability.status,"NO_REPEATED_X_GROUPS");
assert.deepEqual(noRepeatedX.repeatability.groups,[]);

console.log("Declared instrument precision and repeatability tests: explicit positive uncertainty retained as entered, missing/invalid precision or method provenance blocks summaries, same-X sample SD/range computed separately, no input mutation PASS.");


const linearDiscoveryInput = {pairs:[
  {x:"1",y:"3"},{x:"2",y:"5"},{x:"3",y:"7"},
  {x:"4",y:"9"},{x:"5",y:"11"},{x:"6",y:"13"}
]};
const linearDiscoveryBefore = structuredClone(linearDiscoveryInput);
const linearDiscovery = discoverCandidateEmpiricalModel(linearDiscoveryInput);
assert.equal(linearDiscovery.status,"CANDIDATE_NEEDS_CONFIRMATION");
assert.equal(linearDiscovery.candidate.id,"linear");
assert.equal(linearDiscovery.comparisons.length,3);
assert.ok(linearDiscovery.candidate.cvRmse < linearDiscovery.comparisons[0].cvRmse);
assert.match(linearDiscovery.notes.join(" "),/not a scientific law/);
assert.deepEqual(linearDiscoveryInput,linearDiscoveryBefore,"model discovery must not mutate raw readings");

const quadraticDiscovery = discoverCandidateEmpiricalModel({pairs:[
  {x:"0",y:"1"},{x:"1",y:"4"},{x:"2",y:"9"},{x:"3",y:"16"},
  {x:"4",y:"25"},{x:"5",y:"36"},{x:"6",y:"49"},{x:"7",y:"64"}
]});
assert.equal(quadraticDiscovery.status,"CANDIDATE_NEEDS_CONFIRMATION");
assert.equal(quadraticDiscovery.candidate.id,"quadratic");
assert.ok(quadraticDiscovery.candidate.cvRmse < quadraticDiscovery.comparisons[1].cvRmse * 0.9);

const tooFewForDiscovery = discoverCandidateEmpiricalModel({pairs:[
  {x:"1",y:"2"},{x:"2",y:"4"},{x:"3",y:"6"},{x:"4",y:"8"},{x:"5",y:"10"}
]});
assert.equal(tooFewForDiscovery.status,"NEEDS_MORE_DATA");
assert.equal(tooFewForDiscovery.candidate,null);
const tooFewUniqueX = discoverCandidateEmpiricalModel({pairs:[
  {x:"1",y:"2"},{x:"1",y:"3"},{x:"1",y:"4"},{x:"2",y:"5"},{x:"2",y:"6"},{x:"2",y:"7"}
]});
assert.equal(tooFewUniqueX.status,"NEEDS_MORE_DATA");
const constantDiscovery = discoverCandidateEmpiricalModel({pairs:[
  {x:"1",y:"7"},{x:"2",y:"7"},{x:"3",y:"7"},{x:"4",y:"7"},{x:"5",y:"7"},{x:"6",y:"7"}
]});
assert.equal(constantDiscovery.status,"NO_CLEAR_PATTERN");
assert.equal(constantDiscovery.candidate,null);
console.log("Research model discovery tests: linear/quadratic candidate detection, leave-one-out comparison, minimum data gates, constant-baseline rejection and raw-data immutability PASS.");

const discoveryValidationTraining = {
  xVariableName:"Input setting",
  xVariableDefinition:"Controlled input reading recorded at the marked position.",
  xUnit:"unit",
  yVariableName:"Measured response",
  yVariableDefinition:"Instrument response at the fixed sampling time.",
  yUnit:"response-unit",
  origin:"LEARNER_ENTERED",
  sourceMethodReference:"Discovery test protocol reference; not authenticated.",
  provenanceStatus:"REFERENCE_RECORDED_NOT_VERIFIED",
  xInstrumentName:"Synthetic input instrument",
  xInstrumentUncertainty:"0.1",
  xInstrumentReference:"Synthetic test reference",
  yInstrumentName:"Synthetic response instrument",
  yInstrumentUncertainty:"0.1",
  yInstrumentReference:"Synthetic test reference",
  repeatabilityConditionsConfirmed:false,
  pairs:[{x:"1",y:"3"},{x:"2",y:"5"},{x:"3",y:"7"},{x:"4",y:"9"},{x:"5",y:"11"},{x:"6",y:"13"}]
};
const independentDiscovery = discoverCandidateEmpiricalModel(discoveryValidationTraining);
assert.equal(independentDiscovery.status,"CANDIDATE_NEEDS_CONFIRMATION");
const frozenForValidation = {
  frozenAt:"2026-12-30T00:00:00.000Z",
  discoveryDataset:structuredClone(discoveryValidationTraining),
  candidate:structuredClone(independentDiscovery.candidate)
};
const validationDataset = {
  ...discoveryValidationTraining,
  sourceMethodReference:"Separately acquired validation protocol, record V-01; not authenticated.",
  pairs:[{x:"1.5",y:"4"},{x:"2.5",y:"6"},{x:"4.5",y:"10"},{x:"5.5",y:"12"}]
};
const validationBefore=structuredClone(validationDataset);
const validated = evaluateFrozenCandidate(frozenForValidation,validationDataset,"VALIDATION-SET-01",true);
assert.equal(validated.status,"EVALUATED_NOT_VERIFIED");
assert.equal(validated.sampleCount,4);
assert.ok(validated.metrics.rmse<1e-10,"the frozen linear candidate should exactly predict the clean held-out synthetic readings");
assert.deepEqual(validationDataset,validationBefore,"validation must not mutate independent raw rows");
assert.deepEqual(frozenForValidation.discoveryDataset,discoveryValidationTraining,"frozen discovery snapshot must remain separate");
assert.match(validated.notes.join(" "),/never used to refit/);

const blockedIndependence=evaluateFrozenCandidate(frozenForValidation,validationDataset,"",false);
assert.equal(blockedIndependence.status,"BLOCKED_INDEPENDENCE_NOT_DECLARED");
const blockedSource=evaluateFrozenCandidate(frozenForValidation,
 {...validationDataset,sourceMethodReference:"",provenanceStatus:"NOT_PROVIDED"},"VALIDATION-SET-02",true);
assert.equal(blockedSource.status,"BLOCKED_VALIDATION_PROVENANCE");
const mismatchedUnits=evaluateFrozenCandidate(frozenForValidation,
 {...validationDataset,xUnit:"cm"},"VALIDATION-SET-03",true);
assert.equal(mismatchedUnits.status,"BLOCKED_VARIABLE_IDENTITY_MISMATCH");
const duplicatedDiscovery=evaluateFrozenCandidate(frozenForValidation,
 {...validationDataset,pairs:structuredClone(discoveryValidationTraining.pairs)},"VALIDATION-SET-04",true);
assert.equal(duplicatedDiscovery.status,"REVIEW_IDENTICAL_RAW_ROWS");
const outOfDomain=evaluateFrozenCandidate(frozenForValidation,
 {...validationDataset,pairs:[{x:"7",y:"15"}]},"VALIDATION-SET-05",true);
assert.equal(outOfDomain.status,"NO_IN_DOMAIN_READINGS");
assert.deepEqual(outOfDomain.outOfDomainRows,[1]);
const malformedValidation=evaluateFrozenCandidate(frozenForValidation,
 {...validationDataset,pairs:[{x:"not numeric",y:"5"}]},"VALIDATION-SET-06",true);
assert.equal(malformedValidation.status,"BLOCKED_INVALID_VALIDATION_ROWS");
console.log("Independent frozen-candidate validation tests: distinct dataset, no refit, raw data immutability, provenance/identity gates, duplicate data review and no-extrapolation boundaries PASS.");
