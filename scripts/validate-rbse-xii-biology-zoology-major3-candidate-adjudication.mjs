import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
const root = new URL("../", import.meta.url);

async function csv(path) {
  const source = await readFile(new URL(path, root), "utf8");
  const rows = [];
  let row = [], value = "", quoted = false;
  for (let i = 0; i < source.length; i++) {
    const ch = source[i];
    if (quoted) {
      if (ch === '"' && source[i + 1] === '"') { value += '"'; i++; }
      else if (ch === '"') quoted = false;
      else value += ch;
    } else if (ch === '"') quoted = true;
    else if (ch === ",") { row.push(value); value = ""; }
    else if (ch === "\n") { row.push(value.replace(/\r$/, "")); rows.push(row); row = []; value = ""; }
    else if (ch !== "\r") value += ch;
  }
  if (quoted) throw new Error(path + ": unclosed CSV quote");
  if (value.length || row.length) { row.push(value.replace(/\r$/, "")); rows.push(row); }
  const header = rows.shift();
  assert.ok(header && header.length, path + ": missing header");
  assert.equal(new Set(header).size, header.length, path + ": duplicate header");
  for (const record of rows) assert.equal(record.length, header.length, path + ": CSV width mismatch");
  return rows.filter(record => record.some(cell => cell.length))
    .map(record => Object.fromEntries(header.map((key, index) => [key, record[index] ?? ""])));
}

const taskId = "RBSE-XII-BIO-ZM-03";
const ledgerPath = "data/catalogues/rbse_xii_biology_zoology_major_zm03_candidate_adjudication_2026_12_03.csv";
const ids = [
  "NCERT-BIO-WM-SPEC-003", "NCERT-BIO-WM-SPEC-007", "NCERT-BIO-WM-SPEC-008",
  "NCERT-BIO-WM-SPEC-009", "NCERT-BIO-WM-SPEC-057", "NCERT-BIO-WM-SPEC-066",
  "NCERT-BIO-WM-SPEC-067", "NCERT-BIO-WM-SPEC-069", "NCERT-BIO-WM-SPEC-078"
];
const [gaps, spec, index, queue, crosswalk, ledger, stock, assets] = await Promise.all([
  csv("data/catalogues/biology_task_level_gap_register.csv"),
  csv("data/catalogues/ncert_biology_with_microscope_spec_items.csv"),
  csv("data/catalogues/ncert_biology_with_microscope_index_audit_2026_11_10.csv"),
  csv("data/catalogues/biology_with_microscope_detail_audit_queue_2026_11_10.csv"),
  csv("data/catalogues/rbse_biology_practical_register_task_crosswalk_2026_11_30.csv"),
  csv(ledgerPath),
  csv("data/catalogues/stockroom_item_level_audit_2026_11_23.csv"),
  csv("data/catalogues/asset_provenance_license_manifest_2026_11_29.csv")
]);
const inventory = JSON.parse(await readFile(new URL("dashboard/data/inventory.json", root), "utf8"));
const task = inventory.subjects.biology.tasks.find(item => item.id === taskId);
const gap = gaps.find(item => item.rbse_task_id === taskId);
const sourceRows = crosswalk.filter(item => item.canonical_task_id === taskId);
assert.ok(task && gap);
assert.equal(spec.length, 177);
assert.equal(index.length, 177);
assert.equal(queue.length, 150);
assert.equal(sourceRows.length, 1);
const source = sourceRows[0];
assert.equal(source.source_register_subject_row_ordinal, "22");
assert.equal(source.rbse_source_file, "12_2027_copy.pdf");
assert.equal(source.rbse_source_pdf_page_range, "144–147");
assert.equal(source.rbse_source_official_byte_identity_status, "NOT_VERIFIED");
assert.equal(source.canonical_choice_group, "ZOOLOGY_MAJOR_ANY_ONE");
assert.equal(source.relationship_type, "ONE_REGISTER_ROW_TO_ONE_CANONICAL_TASK");
const split = value => (value || "").split(";").map(item => item.trim()).filter(Boolean);
assert.deepEqual(split(gap.candidate_source_item_ids), ids);
assert.deepEqual(split(source.candidate_source_item_ids), ids);
assert.deepEqual(task.sourceItemIds, ids);
assert.equal(ledger.length, 15);
const candidates = ledger.filter(item => item.record_type === "CANDIDATE_DECISION");
const requirementGaps = ledger.filter(item => item.record_type === "REQUIREMENT_GAP");
assert.equal(candidates.length, 9);
assert.equal(requirementGaps.length, 6);
assert.deepEqual(candidates.map(item => item.catalogue_candidate_item_id), ids);
const specById = new Map(spec.map(item => [item.source_row_id, item]));
const indexById = new Map(index.map(item => [item.source_id, item]));
const queuedById = new Map(queue.map(item => [item.source_id, item]));
const stockById = new Map(stock.map(item => [item.record_id, item]));
const assetById = new Map(assets.filter(item => item.collection === "inventory").map(item => [item.record_id, item]));
const expectedClasses = {
  "NCERT-BIO-WM-SPEC-003": "POSSIBLE_ROLE_OR_VARIANT",
  "NCERT-BIO-WM-SPEC-007": "POSSIBLE_ROLE_OR_VARIANT",
  "NCERT-BIO-WM-SPEC-008": "POSSIBLE_ROLE_OR_VARIANT",
  "NCERT-BIO-WM-SPEC-009": "POSSIBLE_ROLE_OR_VARIANT",
  "NCERT-BIO-WM-SPEC-057": "POSSIBLE_ROLE_OR_VARIANT",
  "NCERT-BIO-WM-SPEC-066": "DIRECT_SOURCE_LABEL_CANDIDATE",
  "NCERT-BIO-WM-SPEC-067": "DIRECT_SOURCE_LABEL_CANDIDATE",
  "NCERT-BIO-WM-SPEC-069": "POSSIBLE_ROLE_OR_VARIANT",
  "NCERT-BIO-WM-SPEC-078": "POSSIBLE_ROLE_OR_VARIANT"
};
for (const id of ids) {
  const decision = candidates.find(item => item.catalogue_candidate_item_id === id);
  const catalogue = specById.get(id);
  const indexRecord = indexById.get(id);
  const stockRecord = stockById.get(id);
  const assetRecord = assetById.get(id);
  assert.ok(decision && catalogue && indexRecord && stockRecord && assetRecord, id + ": evidence join missing");
  assert.equal(decision.decision_class, expectedClasses[id], id + ": decision class drift");
  assert.equal(decision.catalogue_item_label, catalogue.source_item_label);
  assert.equal(decision.catalogue_index_no, catalogue.index_no);
  assert.equal(decision.printed_manual_page, catalogue.printed_manual_page);
  assert.equal(decision.specification_pdf_page, catalogue.pdf_page);
  assert.equal(decision.labverse_category, catalogue.labverse_category);
  assert.equal(decision.source_material, catalogue.source_material);
  assert.equal(decision.source_technical_details, catalogue.source_dimensions_technical_details);
  assert.equal(decision.source_quantity, catalogue.source_quantity);
  assert.equal(decision.catalogue_evidence_status, catalogue.evidence_status);
  assert.equal(decision.index_pdf_page, indexRecord.index_pdf_page);
  assert.equal(decision.index_audit_status, indexRecord.index_audit_status);
  assert.equal(decision.detail_pdf_page_checked, catalogue.detail_pdf_page_checked);
  assert.equal(decision.detail_visual_audit_status, catalogue.detail_visual_audit_status);
  assert.equal(Boolean(queuedById.get(id)), catalogue.detail_visual_audit_status === "NOT_VISUALLY_CHECKED_THIS_PASS");
  assert.equal(stockRecord.record_status, "USER_UPLOADED_CANDIDATE / NOT_BYTE_AUTHENTICATED");
  assert.equal(assetRecord.asset_status, "NOT_CREATED");
  assert.equal(assetRecord.asset_approval_status, "NOT_APPROVED");
  assert.equal(assetRecord.physical_stock_status, "NOT_ESTABLISHED");
  assert.equal(assetRecord.rights_review_status, "PENDING_RESOURCE_SPECIFIC_RIGHTS_REVIEW");
  assert.equal(decision.approval_status, "NOT_APPROVED");
  assert.equal(decision.promotion_status, "NOT_PROMOTED");
  assert.equal(decision.exact_catalogue_item_ids, "");
  assert.equal(decision.physical_stock_status, "NOT_ESTABLISHED");
}
assert.equal(candidates.filter(item => item.decision_class === "DIRECT_SOURCE_LABEL_CANDIDATE").length, 2);
assert.equal(candidates.filter(item => item.decision_class === "POSSIBLE_ROLE_OR_VARIANT").length, 7);
assert.equal(candidates.filter(item => item.decision_class === "NO_VERIFIED_CATALOGUE_EQUIVALENT").length, 0);
assert.deepEqual(
  queue.filter(item => ids.includes(item.source_id)).map(item => item.source_id).sort(),
  [
    "NCERT-BIO-WM-SPEC-003", "NCERT-BIO-WM-SPEC-007", "NCERT-BIO-WM-SPEC-008",
    "NCERT-BIO-WM-SPEC-009", "NCERT-BIO-WM-SPEC-066", "NCERT-BIO-WM-SPEC-067",
    "NCERT-BIO-WM-SPEC-078"
  ].sort()
);
for (const component of [
  "WATER_SOIL_SAMPLE_PROVENANCE_AND_TYPE", "SOIL_EXTRACT_PREPARATION_PROTOCOL",
  "CALIBRATION_BUFFERS_AND_REFERENCE_STANDARDS", "CALIBRATED_PH_METER_AND_INSTRUMENT_VERIFICATION",
  "INDICATOR_PAPER_RANGE_RESOLUTION_AND_READING_VALIDATION",
  "SOURCE_AUTHENTICATION_RIGHTS_EXPERT_AND_SAFETY_REVIEW"
]) assert.ok(requirementGaps.some(item => item.requirement_component === component), component + ": gap missing");
const narrow = candidates.find(item => item.catalogue_candidate_item_id === "NCERT-BIO-WM-SPEC-066");
const broad = candidates.find(item => item.catalogue_candidate_item_id === "NCERT-BIO-WM-SPEC-067");
assert.match(narrow.source_technical_details, /Range pH 1-11/);
assert.match(broad.source_technical_details, /Range pH 1-14/);
assert.match(narrow.decision_notes, /Not a calibrated pH meter/);
assert.match(broad.decision_notes, /Not a calibrated pH meter/);
assert.ok(requirementGaps.every(item => item.approval_status === "NOT_APPROVED" && item.promotion_status === "NOT_PROMOTED"));
assert.equal(task.candidateAdjudicationCrosswalkPath, ledgerPath);
assert.equal(task.candidateAdjudicationStatus, "LABEL_LEVEL_ADJUDICATION_RECORDED; NOT_EXPERT_APPROVED; NOT_EXACT_PHYSICAL_MATCH");
assert.deepEqual(task.candidateAdjudicationCounts, {
  directSourceLabelCandidates: 2,
  possibleRoleOrVariantCandidates: 7,
  noVerifiedCatalogueEquivalentCandidates: 0,
  requirementGapRecords: 6
});
console.log("ZM-03 PASS: nine IDs; 2 direct-label candidates (unapproved pH papers), 7 possible roles, 0 no-equivalent; six requirement gaps; no calibration, method, stock or asset approval.");
