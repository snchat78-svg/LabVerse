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
test("Phase 4.1 Biology Mammalian Blastula Visual Card validator passes",()=>{
 const result=spawnSync(process.execPath,["scripts/validate-phase4-1-biology-blastula-visual-card-followup.mjs"],{cwd:new URL("../../",import.meta.url),encoding:"utf8"});
 assert.equal(result.status,0,result.stderr||result.stdout);
 assert.match(result.stdout,/Biology Mammalian Blastula Visual Card role audit: PASS/);
});
test("SPEC-125 retains its index-only catalogue record and pending detail page",async()=>{
 const row=parseCsv(await read("data/catalogues/ncert_biology_with_microscope_spec_items.csv")).find(x=>x.source_row_id==="NCERT-BIO-WM-SPEC-125");
 assert.ok(row);
 assert.equal(row.index_no,"125");
 assert.equal(row.printed_manual_page,"140");
 assert.equal(row.pdf_page,"145");
 assert.equal(row.source_item_label,"Visual Card - T.S. of Mammalian Blastocyst (Blastula stage)");
 assert.equal(row.labverse_category,"VISUAL_CARD");
 assert.equal(row.source_material,"NOT_VERIFIED");
 assert.equal(row.source_dimensions_technical_details,"NOT_VERIFIED");
 assert.equal(row.detail_visual_audit_status,"NOT_VISUALLY_CHECKED_THIS_PASS");
});
test("NCERT VA-42 and Exercise 40 support visual aid use for mammalian blastula",async()=>{
 const row=parseCsv(await read("data/catalogues/phase4_1_unlinked_item_followup_biology_blastula_visual_card_2026_12_24.csv"))[0];
 assert.match(row.ncert_manual_evidence,/VA-42.*T\.S\. of Mammalian Blastocyst.*1 pc/i);
 assert.match(row.ncert_manual_evidence,/Exercise 40.*permanent slide, chart, model or photograph.*visual card VA-42/i);
 assert.equal(row.relationship_type,"EXISTING_CANDIDATE_VISUAL_AID_ONLY_NOT_VERIFIED_ITEM_IDENTITY");
});
test("RBSE ZN-01 title and 2026-27 source remain preserved",async()=>{
 const row=parseCsv(await read("data/catalogues/rbse_biology_practical_register_task_crosswalk_2026_11_30.csv")).find(x=>x.canonical_task_id==="RBSE-XII-BIO-ZN-01");
 assert.ok(row);
 assert.equal(row.canonical_task_title,"Blastula stage of mammalian embryonic development");
 assert.equal(row.rbse_source_file,"12_2027_copy.pdf");
 assert.equal(row.rbse_source_pdf_page_range,"144–147");
 assert.equal(row.rbse_source_official_byte_identity_status,"NOT_VERIFIED");
});
test("SPEC-125 remains in the existing five-ID ZN-01 set with no inventory change",async()=>{
 const expected=["NCERT-BIO-WM-SPEC-047","NCERT-BIO-WM-SPEC-073","NCERT-BIO-WM-SPEC-060","NCERT-BIO-WM-SPEC-125","NCERT-BIO-WM-SPEC-176"];
 const cross=parseCsv(await read("data/catalogues/rbse_biology_practical_register_task_crosswalk_2026_11_30.csv")).find(x=>x.canonical_task_id==="RBSE-XII-BIO-ZN-01");
 assert.equal(cross.candidate_item_count,"5");
 assert.deepEqual(cross.candidate_source_item_ids.split(";"),expected);
 const inventory=JSON.parse(await read("dashboard/data/inventory.json"));
 const task=inventory.subjects.biology.tasks.find(x=>x.id==="RBSE-XII-BIO-ZN-01");
 assert.deepEqual(task.sourceItemIds,expected);
 assert.equal(task.status,"DESIGN_ONLY; MODEL_NOT_IMPLEMENTED; TESTS_NOT_RUN");
});
test("SPEC-125 is not promoted to an exact slide, stock or approved item",async()=>{
 const row=parseCsv(await read("data/catalogues/phase4_1_unlinked_item_followup_biology_blastula_visual_card_2026_12_24.csv"))[0];
 assert.equal(row.promotion_status,"NOT_PROMOTED");
 assert.equal(row.operational_task_link_changed,"FALSE");
 assert.equal(row.inventory_or_stock_changed,"FALSE");
 assert.match(row.source_identity_status,/NOT_BYTE_AUTHENTICATED/);
 assert.equal(row.source_detail_visual_status,"NOT_VISUALLY_CHECKED_THIS_PASS");
 assert.match(row.rights_status,/Do not copy NCERT VA-42 card artwork/);
 assert.match(row.safety_and_expert_status,/NO_PHYSICAL_STOCK_OR_SAFETY_APPROVAL_ESTABLISHED/);
});
