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
const path="data/catalogues/phase4_1_unlinked_item_followup_biology_adaptation_and_organs_visual_cards_2026_12_24.csv";
const rows=parseCsv(await read(path),path);
assert.equal(rows.length,10);
const expected=[
 ["NCERT-BIO-WM-SPEC-128","RBSE-XII-BIO-SP-Z03","VISUAL_AID_SUPPORT_ONLY_NOT_SPECIMEN","VA-45","VISUAL_CARD"],
 ["NCERT-BIO-WM-SPEC-128","RBSE-XII-BIO-SP-B02","EXISTING_CANDIDATE_SUBJECT_MISMATCH_NOT_SUPPORTED","VA-45","VISUAL_CARD"],
 ["NCERT-BIO-WM-SPEC-129","RBSE-XII-BIO-SP-B02","VISUAL_AID_SUPPORT_ONLY_NOT_SPECIMEN","VA-46","VISUAL_CARD"],
 ["NCERT-BIO-WM-SPEC-130","RBSE-XII-BIO-SP-Z03","VISUAL_AID_SUPPORT_ONLY_NOT_SPECIMEN","VA-47","VISUAL_CARD"],
 ["NCERT-BIO-WM-SPEC-130","RBSE-XII-BIO-SP-B03","EXISTING_CANDIDATE_SUBJECT_MISMATCH_NOT_SUPPORTED","VA-47","VISUAL_CARD"],
 ["NCERT-BIO-WM-SPEC-131","RBSE-XII-BIO-SP-B03","VISUAL_AID_SUPPORT_ONLY_NOT_SPECIMEN","VA-48","VISUAL_CARD"],
 ["NCERT-BIO-WM-SPEC-132","RBSE-XII-BIO-BN-05","VISUAL_AID_SUPPORT_ONLY_PLANT_SIDE_DETAIL_UNVERIFIED","VA-49a","VISUAL_CARD"],
 ["NCERT-BIO-WM-SPEC-132","RBSE-XII-BIO-ZN-03","VISUAL_AID_SUPPORT_ONLY_ANIMAL_SIDE_DETAIL_UNVERIFIED","VA-49b","VISUAL_CARD"],
 ["NCERT-BIO-WM-SPEC-133","RBSE-XII-BIO-BN-05","VISUAL_AID_SUPPORT_ONLY_PLANT_SIDE_DETAIL_UNVERIFIED","VA-50a","VISUAL_CARD"],
 ["NCERT-BIO-WM-SPEC-133","RBSE-XII-BIO-ZN-03","VISUAL_AID_SUPPORT_ONLY_ANIMAL_SIDE_DETAIL_UNVERIFIED","VA-50b","VISUAL_CARD"]
];
for(const [id,task,role,va,category] of expected){
 const rec=rows.find(x=>x.item_id===id&&x.target_rbse_task_id===task);
 assert.ok(rec,id+" -> "+task);
 assert.equal(rec.relationship_type,role);
 assert.match(rec.ncert_manual_evidence,new RegExp(va));
 assert.match(rec.uploaded_source_index_scope,/NOT_VISUALLY_CHECKED_THIS_PASS/);
 assert.match(rec.uploaded_source_index_scope,/9df41c69800ae3e8da8cac3fae265b8a6c4a4035e4deec16325c32b225309dcb/);
 const expectedTaskStatus=role==="EXISTING_CANDIDATE_SUBJECT_MISMATCH_NOT_SUPPORTED"?"EXISTING_CANDIDATE_SUBJECT_MISMATCH_NOT_SUPPORTED_FOR_THIS_TASK":role.includes("SIDE_DETAIL_UNVERIFIED")?"EXISTING_VISUAL_AID_CANDIDATE_NOT_PAIR_CONTENT_VERIFIED":"EXISTING_VISUAL_AID_CANDIDATE_NOT_SPECIMEN_IDENTITY_VERIFIED";
 assert.equal(rec.task_candidate_status,expectedTaskStatus);
 assert.equal(rec.promotion_status,"NOT_PROMOTED");
 assert.equal(rec.operational_task_link_changed,"FALSE");
 assert.equal(rec.inventory_or_stock_changed,"FALSE");
 assert.match(rec.source_identity_status,/NOT_BYTE_AUTHENTICATED/);
 assert.equal(rec.source_detail_visual_status,"NOT_VISUALLY_CHECKED_THIS_PASS");
 assert.match(rec.rights_status,/Do not copy NCERT/);
 assert.match(rec.safety_and_expert_status,/NO_PHYSICAL_STOCK_OR_SAFETY_APPROVAL_ESTABLISHED/);
}
const specs=parseCsv(await read("data/catalogues/ncert_biology_with_microscope_spec_items.csv"),"item catalogue");
for(const [id,no,printed,pdf,label] of [
 ["NCERT-BIO-WM-SPEC-128","128","143","148","Visual Card - Adaptation: Xeric (Animals)"],
 ["NCERT-BIO-WM-SPEC-129","129","144","149","Visual Card - Adaptation: Xeric (Plants)"],
 ["NCERT-BIO-WM-SPEC-130","130","145","150","Visual Card - Adaptation: Aquatic (Animals)"],
 ["NCERT-BIO-WM-SPEC-131","131","146","151","Visual Card - Adaptation: Hydrophytes (Plants)"],
 ["NCERT-BIO-WM-SPEC-132","132","147","152","Visual Card - Homologous Organs (Plants and animal)"],
 ["NCERT-BIO-WM-SPEC-133","133","149","154","Visual Card - Analogous Organs (Plants and animal)"]
]){
 const row=specs.find(x=>x.source_row_id===id);assert.ok(row,id);
 assert.equal(row.index_no,no);assert.equal(row.printed_manual_page,printed);assert.equal(row.pdf_page,pdf);
 assert.equal(row.source_item_label,label);assert.equal(row.labverse_category,"VISUAL_CARD");
 assert.equal(row.source_material,"NOT_VERIFIED");assert.equal(row.source_dimensions_technical_details,"NOT_VERIFIED");
 assert.equal(row.detail_visual_audit_status,"NOT_VISUALLY_CHECKED_THIS_PASS");
}
const queue=parseCsv(await read("data/catalogues/biology_with_microscope_detail_audit_queue_2026_11_10.csv"),"detail queue");
for(const [id,order,printed,pdf] of [
 ["NCERT-BIO-WM-SPEC-128","103","143","148"],
 ["NCERT-BIO-WM-SPEC-129","104","144","149"],
 ["NCERT-BIO-WM-SPEC-130","105","145","150"],
 ["NCERT-BIO-WM-SPEC-131","106","146","151"],
 ["NCERT-BIO-WM-SPEC-132","107","147","152"],
 ["NCERT-BIO-WM-SPEC-133","108","149","154"]
]){
 const row=queue.find(x=>x.source_id===id);assert.ok(row,id);
 assert.equal(row.queue_order,order);assert.equal(row.printed_manual_page,printed);assert.equal(row.indexed_detail_pdf_page,pdf);
 assert.equal(row.detail_visual_audit_status,"NOT_VISUALLY_CHECKED_THIS_PASS");
}
const tasks=[
 ["RBSE-XII-BIO-SP-B02",["NCERT-BIO-WM-SPEC-038","NCERT-BIO-WM-SPEC-058","NCERT-BIO-WM-SPEC-072","NCERT-BIO-WM-SPEC-128","NCERT-BIO-WM-SPEC-129"]],
 ["RBSE-XII-BIO-SP-B03",["NCERT-BIO-WM-SPEC-058","NCERT-BIO-WM-SPEC-072","NCERT-BIO-WM-SPEC-130","NCERT-BIO-WM-SPEC-131","NCERT-BIO-WM-SPEC-134","NCERT-BIO-WM-SPEC-137"]],
 ["RBSE-XII-BIO-SP-Z03",["NCERT-BIO-WM-SPEC-058","NCERT-BIO-WM-SPEC-091","NCERT-BIO-WM-SPEC-092","NCERT-BIO-WM-SPEC-094","NCERT-BIO-WM-SPEC-095","NCERT-BIO-WM-SPEC-096","NCERT-BIO-WM-SPEC-097","NCERT-BIO-WM-SPEC-098","NCERT-BIO-WM-SPEC-099","NCERT-BIO-WM-SPEC-100","NCERT-BIO-WM-SPEC-101","NCERT-BIO-WM-SPEC-102","NCERT-BIO-WM-SPEC-128","NCERT-BIO-WM-SPEC-130"]],
 ["RBSE-XII-BIO-BN-05",["NCERT-BIO-WM-SPEC-038","NCERT-BIO-WM-SPEC-058","NCERT-BIO-WM-SPEC-107","NCERT-BIO-WM-SPEC-132","NCERT-BIO-WM-SPEC-133"]],
 ["RBSE-XII-BIO-ZN-03",["NCERT-BIO-WM-SPEC-048","NCERT-BIO-WM-SPEC-091","NCERT-BIO-WM-SPEC-092","NCERT-BIO-WM-SPEC-094","NCERT-BIO-WM-SPEC-095","NCERT-BIO-WM-SPEC-096","NCERT-BIO-WM-SPEC-097","NCERT-BIO-WM-SPEC-098","NCERT-BIO-WM-SPEC-099","NCERT-BIO-WM-SPEC-100","NCERT-BIO-WM-SPEC-101","NCERT-BIO-WM-SPEC-102","NCERT-BIO-WM-SPEC-132","NCERT-BIO-WM-SPEC-133"]]
];
const cross=parseCsv(await read("data/catalogues/rbse_biology_practical_register_task_crosswalk_2026_11_30.csv"),"canonical crosswalk");
const trace=parseCsv(await read("data/catalogues/rbse_xii_biology_traceability.csv"),"XII traceability");
const inventory=JSON.parse(await read("dashboard/data/inventory.json"));
for(const [task,ids] of tasks){
 const c=cross.find(x=>x.canonical_task_id===task);assert.ok(c,task);
 assert.equal(c.candidate_item_count,String(ids.length),task);
 assert.deepEqual(c.candidate_source_item_ids.split(";"),ids,task+" canonical IDs/order changed");
 const t=trace.find(x=>x.rbse_task_id===task);assert.ok(t,task);
 assert.deepEqual(t.candidate_ncert_biology_source_item_ids.split(";"),ids,task+" trace IDs/order changed");
 const runtime=inventory.subjects.biology.tasks.find(x=>x.id===task);assert.ok(runtime,task);
 assert.deepEqual(runtime.sourceItemIds,ids,task+" runtime IDs/order changed");
}
assert.ok(rows.some(x=>x.item_id==="NCERT-BIO-WM-SPEC-128"&&x.target_rbse_task_id==="RBSE-XII-BIO-SP-B02"&&x.relationship_type==="EXISTING_CANDIDATE_SUBJECT_MISMATCH_NOT_SUPPORTED"));
assert.ok(rows.some(x=>x.item_id==="NCERT-BIO-WM-SPEC-130"&&x.target_rbse_task_id==="RBSE-XII-BIO-SP-B03"&&x.relationship_type==="EXISTING_CANDIDATE_SUBJECT_MISMATCH_NOT_SUPPORTED"));
console.log("Biology Adaptation and Organ-Comparison Visual Card role audit: PASS");
