import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const root = new URL("../", import.meta.url);
const read = async (path) => readFile(new URL(path, root), "utf8");

function parseCsv(source, label) {
  const rows = [];
  let row = [], value = "", quoted = false;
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
  if (quoted) throw new Error(label + ": unterminated quoted field");
  if (value.length || row.length) { row.push(value); rows.push(row); }
  const headers = rows.shift();
  assert.ok(headers?.length, label + ": missing header");
  assert.equal(new Set(headers).size, headers.length, label + ": duplicate header");
  for (const record of rows) assert.equal(record.length, headers.length, label + ": row width mismatch");
  return rows.filter(record => record.some(cell => cell.length))
    .map(record => Object.fromEntries(headers.map((header, i) => [header, record[i] ?? ""])));
}

const ledgerPath = "data/catalogues/phase4_1_unlinked_item_followup_maganin_wire_2026_12_13.csv";
const ledger = parseCsv(await read(ledgerPath), ledgerPath);
assert.equal(ledger.length, 1, "follow-up ledger must contain exactly one bounded item");
const decision = ledger[0];
assert.equal(decision.item_id, "NCERT-PHY-KIT-079");
assert.equal(decision.item_name, "Maganin wire");
assert.equal(decision.raw_category, "ELECTRICAL_RESISTANCE");
assert.equal(decision.ncert_item_serial_number, "79");
assert.equal(decision.item_schedule_printed_page, "xxi");
assert.equal(decision.target_rbse_task_id, "RBSE-XII-PHY-EXP-07");
assert.equal(decision.promotion_status, "NOT_PROMOTED");
assert.equal(decision.operational_task_link_added, "FALSE");
assert.equal(decision.catalogue_mutated, "FALSE");
assert.match(decision.material_identity_gap, /constantan or manganin/i);
assert.match(decision.material_identity_gap, /Maganin wire/);
assert.match(decision.visual_review_status, /NOT_VISUALLY_VERIFIED/);
assert.match(decision.rights_status, /ALL RIGHTS RESERVED/);

const inventory = JSON.parse(await read("dashboard/data/inventory.json"));
const stockItem = inventory.subjects.physics.inventory.find(item => item.id === decision.item_id);
assert.ok(stockItem, "candidate item must remain in canonical Physics inventory");
assert.equal(stockItem.name, "Maganin wire");
assert.equal(stockItem.category, "ELECTRICAL_RESISTANCE");
assert.equal(stockItem.source, "NCERT Physics kit manual 13164");
assert.equal(stockItem.evidence, "MANUAL_TEXT_INSPECTED");

const itemAudit = parseCsv(await read("data/catalogues/stockroom_item_level_audit_2026_11_23.csv"), "stockroom item audit");
const itemAuditRows = itemAudit.filter(row => row.record_id === decision.item_id);
assert.equal(itemAuditRows.length, 1);
assert.equal(itemAuditRows[0].raw_category, "ELECTRICAL_RESISTANCE");
assert.equal(itemAuditRows[0].linked_task_ids, "", "candidate must remain unlinked operationally");

const previousUnlinked = parseCsv(await read("data/catalogues/unlinked_inventory_reconciliation_2026_12_08.csv"), "historical unlinked reconciliation");
const priorRow = previousUnlinked.find(row => row.item_id === decision.item_id);
assert.ok(priorRow, "historical Dec 8 row must remain intact");
assert.equal(priorRow.reconciliation_status, "NO_TASK_CANDIDATE_FOUND_WITHIN_REVIEWED_SCOPE");
assert.equal(priorRow.existing_candidate_task_ids, "");
assert.equal(priorRow.catalogue_mutated, "FALSE");
assert.equal(priorRow.task_link_added, "FALSE");

const pageCrosswalk = parseCsv(await read("data/catalogues/ncert_physics_item_serial_page_crosswalk_2026_11_25.csv"), "Physics page crosswalk");
const pageRow = pageCrosswalk.find(row => row.catalogue_record_id === decision.item_id);
assert.ok(pageRow);
assert.equal(pageRow.ncert_item_serial_number, "79");
assert.equal(pageRow.ncert_item_schedule_printed_page, "xxi");
assert.equal(pageRow.ncert_manual_item_name, "Maganin wire");
assert.match(pageRow.ncert_item_name_use_text_status, /PRIMARY_SOURCE_ITEM_SCHEDULE_TEXT_READ/);

const variants = parseCsv(await read("data/catalogues/ncert_physics_item_image_variant_review_2026_11_26.csv"), "Physics variant review");
const variant = variants.find(row => row.catalogue_record_id === decision.item_id);
assert.ok(variant);
assert.equal(variant.visual_review_status, "NOT_VISUALLY_CHECKED_THIS_PASS");
assert.equal(variant.physical_variant_status, "NOT_VERIFIED_AGAINST_CURRENT_PHYSICAL_SAMPLE_OR_PROCUREMENT_SPEC");
assert.match(variant.official_pdf_appearance_description, /MANGANUM WIRE/i);

const labels = parseCsv(await read("data/catalogues/ncert_physics_catalogue_label_comparison_2026_11_25.csv"), "Physics label comparison");
const label = labels.find(row => row.catalogue_record_id === decision.item_id);
assert.ok(label);
assert.equal(label.catalogue_item_name_in_labverse, "Maganin wire");
assert.equal(label.ncert_item_schedule_printed_label, "Maganin wire");
assert.equal(label.comparison_status, "NORMALIZED_LABEL_MATCH");

const taskId = decision.target_rbse_task_id;
const candidateFields = [
  ["data/catalogues/rbse_xii_physics_experiment_traceability.csv", "candidate_ncert_physics_source_item_ids"],
  ["data/catalogues/rbse_xii_physics_traceability.csv", "candidate_ncert_physics_source_item_ids"],
  ["data/catalogues/rbse_six_pack_task_index_traceability.csv", "candidate_source_item_ids"]
];
for (const [path, field] of candidateFields) {
  const rows = parseCsv(await read(path), path);
  const taskRows = rows.filter(row => row.rbse_task_id === taskId);
  assert.equal(taskRows.length, 1, path + ": target task must be unique");
  const candidates = taskRows[0][field].split(";");
  assert.ok(candidates.includes(decision.item_id), path + ": expected candidate-only item ID");
  assert.equal(candidates.filter(id => id === decision.item_id).length, 1, path + ": candidate must not be duplicated");
}
const sixPack = parseCsv(await read("data/catalogues/rbse_six_pack_task_index_traceability.csv"), "six-pack index");
const task = sixPack.find(row => row.rbse_task_id === taskId);
assert.equal(task.task_title, decision.target_rbse_task_title);
assert.match(task.expert_review_status, /NEEDS_PHYSICS_SUBJECT_EXPERT_REVIEW/);
assert.match(task.implementation_status, /DESIGN_ONLY/);

console.log("LabVerse Phase 4.1 Maganin wire follow-up: PASS");
console.log("NCERT serial 79 evidence -> Class XII EXP-07 candidate-only relationship verified in all three task indexes.");
console.log("Candidate remains NOT_PROMOTED; inventory unchanged; operational task link absent; historical Dec 8 audit preserved.");
