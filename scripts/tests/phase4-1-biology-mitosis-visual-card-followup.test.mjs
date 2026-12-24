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
test("Phase 4.1 Biology Mitosis Visual Card validator passes",()=>{
 const result=spawnSync(process.execPath,["scripts/validate-phase4-1-biology-mitosis-visual-card-followup.mjs"],{cwd:new URL("../../",import.meta.url),encoding:"utf8"});
 assert.equal(result.status,0,result.stderr||result.stdout);
 assert.match(result.stdout,/Biology Mitosis Visual Card follow-up: PASS/);
});
test("SPEC-121 is an index-only visual card with its detail page still uninspected",async()=>{
 const source=parseCsv(await read("data/catalogues/ncert_biology_with_microscope_spec_items.csv")).find(row=>row.source_row_id==="NCERT-BIO-WM-SPEC-121");
 assert.ok(source);
 assert.equal(source.index_no,"121");
 assert.equal(source.pdf_page,"136");
 assert.equal(source.printed_manual_page,"131");
 assert.equal(source.labverse_category,"VISUAL_CARD");
 assert.equal(source.source_material,"NOT_VERIFIED");
 assert.equal(source.source_dimensions_technical_details,"NOT_VERIFIED");
 assert.equal(source.detail_visual_audit_status,"NOT_VISUALLY_CHECKED_THIS_PASS");
 assert.equal(source.detail_audit_source_sha256,"");
 const ledger=parseCsv(await read("data/catalogues/phase4_1_unlinked_item_followup_biology_mitosis_visual_card_2026_12_24.csv")).find(row=>row.item_id==="NCERT-BIO-WM-SPEC-121");
 assert.ok(ledger);
 assert.match(ledger.pdf_visual_review_limit,/MSCL_copy\.pdf.*65 PDF pages.*does not match.*SPEC-121 upload fingerprint/i);
});
test("NCERT Exercise 6 treats visual cards and permanent slides as distinct complementary materials",async()=>{
 const rows=parseCsv(await read("data/catalogues/phase4_1_unlinked_item_followup_biology_mitosis_visual_card_2026_12_24.csv"));
 assert.equal(rows.length,1);
 assert.match(rows[0].ncert_manual_evidence,/VA-38a.*VA-38b.*AND permanent slides/i);
 for(const stage of ["Prophase","Metaphase","Anaphase","Telophase"]) assert.ok(rows[0].ncert_manual_evidence.includes(stage));
 assert.match(rows[0].ncert_manual_evidence,/2 pcs/);
 assert.equal(rows[0].relationship_type,"MITOSIS_VISUAL_AID_SUPPORT_ONLY_NOT_PERMANENT_SLIDE");
 assert.match(rows[0].excluded_scope,/not.*permanent microscope slide/i);
});
test("RBSE SP-05 permanent-slide source IDs and runtime remain unchanged",async()=>{
 const expected=["NCERT-BIO-WM-SPEC-156","NCERT-BIO-WM-SPEC-157","NCERT-BIO-WM-SPEC-158","NCERT-BIO-WM-SPEC-159","NCERT-BIO-WM-SPEC-073","NCERT-BIO-WM-SPEC-176"];
 for(const [path,field] of [
  ["data/catalogues/rbse_xi_biology_traceability.csv","candidate_ncert_biology_source_item_ids"],
  ["data/catalogues/rbse_xi_biology_traceability_consolidated.csv","candidate_ncert_biology_source_item_ids"],
  ["data/catalogues/rbse_six_pack_task_index_traceability.csv","candidate_source_item_ids"]
 ]){
  const found=parseCsv(await read(path)).find(row=>row.rbse_task_id==="RBSE-XI-BIO-SP-05");
  assert.ok(found,path);
  assert.deepEqual(found[field].split(";"),expected,path);
 }
 assert.equal(await read("data/catalogues/rbse_xi_biology_traceability.csv"),await read("data/catalogues/rbse_xi_biology_traceability_consolidated.csv"));
 const inventory=JSON.parse(await read("dashboard/data/inventory.json"));
 const task=inventory.subjects.biology.tasks.find(row=>row.id==="RBSE-XI-BIO-SP-05");
 assert.deepEqual(task.sourceItemIds,expected);
 assert.ok(!task.sourceItemIds.includes("NCERT-BIO-WM-SPEC-121"));
});
test("SPEC-121 is not promoted to a task-equipment candidate or physical stock",async()=>{
 const rows=parseCsv(await read("data/catalogues/phase4_1_unlinked_item_followup_biology_mitosis_visual_card_2026_12_24.csv"));
 const row=rows[0];
 assert.equal(row.task_candidate_status,"SUPPORTING_VISUAL_AID_ONLY_NOT_TASK_EQUIPMENT_CANDIDATE");
 assert.equal(row.promotion_status,"NOT_PROMOTED");
 assert.equal(row.operational_task_link_added,"FALSE");
 assert.equal(row.inventory_or_stock_changed,"FALSE");
 assert.match(row.source_identity_status,/NOT_BYTE_AUTHENTICATED/);
 assert.match(row.manual_item_identity_status,/no uploaded SPEC-121-to-VA-38 item-identity crosswalk/);
 assert.match(row.rights_status,/Do not copy NCERT VA-38 card artwork/);
 assert.match(row.safety_and_expert_status,/NO_PHYSICAL_STOCK_OR_SAFETY_APPROVAL_ESTABLISHED/);
});
