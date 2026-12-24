#!/usr/bin/env node
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
const root = new URL("../", import.meta.url);
const read = async path => readFile(new URL(path, root), "utf8");
function parseCsv(source, label) {
  const rows = []; let row = [], value = "", quoted = false;
  for (let i = 0; i < source.length; i += 1) {
    const ch = source[i];
    if (quoted) {
      if (ch === '"' && source[i + 1] === '"') { value += '"'; i += 1; }
      else if (ch === '"') quoted = false;
      else value += ch;
    } else if (ch === '"') quoted = true;
    else if (ch === ",") { row.push(value); value = ""; }
    else if (ch === "\n") { row.push(value.replace(/\r$/, "")); rows.push(row); row = []; value = ""; }
    else if (ch !== "\r") value += ch;
  }
  if (quoted) throw new Error(label + ": unterminated quoted field");
  if (value.length || row.length) { row.push(value.replace(/\r$/, "")); rows.push(row); }
  const headers = rows.shift();
  assert.ok(headers?.length, label + ": missing headers");
  assert.equal(new Set(headers).size, headers.length, label + ": duplicate headers");
  for (const record of rows) assert.equal(record.length, headers.length, label + ": inconsistent column count");
  return rows.filter(record => record.some(cell => cell.length))
    .map(record => Object.fromEntries(headers.map((header, index) => [header, record[index] ?? ""])));
}
const ITEM = "NCERT-BIO-WM-SPEC-075";
const TASK = "RBSE-XI-BIO-BN-03";
const originalIds = "NCERT-BIO-WM-SPEC-008;NCERT-BIO-WM-SPEC-020;NCERT-BIO-WM-SPEC-039;NCERT-BIO-WM-SPEC-045;NCERT-BIO-WM-SPEC-053;NCERT-BIO-WM-SPEC-061";
const expectedIds = originalIds + ";" + ITEM;
const ledgerPath = "data/catalogues/phase4_1_unlinked_item_followup_biology_muslin_cloth_2026_12_24.csv";
const ledger = parseCsv(await read(ledgerPath), ledgerPath);
assert.equal(ledger.length, 1);
const rec = ledger[0];
assert.equal(rec.followup_id, "PH4.1-BIO-MUSLIN-01");
assert.equal(rec.item_id, ITEM);
assert.equal(rec.item_name, "Muslin Cloth");
assert.equal(rec.target_rbse_task_id, TASK);
assert.equal(rec.manual_exercise, "Exercise 23");
assert.equal(rec.manual_printed_page, "Printed p.38");
assert.match(rec.manual_evidence_scope, /requirements list muslin cloth/i);
assert.match(rec.supported_substep_scope, /filtering the ground leaf pigment extract through muslin cloth/i);
assert.match(rec.excluded_scope, /does not establish material/i);
assert.equal(rec.relationship_type, "NCERT_PREPARATION_STEP_COMPARATOR_CANDIDATE_ONLY");
assert.equal(rec.task_candidate_status, "CANDIDATE_MATCH_NOT_EXPERT_VERIFIED");
assert.equal(rec.promotion_status, "NOT_PROMOTED");
assert.equal(rec.operational_task_link_added, "FALSE");
assert.equal(rec.inventory_or_stock_changed, "FALSE");
assert.match(rec.source_identity_status, /NOT_BYTE_AUTHENTICATED/);
assert.match(rec.source_detail_visual_status, /NOT_VISUALLY_CHECKED_THIS_PASS/);
assert.match(rec.rights_status, /ALL RIGHTS RESERVED/);
assert.match(rec.rights_status, /no reuse licence\/permission/i);
assert.match(rec.safety_status, /solvent/i);
assert.match(rec.pdf_visual_review_limit, /screenshot requests failed/i);

const spec = parseCsv(await read("data/catalogues/ncert_biology_with_microscope_spec_items.csv"), "Biology source catalogue")
  .filter(row => row.source_row_id === ITEM);
assert.equal(spec.length, 1);
assert.equal(spec[0].source_item_label, "Muslin Cloth");
assert.equal(spec[0].printed_manual_page, "84");
assert.equal(spec[0].pdf_page, "89");
assert.equal(spec[0].source_material, "Not specified");
assert.equal(spec[0].source_dimensions_technical_details, "150 x 150 mm");
assert.equal(spec[0].source_quantity, "1 piece");
assert.equal(spec[0].evidence_status, "OCR_TEXT");
assert.equal(spec[0].index_audit_status, "VISUALLY_CONFIRMED_IN_CURRENT_UPLOAD");
assert.equal(spec[0].detail_visual_audit_status, "NOT_VISUALLY_CHECKED_THIS_PASS");
assert.equal(spec[0].detail_audit_source_sha256, "");
assert.equal(spec[0].index_audit_source_sha256, "9df41c69800ae3e8da8cac3fae265b8a6c4a4035e4deec16325c32b225309dcb");

const xiText = await read("data/catalogues/rbse_xi_biology_traceability.csv");
const xiConsolidated = await read("data/catalogues/rbse_xi_biology_traceability_consolidated.csv");
assert.equal(xiText, xiConsolidated, "XI consolidated mirror must remain byte-identical");
const xi = parseCsv(xiText, "XI traceability");
const six = parseCsv(await read("data/catalogues/rbse_six_pack_task_index_traceability.csv"), "six-pack task index");
for (const [rows, field, label] of [
  [xi, "candidate_ncert_biology_source_item_ids", "XI traceability"],
  [parseCsv(xiConsolidated, "XI consolidated"), "candidate_ncert_biology_source_item_ids", "XI consolidated"],
  [six, "candidate_source_item_ids", "six-pack"]
]) {
  const found = rows.filter(row => row.rbse_task_id === TASK);
  assert.equal(found.length, 1, label + ": one BN-03 row expected");
  assert.equal(found[0][field], expectedIds, label + ": preserve prior six IDs/order and append SPEC-075 once");
  assert.equal((found[0][field].match(/NCERT-BIO-WM-SPEC-075/g) || []).length, 1);
  assert.equal(found[0].candidate_match_status, "CANDIDATE_MATCH_NOT_EXPERT_VERIFIED");
  assert.match(found[0].implementation_status, /DESIGN_ONLY/);
  assert.match(found[0].expert_review_status, /NEEDS_BIOLOGY_SUBJECT_EXPERT_REVIEW/);
  assert.match(found[0].unresolved_gaps, /SPEC-075 is only an NCERT comparator for filtering pigment extract through muslin cloth/i);
}
const cross = parseCsv(await read("data/catalogues/rbse_biology_practical_register_task_crosswalk_2026_11_30.csv"), "canonical crosswalk")
  .filter(row => row.canonical_task_id === TASK);
assert.equal(cross.length, 1);
assert.equal(cross[0].candidate_source_item_ids, originalIds);
assert.equal(cross[0].candidate_item_count, "6");
assert.equal(cross[0].exact_catalogue_item_ids, "");
assert.equal(cross[0].candidate_item_link_status, "CANDIDATE_ONLY_NOT_EXACT_ITEM_MATCH_NOT_PHYSICAL_STOCK");

const inventory = JSON.parse(await read("dashboard/data/inventory.json"));
const itemRows = inventory.subjects.biology.inventory.filter(row => row.id === ITEM);
assert.equal(itemRows.length, 1);
assert.equal(itemRows[0].status, "USER_UPLOADED_CANDIDATE / NOT_BYTE_AUTHENTICATED");
assert.equal(itemRows[0].detail, "Not specified · 150 x 150 mm");
const task = inventory.subjects.biology.tasks.find(row => row.id === TASK);
assert.ok(task);
assert.ok(!(task.sourceItemIds ?? []).includes(ITEM), "dashboard runtime sourceItemIds must not be promoted");

const stock = parseCsv(await read("data/catalogues/stockroom_item_level_audit_2026_11_23.csv"), "stockroom audit")
  .filter(row => row.record_id === ITEM);
assert.equal(stock.length, 1);
assert.equal(stock[0].class_links_from_tasks, "NOT_LINKED");
assert.equal(stock[0].linked_task_ids, "");
assert.equal(stock[0].item_page_evidence, "ITEM_PAGE_NOT_PRESENT_IN_READ_MODEL");
assert.equal(stock[0].record_status, "USER_UPLOADED_CANDIDATE / NOT_BYTE_AUTHENTICATED");
const frozen = parseCsv(await read("data/catalogues/stockroom_unlinked_item_reconciliation_2026_12_08.csv"), "frozen stockroom snapshot")
  .filter(row => row.item_id === ITEM);
assert.equal(frozen.length, 1);
assert.equal(frozen[0].current_task_link_count, "0");
assert.equal(frozen[0].reconciliation_status, "NO_EXISTING_TASK_CANDIDATE_REFERENCE_FOUND_IN_REVIEWED_LEDGERS");
const frozen2 = parseCsv(await read("data/catalogues/unlinked_inventory_reconciliation_2026_12_08.csv"), "frozen inventory snapshot")
  .filter(row => row.item_id === ITEM);
assert.equal(frozen2.length, 1);
assert.equal(frozen2[0].catalogue_mutated, "FALSE");
assert.equal(frozen2[0].task_link_added, "FALSE");

const report = await read("docs/PHASE_4_1_UNLINKED_ITEM_FOLLOWUP_BIOLOGY_MUSLIN_CLOTH_2026_12_24.md");
assert.match(report, /Exercise 23/);
assert.match(report, /RBSE-XI-BIO-BN-03/);
assert.match(report, /NOT_PROMOTED/);
assert.match(report, /material: \*\*not specified\*\*/i);
assert.match(report, /ALL RIGHTS RESERVED/);
assert.match(report, /kit-only/);
assert.match(report, /No reuse permission/);
assert.match(report, /screenshots.*could not be retrieved/i);
assert.match(report, /BN-01 source authentication/);
const workflow = await read(".github/workflows/labverse-source-data-check.yml");
assert.match(workflow, /validate-phase4-1-biology-muslin-cloth-followup\.mjs/);
assert.match(workflow, /phase4-1-biology-muslin-cloth-followup\.test\.mjs/);
assert.match(workflow, /phase4_1_unlinked_item_followup_biology_muslin_cloth_2026_12_24\.csv/);
assert.match(workflow, /PHASE_4_1_UNLINKED_ITEM_FOLLOWUP_BIOLOGY_MUSLIN_CLOTH_2026_12_24\.md/);
console.log("LabVerse Phase 4.1 Biology Muslin Cloth follow-up: PASS");
console.log("SPEC-075 is a single preparation-step candidate for BN-03; previous six IDs/order are preserved.");
console.log("Canonical crosswalk, dashboard sourceItemIds, operational stock and frozen 8-Dec snapshots remain unchanged.");
console.log("No RBSE method, physical stock, solvent safety, rights, expert approval, asset or simulator promotion is claimed.");
