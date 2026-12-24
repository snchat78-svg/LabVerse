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
  if(value.length||row.length){row.push(value.replace(/\r$/,""));rows.push(row);}
  const headers=rows.shift();
  return rows.filter(values=>values.some(value=>value.length))
    .map(values=>Object.fromEntries(headers.map((header,index)=>[header,values[index]??""])));
}
test("Phase 4.1 Biology Cotton Roll validator passes",()=>{
  const result=spawnSync(process.execPath,["scripts/validate-phase4-1-biology-cotton-roll-followup.mjs"],{
    cwd:new URL("../../",import.meta.url),encoding:"utf8"
  });
  assert.equal(result.status,0,result.stderr||result.stdout);
  assert.match(result.stdout,/Biology Cotton Roll follow-up: PASS/);
});
test("SPEC-074 is appended once after BM-04's original six candidate IDs",async()=>{
  const expected=[
    "NCERT-BIO-WM-SPEC-003","NCERT-BIO-WM-SPEC-057","NCERT-BIO-WM-SPEC-065",
    "NCERT-BIO-WM-SPEC-069","NCERT-BIO-WM-SPEC-078","NCERT-BIO-WM-SPEC-070",
    "NCERT-BIO-WM-SPEC-074"
  ];
  for(const [path,field] of [
    ["data/catalogues/rbse_xi_biology_traceability.csv","candidate_ncert_biology_source_item_ids"],
    ["data/catalogues/rbse_xi_biology_traceability_consolidated.csv","candidate_ncert_biology_source_item_ids"],
    ["data/catalogues/rbse_six_pack_task_index_traceability.csv","candidate_source_item_ids"]
  ]){
    const rows=parseCsv(await read(path));
    const row=rows.find(item=>item.rbse_task_id==="RBSE-XI-BIO-BM-04");
    assert.ok(row,path);
    assert.deepEqual(row[field].split(";"),expected);
    assert.equal(row.candidate_match_status,"CANDIDATE_MATCH_NOT_EXPERT_VERIFIED");
  }
});
test("candidate remains generic cotton-placement comparator, not an exact item or RBSE-method match",async()=>{
  const rows=parseCsv(await read("data/catalogues/phase4_1_unlinked_item_followup_biology_cotton_roll_2026_12_24.csv"));
  assert.equal(rows.length,1);
  assert.equal(rows[0].relationship_type,"NCERT_PREPARATION_STEP_COMPARATOR_CANDIDATE_ONLY");
  assert.match(rows[0].excluded_scope,/manual's item-index no\.75 is not the same identifier/i);
  assert.equal(rows[0].promotion_status,"NOT_PROMOTED");
  assert.equal(rows[0].operational_task_link_added,"FALSE");
});
test("runtime task links, stock and frozen 8-Dec decision remain unchanged",async()=>{
  const inventory=JSON.parse(await read("dashboard/data/inventory.json"));
  const task=inventory.subjects.biology.tasks.find(row=>row.id==="RBSE-XI-BIO-BM-04");
  assert.ok(task);
  assert.ok(!(task.sourceItemIds??[]).includes("NCERT-BIO-WM-SPEC-074"));
  const stock=parseCsv(await read("data/catalogues/stockroom_item_level_audit_2026_11_23.csv"))
    .find(row=>row.record_id==="NCERT-BIO-WM-SPEC-074");
  assert.equal(stock.class_links_from_tasks,"NOT_LINKED");
  const frozen=parseCsv(await read("data/catalogues/unlinked_inventory_reconciliation_2026_12_08.csv"))
    .find(row=>row.item_id==="NCERT-BIO-WM-SPEC-074");
  assert.equal(frozen.task_link_added,"FALSE");
  assert.equal(frozen.catalogue_mutated,"FALSE");
});
test("uploaded-item and manual rights/visual-review limitations remain explicit",async()=>{
  const source=parseCsv(await read("data/catalogues/ncert_biology_with_microscope_spec_items.csv"))
    .find(row=>row.source_row_id==="NCERT-BIO-WM-SPEC-074");
  assert.equal(source.detail_visual_audit_status,"NOT_VISUALLY_CHECKED_THIS_PASS");
  assert.equal(source.source_dimensions_technical_details,"Weight 50 g");
  assert.equal(source.source_quantity,"2");
  const report=await read("docs/PHASE_4_1_UNLINKED_ITEM_FOLLOWUP_BIOLOGY_COTTON_ROLL_2026_12_24.md");
  assert.match(report,/not byte-authenticated/i);
  assert.match(report,/ALL RIGHTS RESERVED/);
  assert.match(report,/No reuse licence or permission/);
  assert.match(report,/screenshot endpoint was unavailable/i);
});
