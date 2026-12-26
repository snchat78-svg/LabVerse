#!/usr/bin/env node
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
const root = new URL("../", import.meta.url);
const read = async path => readFile(new URL(path, root), "utf8");
function parseCsv(source, path) {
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
  if (quoted) throw new Error(path + ": unterminated CSV quote");
  if (value.length || row.length) { row.push(value); rows.push(row); }
  const headers = rows.shift();
  assert.ok(headers?.length, path + ": missing header");
  assert.equal(new Set(headers).size, headers.length, path + ": duplicate headers");
  for (const [index, values] of rows.entries()) {
    assert.equal(values.length, headers.length, path + ": row width mismatch " + (index + 2));
  }
  return rows.filter(values => values.some(value => value.length))
    .map(values => Object.fromEntries(headers.map((header, index) => [header, values[index] ?? ""])));
}
const id = "NCERT-BIO-WM-SPEC-151";
const taskId = "RBSE-XI-BIO-SP-04";
const officialUrl = "https://ncert.nic.in/division/dek/pdf/Manual_Secondary_Stage_Biology_Laboratory_Kit-11%2612_EN.pdf";
const split = value => String(value || "").split(";").map(item => item.trim()).filter(Boolean);
const paths = [
  "data/catalogues/biology_with_microscope_detail_audit_queue_2026_11_10.csv",
  "data/catalogues/ncert_biology_with_microscope_index_audit_2026_11_10.csv",
  "data/catalogues/ncert_biology_with_microscope_spec_items.csv",
  "data/catalogues/rbse_xi_biology_spotting_candidate_adjudication_2026_11_30.csv",
  "data/catalogues/rbse_biology_practical_register_task_crosswalk_2026_11_30.csv",
  "data/catalogues/biology_task_level_gap_register.csv",
  "data/catalogues/rbse_xi_biology_traceability.csv",
  "data/catalogues/rbse_xi_biology_traceability_consolidated.csv",
  "data/catalogues/rbse_six_pack_task_index_traceability.csv",
  "data/catalogues/stockroom_item_level_audit_2026_11_23.csv",
  "data/catalogues/phase4_1_unlinked_item_followup_biology_bougainvillea_2026_12_26.csv"
];
const data = await Promise.all(paths.map(async path => parseCsv(await read(path), path)));
const [queue, indexAudit, catalogue, adjudication, crosswalk, gaps, primary, mirror, sixPack, stockroom, ledger] = data;
const one = (rows, predicate, label) => {
  const matches = rows.filter(predicate);
  assert.equal(matches.length, 1, label + " must occur exactly once");
  return matches[0];
};
const queueRow = one(queue, row => row.source_id === id, "Queue126 source");
const indexRow = one(indexAudit, row => row.source_id === id, "index audit row");
const catalogueRow = one(catalogue, row => row.source_row_id === id, "catalogue row");
const decision = one(adjudication, row => row.catalogue_candidate_item_id === id && row.rbse_task_id === taskId, "candidate decision");
const crosswalkRow = one(crosswalk, row => row.canonical_task_id === taskId, "SP-04 crosswalk");
const gapRow = one(gaps, row => row.rbse_task_id === taskId, "SP-04 task gap");
const primaryRow = one(primary, row => row.rbse_task_id === taskId, "primary XI traceability");
const mirrorRow = one(mirror, row => row.rbse_task_id === taskId, "consolidated XI traceability");
const sixRow = one(sixPack, row => row.rbse_task_id === taskId, "six-pack traceability");
const stockRow = one(stockroom, row => row.record_id === id, "stockroom candidate");
const dashboard = JSON.parse(await read("dashboard/data/inventory.json"));
const task = one(dashboard.subjects.biology.tasks, row => row.id === taskId, "dashboard task");
const inventoryItem = one(dashboard.subjects.biology.inventory, row => row.id === id, "dashboard inventory item");
const report = await read("docs/PHASE_4_1_UNLINKED_ITEM_FOLLOWUP_BIOLOGY_BOUGAINVILLEA_2026_12_26.md");
const metadata = parseCsv(await read("data/catalogues/stockroom_item_metadata_coverage_2026_12_08.csv"), "metadata coverage");
const metadataRow = one(metadata, row => row.item_id === id, "metadata row");

assert.equal(queueRow.queue_order, "126");
assert.equal(queueRow.index_no, "151");
assert.equal(queueRow.printed_manual_page, "168");
assert.equal(queueRow.indexed_detail_pdf_page, "173");
assert.equal(queueRow.index_pdf_page, "4");
assert.equal(queueRow.item_label, "Permanent Slide - T.S. of Bougainvillea showing Xylem and Phloem");
assert.equal(queueRow.index_audit_status, "VISUALLY_CONFIRMED_IN_CURRENT_UPLOAD");
assert.equal(queueRow.detail_visual_audit_status, "NOT_VISUALLY_CHECKED_THIS_PASS");
assert.equal(indexRow.specification_pdf_page, "173");
assert.equal(indexRow.detail_visual_audit_status, "NOT_VISUALLY_CHECKED_THIS_PASS");
assert.equal(catalogueRow.pdf_page, "173");
assert.equal(catalogueRow.source_material, "NOT_VERIFIED");
assert.equal(catalogueRow.source_dimensions_technical_details, "NOT_VERIFIED");
assert.equal(catalogueRow.detail_visual_audit_status, "NOT_VISUALLY_CHECKED_THIS_PASS");

assert.equal(decision.record_id, "RBSE-XI-BIO-SP-04-ITEM-151");
assert.equal(decision.decision_class, "DIRECT_SOURCE_LABEL_CANDIDATE");
assert.equal(decision.promotion_status, "NOT_PROMOTED");
assert.equal(decision.approval_status, "NOT_APPROVED");
assert.equal(decision.exact_catalogue_item_ids, "");
assert.equal(decision.physical_stock_status, "NOT_ESTABLISHED");
assert.equal(decision.detail_visual_audit_status, "NOT_VISUALLY_CHECKED_THIS_PASS");
assert.match(decision.requirement_component, /xylem\/phloem/i);
assert.match(decision.decision_notes, /Category F/i);
assert.match(decision.decision_notes, /1 pc/i);
assert.match(decision.decision_notes, /Exercise 4/i);
assert.match(decision.decision_notes, /does not name Bougainvillea/i);

assert.equal(crosswalkRow.candidate_item_count, "13");
assert.equal(split(crosswalkRow.candidate_source_item_ids).filter(value => value === id).length, 1);
assert.equal(gapRow.candidate_reference_count, "13");
assert.equal(split(gapRow.candidate_source_item_ids).filter(value => value === id).length, 1);
assert.equal(task.sourceItemIds.length, 13);
assert.equal(task.sourceItemIds.filter(value => value === id).length, 1);
assert.match(task.evidence, /Category F/i);
assert.equal(inventoryItem.evidence, "INDEX_ONLY; individual slide page not inspected");
assert.equal(await read(paths[6]), await read(paths[7]), "primary and consolidated traceability must remain byte-identical");
assert.match(primaryRow.source_evidence_status, /Category F/i);
assert.match(primaryRow.unresolved_gaps, /detail PDF page 173/i);
assert.match(sixRow.source_evidence_status, /Category F/i);
assert.match(sixRow.unresolved_gaps, /detail PDF page 173/i);

assert.equal(stockRow.record_status, "USER_UPLOADED_CANDIDATE / NOT_BYTE_AUTHENTICATED");
assert.equal(stockRow.item_page_evidence, "ITEM_PAGE_NOT_PRESENT_IN_READ_MODEL");
assert.equal(stockRow.procurement_or_supply_note, "1 per indexed slide");
assert.ok(stockRow.record_evidence_status.includes("public label/role comparator verified"));
assert.ok(stockRow.audit_flags.includes("DETAIL_PAGE_173_NOT_INSPECTED"));
assert.equal(metadataRow.evidence_state, inventoryItem.evidence);

assert.equal(ledger.length, 1);
assert.equal(ledger[0].item_id, id);
assert.equal(ledger[0].relationship_type, "DIRECT_SOURCE_LABEL_CANDIDATE; OFFICIAL_PUBLIC_LABEL_AND_ROLE_CORROBORATED");
assert.equal(ledger[0].candidate_reference_occurrences, "1");
assert.equal(ledger[0].canonical_candidate_count, "13");
assert.equal(ledger[0].detail_page_status, "NOT_VISUALLY_CHECKED_THIS_PASS — PDF p.173");
assert.equal(ledger[0].promotion_status, "NOT_PROMOTED");
assert.equal(ledger[0].physical_stock_status, "NOT_ESTABLISHED");
assert.equal(ledger[0].official_comparator_source, officialUrl);

assert.ok(report.includes(officialUrl));
assert.match(report, /Category F/);
assert.match(report, /Exercise 4/);
assert.match(report, /detail PDF page \*\*173 remains/);
assert.match(report, /Queue126 is not complete/);
assert.match(report, /Queue126 remains active/i);
assert.match(report, /do not start Queue127/i);
const workflow = await read(".github/workflows/labverse-source-data-check.yml");
assert.equal(workflow.split("Validate Phase 4.1 Biology SPEC-151 Bougainvillea xylem/phloem source audit").length - 1, 1);
assert.equal(workflow.split("Test Phase 4.1 Biology SPEC-151 Bougainvillea xylem/phloem source audit").length - 1, 1);
console.log("LabVerse Phase 4.1 Biology SPEC-151 Bougainvillea xylem/phloem evidence follow-up: PASS");
console.log("Queue126 remains active; the user's uploaded detail PDF page 173 is not yet visually audited.");
console.log("Official NCERT manual confirms public label and Exercise 4 role only; no exact physical item or stock claim.");
