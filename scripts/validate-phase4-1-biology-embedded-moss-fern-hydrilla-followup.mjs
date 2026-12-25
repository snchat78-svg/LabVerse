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
const rows=parseCsv(await read("data/catalogues/phase4_1_unlinked_item_followup_biology_embedded_moss_fern_hydrilla_2026_12_24.csv"),"embedded plant ledger");
assert.equal(rows.length,3);
for(const [id,name,task,printed,pdf,role] of [
 ["NCERT-BIO-WM-SPEC-135","Embedded Specimen - Funaria","RBSE-XI-BIO-SP-02","152","157","EXISTING_MOSS_GROUP_SPECIMEN_CANDIDATE_LABEL_LEVEL_ONLY"],
 ["NCERT-BIO-WM-SPEC-136","Embedded Specimen - Dryopteris","RBSE-XI-BIO-SP-02","153","158","EXISTING_FERN_GROUP_SPECIMEN_CANDIDATE_LABEL_LEVEL_ONLY"],
 ["NCERT-BIO-WM-SPEC-137","Embedded Specimen - Hydrilla","RBSE-XII-BIO-SP-B03","154","159","EXISTING_HYDRILLA_SPECIMEN_CANDIDATE_LABEL_LEVEL_ONLY"]
]){
 const rec=rows.find(x=>x.item_id===id);assert.ok(rec,id);
 assert.equal(rec.item_name,name);assert.equal(rec.target_rbse_task_id,task);
 assert.equal(rec.relationship_type,role);
 assert.match(rec.uploaded_source_index_scope,new RegExp("printed manual page "+printed+".*indexed PDF page "+pdf));
 assert.match(rec.uploaded_source_index_scope,/NOT_VISUALLY_CHECKED_THIS_PASS/);
 assert.match(rec.uploaded_source_index_scope,/9df41c69800ae3e8da8cac3fae265b8a6c4a4035e4deec16325c32b225309dcb/);
 assert.equal(rec.promotion_status,"NOT_PROMOTED");
 assert.equal(rec.operational_task_link_changed,"FALSE");
 assert.equal(rec.inventory_or_stock_changed,"FALSE");
 assert.match(rec.source_identity_status,/NOT_BYTE_AUTHENTICATED/);
 assert.equal(rec.source_detail_visual_status,"NOT_VISUALLY_CHECKED_THIS_PASS");
 assert.match(rec.rights_status,/Do not copy NCERT/);
 assert.match(rec.safety_and_expert_status,/NO_PHYSICAL_STOCK_OR_SAFETY_APPROVAL_ESTABLISHED/);
}
const spec=parseCsv(await read("data/catalogues/ncert_biology_with_microscope_spec_items.csv"),"source catalogue");
for(const [id,no,printed,pdf,name] of [
 ["NCERT-BIO-WM-SPEC-135","135","152","157","Embedded Specimen - Funaria"],
 ["NCERT-BIO-WM-SPEC-136","136","153","158","Embedded Specimen - Dryopteris"],
 ["NCERT-BIO-WM-SPEC-137","137","154","159","Embedded Specimen - Hydrilla"]
]){
 const row=spec.find(x=>x.source_row_id===id);assert.ok(row,id);
 assert.equal(row.index_no,no);assert.equal(row.printed_manual_page,printed);assert.equal(row.pdf_page,pdf);
 assert.equal(row.source_item_label,name);assert.equal(row.labverse_category,"EMBEDDED_SPECIMEN");
 assert.equal(row.source_material,"NOT_VERIFIED");assert.equal(row.source_dimensions_technical_details,"NOT_VERIFIED");
 assert.equal(row.detail_visual_audit_status,"NOT_VISUALLY_CHECKED_THIS_PASS");
}
const queue=parseCsv(await read("data/catalogues/biology_with_microscope_detail_audit_queue_2026_11_10.csv"),"detail queue");
for(const [id,order,printed,pdf] of [
 ["NCERT-BIO-WM-SPEC-135","110","152","157"],
 ["NCERT-BIO-WM-SPEC-136","111","153","158"],
 ["NCERT-BIO-WM-SPEC-137","112","154","159"]
]){
 const row=queue.find(x=>x.source_id===id);assert.ok(row,id);
 assert.equal(row.queue_order,order);assert.equal(row.printed_manual_page,printed);assert.equal(row.indexed_detail_pdf_page,pdf);
 assert.equal(row.detail_visual_audit_status,"NOT_VISUALLY_CHECKED_THIS_PASS");
}
const cross=parseCsv(await read("data/catalogues/rbse_biology_practical_register_task_crosswalk_2026_11_30.csv"),"crosswalk");
const xiIds=["NCERT-BIO-WM-SPEC-103","NCERT-BIO-WM-SPEC-104","NCERT-BIO-WM-SPEC-105","NCERT-BIO-WM-SPEC-106","NCERT-BIO-WM-SPEC-107","NCERT-BIO-WM-SPEC-108","NCERT-BIO-WM-SPEC-109","NCERT-BIO-WM-SPEC-110","NCERT-BIO-WM-SPEC-111","NCERT-BIO-WM-SPEC-112","NCERT-BIO-WM-SPEC-135","NCERT-BIO-WM-SPEC-136","NCERT-BIO-WM-SPEC-142","NCERT-BIO-WM-SPEC-143","NCERT-BIO-WM-SPEC-144","NCERT-BIO-WM-SPEC-145"];
const b03Ids=["NCERT-BIO-WM-SPEC-058","NCERT-BIO-WM-SPEC-072","NCERT-BIO-WM-SPEC-130","NCERT-BIO-WM-SPEC-131","NCERT-BIO-WM-SPEC-134","NCERT-BIO-WM-SPEC-137"];
const xi=cross.find(x=>x.canonical_task_id==="RBSE-XI-BIO-SP-02");assert.ok(xi);
assert.equal(xi.candidate_item_count,"16");assert.deepEqual(xi.candidate_source_item_ids.split(";"),xiIds);
const b03=cross.find(x=>x.canonical_task_id==="RBSE-XII-BIO-SP-B03");assert.ok(b03);
assert.equal(b03.candidate_item_count,"6");assert.deepEqual(b03.candidate_source_item_ids.split(";"),b03Ids);
const trace=parseCsv(await read("data/catalogues/rbse_xi_biology_traceability.csv"),"XI trace");
const xiTrace=trace.find(x=>x.rbse_task_id==="RBSE-XI-BIO-SP-02");assert.ok(xiTrace);
assert.deepEqual(xiTrace.candidate_ncert_biology_source_item_ids.split(";"),[...xiIds,"NCERT-BIO-WM-SPEC-139","NCERT-BIO-WM-SPEC-140","NCERT-BIO-WM-SPEC-138","NCERT-BIO-WM-SPEC-141"]);
const traceXii=parseCsv(await read("data/catalogues/rbse_xii_biology_traceability.csv"),"XII trace");
const b03Trace=traceXii.find(x=>x.rbse_task_id==="RBSE-XII-BIO-SP-B03");assert.ok(b03Trace);
assert.deepEqual(b03Trace.candidate_ncert_biology_source_item_ids.split(";"),b03Ids);
const inventory=JSON.parse(await read("dashboard/data/inventory.json"));
assert.deepEqual(inventory.subjects.biology.tasks.find(x=>x.id==="RBSE-XI-BIO-SP-02").sourceItemIds,xiIds);
assert.deepEqual(inventory.subjects.biology.tasks.find(x=>x.id==="RBSE-XII-BIO-SP-B03").sourceItemIds,b03Ids);
console.log("Biology embedded Funaria/Dryopteris/Hydrilla role audit: PASS");
