import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const root = new URL("../", import.meta.url);
const read = async path => readFile(new URL(path, root), "utf8");
const id = "NCERT-MSCL-SPEC-041";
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

const [upload, manualItems, manualExperiments, detailAudit, oldCrosswalk, historical, followup, report, ...taskLedgers] = await Promise.all([
  read("data/catalogues/ncert_mscl_spec_items.csv"),
  read("data/catalogues/ncert_mscl_manual_apparatus_index.csv"),
  read("data/catalogues/ncert_mscl_manual_experiment_index.csv"),
  read("data/catalogues/mscl_detail_audit_2026_11_10.csv"),
  read("data/catalogues/mscl_manual_to_2025_upload_item_reconciliation.csv"),
  read("data/catalogues/stockroom_unlinked_item_reconciliation_2026_12_08.csv"),
  read("data/catalogues/phase4_1_unlinked_item_followup_parchment_paper_2026_12_13.csv"),
  read("docs/PHASE_4_1_UNLINKED_ITEM_FOLLOWUP_PARCHMENT_PAPER_2026_12_13.md"),
  ...activeTaskPaths.map(read)
]);

const uploadRow = upload.split(/\r?\n/).find(row => row.includes(id));
assert.ok(uploadRow);
assert.match(uploadRow, /"41","48","50","Parchment Paper","CONSUMABLES","Parchment paper"/);
assert.match(uploadRow, /90 x 145 mm/);
assert.match(uploadRow, /1 book-form packet of 100 leaves/);

const officialItem = manualItems.split(/\r?\n/).find(row => row.includes('"MSCL-MAN-APP-041"'));
assert.ok(officialItem);
assert.match(officialItem, /"41","Parchment \/ cellophane paper"/);
assert.match(officialItem, /9 cm x 14\.5 cm/);
assert.match(officialItem, /100 leaves packet/);
assert.match(officialItem, /"12","13166","978-93-5007-861-7"/);
assert.match(officialItem, /MANUAL_ONLY_NOT_CURRENT_PROCUREMENT_PROOF/);

const method = manualExperiments.split(/\r?\n/).find(row => row.includes('"MSCL-EXP-8.2"'));
assert.ok(method);
assert.match(method, /Purify a prepared sol by dialysis/);
assert.match(method, /106/);
assert.match(method, /ALL RIGHTS RESERVED; PARAPHRASED_INDEX_ONLY/);

const audit = detailAudit.split(/\r?\n/).find(row => row.includes(id));
assert.ok(audit);
assert.match(audit, /USER_UPLOADED_UNAUTHENTICATED/);
assert.match(audit, /90 × 145 mm/);
assert.match(audit, /osmosis/);

const reconciliation = oldCrosswalk.split(/\r?\n/).find(row => row.includes('"MSCL-MAN-APP-041"'));
assert.ok(reconciliation);
assert.match(reconciliation, /QUANTITY|MATCH/);
assert.match(reconciliation, /NOT_BYTE_AUTHENTICATED; UPLOAD_COPY_ONLY/);

const oldUnlinked = historical.split(/\r?\n/).find(row => row.includes(id));
assert.ok(oldUnlinked);
assert.match(oldUnlinked, /,"0",/);
assert.match(oldUnlinked, /NO_EXISTING_TASK_CANDIDATE_REFERENCE_FOUND_IN_REVIEWED_LEDGERS/);

for (let i = 0; i < activeTaskPaths.length; i += 1) {
  assert.ok(!taskLedgers[i].includes(id), id + " must not be promoted into " + activeTaskPaths[i]);
}

assert.match(followup, /NCERT-MSCL-SPEC-041,41,48,50,Parchment Paper/);
assert.match(followup, /MSCL-EXP-8.2,Purify a prepared sol by dialysis/);
assert.match(followup, /145 cm x 90 cm/);
assert.match(followup, /EXPLICIT_HISTORICAL_MATCH_TO_DIALYSIS_TASK/);
assert.match(followup, /NOT_ESTABLISHED_FOR_CURRENT_2026_27/);
assert.match(followup, /SOURCE_SUPPORTED_HISTORICAL_METHOD_ANALOGUE_ONLY_NOT_PROMOTED/);

assert.match(report, /The method dimension is ten times larger/);
assert.match(report, /historical syllabus-method match/);
assert.match(report, /not byte-authenticated against the official RBSE-hosted/);
assert.match(report, /do not create a fabricated task ID/);

console.log("LabVerse Phase 4.1 KIT-041 Parchment Paper follow-up: PASS");
console.log("NCERT dialysis method and historical RBSE match retained; dimension discrepancy and current-syllabus boundary guarded.");
