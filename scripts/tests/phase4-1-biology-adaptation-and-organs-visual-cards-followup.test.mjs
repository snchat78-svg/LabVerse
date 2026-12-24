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
test("Phase 4.1 Biology adaptation/organ visual-card validator passes",()=>{
 const result=spawnSync(process.execPath,["scripts/validate-phase4-1-biology-adaptation-and-organs-visual-cards-followup.mjs"],{cwd:new URL("../../",import.meta.url),encoding:"utf8"});
 assert.equal(result.status,0,result.stderr||result.stdout);
 assert.match(result.stdout,/Biology Adaptation and Organ-Comparison Visual Card role audit: PASS/);
});
test("SPEC-128 through SPEC-133 index records/pages remain unchanged and detail pages stay open",async()=>{
 const specs=parseCsv(await read("data/catalogues/ncert_biology_with_microscope_spec_items.csv"));
 for(const [id,no,printed,pdf,name] of [
  ["NCERT-BIO-WM-SPEC-128","128","143","148","Visual Card - Adaptation: Xeric (Animals)"],
  ["NCERT-BIO-WM-SPEC-129","129","144","149","Visual Card - Adaptation: Xeric (Plants)"],
  ["NCERT-BIO-WM-SPEC-130","130","145","150","Visual Card - Adaptation: Aquatic (Animals)"],
  ["NCERT-BIO-WM-SPEC-131","131","146","151","Visual Card - Adaptation: Hydrophytes (Plants)"],
  ["NCERT-BIO-WM-SPEC-132","132","147","152","Visual Card - Homologous Organs (Plants and animal)"],
  ["NCERT-BIO-WM-SPEC-133","133","149","154","Visual Card - Analogous Organs (Plants and animal)"]
 ]){
  const row=specs.find(x=>x.source_row_id===id);assert.ok(row,id);
  assert.equal(row.index_no,no);assert.equal(row.printed_manual_page,printed);assert.equal(row.pdf_page,pdf);
  assert.equal(row.source_item_label,name);assert.equal(row.labverse_category,"VISUAL_CARD");
  assert.equal(row.detail_visual_audit_status,"NOT_VISUALLY_CHECKED_THIS_PASS");
 }
});
test("NCERT Exercise 51-53 visual card categories align with plant/animal adaptation and organ comparison",async()=>{
 const rows=parseCsv(await read("data/catalogues/phase4_1_unlinked_item_followup_biology_adaptation_and_organs_visual_cards_2026_12_24.csv"));
 assert.equal(rows.length,10);
 for(const [id,va] of [
  ["NCERT-BIO-WM-SPEC-128","VA-45"],["NCERT-BIO-WM-SPEC-129","VA-46"],
  ["NCERT-BIO-WM-SPEC-130","VA-47"],["NCERT-BIO-WM-SPEC-131","VA-48"],
  ["NCERT-BIO-WM-SPEC-132","VA-49"],["NCERT-BIO-WM-SPEC-133","VA-50"]
 ]){
  assert.ok(rows.some(row=>row.item_id===id&&row.ncert_manual_evidence.includes(va)));
 }
 const manual=rows.find(x=>x.item_id==="NCERT-BIO-WM-SPEC-132").ncert_manual_evidence;
 assert.match(manual,/Exercise 53.*VA-49a.*VA-49b.*VA-50a.*VA-50b/);
});
test("Animal-only cards in plant tasks remain labelled as unsupported subject mismatches",async()=>{
 const rows=parseCsv(await read("data/catalogues/phase4_1_unlinked_item_followup_biology_adaptation_and_organs_visual_cards_2026_12_24.csv"));
 const a=rows.find(x=>x.item_id==="NCERT-BIO-WM-SPEC-128"&&x.target_rbse_task_id==="RBSE-XII-BIO-SP-B02");
 const b=rows.find(x=>x.item_id==="NCERT-BIO-WM-SPEC-130"&&x.target_rbse_task_id==="RBSE-XII-BIO-SP-B03");
 assert.ok(a&&b);
 assert.equal(a.relationship_type,"EXISTING_CANDIDATE_SUBJECT_MISMATCH_NOT_SUPPORTED");
 assert.equal(b.relationship_type,"EXISTING_CANDIDATE_SUBJECT_MISMATCH_NOT_SUPPORTED");
 assert.match(a.excluded_scope,/animal-focused.*not a xeric plant/i);
 assert.match(b.excluded_scope,/aquatic-animal focused.*not a hydric plant/i);
});
test("Plant/animal organ cards are indexed as combined aids but exact split-panel content remains unverified",async()=>{
 const rows=parseCsv(await read("data/catalogues/phase4_1_unlinked_item_followup_biology_adaptation_and_organs_visual_cards_2026_12_24.csv"));
 for(const id of ["NCERT-BIO-WM-SPEC-132","NCERT-BIO-WM-SPEC-133"]){
  const matches=rows.filter(x=>x.item_id===id);assert.equal(matches.length,2);
  assert.ok(matches.some(x=>x.target_rbse_task_id==="RBSE-XII-BIO-BN-05"));
  assert.ok(matches.some(x=>x.target_rbse_task_id==="RBSE-XII-BIO-ZN-03"));
  for(const row of matches)assert.match(row.manual_item_identity_status,/exact uploaded/);
 }
});
test("All five existing affected task crosswalk/trace/runtime lists remain unchanged",async()=>{
 const tasks=[
  ["RBSE-XII-BIO-SP-B02",["NCERT-BIO-WM-SPEC-038","NCERT-BIO-WM-SPEC-058","NCERT-BIO-WM-SPEC-072","NCERT-BIO-WM-SPEC-128","NCERT-BIO-WM-SPEC-129"]],
  ["RBSE-XII-BIO-SP-B03",["NCERT-BIO-WM-SPEC-058","NCERT-BIO-WM-SPEC-072","NCERT-BIO-WM-SPEC-130","NCERT-BIO-WM-SPEC-131","NCERT-BIO-WM-SPEC-134","NCERT-BIO-WM-SPEC-137"]],
  ["RBSE-XII-BIO-SP-Z03",["NCERT-BIO-WM-SPEC-058","NCERT-BIO-WM-SPEC-091","NCERT-BIO-WM-SPEC-092","NCERT-BIO-WM-SPEC-094","NCERT-BIO-WM-SPEC-095","NCERT-BIO-WM-SPEC-096","NCERT-BIO-WM-SPEC-097","NCERT-BIO-WM-SPEC-098","NCERT-BIO-WM-SPEC-099","NCERT-BIO-WM-SPEC-100","NCERT-BIO-WM-SPEC-101","NCERT-BIO-WM-SPEC-102","NCERT-BIO-WM-SPEC-128","NCERT-BIO-WM-SPEC-130"]],
  ["RBSE-XII-BIO-BN-05",["NCERT-BIO-WM-SPEC-038","NCERT-BIO-WM-SPEC-058","NCERT-BIO-WM-SPEC-107","NCERT-BIO-WM-SPEC-132","NCERT-BIO-WM-SPEC-133"]],
  ["RBSE-XII-BIO-ZN-03",["NCERT-BIO-WM-SPEC-048","NCERT-BIO-WM-SPEC-091","NCERT-BIO-WM-SPEC-092","NCERT-BIO-WM-SPEC-094","NCERT-BIO-WM-SPEC-095","NCERT-BIO-WM-SPEC-096","NCERT-BIO-WM-SPEC-097","NCERT-BIO-WM-SPEC-098","NCERT-BIO-WM-SPEC-099","NCERT-BIO-WM-SPEC-100","NCERT-BIO-WM-SPEC-101","NCERT-BIO-WM-SPEC-102","NCERT-BIO-WM-SPEC-132","NCERT-BIO-WM-SPEC-133"]]
 ];
 const cross=parseCsv(await read("data/catalogues/rbse_biology_practical_register_task_crosswalk_2026_11_30.csv"));
 const trace=parseCsv(await read("data/catalogues/rbse_xii_biology_traceability.csv"));
 const inventory=JSON.parse(await read("dashboard/data/inventory.json"));
 for(const [id,expected] of tasks){
  const c=cross.find(x=>x.canonical_task_id===id);assert.ok(c);
  assert.equal(c.candidate_item_count,String(expected.length));assert.deepEqual(c.candidate_source_item_ids.split(";"),expected,id+" crosswalk");
  const t=trace.find(x=>x.rbse_task_id===id);assert.ok(t);assert.deepEqual(t.candidate_ncert_biology_source_item_ids.split(";"),expected,id+" trace");
  const rt=inventory.subjects.biology.tasks.find(x=>x.id===id);assert.ok(rt);assert.deepEqual(rt.sourceItemIds,expected,id+" runtime");
 }
});
test("No visual cards are promoted to specimens, stock or approved operational assets",async()=>{
 const rows=parseCsv(await read("data/catalogues/phase4_1_unlinked_item_followup_biology_adaptation_and_organs_visual_cards_2026_12_24.csv"));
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
