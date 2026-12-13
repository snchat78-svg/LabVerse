import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const root = new URL("../", import.meta.url);
const read = async path => readFile(new URL(path, root), "utf8");
const id = "NCERT-MSCL-SPEC-018";
const taskPaths = [
  "data/catalogues/rbse_xi_chemistry_unit2_apparatus_item_candidates_2026_11_26.csv",
  "data/catalogues/rbse_xi_chemistry_unit3_apparatus_reagent_candidates_2026_11_26.csv",
  "data/catalogues/rbse_xi_chemistry_unit4_apparatus_reagent_candidates_2026_11_27.csv",
  "data/catalogues/rbse_xi_chemistry_unit5_apparatus_reagent_candidates_2026_11_27.csv",
  "data/catalogues/rbse_xi_chemistry_unit6_pra14_apparatus_reagent_candidates_2026_11_27.csv",
  "data/catalogues/rbse_xi_chemistry_unit7_pra18_ion_scope_crosswalk_2026_11_27.csv",
  "data/catalogues/rbse_xi_chemistry_unit7_pra19_material_inventory_crosswalk_2026_11_29.csv",
  "data/catalogues/rbse_xii_chemistry_traceability.csv",
  "data/catalogues/rbse_xi_chemistry_practical_traceability.csv"
];
const [spec, official, historic, ledger, report, ...tasks] = await Promise.all([
  read("data/catalogues/ncert_mscl_spec_items.csv"),
  read("data/catalogues/ncert_mscl_manual_apparatus_index.csv"),
  read("data/catalogues/stockroom_unlinked_item_reconciliation_2026_12_08.csv"),
  read("data/catalogues/phase4_1_unlinked_item_followup_micro_test_tube_brush_2026_12_13.csv"),
  read("docs/PHASE_4_1_UNLINKED_ITEM_FOLLOWUP_MICRO_TEST_TUBE_BRUSH_2026_12_13.md"),
  ...taskPaths.map(read)
]);
const uploadRow = spec.split(/\r?\n/).find(x => x.includes(id));
assert.ok(uploadRow);
assert.match(uploadRow, /"18","21","23","Micro Test Tube Brush","CLEANING"/);
assert.match(uploadRow, /100 mm/);
const officialRow = official.split(/\r?\n/).find(x => x.includes('"MSCL-MAN-APP-019"'));
assert.ok(officialRow);
assert.match(officialRow, /"19","Micro test-tube brush"/);
assert.match(officialRow, /For cleaning small test tubes/);
assert.match(officialRow, /"8","13166","978-93-5007-861-7"/);
const oldRow = historic.split(/\r?\n/).find(x => x.includes(id));
assert.ok(oldRow);
assert.match(oldRow, /,"0",/);
assert.match(oldRow, /NO_EXISTING_TASK_CANDIDATE_REFERENCE_FOUND_IN_REVIEWED_LEDGERS/);
for (let i = 0; i < taskPaths.length; i += 1) assert.ok(!tasks[i].includes(id), id + " must remain absent from " + taskPaths[i]);
assert.match(ledger, /NCERT-MSCL-SPEC-018,18,Micro Test Tube Brush/);
assert.match(ledger, /,19,8,"For cleaning small test tubes"/);
assert.match(ledger, /NO_TASK_CANDIDATE,NO_OPERATIONAL_TASK_LINK/);
assert.match(report, /serial, stated quantity and level of dimensional detail differ/);
console.log("LabVerse Phase 4.1 micro test-tube brush follow-up: PASS");
console.log("Official cleaning-tool analogue verified; upload/manual serial distinction and no-task-link boundary preserved.");
