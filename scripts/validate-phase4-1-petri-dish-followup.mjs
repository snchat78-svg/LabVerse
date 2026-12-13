import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const root = new URL("../", import.meta.url);
const read = async path => readFile(new URL(path, root), "utf8");
const itemId = "NCERT-MSCL-SPEC-019";
const taskPaths = [
  "data/catalogues/rbse_xi_chemistry_unit2_apparatus_item_candidates_2026_11_26.csv",
  "data/catalogues/rbse_xi_chemistry_unit3_apparatus_reagent_candidates_2026_11_26.csv",
  "data/catalogues/rbse_xi_chemistry_unit4_apparatus_reagent_candidates_2026_11_27.csv",
  "data/catalogues/rbse_xi_chemistry_unit5_apparatus_reagent_candidates_2026_11_27.csv",
  "data/catalogues/rbse_xi_chemistry_unit6_pra14_apparatus_reagent_candidates_2026_11_27.csv",
  "data/catalogues/rbse_xi_chemistry_unit7_pra18_ion_scope_crosswalk_2026_11_27.csv",
  "data/catalogues/rbse_xi_chemistry_unit7_pra19_material_inventory_crosswalk_2026_11_29.csv",
  "data/catalogues/rbse_xi_chemistry_practical_traceability.csv",
  "data/catalogues/rbse_xii_chemistry_traceability.csv"
];

const [upload, official, reconciliation, historic, followup, report, ...tasks] = await Promise.all([
  read("data/catalogues/ncert_mscl_spec_items.csv"),
  read("data/catalogues/ncert_mscl_manual_apparatus_index.csv"),
  read("data/catalogues/mscl_manual_to_2025_upload_item_reconciliation.csv"),
  read("data/catalogues/stockroom_unlinked_item_reconciliation_2026_12_08.csv"),
  read("data/catalogues/phase4_1_unlinked_item_followup_petri_dish_2026_12_13.csv"),
  read("docs/PHASE_4_1_UNLINKED_ITEM_FOLLOWUP_PETRI_DISH_2026_12_13.md"),
  ...taskPaths.map(read)
]);

const uploadedRow = upload.split(/\r?\n/).find(row => row.includes(itemId));
assert.ok(uploadedRow, "Uploaded Petri Dish record must remain present");
assert.match(uploadedRow, /"19","22","24","Petri Dish","GLASSWARE","Soda glass"/);
assert.match(uploadedRow, /100 mm; depth 25 mm/);
assert.match(uploadedRow, /"4","OCR_TEXT \+ VISUAL_CHECK"/);

const officialRow = official.split(/\r?\n/).find(row => row.includes('"MSCL-MAN-APP-020"'));
assert.ok(officialRow, "Official NCERT comparator must remain a separate source item");
assert.match(officialRow, /"20","Soda-glass Petri dish without cover"/);
assert.match(officialRow, /Diameter 10 cm/);
assert.match(officialRow, /"4 sets","8","13166","978-93-5007-861-7"/);

const reconciliationRow = reconciliation.split(/\r?\n/).find(row => row.includes('"MSCL-MAN-APP-020"'));
assert.ok(reconciliationRow);
assert.match(reconciliationRow, /NCERT-MSCL-SPEC-019/);
assert.match(reconciliationRow, /QUANTITY_WORDING_AMBIGUITY/);
assert.match(reconciliationRow, /NOT_BYTE_AUTHENTICATED; UPLOAD_COPY_ONLY/);

const historicalRow = historic.split(/\r?\n/).find(row => row.includes(itemId));
assert.ok(historicalRow, "Historical unlinked reconciliation row must remain present");
assert.match(historicalRow, /,"0",/);
assert.match(historicalRow, /NO_EXISTING_TASK_CANDIDATE_REFERENCE_FOUND_IN_REVIEWED_LEDGERS/);

for (let i = 0; i < taskPaths.length; i += 1) {
  assert.ok(!tasks[i].includes(itemId), itemId + " must remain absent from " + taskPaths[i]);
}

assert.match(followup, /NCERT-MSCL-SPEC-019,19,22,24,Petri Dish/);
assert.match(followup, /MSCL-MAN-APP-020,20,Soda-glass Petri dish without cover/);
assert.match(followup, /QUANTITY_UNIT_AMBIGUITY_AND_VARIANT_GAP/);
assert.match(followup, /NO_TASK_CANDIDATE_IN_REVIEWED_RBSE_LEDGERS/);
assert.match(report, /upload quantity 4 versus official manual wording “4 sets”/);
assert.match(report, /do not merge serial 19 and serial 20/);

console.log("LabVerse Phase 4.1 KIT-019 Petri Dish follow-up: PASS");
console.log("Official comparator, upload/manual distinction, quantity ambiguity and no-RBSE-task-link boundary verified.");
