import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const root = new URL("../", import.meta.url);
async function readCsv(path) {
  const source = await readFile(new URL(path, root), "utf8");
  const rows = []; let row = [], value = "", quoted = false;
  for (let i = 0; i < source.length; i += 1) {
    const char = source[i];
    if (quoted) {
      if (char === '"' && source[i + 1] === '"') { value += '"'; i += 1; }
      else if (char === '"') quoted = false;
      else value += char;
    } else if (char === '"') quoted = true;
    else if (char === ",") { row.push(value); value = ""; }
    else if (char === "\n") { row.push(value.replace(/\r$/, "")); rows.push(row); row = []; value = ""; }
    else if (char !== "\r") value += char;
  }
  if (quoted) throw new Error(path + ": unterminated CSV quote");
  if (value.length || row.length) { row.push(value.replace(/\r$/, "")); rows.push(row); }
  const headers = rows.shift();
  assert.ok(headers?.length, path + ": missing headers");
  assert.equal(new Set(headers).size, headers.length, path + ": duplicate headers");
  for (const record of rows) assert.equal(record.length, headers.length, path + ": inconsistent column count");
  return rows.filter(record => record.some(cell => cell.length))
    .map(record => Object.fromEntries(headers.map((header, index) => [header, record[index] ?? ""])));
}
const split = value => (value || "").split(";").map(value => value.trim()).filter(Boolean);
const candidatePath = "data/catalogues/rbse_xii_biology_botany_major_candidate_adjudication_2026_12_02.csv";
const [gaps, spec, audit, practicalCross, decisions] = await Promise.all([
  readCsv("data/catalogues/biology_task_level_gap_register.csv"),
  readCsv("data/catalogues/ncert_biology_with_microscope_spec_items.csv"),
  readCsv("data/catalogues/ncert_biology_with_microscope_index_audit_2026_11_10.csv"),
  readCsv("data/catalogues/rbse_biology_practical_register_task_crosswalk_2026_11_30.csv"),
  readCsv(candidatePath)
]);
const inventory = JSON.parse(await readFile(new URL("dashboard/data/inventory.json", root), "utf8"));
const taskId = "RBSE-XII-BIO-BM-01";
const task = inventory.subjects.biology.tasks.find(row => row.id === taskId);
const taskGap = gaps.find(row => row.rbse_task_id === taskId);
const sourceRows = practicalCross.filter(row => row.canonical_task_id === taskId);
const specMap = new Map(spec.map(row => [row.source_row_id, row]));
const auditMap = new Map(audit.map(row => [row.source_id, row]));
assert.ok(task && taskGap, "BM-01 task/gap record missing");
assert.equal(spec.length, 177, "Biology catalogue row count changed");
assert.equal(audit.length, 177, "Biology index audit row count changed");
assert.equal(decisions.length, 14, "expected 10 candidate decisions plus 4 requirement gaps");
const candidates = decisions.filter(row => row.record_type === "CANDIDATE_DECISION");
const requirementGaps = decisions.filter(row => row.record_type === "REQUIREMENT_GAP");
assert.equal(candidates.length, 10);
assert.equal(requirementGaps.length, 4);
assert.equal(new Set(decisions.map(row => row.record_id)).size, decisions.length);
assert.equal(new Set(candidates.map(row => row.catalogue_candidate_item_id)).size, 10);
assert.deepEqual(candidates.map(row => row.catalogue_candidate_item_id).sort(), split(taskGap.candidate_source_item_ids).sort());
assert.deepEqual(task.sourceItemIds.slice().sort(), split(taskGap.candidate_source_item_ids).sort(), "dashboard candidate IDs changed");
assert.equal(sourceRows.length, 1, "expected exactly one crosswalk row");
const source = sourceRows[0];
assert.equal(source.source_register_subject_row_ordinal, "14");
assert.equal(source.rbse_source_pdf_page_range, "144–147");
assert.equal(source.rbse_source_file, "12_2027_copy.pdf");
assert.equal(source.rbse_source_sha256, "2249c6233817ba625460a97b1fab829d57d5ce6842a19bb12be80794c40e7e34");
assert.equal(source.rbse_source_bytes, "18279805");
assert.equal(source.rbse_source_official_byte_identity_status, "NOT_VERIFIED");
assert.equal(source.rbse_source_alternatives, "Pea OR China rose OR Mustard");
assert.equal(source.canonical_choice_group, "BOTANY_MAJOR_ANY_ONE");
assert.equal(source.relationship_type, "ONE_REGISTER_ROW_TO_ONE_CANONICAL_TASK");
for (const row of candidates) {
  const item = specMap.get(row.catalogue_candidate_item_id);
  const auditRow = auditMap.get(row.catalogue_candidate_item_id);
  assert.ok(item && auditRow, row.record_id + ": catalogue/index row missing");
  assert.equal(row.rbse_source_row_ordinals, source.source_register_subject_row_ordinal);
  assert.equal(row.rbse_source_pdf_pages, source.rbse_source_pdf_page_range);
  assert.equal(row.rbse_source_titles, source.rbse_source_title);
  assert.equal(row.rbse_source_alternatives, source.rbse_source_alternatives);
  assert.equal(row.canonical_choice_group, source.canonical_choice_group);
  assert.equal(row.catalogue_item_label, item.source_item_label);
  assert.equal(row.catalogue_index_no, item.index_no);
  assert.equal(row.printed_manual_page, item.printed_manual_page);
  assert.equal(row.specification_pdf_page, item.pdf_page);
  assert.equal(row.labverse_category, item.labverse_category);
  assert.equal(row.source_material, item.source_material);
  assert.equal(row.source_technical_details, item.source_dimensions_technical_details);
  assert.equal(row.source_quantity, item.source_quantity);
  assert.equal(row.catalogue_evidence_status, item.evidence_status);
  assert.equal(row.index_pdf_page, auditRow.index_pdf_page);
  assert.equal(row.index_audit_status, auditRow.index_audit_status);
  assert.equal(row.index_audit_source_sha256, auditRow.index_audit_source_sha256);
  assert.equal(row.detail_pdf_page_checked, item.detail_pdf_page_checked);
  assert.equal(row.detail_visual_audit_status, item.detail_visual_audit_status);
  assert.equal(row.detail_audit_note, auditRow.detail_audit_note);
  assert.equal(row.detail_audit_source_sha256, item.detail_audit_source_sha256);
  assert.equal(row.index_audit_status, "VISUALLY_CONFIRMED_IN_CURRENT_UPLOAD");
  assert.equal(row.index_audit_source_sha256, "9df41c69800ae3e8da8cac3fae265b8a6c4a4035e4deec16325c32b225309dcb");
  assert.equal(row.exact_catalogue_item_ids, "");
  assert.equal(row.promotion_status, "NOT_PROMOTED");
  assert.equal(row.approval_status, "NOT_APPROVED");
  assert.equal(row.physical_stock_status, "NOT_ESTABLISHED");
  assert.equal(row.source_upload_identity_status, "HISTORICAL_UPLOAD_VARIANT_HASH_RECORDED; OFFICIAL_BYTE_IDENTITY_NOT_VERIFIED");
  assert.equal(row.rights_status, "NCERT_UPLOADED_CONTENT_REUSE_RIGHTS_PENDING");
  assert.equal(row.expert_review_status, "NEEDS_BIOLOGY_SUBJECT_EXPERT_REVIEW");
  assert.equal(row.source_item_id_preservation_status, "EXISTING_TASK_SOURCE_ITEM_ID_PRESERVED");
}
const counts = {
  direct: candidates.filter(row => row.decision_class === "DIRECT_SOURCE_LABEL_CANDIDATE").length,
  possible: candidates.filter(row => row.decision_class === "POSSIBLE_ROLE_OR_VARIANT").length,
  no: candidates.filter(row => row.decision_class === "NO_VERIFIED_CATALOGUE_EQUIVALENT").length
};
assert.deepEqual(counts, { direct: 0, possible: 8, no: 2 });
assert.equal(candidates.filter(row => row.detail_visual_audit_status === "VISUALLY_CHECKED_CURRENT_UPLOAD").length, 6);
assert.equal(candidates.filter(row => row.detail_visual_audit_status === "NOT_VISUALLY_CHECKED_THIS_PASS").length, 4);
assert.ok(candidates.find(row => row.catalogue_candidate_item_id === "NCERT-BIO-WM-SPEC-054").decision_notes.includes("sharp tool"));
assert.ok(requirementGaps.find(row => row.requirement_component === "FLOWER_SPECIES_AND_SPECIMEN_IDENTITY").decision_notes.includes("Pea OR China rose OR Mustard"));
assert.ok(requirementGaps.find(row => row.requirement_component === "OFFICIAL_SOURCE_RIGHTS_AND_QUALIFIED_REVIEW"));
for (const row of requirementGaps) {
  assert.equal(row.catalogue_candidate_item_id, "");
  assert.equal(row.decision_class, "NO_VERIFIED_CATALOGUE_EQUIVALENT");
  assert.equal(row.decision_basis, "REQUIREMENT_SCOPE_GAP_FROM_RBSE_TO_EXISTING_CANDIDATE_CATALOGUE");
  assert.equal(row.promotion_status, "NOT_PROMOTED");
  assert.equal(row.exact_catalogue_item_ids, "");
  assert.equal(row.approval_status, "NOT_APPROVED");
  assert.equal(row.physical_stock_status, "NOT_ESTABLISHED");
  assert.ok(row.requirement_component && row.decision_notes);
}
assert.equal(task.candidateAdjudicationCrosswalkPath, candidatePath);
assert.equal(task.candidateAdjudicationStatus, "LABEL_LEVEL_ADJUDICATION_RECORDED; NOT_EXPERT_APPROVED; NOT_EXACT_PHYSICAL_MATCH");
assert.deepEqual(task.candidateAdjudicationCounts, {
  directSourceLabelCandidates: 0,
  possibleRoleOrVariantCandidates: 8,
  noVerifiedCatalogueEquivalentCandidates: 2,
  requirementGapRecords: 4
});
assert.equal(task.practicalRegisterRowRefs.length, 1);
assert.equal(String(task.practicalRegisterRowRefs[0].biologyRowOrdinal), "14");
assert.equal(task.practicalRegisterRowRefs[0].pdfPages, "144–147");
console.log("LabVerse Class XII Biology Botany Major BM-01 candidate adjudication: PASS");
console.log("10/10 existing candidates reconciled against the 177-row catalogue and index audit; 10 unique catalogue IDs retained.");
console.log("0 direct, 8 possible role/variant, 2 no-verified-equivalent decisions; 4 requirement gaps.");
console.log("RBSE source alternatives and BOTANY_MAJOR_ANY_ONE choice group preserved; dashboard sourceItemIds unchanged.");
console.log("6 detail pages visually checked, 4 not visually checked in the historical upload; official source identity and rights remain open.");
console.log("All candidates remain unpromoted, unapproved and not established as physical stock.");
