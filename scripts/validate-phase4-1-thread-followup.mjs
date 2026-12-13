import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const root = new URL("../", import.meta.url);
const read = async path => readFile(new URL(path, root), "utf8");
const id = "NCERT-MSCL-SPEC-044";
const activeTaskPaths = [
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
const [upload, official, method, audit, reconciliation, historical, followup, report, ...tasks] = await Promise.all([
  read("data/catalogues/ncert_mscl_spec_items.csv"),
  read("data/catalogues/ncert_mscl_manual_apparatus_index.csv"),
  read("data/catalogues/ncert_mscl_manual_experiment_index.csv"),
  read("data/catalogues/mscl_detail_audit_2026_11_10.csv"),
  read("data/catalogues/mscl_manual_to_2025_upload_item_reconciliation.csv"),
  read("data/catalogues/stockroom_unlinked_item_reconciliation_2026_12_08.csv"),
  read("data/catalogues/phase4_1_unlinked_item_followup_thread_2026_12_13.csv"),
  read("docs/PHASE_4_1_UNLINKED_ITEM_FOLLOWUP_THREAD_2026_12_13.md"),
  ...activeTaskPaths.map(read)
]);

const uploadRow = upload.split(/\r?\n/).find(x => x.includes(id));
assert.ok(uploadRow);
assert.match(uploadRow, /"44","51","53","Thread","CONSUMABLES"/);
assert.match(uploadRow, /White cotton thread, 1-ply/);
assert.match(uploadRow, /800 m/);
assert.match(uploadRow, /1 roll/);

const officialItem = official.split(/\r?\n/).find(x => x.includes('"MSCL-MAN-APP-045"'));
assert.ok(officialItem);
assert.match(officialItem, /"45","Small thread roll"/);
assert.match(officialItem, /"13","13166","978-93-5007-861-7"/);
assert.match(officialItem, /quantity is not proof of current supplied inventory/);

const methodRow = method.split(/\r?\n/).find(x => x.includes('"MSCL-EXP-8.2"'));
assert.ok(methodRow);
assert.match(methodRow, /Purify a prepared sol by dialysis/);
assert.match(methodRow, /ALL_RIGHTS_RESERVED; PARAPHRASED_INDEX_ONLY/);

const auditRow = audit.split(/\r?\n/).find(x => x.includes(id));
assert.ok(auditRow);
assert.match(auditRow, /USER_UPLOADED_UNAUTHENTICATED/);
assert.match(auditRow, /White cotton thread, 1-ply/);
assert.match(auditRow, /Length 800 m/);

const reconciliationRow = reconciliation.split(/\r?\n/).find(x => x.includes('"MSCL-MAN-APP-045"'));
assert.ok(reconciliationRow);
assert.match(reconciliationRow, /QUANTITY_NOT_STATED_IN_MANUAL/);
assert.match(reconciliationRow, /NOT_BYTE_AUTHENTICATED; UPLOAD_COPY_ONLY/);

const oldRow = historical.split(/\r?\n/).find(x => x.includes(id));
assert.ok(oldRow);
assert.match(oldRow, /,"0",/);
assert.match(oldRow, /NO_EXISTING_TASK_CANDIDATE_REFERENCE_FOUND_IN_REVIEWED_LEDGERS/);

for (let i = 0; i < activeTaskPaths.length; i += 1) {
  assert.ok(!tasks[i].includes(id), id + " must remain absent from " + activeTaskPaths[i]);
}
assert.match(followup, /NCERT-MSCL-SPEC-044,44,51,53,Thread/);
assert.match(followup, /white cotton thread, 1-ply/i);
assert.match(followup, /MSCL-MAN-APP-045,45,Small thread roll/);
assert.match(followup, /MSCL-EXP-8.2,Purify a prepared sol by dialysis/);
assert.match(followup, /EXPLICIT_HISTORICAL_MATCH_TO_DIALYSIS_TASK/);
assert.match(followup, /NOT_ESTABLISHED_FOR_CURRENT_2026_27/);
assert.match(report, /upload-derived specification records item 44 as white, one-ply cotton thread, length 800 m/);
assert.match(report, /does not establish that the uploaded 800 m cotton roll is the same product\/variant/);
assert.match(report, /no active 2026–27 task link is established or created/);

console.log("LabVerse Phase 4.1 KIT-044 Thread follow-up: PASS");
console.log("NCERT dialysis-method use and historical RBSE match captured; variant/quantity/current-task boundaries preserved.");
