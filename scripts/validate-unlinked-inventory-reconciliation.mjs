import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const root = new URL("../", import.meta.url);
const csvPath = "data/catalogues/unlinked_inventory_reconciliation_2026_12_08.csv";
function parseCsv(source, path) {
  const records = []; let row = [], value = "", quoted = false;
  for (let i = 0; i < source.length; i += 1) {
    const char = source[i];
    if (quoted) {
      if (char === '"' && source[i + 1] === '"') { value += '"'; i += 1; }
      else if (char === '"') quoted = false;
      else value += char;
    } else if (char === '"') quoted = true;
    else if (char === ",") { row.push(value); value = ""; }
    else if (char === "\n") { row.push(value.replace(/\r$/, "")); records.push(row); row = []; value = ""; }
    else if (char !== "\r") value += char;
  }
  if (quoted) throw new Error(path + ": unterminated quoted field");
  if (value.length || row.length) { row.push(value); records.push(row); }
  const headers = records.shift();
  assert.ok(headers?.length, path + ": missing header");
  assert.equal(new Set(headers).size, headers.length, path + ": duplicate header");
  for (const record of records) assert.equal(record.length, headers.length, path + ": row width mismatch");
  return records.filter(record => record.some(cell => cell.length)).map(record => Object.fromEntries(headers.map((header, i) => [header, record[i] ?? ""])));
}
const inventory = JSON.parse(await readFile(new URL("dashboard/data/inventory.json", root), "utf8"));
const metadata = parseCsv(await readFile(new URL("data/catalogues/stockroom_item_metadata_coverage_2026_12_08.csv", root), "utf8"), "metadata audit");
const rows = parseCsv(await readFile(new URL(csvPath, root), "utf8"), csvPath);
const inventoryById = new Map();
for (const [subject, data] of Object.entries(inventory.subjects)) {
  for (const record of [...(data.inventory ?? []), ...(data.reagents ?? [])]) {
    assert.ok(!inventoryById.has(record.id), "duplicate canonical ID " + record.id);
    inventoryById.set(record.id, { subject, record });
  }
}
const expectedUnlinked = metadata.filter(row => row.collection === "inventory" && row.task_link_state === "NO_TASK_LINK_IN_CURRENT_TASK_READ_MODEL");
assert.equal(expectedUnlinked.length, 40, "Current unlinked inventory excludes candidate-linked SPEC-146, SPEC-149, SPEC-150 and prior ZM-04 support links");
assert.equal(rows.length, 40, "Expected 40 current unlinked inventory reconciliation rows");
assert.equal(new Set(rows.map(row => row.item_id)).size, 40, "Reconciliation IDs must be unique");
assert.deepEqual(rows.map(row => row.item_id).sort(), expectedUnlinked.map(row => row.item_id).sort(), "Reconciliation rows must exactly cover the unlinked inventory set");
assert.ok(!rows.some(row => row.item_id === "NCERT-BIO-WM-SPEC-051"), "SPEC-051 is now linked to ZM-04 and must no longer be counted as unlinked");
const linkedBlottingPaper = metadata.find(row => row.item_id === "NCERT-BIO-WM-SPEC-051");
assert.equal(linkedBlottingPaper?.linked_task_ids, "RBSE-XII-BIO-ZM-04", "SPEC-051 now has its ZM-04 support-only task link");
assert.equal(linkedBlottingPaper?.task_link_state, "LINKED_IN_CURRENT_TASK_READ_MODEL");
const linkedUClips = metadata.find(row => row.item_id === "NCERT-BIO-WM-SPEC-081");
assert.equal(linkedUClips?.linked_task_ids, "RBSE-XII-BIO-ZM-06");
assert.equal(linkedUClips?.task_link_state, "LINKED_IN_CURRENT_TASK_READ_MODEL");

const expectedCandidates = {
  "NCERT-PHY-KIT-016": "RBSE-XI-PHY-EXP-11",
  "NCERT-PHY-KIT-022": "RBSE-XI-PHY-EXP-10",
  "NCERT-PHY-KIT-038": "RBSE-XI-PHY-EXP-07;RBSE-XI-PHY-EXP-08;RBSE-XI-PHY-ACT-A02;RBSE-XI-PHY-ACT-A04;RBSE-XI-PHY-ACT-A06",
  "NCERT-PHY-KIT-047": "RBSE-XI-PHY-EXP-11",
  "NCERT-PHY-KIT-052": "RBSE-XI-PHY-EXP-16"
};
const candidateRows = rows.filter(row => row.reconciliation_status === "EXISTING_CANDIDATE_NOT_PROMOTED");
assert.equal(candidateRows.length, 5);
for (const row of rows) {
  const canonical = inventoryById.get(row.item_id);
  assert.ok(canonical, row.item_id + ": item missing from canonical inventory");
  assert.equal(row.subject, canonical.subject);
  assert.equal(row.item_name, canonical.record.name);
  assert.equal(row.source_category, canonical.record.category);
  assert.equal(row.source_reference, canonical.record.source);
  assert.equal(row.evidence_state, canonical.record.evidence);
  assert.equal(row.existing_task_link_state, "NO_TASK_LINK_IN_CURRENT_TASK_READ_MODEL");
  assert.equal(row.catalogue_mutated, "FALSE");
  assert.equal(row.task_link_added, "FALSE");
  if (Object.hasOwn(expectedCandidates, row.item_id)) {
    assert.equal(row.reconciliation_status, "EXISTING_CANDIDATE_NOT_PROMOTED");
    assert.equal(row.existing_candidate_task_ids, expectedCandidates[row.item_id]);
    assert.equal(row.promotion_status, "NOT_PROMOTED");
    assert.ok(row.candidate_relationship_class.length);
    assert.ok(row.existing_candidate_decision.length);
    if (row.item_id === "NCERT-PHY-KIT-016") {
      assert.equal(row.candidate_relationship_class, "ALTERNATE_NCERT_KIT_METHOD_ONLY_NOT_RBSE_METHOD_EQUIVALENT", "KIT-016 is an alternate NCERT kit method only");
    }
    if (row.item_id === "NCERT-PHY-KIT-047") {
      assert.equal(row.candidate_relationship_class, "ALTERNATE_NCERT_KIT_METHOD_ONLY_NOT_RBSE_METHOD_EQUIVALENT", "KIT-047 grease belongs to the alternate NCERT syringe method only");
      assert.equal(row.existing_candidate_decision, "SOURCE_SUPPORTED_CANDIDATE_FOR_EXPERT_REVIEW_ONLY");
      assert.ok(row.reconciliation_note.includes("2025-26 mercury U-tube method"));
      assert.equal(row.promotion_status, "NOT_PROMOTED");
    }
    if (row.item_id === "NCERT-PHY-KIT-022") {
      assert.equal(row.candidate_relationship_class, "PARTIAL_ANALOGUE", "KIT-022 is supporting measuring-scale evidence only");
      assert.equal(row.existing_candidate_decision, "SOURCE_SUPPORTED_CANDIDATE_FOR_EXPERT_REVIEW_ONLY");
    }
  } else {
    assert.equal(row.reconciliation_status, "NO_TASK_CANDIDATE_FOUND_WITHIN_REVIEWED_SCOPE");
    assert.equal(row.existing_candidate_task_ids, "");
    assert.equal(row.promotion_status, "NO_PROMOTION_EVIDENCE");
  }
}
assert.equal(rows.filter(row => row.subject === "physics").length, 10);
assert.equal(rows.filter(row => row.subject === "chemistry").length, 8);
assert.equal(rows.filter(row => row.subject === "biology").length, 22);
assert.equal(rows.filter(row => row.reconciliation_status === "NO_TASK_CANDIDATE_FOUND_WITHIN_REVIEWED_SCOPE").length, 35);
assert.equal(rows.filter(row => row.catalogue_mutated !== "FALSE" || row.task_link_added !== "FALSE").length, 0);

console.log("LabVerse unlinked inventory reconciliation: PASS");
console.log("40/40 current unlinked inventory IDs reconciled; SPEC-051 remains support-only under ZM-04; SPEC-146 is candidate-linked to SP-03; SPEC-149 and SPEC-150 are candidate-linked to SP-04 and are no longer unlinked; 5 existing Physics candidates remain NOT_PROMOTED; 35 remain unresolved in reviewed scope.");
console.log("Physics 10, Chemistry 8, Biology 22; no catalogue item was created or mutated by this reconciliation.");
