import assert from "node:assert/strict";
import {reviewResearchDataset} from "../src/researchDataQuality.js";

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
