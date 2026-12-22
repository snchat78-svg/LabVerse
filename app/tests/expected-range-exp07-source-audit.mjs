import assert from "node:assert/strict";
import {readFile} from "node:fs/promises";
import {SOURCE_BACKED_EXPECTED_RANGES} from "../src/expectedRangeRegistry.js";
import {matchExpectedRanges} from "../src/researchDataQuality.js";

const auditPath = new URL("../../data/curriculum/expected_range_source_audit_2026_12_22.json", import.meta.url);
const audit = JSON.parse(await readFile(auditPath, "utf8"));

assert.equal(audit.schemaVersion, 1);
assert.equal(audit.auditId, "ER-AUDIT-2026-12-22-RBXI-PHY-EXP-07-MU-L");
assert.equal(audit.taskId, "RBSE-XI-PHY-EXP-07");
assert.equal(audit.variable.name, "Coefficient of limiting friction (μₗ)");
assert.equal(audit.variable.unit, "1");
assert.match(audit.variable.operationalDefinition, /μₗ = F_L \/ R/);
assert.match(audit.variable.operationalDefinition, /mean of the trial coefficients/);

assert.equal(audit.source.sourceId, "NCERT-XI-PHYSICS-LAB-MANUAL-2025-26");
assert.equal(audit.source.isbn, "978-93-5007-062-8");
assert.equal(audit.source.canonicalUrl,
  "https://www.ncert.nic.in/pdf/publication/sciencelaboratorymanuals/classXI/physics/kelm103.pdf");
assert.equal(audit.source.contentStatus, "RELEVANT_TEXT_LAYER_READ_SCREENSHOT_UNAVAILABLE");
assert.equal(audit.source.publicationRights, "COPYRIGHT_NCERT_2010; ALL_RIGHTS_RESERVED");
assert.equal(audit.source.reusePermission, "NOT_DOCUMENTED_FOR_THIS_DATASET_USE");
assert.equal(audit.source.sourceIdentityBoundary.separateFromSourceId, "PHYSICS-MANUAL-13164");

assert.equal(audit.methodEvidence.status, "SOURCE_METHOD_DOCUMENTED_COMPARABLE_NOT_RBSE_APPROVAL");
assert.match(audit.methodEvidence.facts.join(" "), /F_L = μₗR/);
assert.match(audit.methodEvidence.facts.join(" "), /graph.*slope estimates μₗ/i);
assert.equal(audit.methodEvidence.minimumObservationCount.value, 5);
assert.equal(audit.methodEvidence.minimumObservationCount.classification,
  "METHOD_DATASET_SIZE_GUIDANCE_NOT_COEFFICIENT_BOUND");
assert.equal(audit.methodEvidence.graph.xAxis, "Normal reaction R (N)");
assert.equal(audit.methodEvidence.graph.yAxis, "Limiting friction F_L (N)");
assert.equal(audit.methodEvidence.uncertaintyGuidance.expression, "ΔF_L/F_L + ΔR/R");

assert.equal(audit.boundsAssessment.status, "NO_SOURCE_DEFINED_NUMERIC_COEFFICIENT_INTERVAL");
assert.equal(audit.boundsAssessment.lowerBound, null);
assert.equal(audit.boundsAssessment.upperBound, null);
assert.equal(audit.boundsAssessment.minimumObservationCount.classification,
  "METHOD_DATASET_SIZE_GUIDANCE_NOT_COEFFICIENT_BOUND");
assert.equal(audit.boundsAssessment.graphReference.classification,
  "EXPERIMENTAL_ESTIMATE_METHOD_NOT_NUMERIC_ACCEPTANCE_BAND");
assert.equal(audit.boundsAssessment.uncertaintyGuidance.classification,
  "UNCERTAINTY_EXPRESSION_NOT_ACCEPTABLE_COEFFICIENT_INTERVAL");
assert.equal(audit.boundsAssessment.uncertaintyGuidance.numericTolerance, null);

assert.equal(audit.reviewGates.qualifiedDomainReview, "PENDING");
assert.equal(audit.reviewGates.hazardReview, "PENDING");
assert.match(audit.reviewGates.reuseRights, /PERMISSION.*NOT_DOCUMENTED/);
assert.equal(audit.decision.status, "NO_PRODUCTION_RANGE");
assert.equal(audit.decision.productionRegistryEntryCreated, false);
assert.equal(audit.decision.productionRegistryMustRemainEmptyForThisAudit, true);

assert.equal(Object.isFrozen(SOURCE_BACKED_EXPECTED_RANGES), true);
assert.deepEqual(SOURCE_BACKED_EXPECTED_RANGES, [],
  "No expected range may be inserted until a separate source and every qualification gate pass.");

const review = matchExpectedRanges({
  variableName: audit.variable.name,
  operationalDefinition: audit.variable.operationalDefinition,
  unit: audit.variable.unit
});
assert.equal(review.status, "NO_MATCH");
assert.deepEqual(review.exactMatches, []);
assert.deepEqual(review.possibleMatches, []);

console.log("EXP-07 limiting-friction coefficient source audit: variable identity, method, absent numeric bounds, rights/review gates and empty production registry PASS.");
