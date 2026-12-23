#!/usr/bin/env node
import assert from "node:assert/strict";
import {readFile} from "node:fs/promises";
const root=new URL("../",import.meta.url);
const read=async p=>readFile(new URL(p,root),"utf8");
function parseCsv(source,label){
 const rows=[];let row=[],value="",quoted=false;
 for(let i=0;i<source.length;i+=1){
  const ch=source[i];
  if(quoted){if(ch==='"'&&source[i+1]==='"'){value+='"';i+=1;}else if(ch==='"')quoted=false;else value+=ch;}
  else if(ch==='"')quoted=true;else if(ch===","){row.push(value);value="";}
  else if(ch==="\n"){row.push(value.replace(/\r$/,""));rows.push(row);row=[];value="";}
  else if(ch!=="\r")value+=ch;
 }
 if(quoted)throw new Error(label+": unterminated quoted field");
 if(value.length||row.length){row.push(value);rows.push(row);}
 const headers=rows.shift();assert.ok(headers?.length,label+": missing header");
 assert.equal(new Set(headers).size,headers.length,label+": duplicate header");
 for(const record of rows)assert.equal(record.length,headers.length,label+": row width mismatch");
 return rows.filter(r=>r.some(v=>v.length)).map(r=>Object.fromEntries(headers.map((h,i)=>[h,r[i]??""])));
}
const ITEM="NCERT-BIO-WM-SPEC-033";
const ledgerPath="data/catalogues/phase4_1_unlinked_item_followup_biology_test_tube_holder_2026_12_23.csv";
const ledger=parseCsv(await read(ledgerPath),ledgerPath);
const expected={
 "RBSE-XI-BIO-ZM-01":{title:"Study effect of salivary amylase on starch",prior:"NCERT-BIO-WM-SPEC-003;NCERT-BIO-WM-SPEC-009;NCERT-BIO-WM-SPEC-014;NCERT-BIO-WM-SPEC-057;NCERT-BIO-WM-SPEC-065;NCERT-BIO-WM-SPEC-078"},
 "RBSE-XI-BIO-ZM-02":{title:"Test urine for urea and bile salts",prior:"NCERT-BIO-WM-SPEC-003;NCERT-BIO-WM-SPEC-009;NCERT-BIO-WM-SPEC-014;NCERT-BIO-WM-SPEC-057;NCERT-BIO-WM-SPEC-078"},
 "RBSE-XI-BIO-ZN-01":{title:"Test suitable plant/animal materials for sugar, starch, protein and fats",prior:"NCERT-BIO-WM-SPEC-003;NCERT-BIO-WM-SPEC-009;NCERT-BIO-WM-SPEC-014;NCERT-BIO-WM-SPEC-057;NCERT-BIO-WM-SPEC-078"},
 "RBSE-XI-BIO-ZN-02":{title:"Test urine for sugar and albumin",prior:"NCERT-BIO-WM-SPEC-009;NCERT-BIO-WM-SPEC-014;NCERT-BIO-WM-SPEC-057;NCERT-BIO-WM-SPEC-078"}
};
assert.equal(ledger.length,4,"exactly four task-scoped rows");
assert.deepEqual(ledger.map(r=>r.target_rbse_task_id),Object.keys(expected),"canonical task order");
for(const row of ledger){
 assert.equal(row.target_rbse_task_title,expected[row.target_rbse_task_id].title);
 assert.equal(row.item_id,ITEM);assert.equal(row.item_name,"Test Tube Holder");assert.equal(row.raw_category,"TOOLS");
 assert.match(row.source_identity_status,/OCR_TEXT/);
 assert.match(row.task_relation_status,/CANDIDATE_ONLY/);assert.match(row.task_relation_status,/NOT_RBSE_METHOD_APPROVAL/);
 assert.ok(row.supported_substep_scope.length>20);assert.ok(row.excluded_scope.length>20);
 assert.match(row.catalogue_detail_identity_gap,/not authenticated|not confirmed|unverified/i);
 assert.equal(row.promotion_status,"NOT_PROMOTED");assert.equal(row.operational_task_link_added,"FALSE");assert.equal(row.catalogue_mutated,"FALSE");
 assert.match(row.rights_status,/ALL RIGHTS RESERVED/);assert.match(row.qualified_review_status,/NEEDS_BIOLOGY_SUBJECT_EXPERT/);
}
const xi=parseCsv(await read("data/catalogues/rbse_xi_biology_traceability.csv"),"XI traceability");
const xiCon=parseCsv(await read("data/catalogues/rbse_xi_biology_traceability_consolidated.csv"),"XI consolidated traceability");
const six=parseCsv(await read("data/catalogues/rbse_six_pack_task_index_traceability.csv"),"six-pack task index");
for(const [id,task] of Object.entries(expected)){
 for(const [rows,field,label] of [[xi,"candidate_ncert_biology_source_item_ids","XI traceability"],[xiCon,"candidate_ncert_biology_source_item_ids","XI consolidated"],[six,"candidate_source_item_ids","six-pack"]]){
  const found=rows.filter(r=>r.rbse_task_id===id);assert.equal(found.length,1,label+": target task unique");
  assert.equal(found[0][field],task.prior+";"+ITEM,label+": prior IDs preserved; one ID appended");
  assert.equal(found[0].candidate_match_status,"CANDIDATE_MATCH_NOT_EXPERT_VERIFIED");
  assert.match(found[0].implementation_status,/DESIGN_ONLY/);assert.match(found[0].expert_review_status,/NEEDS_BIOLOGY_SUBJECT_EXPERT_REVIEW/);
 }
}
const xiText=await read("data/catalogues/rbse_xi_biology_traceability.csv");
assert.equal(xiText,await read("data/catalogues/rbse_xi_biology_traceability_consolidated.csv"),"consolidated XI mirror synchronized");
const inventory=JSON.parse(await read("dashboard/data/inventory.json"));
const itemRows=inventory.subjects.biology.inventory.filter(x=>x.id===ITEM);assert.equal(itemRows.length,1);
assert.deepEqual(itemRows[0],{id:ITEM,name:"Test Tube Holder",category:"TOOLS",detail:"Wooden handle; remaining parts stainless steel · Overall length 200 mm; handle 80 mm; holds test tubes up to 25 mm diameter",quantity:"2",source:"User-uploaded Biology kit with-microscope specification candidate",evidence:"OCR_TEXT",status:"USER_UPLOADED_CANDIDATE / NOT_BYTE_AUTHENTICATED",safety:"",type:"apparatus"},"inventory record unchanged");
for(const subject of Object.values(inventory.subjects))for(const task of subject.tasks??[])assert.ok(!(task.sourceItemIds??[]).includes(ITEM),"no operational sourceItemId");
const audit=parseCsv(await read("data/catalogues/stockroom_item_level_audit_2026_11_23.csv"),"stockroom audit").filter(r=>r.record_id===ITEM);
assert.equal(audit.length,1);assert.equal(audit[0].linked_task_ids,"");assert.equal(audit[0].record_evidence_status,"OCR_TEXT");
const old=parseCsv(await read("data/catalogues/unlinked_inventory_reconciliation_2026_12_08.csv"),"historic unlinked snapshot").find(r=>r.item_id===ITEM);
assert.ok(old);assert.equal(old.reconciliation_status,"NO_TASK_CANDIDATE_FOUND_WITHIN_REVIEWED_SCOPE");assert.equal(old.catalogue_mutated,"FALSE");assert.equal(old.task_link_added,"FALSE");
const cross=parseCsv(await read("data/catalogues/rbse_biology_practical_register_task_crosswalk_2026_11_30.csv"),"canonical RBSE crosswalk");
for(const id of Object.keys(expected)){const r=cross.filter(x=>x.canonical_task_id===id);assert.equal(r.length,1);assert.ok(!String(r[0].candidate_source_item_ids??"").split(";").includes(ITEM));assert.equal(r[0].exact_catalogue_item_ids,"");assert.equal(r[0].exact_item_link_status,"NOT_ESTABLISHED_AUTHENTICATION_AND_ITEM_MATCH_REVIEW_OPEN");}
const report=await read("docs/PHASE_4_1_UNLINKED_ITEM_FOLLOWUP_BIOLOGY_TEST_TUBE_HOLDER_2026_12_23.md");
assert.match(report,/SPEC-033/);assert.match(report,/NOT_PROMOTED/);assert.match(report,/ALL RIGHTS RESERVED/);assert.match(report,/Exercise 27/);assert.match(report,/Exercise 31/);
const workflow=await read(".github/workflows/labverse-source-data-check.yml");
assert.match(workflow,/node scripts\/validate-phase4-1-biology-test-tube-holder-followup\.mjs/);assert.match(workflow,/node --test scripts\/tests\/phase4-1-biology-test-tube-holder-followup\.test\.mjs/);
console.log("LabVerse Phase 4.1 Biology Test Tube Holder follow-up: PASS");
console.log("Four partial support-only candidates verified; historic snapshot, inventory and operational task links remain unchanged.");
console.log("No exact item equivalence, stock, method, safety, rights or scientific approval is claimed.");
