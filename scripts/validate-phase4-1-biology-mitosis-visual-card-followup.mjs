#!/usr/bin/env node
import assert from "node:assert/strict";
import {readFile} from "node:fs/promises";
const root=new URL("../",import.meta.url);
const read=async path=>readFile(new URL(path,root),"utf8");
function parseCsv(source,label){
 const rows=[];let row=[],value="",quoted=false;
 for(let i=0;i<source.length;i+=1){
  const ch=source[i];
  if(quoted){if(ch==='"'&&source[i+1]==='"'){value+='"';i+=1;}else if(ch==='"')quoted=false;else value+=ch;}
  else if(ch==='"')quoted=true;
  else if(ch===","){row.push(value);value="";}
  else if(ch==="\n"){row.push(value.replace(/\r$/,""));rows.push(row);row=[];value="";}
  else if(ch!=="\r")value+=ch;
 }
 if(quoted)throw new Error(label+": unterminated quoted field");
 if(value.length||row.length){row.push(value.replace(/\r$/,""));rows.push(row);}
 const headers=rows.shift();assert.ok(headers?.length,label+": missing headers");
 assert.equal(new Set(headers).size,headers.length,label+": duplicate headers");
 for(const values of rows)assert.equal(values.length,headers.length,label+": column-count mismatch");
 return rows.filter(values=>values.some(value=>value.length)).map(values=>Object.fromEntries(headers.map((header,index)=>[header,values[index]??""])));
}
const ITEM="NCERT-BIO-WM-SPEC-121", TASK="RBSE-XI-BIO-SP-05";
const expectedIds=["NCERT-BIO-WM-SPEC-156","NCERT-BIO-WM-SPEC-157","NCERT-BIO-WM-SPEC-158","NCERT-BIO-WM-SPEC-159","NCERT-BIO-WM-SPEC-073","NCERT-BIO-WM-SPEC-176"];
const ledgerPath="data/catalogues/phase4_1_unlinked_item_followup_biology_mitosis_visual_card_2026_12_24.csv";
const ledger=parseCsv(await read(ledgerPath),ledgerPath);
assert.equal(ledger.length,1);
const rec=ledger[0];
assert.equal(rec.followup_id,"PH4.1-BIO-MITOSIS-CARD-01");
assert.equal(rec.item_id,ITEM);
assert.equal(rec.item_name,"Visual Card - Mitosis");
assert.equal(rec.target_rbse_task_id,TASK);
assert.match(rec.rbse_source_scope,/2026–2027.*permanent slides/i);
assert.match(rec.ncert_manual_evidence,/VA-38a.*VA-38b.*permanent slides.*Prophase.*Metaphase.*Anaphase.*Telophase/i);
assert.match(rec.uploaded_source_index_scope,/PDF p\.136.*printed p\.131/i);
assert.match(rec.uploaded_source_index_scope,/NOT_VISUALLY_CHECKED_THIS_PASS/);
assert.match(rec.uploaded_source_index_scope,/9df41c69800ae3e8da8cac3fae265b8a6c4a4035e4deec16325c32b225309dcb/);
assert.equal(rec.relationship_type,"MITOSIS_VISUAL_AID_SUPPORT_ONLY_NOT_PERMANENT_SLIDE");
assert.match(rec.supported_substep_scope,/teaching support only/i);
assert.match(rec.excluded_scope,/not.*permanent microscope slide/i);
assert.match(rec.excluded_scope,/must not replace SPEC-156\/157\/158\/159/i);
assert.equal(rec.task_candidate_status,"SUPPORTING_VISUAL_AID_ONLY_NOT_TASK_EQUIPMENT_CANDIDATE");
assert.equal(rec.promotion_status,"NOT_PROMOTED");
assert.equal(rec.operational_task_link_added,"FALSE");
assert.equal(rec.inventory_or_stock_changed,"FALSE");
assert.match(rec.source_identity_status,/NOT_BYTE_AUTHENTICATED/);
assert.equal(rec.source_detail_visual_status,"NOT_VISUALLY_CHECKED_THIS_PASS");
assert.match(rec.manual_item_identity_status,/no uploaded SPEC-121-to-VA-38 item-identity crosswalk/i);
assert.match(rec.rights_status,/Do not copy NCERT VA-38 card artwork/i);
assert.match(rec.safety_and_expert_status,/NEEDS_QUALIFIED_BIOLOGY_SUBJECT_REVIEW/);
assert.match(rec.pdf_visual_review_limit,/SPEC-121.*detail page was not inspected/i);
assert.match(rec.pdf_visual_review_limit,/MSCL_copy\.pdf.*65 PDF pages.*db08a381ed1d349dc6ee292c05610d74683cd65b1308223e8472cb4ca2fe5b9d.*does not match.*9df41c69800ae3e8da8cac3fae265b8a6c4a4035e4deec16325c32b225309dcb/i);

const spec=parseCsv(await read("data/catalogues/ncert_biology_with_microscope_spec_items.csv"),"source catalogue").filter(row=>row.source_row_id===ITEM);
assert.equal(spec.length,1);
assert.equal(spec[0].index_no,"121");
assert.equal(spec[0].pdf_page,"136");
assert.equal(spec[0].printed_manual_page,"131");
assert.equal(spec[0].source_item_label,"Visual Card - Mitosis");
assert.equal(spec[0].labverse_category,"VISUAL_CARD");
assert.equal(spec[0].source_material,"NOT_VERIFIED");
assert.equal(spec[0].source_dimensions_technical_details,"NOT_VERIFIED");
assert.equal(spec[0].index_pdf_page,"4");
assert.equal(spec[0].index_audit_status,"VISUALLY_CONFIRMED_IN_CURRENT_UPLOAD");
assert.equal(spec[0].index_audit_source_sha256,"9df41c69800ae3e8da8cac3fae265b8a6c4a4035e4deec16325c32b225309dcb");
assert.equal(spec[0].detail_pdf_page_checked,"");
assert.equal(spec[0].detail_visual_audit_status,"NOT_VISUALLY_CHECKED_THIS_PASS");
assert.equal(spec[0].detail_audit_source_sha256,"");

const xi=await read("data/catalogues/rbse_xi_biology_traceability.csv");
assert.equal(xi,await read("data/catalogues/rbse_xi_biology_traceability_consolidated.csv"),"XI consolidated mirror must remain byte-identical");
for(const [path,field] of [
 ["data/catalogues/rbse_xi_biology_traceability.csv","candidate_ncert_biology_source_item_ids"],
 ["data/catalogues/rbse_xi_biology_traceability_consolidated.csv","candidate_ncert_biology_source_item_ids"],
 ["data/catalogues/rbse_six_pack_task_index_traceability.csv","candidate_source_item_ids"]
]){
 const rows=parseCsv(await read(path),path),found=rows.filter(row=>row.rbse_task_id===TASK);
 assert.equal(found.length,1,path+": exactly one SP-05 row");
 assert.deepEqual(found[0][field].split(";"),expectedIds,path+": preserve all six existing SP-05 IDs and do not add a visual card as a slide");
 assert.equal(new Set(found[0][field].split(";")).size,expectedIds.length,path+": no duplicate source item ID");
 assert.equal(found[0].candidate_match_status,"CANDIDATE_MATCH_NOT_EXPERT_VERIFIED");
}
const cross=parseCsv(await read("data/catalogues/rbse_biology_practical_register_task_crosswalk_2026_11_30.csv"),"canonical crosswalk").filter(row=>row.canonical_task_id===TASK);
assert.equal(cross.length,1);
assert.equal(cross[0].candidate_item_count,"6");
assert.deepEqual(cross[0].candidate_source_item_ids.split(";"),expectedIds);
assert.equal(cross[0].candidate_item_link_status,"CANDIDATE_ONLY_NOT_EXACT_ITEM_MATCH_NOT_PHYSICAL_STOCK");
assert.match(cross[0].canonical_task_title,/mitosis slides/i);
assert.match(cross[0].rbse_source_title,/permanent slides/i);
assert.ok(!cross[0].candidate_source_item_ids.split(";").includes(ITEM));

const inventory=JSON.parse(await read("dashboard/data/inventory.json"));
const task=inventory.subjects.biology.tasks.find(row=>row.id===TASK);
assert.ok(task);
assert.deepEqual(task.sourceItemIds,expectedIds,"runtime SP-05 sourceItemIds must retain only the six existing IDs");
assert.match(task.title,/slides/i);
assert.match(task.status,/DESIGN_ONLY.*MODEL_NOT_IMPLEMENTED.*TESTS_NOT_RUN/);

console.log("Biology Mitosis Visual Card follow-up: PASS");
