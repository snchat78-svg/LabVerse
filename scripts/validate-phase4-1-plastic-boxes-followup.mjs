import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const root = new URL("../", import.meta.url);
const read = async path => readFile(new URL(path, root), "utf8");
const id = "NCERT-MSCL-SPEC-049";

const [upload, officialIndex, detailAudit, oldCrosswalk, historical, followup, report] = await Promise.all([
  read("data/catalogues/ncert_mscl_spec_items.csv"),
  read("data/catalogues/ncert_mscl_manual_apparatus_index.csv"),
  read("data/catalogues/mscl_detail_audit_2026_11_10.csv"),
  read("data/catalogues/mscl_manual_to_2025_upload_item_reconciliation.csv"),
  read("data/catalogues/stockroom_unlinked_item_reconciliation_2026_12_08.csv"),
  read("data/catalogues/phase4_1_unlinked_item_followup_plastic_boxes_2026_12_13.csv"),
  read("docs/PHASE_4_1_UNLINKED_ITEM_FOLLOWUP_PLASTIC_BOXES_2026_12_13.md")
]);

const uploadRow = upload.split(/\r?\n/).find(x => x.includes(id));
assert.ok(uploadRow);
assert.match(uploadRow, /"49","57","59","Plastic Boxes","STORAGE"/);
assert.match(uploadRow, /Box i: 225 x 125 x 85 mm; box ii: 235 x 150 x 80 mm/);
assert.match(uploadRow, /"1 each"/);

const officialRow = officialIndex.split(/\r?\n/).find(x => x.includes('"MSCL-MAN-APP-050"'));
assert.ok(officialRow);
assert.match(officialRow, /"50","Plastic storage boxes"/);
assert.match(officialRow, /225 x 125 x 85 mm and 235 x 150 x 75 mm/);
assert.match(officialRow, /"13","13166","978-93-5007-861-7"/);

const auditRow = detailAudit.split(/\r?\n/).find(x => x.includes(id));
assert.ok(auditRow);
assert.match(auditRow, /USER_UPLOADED_UNAUTHENTICATED/);
assert.match(auditRow, /235 × 150 × 80 mm/);
assert.match(auditRow, /Storage only; no compatibility inferred from generic plastic/);

const oldCrosswalkRow = oldCrosswalk.split(/\r?\n/).find(x => x.includes('"MSCL-MAN-APP-050"'));
assert.ok(oldCrosswalkRow);
assert.match(oldCrosswalkRow, /DIMENSION_VARIANCE/);
assert.match(oldCrosswalkRow, /235 x150 x75 mm/);
assert.match(oldCrosswalkRow, /NOT_BYTE_AUTHENTICATED; UPLOAD_COPY_ONLY/);

const historicalRow = historical.split(/\r?\n/).find(x => x.includes(id));
assert.ok(historicalRow);
assert.match(historicalRow, /,"0",/);
assert.match(historicalRow, /NO_EXISTING_TASK_CANDIDATE_REFERENCE_FOUND_IN_REVIEWED_LEDGERS/);

assert.match(followup, /NCERT-MSCL-SPEC-049,49,57,59,Plastic Boxes/);
assert.match(followup, /MSCL-MAN-APP-050,50,Plastic storage boxes/);
assert.match(followup, /235 x 150 x 75 mm/);
assert.match(followup, /235 x 150 x 80 mm/);
assert.match(followup, /To pack glass items/);
assert.match(followup, /REPOSITORY_INDEX_SAYS_75MM_BUT_OFFICIAL_ITEM_TABLE_AND_UPLOAD_SAY_80MM/);
assert.match(report, /5 mm depth discrepancy/);
assert.match(report, /protective storage\/packing of glass items/);
assert.match(report, /Do not infer plastic polymer, chemical resistance, liquid-tightness, reagent compatibility/);

console.log("LabVerse Phase 4.1 KIT-049 Plastic Boxes follow-up: PASS");
console.log("Storage-only disposition and 75 mm versus 80 mm source conflict preserved without task promotion.");
