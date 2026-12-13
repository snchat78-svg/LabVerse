import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const root = new URL("../", import.meta.url);
const read = async (path) => readFile(new URL(path, root), "utf8");
const id = "NCERT-PHY-KIT-105";
const [items, serial, labels, variants, historical, expTrace, physicsTrace, sixPack, ledger, report] = await Promise.all([
  read("data/catalogues/ncert_physics_kit_manual_items.csv"),
  read("data/catalogues/ncert_physics_item_serial_page_crosswalk_2026_11_25.csv"),
  read("data/catalogues/ncert_physics_catalogue_label_comparison_2026_11_25.csv"),
  read("data/catalogues/ncert_physics_item_image_variant_review_2026_11_26.csv"),
  read("data/catalogues/stockroom_unlinked_item_reconciliation_2026_12_08.csv"),
  read("data/catalogues/rbse_xii_physics_experiment_traceability.csv"),
  read("data/catalogues/rbse_xii_physics_traceability.csv"),
  read("data/catalogues/rbse_six_pack_task_index_traceability.csv"),
  read("data/catalogues/phase4_1_unlinked_item_followup_glass_dropper_2026_12_13.csv"),
  read("docs/PHASE_4_1_UNLINKED_ITEM_FOLLOWUP_GLASS_DROPPER_2026_12_13.md")
]);
const item = items.split(/\r?\n/).find(x => x.includes(id));
assert.ok(item);
assert.match(item, /"105","Glass dropper with rubber bulb","LIQUID_TRANSFER"/);
const source = serial.split(/\r?\n/).find(x => x.includes(id));
assert.ok(source);
assert.match(source, /"105","xxv"/);
assert.match(source, /"For transferring drops of chemicals\."/);
assert.ok(labels.split(/\r?\n/).some(x => x.includes(id) && x.includes("NORMALIZED_LABEL_MATCH")));
assert.ok(variants.split(/\r?\n/).some(x => x.includes(id) && x.includes("NOT_VISUALLY_CHECKED_THIS_PASS")));
for (const [name, text] of [["Class XII experiment traceability", expTrace], ["Class XII Physics traceability", physicsTrace], ["six-pack task index", sixPack]]) {
  assert.ok(!text.includes(id), id + " must not be promoted into " + name);
}
const rbseXii14 = expTrace.split(/\r?\n/).find(x => x.includes('"RBSE-XII-PHY-EXP-14"'));
const rbseXi14 = sixPack.split(/\r?\n/).find(x => x.includes('"RBSE-XI-PHY-EXP-14"'));
assert.ok(rbseXii14 && rbseXii14.includes("Glass-slab refractive index using travelling microscope"));
assert.ok(rbseXi14 && rbseXi14.includes("Cooling curve of a hot body"));
const oldRow = historical.split(/\r?\n/).find(x => x.includes(id));
assert.ok(oldRow);
assert.match(oldRow, /,"0",/);
assert.match(oldRow, /NO_EXISTING_TASK_CANDIDATE_REFERENCE_FOUND_IN_REVIEWED_LEDGERS/);
assert.match(ledger, /NCERT-PHY-KIT-105,105,Glass dropper with rubber bulb/);
assert.match(ledger, /NCERT Experiment 14 \(water refractive-index method\)/);
assert.match(ledger, /NO_TASK_CANDIDATE,NO_OPERATIONAL_TASK_LINK/);
assert.match(report, /not the NCERT water-lens method/);
assert.match(report, /matching the experiment number across curricula would be incorrect/);
console.log("LabVerse Phase 4.1 KIT-105 NCERT-only method evidence: PASS");
console.log("NCERT dropper use captured; distinct RBSE practicals not conflated; no task promotion verified.");
