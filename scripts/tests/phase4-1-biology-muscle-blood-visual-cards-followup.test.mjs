import test from "node:test";
import assert from "node:assert/strict";
import {spawnSync} from "node:child_process";
import {readFile} from "node:fs/promises";
const root=new URL("../../",import.meta.url);
const read=async path=>readFile(new URL(path,root),"utf8");
function parseCsv(source){
 const rows=[];let row=[],value="",quoted=false;
 for(let i=0;i<source.length;i++){
  const ch=source[i];
  if(quoted){if(ch==='"'&&source[i+1]==='"'){value+='"';i++;}else if(ch==='"')quoted=false;else value+=ch;}
  else if(ch==='"')quoted=true;
  else if(ch===","){row.push(value);value="";}
  else if(ch==="\n"){row.push(value.replace(/\r$/,""));rows.push(row);row=[];value="";}
  else if(ch!=="\r")value+=ch;
 }
 if(value.length||row.length){row.push(value);rows.push(row);}
 const headers=rows.shift();
 return rows.filter(values=>values.some(value=>value.length)).map(values=>Object.fromEntries(headers.map((header,index)=>[header,values[index]??""])));
}
test("Phase 4.1 Biology muscle/blood visual-card validator passes",()=>{
 const result=spawnSync(process.execPath,["scripts/validate-phase4-1-biology-muscle-blood-visual-cards-followup.mjs"],{cwd:new URL("../../",import.meta.url),encoding:"utf8"});
 assert.equal(result.status,0,result.stderr||result.stdout);
 assert.match(result.stdout,/Biology Muscle and Blood-Cell Visual Card role audit: PASS/);
});
test("SPEC-126/127 preserve catalogue identity and detail pages remain uninspected",async()=>{
 const rows=parseCsv(await read("data/catalogues/ncert_biology_with_microscope_spec_items.csv"));
 for(const [id,indexNo,printed,pdf,label] of [
  ["NCERT-BIO-WM-SPEC-126","126","141","146","Visual Card - Muscles"],
  ["NCERT-BIO-WM-SPEC-127","127","142","147","Visual Card - Blood Cells"]
 ]){
  const row=rows.find(x=>x.source_row_id===id);assert.ok(row);
  assert.equal(row.index_no,indexNo);assert.equal(row.printed_manual_page,printed);assert.equal(row.pdf_page,pdf);
  assert.equal(row.source_item_label,label);assert.equal(row.labverse_category,"VISUAL_CARD");
  assert.equal(row.detail_visual_audit_status,"NOT_VISUALLY_CHECKED_THIS_PASS");
 }
});
test("NCERT VA-43 and VA-44 are visual aids distinct from muscle/blood-smear procedures",async()=>{
 const rows=parseCsv(await read("data/catalogues/phase4_1_unlinked_item_followup_biology_muscle_blood_visual_cards_2026_12_24.csv"));
 assert.equal(rows.length,2);
 assert.match(rows[0].ncert_manual_evidence,/VA-43.*Photomicrographs of Skeletal, Smooth and Cardiac Muscle/i);
 assert.match(rows[1].ncert_manual_evidence,/VA-44.*Blood cells/i);
 assert.match(rows[0].class_xi_lab_manual_evidence,/temporary preparation.*striated muscle/i);
 assert.match(rows[1].class_xi_lab_manual_evidence,/blood film.*RBCs, WBCs and platelets/i);
 assert.match(rows[0].excluded_scope,/not a microscope slide/i);
 assert.match(rows[1].excluded_scope,/not.*blood-smear slide/i);
});
test("RBSE SP-04 includes muscle fibres and mammalian blood smear in temporary/permanent slide task",async()=>{
 const row=parseCsv(await read("data/catalogues/rbse_biology_practical_register_task_crosswalk_2026_11_30.csv")).find(x=>x.canonical_task_id==="RBSE-XI-BIO-SP-04");
 assert.ok(row);
 assert.match(row.rbse_source_title,/Plant\/animal cells and tissues via temporary\/permanent slides/i);
 assert.match(row.canonical_task_title,/muscle fibres and mammalian blood smear/);
 assert.equal(row.source_register_subject_row_ordinal,"38");
 assert.equal(row.rbse_source_official_byte_identity_status,"NOT_VERIFIED");
});
test("Existing SP-04 crosswalk and runtime IDs remain unchanged; trace-only SPEC-077 stays separate",async()=>{
 const crossIds=["NCERT-BIO-WM-SPEC-073","NCERT-BIO-WM-SPEC-147","NCERT-BIO-WM-SPEC-148","NCERT-BIO-WM-SPEC-151","NCERT-BIO-WM-SPEC-152","NCERT-BIO-WM-SPEC-153","NCERT-BIO-WM-SPEC-154","NCERT-BIO-WM-SPEC-155","NCERT-BIO-WM-SPEC-126","NCERT-BIO-WM-SPEC-127","NCERT-BIO-WM-SPEC-176","NCERT-BIO-WM-SPEC-149","NCERT-BIO-WM-SPEC-150"];
 const traceIds=[...crossIds.slice(0,11),"NCERT-BIO-WM-SPEC-077","NCERT-BIO-WM-SPEC-149","NCERT-BIO-WM-SPEC-150"];
 const cross=parseCsv(await read("data/catalogues/rbse_biology_practical_register_task_crosswalk_2026_11_30.csv")).find(x=>x.canonical_task_id==="RBSE-XI-BIO-SP-04");
 assert.equal(cross.candidate_item_count,"13");assert.deepEqual(cross.candidate_source_item_ids.split(";"),crossIds);
 const trace=parseCsv(await read("data/catalogues/rbse_xi_biology_traceability.csv")).find(x=>x.rbse_task_id==="RBSE-XI-BIO-SP-04");
 assert.deepEqual(trace.candidate_ncert_biology_source_item_ids.split(";"),traceIds);
 const inventory=JSON.parse(await read("dashboard/data/inventory.json"));
 assert.deepEqual(inventory.subjects.biology.tasks.find(x=>x.id==="RBSE-XI-BIO-SP-04").sourceItemIds,crossIds);
});
test("SPEC-126/127 remain existing unpromoted visual references and not stock",async()=>{
 const rows=parseCsv(await read("data/catalogues/phase4_1_unlinked_item_followup_biology_muscle_blood_visual_cards_2026_12_24.csv"));
 assert.equal(rows.length,2);
 for(const row of rows){
  assert.equal(row.candidate_link_state_before,"EXISTING_UNVERIFIED_CANDIDATE_ID_ALREADY_PRESENT");
  assert.equal(row.candidate_link_state_after,"EXISTING_UNVERIFIED_CANDIDATE_ID_RETAINED_UNCHANGED");
  assert.equal(row.promotion_status,"NOT_PROMOTED");
  assert.equal(row.operational_task_link_changed,"FALSE");
  assert.equal(row.inventory_or_stock_changed,"FALSE");
  assert.match(row.source_identity_status,/NOT_BYTE_AUTHENTICATED/);
  assert.equal(row.source_detail_visual_status,"NOT_VISUALLY_CHECKED_THIS_PASS");
  assert.match(row.rights_status,/Do not copy NCERT/);
  assert.match(row.safety_and_expert_status,/NO_PHYSICAL_STOCK_OR_SAFETY_APPROVAL_ESTABLISHED/);
 }
});
