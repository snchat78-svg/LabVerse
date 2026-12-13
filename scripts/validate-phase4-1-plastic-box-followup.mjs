import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const root = new URL("../", import.meta.url);
const read = async (path) => readFile(new URL(path, root), "utf8");
const itemId = "NCERT-PHY-KIT-037";

const [items, serial, labels, variants, historical, expTrace, physicsTrace, sixPack, ledger, inventory] = await Promise.all([
  read("data/catalogues/ncert_physics_kit_manual_items.csv"),
  read("data/catalogues/ncert_physics_item_serial_page_crosswalk_2026_11_25.csv"),
  read("data/catalogues/ncert_physics_catalogue_label_comparison_2026_11_25.csv"),
  read("data/catalogues/ncert_physics_item_image_variant_review_2026_11_26.csv"),
  read("data/catalogues/stockroom_unlinked_item_reconciliation_2026_12_08.csv"),
  read("data/catalogues/rbse_xii_physics_experiment_traceability.csv"),
  read("data/catalogues/rbse_xii_physics_traceability.csv"),
  read("data/catalogues/rbse_six_pack_task_index_traceability.csv"),
  read("data/catalogues/phase4_1_unlinked_item_followup_plastic_box_2026_12_13.csv"),
  read("dashboard/data/inventory.json")
]);

const item = items.split(/\r?\n/).find(line => line.includes(itemId));
assert.ok(item, "KIT-037 must remain in the canonical item register");
assert.match(item, /"37","Plastic box","STORAGE","Container for grouped items"/);
const source = serial.split(/\r?\n/).find(line => line.includes(itemId));
assert.ok(source, "KIT-037 serial/page provenance is required");
assert.match(source, /"37","xvi"/);
assert.match(source, /"For keeping different items together\."/);
assert.match(source, /PRIMARY_SOURCE_ITEM_SCHEDULE_TEXT_READ/);
const label = labels.split(/\r?\n/).find(line => line.includes(itemId));
assert.ok(label && label.includes("NORMALIZED_LABEL_MATCH"), "Existing label comparison must remain intact");
const variant = variants.split(/\r?\n/).find(line => line.includes(itemId));
assert.ok(variant && variant.includes("NOT_VISUALLY_CHECKED_THIS_PASS"), "Visual verification limitation must remain visible");

const oldRow = historical.split(/\r?\n/).find(line => line.includes(itemId));
assert.ok(oldRow, "Historical 2026-12-08 reconciliation row must remain present");
assert.match(oldRow, /,"0",/);
assert.match(oldRow, /NO_EXISTING_TASK_CANDIDATE_REFERENCE_FOUND_IN_REVIEWED_LEDGERS/);
for (const [name, text] of [["Class XII experiment traceability", expTrace], ["Class XII Physics traceability", physicsTrace], ["six-pack task index", sixPack]]) {
  assert.ok(!text.includes(itemId), itemId + " must remain absent from " + name);
}
const inventoryText = inventory.split(itemId)[1]?.slice(0, 900) ?? "";
assert.ok(inventoryText);
assert.match(inventoryText, /"category":\s*"STORAGE"/);
assert.match(inventoryText, /"procurement":\s*"NOT_ESTABLISHED_BY_ITEM_SCHEDULE"/);

assert.match(ledger, /NCERT-PHY-KIT-037,37,Plastic box,For keeping different items together/);
assert.match(ledger, /GENERAL_STORAGE_ONLY_NO_TASK_LINK/);
assert.match(ledger, /NOT_VERIFIED,NOT_ESTABLISHED/);
const report = await read("docs/PHASE_4_1_UNLINKED_ITEM_FOLLOWUP_PLASTIC_BOX_2026_12_13.md");
assert.match(report, /general-storage item with no practical\/task link/);
assert.match(report, /printed page xvi/);
assert.match(report, /No official item-specific technical procurement specification/);
console.log("LabVerse Phase 4.1 KIT-037 storage-only follow-up: PASS");
console.log("Source identity, storage-only use, task-link absence and no-mutation boundaries verified.");
