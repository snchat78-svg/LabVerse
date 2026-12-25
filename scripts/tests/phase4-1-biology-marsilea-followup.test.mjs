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
test("Phase 4.1 Biology Marsilea validator passes",()=>{
 const result=spawnSync(process.execPath,["scripts/validate-phase4-1-biology-marsilea-followup.mjs"],{cwd:new URL("../../",import.meta.url),encoding:"utf8"});
 assert.equal(result.status,0,result.stderr||result.stdout);
 assert.match(result.stdout,/Biology Marsilea follow-up: PASS/);
});
test("SPEC-138 is appended once after the previous 18 SP-02 candidate IDs",async()=>{
 const expected=["NCERT-BIO-WM-SPEC-103","NCERT-BIO-WM-SPEC-104","NCERT-BIO-WM-SPEC-105","NCERT-BIO-WM-SPEC-106","NCERT-BIO-WM-SPEC-107","NCERT-BIO-WM-SPEC-108","NCERT-BIO-WM-SPEC-109","NCERT-BIO-WM-SPEC-110","NCERT-BIO-WM-SPEC-111","NCERT-BIO-WM-SPEC-112","NCERT-BIO-WM-SPEC-135","NCERT-BIO-WM-SPEC-136","NCERT-BIO-WM-SPEC-142","NCERT-BIO-WM-SPEC-143","NCERT-BIO-WM-SPEC-144","NCERT-BIO-WM-SPEC-145","NCERT-BIO-WM-SPEC-139","NCERT-BIO-WM-SPEC-140","NCERT-BIO-WM-SPEC-138","NCERT-BIO-WM-SPEC-141"];
 for(const [path,field] of [
  ["data/catalogues/rbse_xi_biology_traceability.csv","candidate_ncert_biology_source_item_ids"],
  ["data/catalogues/rbse_xi_biology_traceability_consolidated.csv","candidate_ncert_biology_source_item_ids"],
  ["data/catalogues/rbse_six_pack_task_index_traceability.csv","candidate_source_item_ids"]
 ]){
  const rows=parseCsv(await read(path)),found=rows.filter(row=>row.rbse_task_id==="RBSE-XI-BIO-SP-02");
  assert.equal(found.length,1,path);
  assert.deepEqual(found[0][field].split(";"),expected);
  assert.equal(found[0].candidate_match_status,"CANDIDATE_MATCH_NOT_EXPERT_VERIFIED");
 }
 assert.equal(await read("data/catalogues/rbse_xi_biology_traceability.csv"),await read("data/catalogues/rbse_xi_biology_traceability_consolidated.csv"));
});
test("SPEC-138 is a fern-allied Pteridophyte comparator candidate, not an exact Dryopteris item",async()=>{
 const rows=parseCsv(await read("data/catalogues/phase4_1_unlinked_item_followup_biology_marsilea_2026_12_24.csv"));
 assert.equal(rows.length,1);
 assert.equal(rows[0].relationship_type,"NCERT_PTERIDOPHYTE_FERN_ALLY_GROUP_COMPARATOR_CANDIDATE_ONLY");
 assert.match(rows[0].ncert_comparator_scope,/Category \(E\).*Marsilea.*Exercise 51/);
 assert.match(rows[0].bsi_taxonomy_scope,/Marsilea quadrifolia.*Polypodiidae.*Salviniales.*Marsileaceae/);
 assert.match(rows[0].excluded_scope,/RBSE specifically requires Marsilea/);
 assert.match(rows[0].excluded_scope,/replace the Dryopteris fern visual card/);
 assert.equal(rows[0].promotion_status,"NOT_PROMOTED");
 assert.equal(rows[0].operational_task_link_added,"FALSE");
});
test("runtime sourceItemIds, canonical crosswalk, stock and frozen reconciliation are unchanged",async()=>{
 const inventory=JSON.parse(await read("dashboard/data/inventory.json")),task=inventory.subjects.biology.tasks.find(row=>row.id==="RBSE-XI-BIO-SP-02");
 assert.ok(task);
 assert.ok(!(task.sourceItemIds??[]).includes("NCERT-BIO-WM-SPEC-138"));
 const cross=parseCsv(await read("data/catalogues/rbse_biology_practical_register_task_crosswalk_2026_11_30.csv")).find(row=>row.canonical_task_id==="RBSE-XI-BIO-SP-02");
 assert.equal(cross.candidate_item_count,"16");
 assert.ok(!cross.candidate_source_item_ids.split(";").includes("NCERT-BIO-WM-SPEC-138"));
 const stock=parseCsv(await read("data/catalogues/stockroom_item_level_audit_2026_11_23.csv")).find(row=>row.record_id==="NCERT-BIO-WM-SPEC-138");
 assert.equal(stock.class_links_from_tasks,"NOT_LINKED");
 const frozen=parseCsv(await read("data/catalogues/unlinked_inventory_reconciliation_2026_12_08.csv")).find(row=>row.item_id==="NCERT-BIO-WM-SPEC-138");
 assert.equal(frozen.task_link_added,"FALSE");
 assert.equal(frozen.catalogue_mutated,"FALSE");
});
test("uploaded item detail, provenance, rights and safety boundaries remain explicit",async()=>{
 const source=parseCsv(await read("data/catalogues/ncert_biology_with_microscope_spec_items.csv")).find(row=>row.source_row_id==="NCERT-BIO-WM-SPEC-138");
 assert.equal(source.detail_visual_audit_status,"NOT_VISUALLY_CHECKED_THIS_PASS");
 assert.equal(source.source_material,"NOT_VERIFIED");
 assert.equal(source.source_dimensions_technical_details,"NOT_VERIFIED");
 assert.equal(source.detail_audit_source_sha256,"");
 const report=await read("docs/PHASE_4_1_UNLINKED_ITEM_FOLLOWUP_BIOLOGY_MARSILEA_2026_12_24.md");
 assert.match(report.replaceAll("**",""),/does not establish byte identity with the registered original NCERT specification/i);
 assert.match(report,/individual item detail page: `NOT_VISUALLY_CHECKED_THIS_PASS`/i);
 assert.match(report,/No NCERT manual artwork, photos, specimen images and copied manual text are not included|NCERT manual artwork, photos, specimen images and copied manual text are not included/i);
 assert.match(report,/qualified Biology review/i);
});
