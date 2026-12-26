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
const TASK="RBSE-XI-BIO-SP-04";
const csvPath="data/catalogues/phase4_1_unlinked_item_followup_biology_muscle_blood_visual_cards_2026_12_24.csv";
const rows=parseCsv(await read(csvPath),csvPath);
assert.equal(rows.length,2);
for(const [id,label,printed,pdf,va,role] of [
 ["NCERT-BIO-WM-SPEC-126","Visual Card - Muscles","141","146","VA-43","EXISTING_CANDIDATE_VISUAL_REFERENCE_ONLY_NOT_TISSUE_SLIDE"],
 ["NCERT-BIO-WM-SPEC-127","Visual Card - Blood Cells","142","147","VA-44","EXISTING_CANDIDATE_VISUAL_REFERENCE_ONLY_NOT_BLOOD_SMEAR"]
]){
 const rec=rows.find(x=>x.item_id===id);assert.ok(rec,id);
 assert.equal(rec.item_name,label);
 assert.equal(rec.target_rbse_task_id,TASK);
 assert.match(rec.rbse_source_scope,/2026–2027.*pages 133–134.*temporary\/permanent slides/i);
 assert.match(rec.rbse_source_scope,/a1899f74bdf72303c0ada379c96b515f11ac3e61ba0d10c30f146b56e345a8c5.*23,343,499 bytes/);
 assert.match(rec.ncert_manual_evidence,new RegExp(va));
 assert.match(rec.class_xi_lab_manual_evidence,/Exercise 5/);
 assert.match(rec.uploaded_source_index_scope,new RegExp("printed manual page "+printed+".*indexed PDF page "+pdf));
 assert.match(rec.uploaded_source_index_scope,/NOT_VISUALLY_CHECKED_THIS_PASS/);
 assert.match(rec.uploaded_source_index_scope,/9df41c69800ae3e8da8cac3fae265b8a6c4a4035e4deec16325c32b225309dcb/);
 assert.equal(rec.relationship_type,role);
 assert.equal(rec.candidate_link_state_before,"EXISTING_UNVERIFIED_CANDIDATE_ID_ALREADY_PRESENT");
 assert.equal(rec.candidate_link_state_after,"EXISTING_UNVERIFIED_CANDIDATE_ID_RETAINED_UNCHANGED");
 assert.equal(rec.promotion_status,"NOT_PROMOTED");
 assert.equal(rec.operational_task_link_changed,"FALSE");
 assert.equal(rec.inventory_or_stock_changed,"FALSE");
 assert.match(rec.source_identity_status,/NOT_BYTE_AUTHENTICATED/);
 assert.equal(rec.source_detail_visual_status,"NOT_VISUALLY_CHECKED_THIS_PASS");
 assert.match(rec.manual_item_identity_status,new RegExp("no uploaded "+id.replace("NCERT-BIO-WM-","")+"-to-"+va+" exact item-identity crosswalk"));
 assert.match(rec.rights_status,/Do not copy NCERT/);
 assert.match(rec.safety_and_expert_status,/NEEDS_QUALIFIED_BIOLOGY_SUBJECT_REVIEW/);
 assert.match(rec.pdf_visual_review_limit,/MSCL_copy\.pdf.*65-page PDF.*does not match.*9df41c69800ae3e8da8cac3fae265b8a6c4a4035e4deec16325c32b225309dcb/);
}
const spec=parseCsv(await read("data/catalogues/ncert_biology_with_microscope_spec_items.csv"),"catalogue");
for(const [id,indexNo,printed,pdf,label] of [
 ["NCERT-BIO-WM-SPEC-126","126","141","146","Visual Card - Muscles"],
 ["NCERT-BIO-WM-SPEC-127","127","142","147","Visual Card - Blood Cells"]
]){
 const row=spec.find(x=>x.source_row_id===id);assert.ok(row,id);
 assert.equal(row.index_no,indexNo);assert.equal(row.printed_manual_page,printed);assert.equal(row.pdf_page,pdf);
 assert.equal(row.source_item_label,label);assert.equal(row.labverse_category,"VISUAL_CARD");
 assert.equal(row.source_material,"NOT_VERIFIED");assert.equal(row.source_dimensions_technical_details,"NOT_VERIFIED");
 assert.equal(row.detail_visual_audit_status,"NOT_VISUALLY_CHECKED_THIS_PASS");
}
const queue=parseCsv(await read("data/catalogues/biology_with_microscope_detail_audit_queue_2026_11_10.csv"),"detail queue");
for(const [id,order,printed,pdf] of [
 ["NCERT-BIO-WM-SPEC-126","101","141","146"],
 ["NCERT-BIO-WM-SPEC-127","102","142","147"]
]){
 const row=queue.find(x=>x.source_id===id);assert.ok(row,id);
 assert.equal(row.queue_order,order);assert.equal(row.printed_manual_page,printed);
 assert.equal(row.indexed_detail_pdf_page,pdf);assert.equal(row.detail_visual_audit_status,"NOT_VISUALLY_CHECKED_THIS_PASS");
}
const cross=parseCsv(await read("data/catalogues/rbse_biology_practical_register_task_crosswalk_2026_11_30.csv"),"canonical crosswalk").find(x=>x.canonical_task_id===TASK);
const expectedCross=["NCERT-BIO-WM-SPEC-073","NCERT-BIO-WM-SPEC-147","NCERT-BIO-WM-SPEC-148","NCERT-BIO-WM-SPEC-151","NCERT-BIO-WM-SPEC-152","NCERT-BIO-WM-SPEC-153","NCERT-BIO-WM-SPEC-154","NCERT-BIO-WM-SPEC-155","NCERT-BIO-WM-SPEC-126","NCERT-BIO-WM-SPEC-127","NCERT-BIO-WM-SPEC-176","NCERT-BIO-WM-SPEC-149","NCERT-BIO-WM-SPEC-150"];
const expectedTrace=[...expectedCross.slice(0,11),"NCERT-BIO-WM-SPEC-077","NCERT-BIO-WM-SPEC-149","NCERT-BIO-WM-SPEC-150"];
assert.ok(cross);assert.equal(cross.candidate_item_count,"13");assert.deepEqual(cross.candidate_source_item_ids.split(";"),expectedCross);
assert.equal(cross.canonical_task_title,"Identify plant and animal cell/tissue slides: palisade cells, guard cells, parenchyma, collenchyma, sclerenchyma, xylem, phloem, squamous epithelium, muscle fibres and mammalian blood smear");
const trace=parseCsv(await read("data/catalogues/rbse_xi_biology_traceability.csv"),"XI traceability").find(x=>x.rbse_task_id===TASK);
assert.ok(trace);assert.deepEqual(trace.candidate_ncert_biology_source_item_ids.split(";"),expectedTrace);
assert.match(trace.unresolved_gaps,/SPEC-077 is only an NCERT comparator/i);
const inventory=JSON.parse(await read("dashboard/data/inventory.json"));
const task=inventory.subjects.biology.tasks.find(x=>x.id===TASK);
assert.ok(task);assert.deepEqual(task.sourceItemIds,expectedCross);
assert.match(task.status,/DESIGN_ONLY.*MODEL_NOT_IMPLEMENTED.*TESTS_NOT_RUN/);
console.log("Biology Muscle and Blood-Cell Visual Card role audit: PASS");
