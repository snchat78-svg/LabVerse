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
test("Phase 4.1 Biology Funaria/Dryopteris/Hydrilla role validator passes",()=>{
 const result=spawnSync(process.execPath,["scripts/validate-phase4-1-biology-embedded-moss-fern-hydrilla-followup.mjs"],{cwd:new URL("../../",import.meta.url),encoding:"utf8"});
 assert.equal(result.status,0,result.stderr||result.stdout);
 assert.match(result.stdout,/Biology embedded Funaria\/Dryopteris\/Hydrilla role audit: PASS/);
});
test("SPEC-135 to SPEC-137 retain the correct catalogue labels, pages and detail-page state",async()=>{
 const rows=parseCsv(await read("data/catalogues/ncert_biology_with_microscope_spec_items.csv"));
 for(const [id,no,printed,pdf,name] of [
  ["NCERT-BIO-WM-SPEC-135","135","152","157","Embedded Specimen - Funaria"],
  ["NCERT-BIO-WM-SPEC-136","136","153","158","Embedded Specimen - Dryopteris"],
  ["NCERT-BIO-WM-SPEC-137","137","154","159","Embedded Specimen - Hydrilla"]
 ]){
  const row=rows.find(x=>x.source_row_id===id);assert.ok(row,id);
  assert.equal(row.index_no,no);assert.equal(row.printed_manual_page,printed);assert.equal(row.pdf_page,pdf);
  assert.equal(row.source_item_label,name);assert.equal(row.labverse_category,"EMBEDDED_SPECIMEN");
  assert.equal(row.detail_visual_audit_status,"NOT_VISUALLY_CHECKED_THIS_PASS");
 }
});
test("NCERT Exercise 2 and Exercise 51 identify the same embedded genera used in task evidence",async()=>{
 const rows=parseCsv(await read("data/catalogues/phase4_1_unlinked_item_followup_biology_embedded_moss_fern_hydrilla_2026_12_24.csv"));
 assert.equal(rows.length,3);
 assert.match(rows[0].ncert_manual_evidence,/Exercise 2.*Funaria.*Dryopteris/i);
 assert.match(rows[1].ncert_manual_evidence,/Exercise 2.*Funaria.*Dryopteris/i);
 assert.match(rows[2].ncert_manual_evidence,/Exercise 51.*Utricularia, Hydrilla, Marsilea, Salvinia, Pistia/i);
});
test("Funaria and Dryopteris genus classifications align with moss and fern groups without claiming species identity",async()=>{
 const rows=parseCsv(await read("data/catalogues/phase4_1_unlinked_item_followup_biology_embedded_moss_fern_hydrilla_2026_12_24.csv"));
 assert.match(rows[0].independent_taxonomic_evidence,/Funaria.*Bryophyta.*mosses/i);
 assert.match(rows[1].independent_taxonomic_evidence,/Dryopteris.*Polypodiales.*Dryopteridaceae/i);
 assert.match(rows[0].excluded_scope,/Does not establish exact species/i);
 assert.match(rows[1].excluded_scope,/Does not establish exact Dryopteris species/i);
});
test("Existing SP-02 and SP-B03 task candidate/runtime arrays remain unchanged",async()=>{
 const xi=["NCERT-BIO-WM-SPEC-103","NCERT-BIO-WM-SPEC-104","NCERT-BIO-WM-SPEC-105","NCERT-BIO-WM-SPEC-106","NCERT-BIO-WM-SPEC-107","NCERT-BIO-WM-SPEC-108","NCERT-BIO-WM-SPEC-109","NCERT-BIO-WM-SPEC-110","NCERT-BIO-WM-SPEC-111","NCERT-BIO-WM-SPEC-112","NCERT-BIO-WM-SPEC-135","NCERT-BIO-WM-SPEC-136","NCERT-BIO-WM-SPEC-142","NCERT-BIO-WM-SPEC-143","NCERT-BIO-WM-SPEC-144","NCERT-BIO-WM-SPEC-145"];
 const b03=["NCERT-BIO-WM-SPEC-058","NCERT-BIO-WM-SPEC-072","NCERT-BIO-WM-SPEC-130","NCERT-BIO-WM-SPEC-131","NCERT-BIO-WM-SPEC-134","NCERT-BIO-WM-SPEC-137"];
 const cross=parseCsv(await read("data/catalogues/rbse_biology_practical_register_task_crosswalk_2026_11_30.csv"));
 assert.deepEqual(cross.find(x=>x.canonical_task_id==="RBSE-XI-BIO-SP-02").candidate_source_item_ids.split(";"),xi);
 assert.deepEqual(cross.find(x=>x.canonical_task_id==="RBSE-XII-BIO-SP-B03").candidate_source_item_ids.split(";"),b03);
 const inventory=JSON.parse(await read("dashboard/data/inventory.json"));
 assert.deepEqual(inventory.subjects.biology.tasks.find(x=>x.id==="RBSE-XI-BIO-SP-02").sourceItemIds,xi);
 assert.deepEqual(inventory.subjects.biology.tasks.find(x=>x.id==="RBSE-XII-BIO-SP-B03").sourceItemIds,b03);
});
});
test("Embedded plant candidates stay unpromoted and physical/rights/expert gates remain open",async()=>{
 const rows=parseCsv(await read("data/catalogues/phase4_1_unlinked_item_followup_biology_embedded_moss_fern_hydrilla_2026_12_24.csv"));
 assert.equal(rows.length,3);
 for(const row of rows){
  assert.equal(row.promotion_status,"NOT_PROMOTED");
  assert.equal(row.operational_task_link_changed,"FALSE");
  assert.equal(row.inventory_or_stock_changed,"FALSE");
  assert.match(row.source_identity_status,/NOT_BYTE_AUTHENTICATED/);
  assert.equal(row.source_detail_visual_status,"NOT_VISUALLY_CHECKED_THIS_PASS");
  assert.match(row.rights_status,/Do not copy NCERT/);
  assert.match(row.safety_and_expert_status,/NO_PHYSICAL_STOCK_OR_SAFETY_APPROVAL_ESTABLISHED/);
 }
});
