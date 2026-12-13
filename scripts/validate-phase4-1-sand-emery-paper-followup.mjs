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

const itemId = "NCERT-PHY-KIT-094";
const taskIds = [
  "RBSE-XII-PHY-EXP-01", "RBSE-XII-PHY-EXP-02", "RBSE-XII-PHY-EXP-03",
  "RBSE-XII-PHY-EXP-04", "RBSE-XII-PHY-EXP-06", "RBSE-XII-PHY-EXP-07"
];
const ledgerPath = "data/catalogues/phase4_1_unlinked_item_followup_sand_emery_paper_2026_12_13.csv";
const ledger = parseCsv(await read(ledgerPath), ledgerPath);
assert.equal(ledger.length, 1, "follow-up ledger must contain exactly one bounded item");
const decision = ledger[0];
assert.equal(decision.item_id, itemId);
assert.equal(decision.item_name, "Sand and emery paper");
assert.equal(decision.raw_category, "CONSUMABLES");
assert.equal(decision.ncert_item_serial_number, "94");
assert.equal(decision.item_schedule_printed_page, "xxiii");
assert.equal(decision.promotion_status, "NOT_PROMOTED");
assert.equal(decision.operational_task_link_added, "FALSE");
assert.equal(decision.catalogue_mutated, "FALSE");
assert.equal(decision.excluded_task_ids, "RBSE-XII-PHY-EXP-05");
assert.equal(decision.target_rbse_task_ids, taskIds.join(";"));
assert.match(decision.material_identity_gap, /sand and emery paper/i);
assert.match(decision.visual_review_status, /NOT_VISUALLY_VERIFIED/);
assert.match(decision.rights_status, /ALL RIGHTS RESERVED/);

const inventory = JSON.parse(await read("dashboard/data/inventory.json"));
const item = inventory.subjects.physics.inventory.find(record => record.id === itemId);
assert.ok(item, "candidate must remain in canonical Physics inventory");
assert.equal(item.name, "Sand and emery paper");
assert.equal(item.category, "CONSUMABLES");
assert.equal(item.source, "NCERT Physics kit manual 13164");
assert.equal(item.evidence, "MANUAL_TEXT_INSPECTED");

const itemAudit = parseCsv(await read("data/catalogues/stockroom_item_level_audit_2026_11_23.csv"), "stockroom item audit");
const auditRows = itemAudit.filter(row => row.record_id === itemId);
assert.equal(auditRows.length, 1);
assert.equal(auditRows[0].raw_category, "CONSUMABLES");
assert.equal(auditRows[0].linked_task_ids, "", "candidate must remain operationally unlinked");

const previous = parseCsv(await read("data/catalogues/unlinked_inventory_reconciliation_2026_12_08.csv"), "historical unlinked reconciliation");
const oldRow = previous.find(row => row.item_id === itemId);
assert.ok(oldRow);
assert.equal(oldRow.reconciliation_status, "NO_TASK_CANDIDATE_FOUND_WITHIN_REVIEWED_SCOPE");
assert.equal(oldRow.existing_candidate_task_ids, "");
assert.equal(oldRow.catalogue_mutated, "FALSE");
assert.equal(oldRow.task_link_added, "FALSE");

const pageCrosswalk = parseCsv(await read("data/catalogues/ncert_physics_item_serial_page_crosswalk_2026_11_25.csv"), "Physics page crosswalk");
const page = pageCrosswalk.find(row => row.catalogue_record_id === itemId);
assert.ok(page);
assert.equal(page.ncert_item_serial_number, "94");
assert.equal(page.ncert_item_schedule_printed_page, "xxiii");
assert.equal(page.ncert_manual_item_name, "Sand and emery paper");

const variants = parseCsv(await read("data/catalogues/ncert_physics_item_image_variant_review_2026_11_26.csv"), "Physics variant review");
const variant = variants.find(row => row.catalogue_record_id === itemId);
assert.ok(variant);
assert.equal(variant.visual_review_status, "NOT_VISUALLY_CHECKED_THIS_PASS");
assert.equal(variant.physical_variant_status, "NOT_VERIFIED_AGAINST_CURRENT_PHYSICAL_SAMPLE_OR_PROCUREMENT_SPEC");
assert.match(variant.official_pdf_appearance_description, /Two rectangular sheets/i);

const labels = parseCsv(await read("data/catalogues/ncert_physics_catalogue_label_comparison_2026_11_25.csv"), "Physics label comparison");
const label = labels.find(row => row.catalogue_record_id === itemId);
assert.ok(label);
assert.equal(label.catalogue_item_name_in_labverse, "Sand and emery paper");
assert.equal(label.ncert_item_schedule_printed_label, "Sand and emery paper");
assert.equal(label.comparison_status, "NORMALIZED_LABEL_MATCH");

const targetFiles = [
  ["data/catalogues/rbse_xii_physics_experiment_traceability.csv", "candidate_ncert_physics_source_item_ids"],
  ["data/catalogues/rbse_xii_physics_traceability.csv", "candidate_ncert_physics_source_item_ids"],
  ["data/catalogues/rbse_six_pack_task_index_traceability.csv", "candidate_source_item_ids"]
];
for (const [path, field] of targetFiles) {
  const rows = parseCsv(await read(path), path);
  const allHits = rows.filter(row => (row[field] ?? "").split(";").includes(itemId));
  assert.deepEqual(allHits.map(row => row.rbse_task_id).sort(), [...taskIds].sort(), path + ": candidate task scope changed");
  for (const taskId of taskIds) {
    const taskRows = rows.filter(row => row.rbse_task_id === taskId);
    assert.equal(taskRows.length, 1, path + ": task must be unique " + taskId);
    const candidateIds = taskRows[0][field].split(";");
    assert.equal(candidateIds.filter(id => id === itemId).length, 1, path + ": candidate duplicate " + taskId);
    if (taskRows[0].candidate_match_status) assert.equal(taskRows[0].candidate_match_status, "CANDIDATE_MATCH_NOT_EXPERT_VERIFIED");
    if (taskRows[0].expert_review_status) assert.match(taskRows[0].expert_review_status, /NEEDS_PHYSICS_SUBJECT_EXPERT_REVIEW/);
    if (taskRows[0].implementation_status) assert.match(taskRows[0].implementation_status, /DESIGN_ONLY/);
  }
  const exp05 = rows.find(row => row.rbse_task_id === "RBSE-XII-PHY-EXP-05");
  assert.ok(exp05);
  assert.ok(!exp05[field].split(";").includes(itemId), path + ": EXP-05 must remain excluded");
}
console.log("LabVerse Phase 4.1 Sand and emery paper follow-up: PASS");
console.log("NCERT item 94 is a candidate-only analogue for EXP-01/02/03/04/06/07; EXP-05 remains excluded.");
console.log("Candidate remains NOT_PROMOTED; inventory unchanged; operational task link absent; Dec 8 historical audit preserved.");
