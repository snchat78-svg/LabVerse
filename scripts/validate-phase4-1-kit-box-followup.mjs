import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const root = new URL("../", import.meta.url);
const read = async (path) => readFile(new URL(path, root), "utf8");
const itemId = "NCERT-PHY-KIT-002";

const [items, serialCrosswalk, historical, inventory, expTrace, physicsTrace, sixPack, ledger] = await Promise.all([
  read("data/catalogues/ncert_physics_kit_manual_items.csv"),
  read("data/catalogues/ncert_physics_item_serial_page_crosswalk_2026_11_25.csv"),
  read("data/catalogues/stockroom_unlinked_item_reconciliation_2026_12_08.csv"),
  read("dashboard/data/inventory.json"),
  read("data/catalogues/rbse_xii_physics_experiment_traceability.csv"),
  read("data/catalogues/rbse_xii_physics_traceability.csv"),
  read("data/catalogues/rbse_six_pack_task_index_traceability.csv"),
  read("data/catalogues/phase4_1_unlinked_item_followup_kit_box_2026_12_13.csv")
]);

const item = items.split(/\r?\n/).find(line => line.includes(itemId));
assert.ok(item, "KIT-002 must remain in the canonical NCERT Physics item register");
assert.match(item, /"2","Kit box with carton","STORAGE","Container for kit items"/);
assert.match(item, /"MANUAL_TEXT_INSPECTED","NOT_ESTABLISHED_BY_ITEM_SCHEDULE","NOT_IMPLEMENTED","NOT_IMPLEMENTED","NOT_CREATED"/);

const source = serialCrosswalk.split(/\r?\n/).find(line => line.includes(itemId));
assert.ok(source, "KIT-002 item-schedule crosswalk row is required");
assert.match(source, /"Kit box with carton"/);
assert.match(source, /"For keeping kit items\."/);
assert.match(source, /PRIMARY_SOURCE_ITEM_SCHEDULE_TEXT_READ/);
assert.match(source, /"xi"/);

const reconciliation = historical.split(/\r?\n/).find(line => line.includes(itemId));
assert.ok(reconciliation, "Historical 2026-12-08 reconciliation row must remain present");
assert.match(reconciliation, /,"0",/);
assert.match(reconciliation, /NO_EXISTING_TASK_CANDIDATE_REFERENCE_FOUND_IN_REVIEWED_LEDGERS/);
assert.match(reconciliation, /Keep catalogue row; no task link or deletion decision/);

const inventoryRow = inventory.split(itemId)[1]?.slice(0, 1200) ?? "";
assert.ok(inventoryRow, "KIT-002 runtime inventory record must remain present");
assert.match(inventoryRow, /"category":\s*"STORAGE"/);
assert.doesNotMatch(inventoryRow, /"sourceItemIds":\s*\[[^\]]*\]/s, "Storage container must not acquire task sourceItemIds");

for (const [name, text] of [["Class XII experiment traceability", expTrace], ["Class XII physics traceability", physicsTrace], ["six-pack task index", sixPack]]) {
  assert.ok(!text.includes(itemId), itemId + " must not be inserted into " + name);
}

assert.match(ledger, /NCERT-PHY-KIT-002,2,Kit box with carton,For keeping kit items/);
assert.match(ledger, /GENERAL_STORAGE_ONLY_NO_TASK_LINK/);
assert.match(ledger, /NOT_VERIFIED,NOT_ESTABLISHED/);

const report = await read("docs/PHASE_4_1_UNLINKED_ITEM_FOLLOWUP_KIT_BOX_2026_12_13.md");
assert.match(report, /general-storage item with no practical\/task link/);
assert.match(report, /Annexure-6/);
assert.match(report, /No task candidate ID/);

console.log("LabVerse Phase 4.1 KIT-002 storage-only follow-up: PASS");
console.log("Canonical item and source provenance preserved; task-link absence and no-mutation boundaries verified.");
