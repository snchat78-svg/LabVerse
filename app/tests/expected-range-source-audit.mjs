import assert from "node:assert/strict";
import {readFile} from "node:fs/promises";
import {SOURCE_BACKED_EXPECTED_RANGES} from "../src/expectedRangeRegistry.js";
import {matchExpectedRanges} from "../src/researchDataQuality.js";

const auditPath = new URL("../../data/curriculum/expected_range_source_audit_2026_12_21.json", import.meta.url);
const audit = JSON.parse(await readFile(auditPath, "utf8"));

assert.equal(audit.schemaVersion, 1);
assert.equal(audit.auditId, "ER-AUDIT-2026-12-21-RBXI-PHY-EXP-06-T");
assert.equal(audit.taskId, "RBSE-XI-PHY-EXP-06");
assert.equal(audit.variable.name, "Period of one oscillation (T)");
assert.match(audit.variable.operationalDefinition, /mean\(t\) \/ n/);
assert.equal(audit.variable.unit, "s");

assert.equal(audit.source.sourceId, "NCERT-PHYSICS-KIT-MANUAL-13164");
assert.match(audit.source.canonicalUrl, /^https:\/\/www\.ncert\.nic\.in\//);
assert.equal(audit.source.publicationRights, "ALL_RIGHTS_RESERVED");
assert.equal(audit.source.reusePermission, "NOT_DOCUMENTED_FOR_THIS_DATASET_USE");
assert.equal(audit.source.contentStatus, "RELEVANT_TEXT_LAYER_READ_SCREENSHOT_UNAVAILABLE");

assert.equal(audit.boundsAssessment.status, "NO_SOURCE_DEFINED_NUMERIC_T_INTERVAL");
assert.equal(audit.boundsAssessment.lowerBound, null);
assert.equal(audit.boundsAssessment.upperBound, null);
assert.equal(audit.boundsAssessment.timingGuidance.measuredQuantity, "Total elapsed time t for n oscillations");
assert.equal(audit.boundsAssessment.timingGuidance.statement, "50 s or more");
assert.equal(audit.boundsAssessment.timingGuidance.classification, "METHOD_TIMING_QUALITY_GUIDANCE_NOT_PERIOD_T_BOUND");
assert.equal(audit.boundsAssessment.graphReference.value, 2);
assert.equal(audit.boundsAssessment.graphReference.classification, "SECONDS_PENDULUM_GRAPH_TARGET_NOT_GENERAL_ACCEPTABLE_RANGE");

assert.equal(audit.reviewGates.qualifiedDomainReview, "PENDING");
assert.equal(audit.reviewGates.hazardReview, "PENDING");
assert.equal(audit.decision.status, "NO_PRODUCTION_RANGE");
assert.equal(audit.decision.productionRegistryEntryCreated, false);
assert.equal(audit.decision.productionRegistryMustRemainEmptyForThisAudit, true);

assert.equal(Object.isFrozen(SOURCE_BACKED_EXPECTED_RANGES), true);
assert.deepEqual(SOURCE_BACKED_EXPECTED_RANGES, [],
  "No range may be inserted until a separate source and all qualification gates pass.");

const review = matchExpectedRanges({
  variableName: audit.variable.name,
  operationalDefinition: audit.variable.operationalDefinition,
  unit: audit.variable.unit
});
assert.equal(review.status, "NO_MATCH");
assert.deepEqual(review.exactMatches, []);
assert.deepEqual(review.possibleMatches, []);

console.log("Pendulum-period expected-range source audit: method identity, t-vs-T boundary, missing bounds, rights/review gates and empty production registry PASS.");
