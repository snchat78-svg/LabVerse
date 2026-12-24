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
const TASK="RBSE-XII-BIO-SP-Z01";
const ids=["NCERT-BIO-WM-SPEC-047","NCERT-BIO-WM-SPEC-073","NCERT-BIO-WM-SPEC-060","NCERT-BIO-WM-SPEC-123","NCERT-BIO-WM-SPEC-124","NCERT-BIO-WM-SPEC-176"];
const rows=parseCsv(await read("data/catalogues/phase4_1_unlinked_item_followup_biology_gametogenesis_visual_cards_2026_12_24.csv"),"gametogenesis visual-card ledger");
assert.equal(rows.length,2);
for(const [itemId,itemName,printed,pdf,queueOrder,va] of [
 ["NCERT-BIO-WM-SPEC-123","Visual Card - Spermatogenesis","138","143","98","VA-40"],
 ["NCERT-BIO-WM-SPEC-124","Visual Card - Oogenesis","139","144","99","VA-41"]
]){
 const rec=rows.find(x=>x.item_id===itemId);
 assert.ok(rec,itemId);
 assert.equal(rec.item_name,itemName);
 assert.equal(rec.target_rbse_task_id,TASK);
 assert.match(rec.rbse_source_scope,/2026–2027.*PDF page 146.*permanent slide of T\.S\. of testis\/ovary/i);
 assert.match(rec.rbse_source_scope,/2249c6233817ba625460a97b1fab829d57d5ce6842a19bb12be80794c40e7e34.*18,279,805 bytes/);
 assert.match(rec.ncert_manual_evidence,/Exercise 38.*visual cards VA-40.*VA-41/i);
 assert.match(rec.ncert_manual_evidence,new RegExp(va));
 assert.match(rec.uploaded_source_index_scope,new RegExp("printed manual page "+printed+".*indexed PDF page "+pdf));
 assert.match(rec.uploaded_source_index_scope,/NOT_VISUALLY_CHECKED_THIS_PASS/);
 assert.match(rec.uploaded_source_index_scope,/9df41c69800ae3e8da8cac3fae265b8a6c4a4035e4deec16325c32b225309dcb/);
 assert.equal(rec.relationship_type,"EXISTING_CANDIDATE_VISUAL_AID_ONLY_NOT_PERMANENT_SLIDE");
 assert.equal(rec.candidate_link_state_before,"EXISTING_UNVERIFIED_CANDIDATE_ID_ALREADY_PRESENT");
 assert.equal(rec.candidate_link_state_after,"EXISTING_UNVERIFIED_CANDIDATE_ID_RETAINED_UNCHANGED");
 assert.equal(rec.task_candidate_status,"EXISTING_UNVERIFIED_VISUAL_AID_CANDIDATE_NOT_PERMANENT_T_S_SLIDE");
 assert.equal(rec.promotion_status,"NOT_PROMOTED");
 assert.equal(rec.operational_task_link_changed,"FALSE");
 assert.equal(rec.inventory_or_stock_changed,"FALSE");
 assert.match(rec.source_identity_status,/NOT_BYTE_AUTHENTICATED/);
 assert.equal(rec.source_detail_visual_status,"NOT_VISUALLY_CHECKED_THIS_PASS");
 assert.match(rec.manual_item_identity_status,new RegExp("no uploaded "+itemId.replace("NCERT-BIO-WM-","")+"-to-"+va+" exact item-identity crosswalk"));
 assert.match(rec.rights_status,/Do not copy NCERT/);
 assert.match(rec.safety_and_expert_status,/NEEDS_QUALIFIED_BIOLOGY_SUBJECT_REVIEW/);
 assert.match(rec.pdf_visual_review_limit,/MSCL_copy\.pdf.*65-page PDF.*does not match.*9df41c69800ae3e8da8cac3fae265b8a6c4a4035e4deec16325c32b225309dcb/);
}
const spec=parseCsv(await read("data/catalogues/ncert_biology_with_microscope_spec_items.csv"),"catalogue");
for(const [id,indexNo,printed,pdf,name] of [
 ["NCERT-BIO-WM-SPEC-123","123","138","143","Visual Card - Spermatogenesis"],
 ["NCERT-BIO-WM-SPEC-124","124","139","144","Visual Card - Oogenesis"]
]){
 const row=spec.find(x=>x.source_row_id===id);assert.ok(row,id);
 assert.equal(row.index_no,indexNo);
 assert.equal(row.printed_manual_page,printed);
 assert.equal(row.pdf_page,pdf);
 assert.equal(row.source_item_label,name);
 assert.equal(row.labverse_category,"VISUAL_CARD");
 assert.equal(row.source_material,"NOT_VERIFIED");
 assert.equal(row.source_dimensions_technical_details,"NOT_VERIFIED");
 assert.equal(row.detail_visual_audit_status,"NOT_VISUALLY_CHECKED_THIS_PASS");
 assert.equal(row.detail_pdf_page_checked,"");
}
const queue=parseCsv(await read("data/catalogues/biology_with_microscope_detail_audit_queue_2026_11_10.csv"),"detail queue");
for(const [id,order,printed,pdf] of [
 ["NCERT-BIO-WM-SPEC-123","98","138","143"],
 ["NCERT-BIO-WM-SPEC-124","99","139","144"]
]){
 const row=queue.find(x=>x.source_id===id);assert.ok(row,id);
 assert.equal(row.queue_order,order);
 assert.equal(row.printed_manual_page,printed);
 assert.equal(row.indexed_detail_pdf_page,pdf);
 assert.equal(row.detail_visual_audit_status,"NOT_VISUALLY_CHECKED_THIS_PASS");
}
const cross=parseCsv(await read("data/catalogues/rbse_biology_practical_register_task_crosswalk_2026_11_30.csv"),"canonical crosswalk").filter(x=>x.canonical_task_id===TASK);
assert.equal(cross.length,1);
assert.equal(cross[0].candidate_item_count,"6");
assert.deepEqual(cross[0].candidate_source_item_ids.split(";"),ids);
assert.equal(cross[0].canonical_task_title,"Permanent T.S. slide of testis/ovary");
assert.equal(cross[0].rbse_source_file,"12_2027_copy.pdf");
assert.equal(cross[0].rbse_source_pdf_page_range,"145–147");
assert.equal(cross[0].rbse_source_official_byte_identity_status,"NOT_VERIFIED");
assert.equal(cross[0].rbse_source_page_image_review_status,"PAGE_IMAGE_REVIEWED_IN_THIS_RUN");
const trace=parseCsv(await read("data/catalogues/rbse_xii_biology_traceability.csv"),"XII traceability").find(x=>x.rbse_task_id===TASK);
assert.deepEqual(trace.candidate_ncert_biology_source_item_ids.split(";"),ids);
const inventory=JSON.parse(await read("dashboard/data/inventory.json"));
const task=inventory.subjects.biology.tasks.find(x=>x.id===TASK);
assert.ok(task);
assert.deepEqual(task.sourceItemIds,ids,"existing six SP-Z01 source IDs must remain unchanged");
assert.equal(task.title,"Permanent T.S. slide of testis/ovary");
assert.ok(!rows.some(x=>x.item_id==="NCERT-BIO-WM-SPEC-125"),"next item belongs to a separate queue audit");

console.log("Biology Gametogenesis Visual Card role audit: PASS");
