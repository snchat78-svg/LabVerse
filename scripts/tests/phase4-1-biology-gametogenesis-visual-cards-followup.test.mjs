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
test("Phase 4.1 Biology gametogenesis visual-card validator passes",()=>{
 const result=spawnSync(process.execPath,["scripts/validate-phase4-1-biology-gametogenesis-visual-cards-followup.mjs"],{cwd:new URL("../../",import.meta.url),encoding:"utf8"});
 assert.equal(result.status,0,result.stderr||result.stdout);
 assert.match(result.stdout,/Biology Gametogenesis Visual Card role audit: PASS/);
});
test("SPEC-123 and SPEC-124 retain their catalogue identity and uninspected detail-page state",async()=>{
 const rows=parseCsv(await read("data/catalogues/ncert_biology_with_microscope_spec_items.csv"));
 for(const [id,indexNo,printed,pdf,label] of [
  ["NCERT-BIO-WM-SPEC-123","123","138","143","Visual Card - Spermatogenesis"],
  ["NCERT-BIO-WM-SPEC-124","124","139","144","Visual Card - Oogenesis"]
 ]){
  const row=rows.find(x=>x.source_row_id===id);assert.ok(row);
  assert.equal(row.index_no,indexNo);
  assert.equal(row.printed_manual_page,printed);
  assert.equal(row.pdf_page,pdf);
  assert.equal(row.source_item_label,label);
  assert.equal(row.labverse_category,"VISUAL_CARD");
  assert.equal(row.detail_visual_audit_status,"NOT_VISUALLY_CHECKED_THIS_PASS");
 }
});
test("NCERT Exercise 38 uses VA-40 and VA-41 for mammalian gametogenesis visual study",async()=>{
 const rows=parseCsv(await read("data/catalogues/phase4_1_unlinked_item_followup_biology_gametogenesis_visual_cards_2026_12_24.csv"));
 assert.equal(rows.length,2);
 assert.match(rows[0].ncert_manual_evidence,/Exercise 38.*discrete stages of gametogenesis in mammalian testis and ovary/i);
 assert.match(rows[0].ncert_manual_evidence,/VA-40.*VA-41/);
 assert.match(rows[0].ncert_manual_evidence,/VA-40.*1 pc/);
 assert.match(rows[1].ncert_manual_evidence,/VA-41.*1 pc/);
});
test("RBSE Z01 asks for permanent T.S. slides, not a visual card",async()=>{
 const rows=parseCsv(await read("data/catalogues/rbse_biology_practical_register_task_crosswalk_2026_11_30.csv"));
 const row=rows.find(x=>x.canonical_task_id==="RBSE-XII-BIO-SP-Z01");assert.ok(row);
 assert.equal(row.canonical_task_title,"Permanent T.S. slide of testis/ovary");
 assert.match(row.rbse_source_title,/permanent slide of T\.S\. of testis\/ovary/i);
 assert.equal(row.rbse_source_pdf_page_range,"145–147");
 assert.equal(row.rbse_source_official_byte_identity_status,"NOT_VERIFIED");
});
test("Existing SP-Z01 six-ID candidate/runtime mapping remains unchanged",async()=>{
 const ids=["NCERT-BIO-WM-SPEC-047","NCERT-BIO-WM-SPEC-073","NCERT-BIO-WM-SPEC-060","NCERT-BIO-WM-SPEC-123","NCERT-BIO-WM-SPEC-124","NCERT-BIO-WM-SPEC-176"];
 const cross=parseCsv(await read("data/catalogues/rbse_biology_practical_register_task_crosswalk_2026_11_30.csv")).find(x=>x.canonical_task_id==="RBSE-XII-BIO-SP-Z01");
 assert.equal(cross.candidate_item_count,"6");
 assert.deepEqual(cross.candidate_source_item_ids.split(";"),ids);
 const trace=parseCsv(await read("data/catalogues/rbse_xii_biology_traceability.csv")).find(x=>x.rbse_task_id==="RBSE-XII-BIO-SP-Z01");
 assert.deepEqual(trace.candidate_ncert_biology_source_item_ids.split(";"),ids);
 const inventory=JSON.parse(await read("dashboard/data/inventory.json"));
 const task=inventory.subjects.biology.tasks.find(x=>x.id==="RBSE-XII-BIO-SP-Z01");
 assert.deepEqual(task.sourceItemIds,ids);
});
test("SPEC-123/124 remain visual-aid candidates, not permanent slides or approved stock",async()=>{
 const rows=parseCsv(await read("data/catalogues/phase4_1_unlinked_item_followup_biology_gametogenesis_visual_cards_2026_12_24.csv"));
 assert.equal(rows.length,2);
 for(const row of rows){
  assert.equal(row.candidate_link_state_before,"EXISTING_UNVERIFIED_CANDIDATE_ID_ALREADY_PRESENT");
  assert.equal(row.candidate_link_state_after,"EXISTING_UNVERIFIED_CANDIDATE_ID_RETAINED_UNCHANGED");
  assert.equal(row.task_candidate_status,"EXISTING_UNVERIFIED_VISUAL_AID_CANDIDATE_NOT_PERMANENT_T_S_SLIDE");
  assert.equal(row.promotion_status,"NOT_PROMOTED");
  assert.equal(row.operational_task_link_changed,"FALSE");
  assert.equal(row.inventory_or_stock_changed,"FALSE");
  assert.match(row.source_identity_status,/NOT_BYTE_AUTHENTICATED/);
  assert.equal(row.source_detail_visual_status,"NOT_VISUALLY_CHECKED_THIS_PASS");
  assert.match(row.manual_item_identity_status,/no uploaded/);
  assert.match(row.rights_status,/Do not copy NCERT/);
  assert.match(row.safety_and_expert_status,/NO_PHYSICAL_STOCK_OR_SAFETY_APPROVAL_ESTABLISHED/);
 }
});
