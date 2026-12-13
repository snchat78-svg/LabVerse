import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
const root = new URL("../", import.meta.url);
async function csv(path) {
  const source = await readFile(new URL(path, root), "utf8");
  const records = []; let row = [], value = "", quoted = false;
  for (let i = 0; i < source.length; i++) {
    const ch = source[i];
    if (quoted) { if (ch === '"' && source[i + 1] === '"') { value += '"'; i++; } else if (ch === '"') quoted = false; else value += ch; }
    else if (ch === '"') quoted = true;
    else if (ch === ",") { row.push(value); value = ""; }
    else if (ch === "\n") { row.push(value.replace(/\r$/, "")); records.push(row); row = []; value = ""; }
    else if (ch !== "\r") value += ch;
  }
  if (quoted) throw new Error(path + ": unclosed quote");
  if (value.length || row.length) { row.push(value.replace(/\r$/, "")); records.push(row); }
  const header = records.shift();
  assert.ok(header && header.length);
  assert.equal(new Set(header).size, header.length);
  for (const r of records) assert.equal(r.length, header.length, path + ": CSV width mismatch");
  return records.filter(r => r.some(x => x.length)).map(r => Object.fromEntries(header.map((h,i) => [h,r[i] ?? ""])));
}
const ids = ["NCERT-BIO-WM-SPEC-006","NCERT-BIO-WM-SPEC-047","NCERT-BIO-WM-SPEC-060","NCERT-BIO-WM-SPEC-073","NCERT-BIO-WM-SPEC-164","NCERT-BIO-WM-SPEC-176"];
const split = s => (s || "").split(";").map(x => x.trim()).filter(Boolean);
const taskId = "RBSE-XII-BIO-BM-05";
const ledgerPath = "data/catalogues/rbse_xii_biology_botany_major_bm05_candidate_adjudication_2026_12_03.csv";
const [gaps,spec,index,queue,cross,ledger,stock,assets] = await Promise.all([
 csv("data/catalogues/biology_task_level_gap_register.csv"),
 csv("data/catalogues/ncert_biology_with_microscope_spec_items.csv"),
 csv("data/catalogues/ncert_biology_with_microscope_index_audit_2026_11_10.csv"),
 csv("data/catalogues/biology_with_microscope_detail_audit_queue_2026_11_10.csv"),
 csv("data/catalogues/rbse_biology_practical_register_task_crosswalk_2026_11_30.csv"),
 csv(ledgerPath),
 csv("data/catalogues/stockroom_item_level_audit_2026_11_23.csv"),
 csv("data/catalogues/asset_provenance_license_manifest_2026_11_29.csv")
]);
const inv = JSON.parse(await readFile(new URL("dashboard/data/inventory.json",root),"utf8"));
const task = inv.subjects.biology.tasks.find(x => x.id === taskId);
const gap = gaps.find(x => x.rbse_task_id === taskId);
const src = cross.filter(x => x.canonical_task_id === taskId);
assert.ok(task && gap);
assert.equal(spec.length,177); assert.equal(index.length,177); assert.equal(queue.length,150);
assert.equal(src.length,1);
const source = src[0];
assert.equal(source.source_register_subject_row_ordinal,"18");
assert.equal(source.rbse_source_pdf_page_range,"144–147");
assert.equal(source.rbse_source_file,"12_2027_copy.pdf");
assert.equal(source.rbse_source_sha256,"2249c6233817ba625460a97b1fab829d57d5ce6842a19bb12be80794c40e7e34");
assert.equal(source.rbse_source_bytes,"18279805");
assert.equal(source.rbse_source_official_byte_identity_status,"NOT_VERIFIED");
assert.equal(source.canonical_choice_group,"BOTANY_MAJOR_ANY_ONE");
assert.equal(source.relationship_type,"ONE_REGISTER_ROW_TO_ONE_CANONICAL_TASK");
assert.deepEqual(split(gap.candidate_source_item_ids),ids);
assert.deepEqual(split(source.candidate_source_item_ids),ids);
assert.deepEqual(task.sourceItemIds,ids);
assert.equal(ledger.length,10);
const candidates = ledger.filter(x => x.record_type === "CANDIDATE_DECISION");
const requirementGaps = ledger.filter(x => x.record_type === "REQUIREMENT_GAP");
assert.equal(candidates.length,6); assert.equal(requirementGaps.length,4);
assert.deepEqual(candidates.map(x => x.catalogue_candidate_item_id),ids);
const specMap = new Map(spec.map(x => [x.source_row_id,x]));
const indexMap = new Map(index.map(x => [x.source_id,x]));
const queueMap = new Map(queue.map(x => [x.source_id,x]));
const stockMap = new Map(stock.map(x => [x.record_id,x]));
const assetMap = new Map(assets.filter(x => x.collection === "inventory").map(x => [x.record_id,x]));
const classes = ["NO_VERIFIED_CATALOGUE_EQUIVALENT","NO_VERIFIED_CATALOGUE_EQUIVALENT","NO_VERIFIED_CATALOGUE_EQUIVALENT","POSSIBLE_ROLE_OR_VARIANT","POSSIBLE_ROLE_OR_VARIANT","POSSIBLE_ROLE_OR_VARIANT"];
for (let i=0;i<ids.length;i++) {
 const id=ids[i],r=candidates[i],item=specMap.get(id),ix=indexMap.get(id),st=stockMap.get(id),asset=assetMap.get(id);
 assert.ok(item && ix && st && asset,id+" evidence join missing");
 assert.equal(r.decision_class,classes[i]);
 assert.equal(r.catalogue_item_label,item.source_item_label);
 assert.equal(r.catalogue_index_no,item.index_no);
 assert.equal(r.printed_manual_page,item.printed_manual_page);
 assert.equal(r.specification_pdf_page,item.pdf_page);
 assert.equal(r.labverse_category,item.labverse_category);
 assert.equal(r.source_material,item.source_material);
 assert.equal(r.source_technical_details,item.source_dimensions_technical_details);
 assert.equal(r.source_quantity,item.source_quantity);
 assert.equal(r.catalogue_evidence_status,item.evidence_status);
 assert.equal(r.index_pdf_page,ix.index_pdf_page);
 assert.equal(r.index_audit_status,ix.index_audit_status);
 assert.equal(r.detail_pdf_page_checked,item.detail_pdf_page_checked);
 assert.equal(r.detail_visual_audit_status,item.detail_visual_audit_status);
 assert.equal(st.record_status,"USER_UPLOADED_CANDIDATE / NOT_BYTE_AUTHENTICATED");
 assert.equal(asset.asset_status,"NOT_CREATED");
 assert.equal(asset.physical_stock_status,"NOT_ESTABLISHED");
 assert.equal(asset.rights_review_status,"PENDING_RESOURCE_SPECIFIC_RIGHTS_REVIEW");
 assert.equal(r.exact_catalogue_item_ids,"");
 assert.equal(r.approval_status,"NOT_APPROVED");
 assert.equal(r.promotion_status,"NOT_PROMOTED");
 assert.equal(r.physical_stock_status,"NOT_ESTABLISHED");
 const pending = id === "NCERT-BIO-WM-SPEC-047" || id === "NCERT-BIO-WM-SPEC-164";
 assert.equal(Boolean(queueMap.get(id)),pending);
 if (pending) assert.equal(queueMap.get(id).detail_visual_audit_status,"NOT_VISUALLY_CHECKED_THIS_PASS");
}
assert.equal(candidates.filter(x => x.decision_class === "POSSIBLE_ROLE_OR_VARIANT").length,3);
assert.equal(candidates.filter(x => x.decision_class === "NO_VERIFIED_CATALOGUE_EQUIVALENT").length,3);
assert.equal(candidates.filter(x => x.detail_visual_audit_status === "VISUALLY_CHECKED_CURRENT_UPLOAD").length,4);
assert.equal(candidates.find(x => x.catalogue_candidate_item_id === "NCERT-BIO-WM-SPEC-164").catalogue_evidence_status,"INDEX_ONLY; individual slide page not inspected");
assert.deepEqual(requirementGaps.map(x => x.requirement_component),[
 "OVULE_EMBRYO_SAC_DETAIL_AND_SLIDE_IDENTITY","SPECIES_AND_DEVELOPMENTAL_STAGE_CONTENT",
 "SLIDE_PREPARATION_AND_OBSERVATION_METHOD","SOURCE_AUTHENTICATION_RIGHTS_AND_QUALIFIED_REVIEW"
]);
assert.ok(requirementGaps.every(x => !x.catalogue_candidate_item_id && !x.exact_catalogue_item_ids && x.approval_status === "NOT_APPROVED" && x.promotion_status === "NOT_PROMOTED"));
assert.equal(task.candidateAdjudicationCrosswalkPath,ledgerPath);
assert.equal(task.candidateAdjudicationStatus,"LABEL_LEVEL_ADJUDICATION_RECORDED; NOT_EXPERT_APPROVED; NOT_EXACT_PHYSICAL_MATCH");
assert.deepEqual(task.candidateAdjudicationCounts,{directSourceLabelCandidates:0,possibleRoleOrVariantCandidates:3,noVerifiedCatalogueEquivalentCandidates:3,requirementGapRecords:4});
assert.equal(String(task.practicalRegisterRowRefs[0].biologyRowOrdinal),"18");
console.log("BM-05 candidate adjudication PASS: 6 source IDs, 3 possible, 3 no-equivalent, 4 gaps; no exact item promotion.");
