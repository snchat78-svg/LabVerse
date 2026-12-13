import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const root = new URL("../", import.meta.url);
const read = async path => readFile(new URL(path, root), "utf8");
const id = "NCERT-MSCL-SPEC-030";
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

const [upload, uploadAudit, official, experiments, historic, followup, report, ...tasks] = await Promise.all([
  read("data/catalogues/ncert_mscl_spec_items.csv"),
  read("data/catalogues/mscl_detail_audit_2026_11_10.csv"),
  read("data/catalogues/ncert_mscl_manual_apparatus_index.csv"),
  read("data/catalogues/ncert_mscl_manual_experiment_index.csv"),
  read("data/catalogues/stockroom_unlinked_item_reconciliation_2026_12_08.csv"),
  read("data/catalogues/phase4_1_unlinked_item_followup_plastic_vials_2026_12_13.csv"),
  read("docs/PHASE_4_1_UNLINKED_ITEM_FOLLOWUP_PLASTIC_VIALS_2026_12_13.md"),
  ...taskPaths.map(read)
]);

const uploadRow = upload.split(/\r?\n/).find(x => x.includes(id));
assert.ok(uploadRow);
assert.match(uploadRow, /"30","36","38","Plastic Vials","SAMPLE_STORAGE","HDPE"/);
assert.match(uploadRow, /55 mm; diameter 15 mm; screw cap/);
assert.match(uploadRow, /1 packet of 20/);

const auditRow = uploadAudit.split(/\r?\n/).find(x => x.includes(id));
assert.ok(auditRow);
assert.match(auditRow, /USER_UPLOADED_UNAUTHENTICATED/);
assert.match(auditRow, /High-density polyethylene \(HDPE\)/);
assert.match(auditRow, /Five narrow vials with differently coloured screw caps/);

const officialRow = official.split(/\r?\n/).find(x => x.includes('"MSCL-MAN-APP-031"'));
assert.ok(officialRow);
assert.match(officialRow, /"31","PVC vials"/);
assert.match(officialRow, /5.5 cm x 1.5 cm/);
assert.match(officialRow, /"20","10","13166","978-93-5007-861-7"/);
assert.doesNotMatch(officialRow, /HDPE/);

assert.ok(!experiments.toLowerCase().includes("vial"), "NCERT experiment index must not be misrepresented as a task-specific vial use");

const historicalRow = historic.split(/\r?\n/).find(x => x.includes(id));
assert.ok(historicalRow);
assert.match(historicalRow, /,"0",/);
assert.match(historicalRow, /NO_EXISTING_TASK_CANDIDATE_REFERENCE_FOUND_IN_REVIEWED_LEDGERS/);

for (let i = 0; i < taskPaths.length; i += 1) {
  assert.ok(!tasks[i].includes(id), id + " must remain absent from " + taskPaths[i]);
}

assert.match(followup, /NCERT-MSCL-SPEC-030,30,36,38,Plastic Vials,HDPE/);
assert.match(followup, /MSCL-MAN-APP-031,31,PVC vials/);
assert.match(followup, /MATERIAL_MISMATCH_HDPE_UPLOAD_VS_PVC_OFFICIAL_COMPARATOR/);
assert.match(followup, /OFFICIAL_NCERT_STORAGE_COMPARATOR_ONLY_NO_RBSE_TASK_LINK/);
assert.match(report, /These polymers are not silently interchangeable/);
assert.match(report, /No solvent\/reagent compatibility/);

console.log("LabVerse Phase 4.1 KIT-030 Plastic Vials follow-up: PASS");
console.log("HDPE upload versus official PVC comparator, no-task-link boundary and storage compatibility limits verified.");
