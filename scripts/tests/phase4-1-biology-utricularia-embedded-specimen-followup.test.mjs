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
test("Phase 4.1 Biology Utricularia embedded specimen validator passes",()=>{
 const result=spawnSync(process.execPath,["scripts/validate-phase4-1-biology-utr​​icularia-embedded-specimen-followup.mjs".replace("utr​​icularia","utricularia")],{cwd:new URL("../../",import.meta.url),encoding:"utf8"});
 assert.equal(result.status,0,result.stderr||result.stdout);
 assert.match(result.stdout,/Biology Utricularia embedded specimen role audit: PASS/);
});
test("SPEC-134 catalogue index/sample review metadata is preserved while detail remains uninspected",async()=>{
 const row=parseCsv(await read("data/catalogues/ncert_biology_with_microscope_spec_items.csv")).find(x=>x.source_row_id==="NCERT-BIO-WM-SPEC-134");
 assert.ok(row);
 assert.equal(row.index_no,"134");
 assert.equal(row.printed_manual_page,"151");
 assert.equal(row.pdf_page,"156");
 assert.equal(row.source_item_label,"Embedded Specimen - Utricularia");
 assert.equal(row.labverse_category,"EMBEDDED_SPECIMEN");
 assert.equal(row.source_material,"Acrylic embedded specimen");
 assert.equal(row.source_dimensions_technical_details,"85 x 60 x 14 mm; source note says specimen is to be original");
 assert.match(row.evidence_status,/item 134 visual sample inspected/);
 assert.equal(row.detail_visual_audit_status,"NOT_VISUALLY_CHECKED_THIS_PASS");
});
test("NCERT Exercise 51 lists Utricularia as embedded material for ecological adaptations",async()=>{
 const row=parseCsv(await read("data/catalogues/phase4_1_unlinked_item_followup_biology_utr​​icularia_embedded_specimen_2026_12_24.csv".replace("utr​​icularia","utricularia")))[0];
 assert.match(row.ncert_manual_evidence,/Exercise 51.*Utricularia, Hydrilla, Marsilea, Salvinia, Pistia/);
 assert.match(row.supported_substep_scope,/another hydric plant/);
 assert.equal(row.relationship_type,"EXISTING_HYDRIC_PLANT_CANDIDATE_POTENTIAL_GENUS_RELEVANCE_SPECIES_ID_UNVERIFIED");
});
test("Utricularia genus-level identity cannot be blanket-classified as hydric without species identification",async()=>{
 const row=parseCsv(await read("data/catalogues/phase4_1_unlinked_item_followup_biology_utr​​icularia_embedded_specimen_2026_12_24.csv".replace("utr​​icularia","utricularia")))[0];
 assert.match(row.independent_taxonomic_evidence,/U\. caerulea.*terrestrial.*U\. aurea.*U\. exoleta.*aquatic/);
 assert.match(row.excluded_scope,/Does not establish which Utricularia species is represented/);
 assert.match(row.manual_item_identity_status,/does not establish uploaded SPEC-134 item identity/);
});
test("Existing SP-B03 six candidate IDs and app runtime are unchanged; no promotion/stock",async()=>{
 const ids=["NCERT-BIO-WM-SPEC-058","NCERT-BIO-WM-SPEC-072","NCERT-BIO-WM-SPEC-130","NCERT-BIO-WM-SPEC-131","NCERT-BIO-WM-SPEC-134","NCERT-BIO-WM-SPEC-137"];
 const cross=parseCsv(await read("data/catalogues/rbse_biology_practical_register_task_crosswalk_2026_11_30.csv")).find(x=>x.canonical_task_id==="RBSE-XII-BIO-SP-B03");
 assert.equal(cross.candidate_item_count,"6");assert.deepEqual(cross.candidate_source_item_ids.split(";"),ids);
 const trace=parseCsv(await read("data/catalogues/rbse_xii_biology_traceability.csv")).find(x=>x.rbse_task_id==="RBSE-XII-BIO-SP-B03");
 assert.deepEqual(trace.candidate_ncert_biology_source_item_ids.split(";"),ids);
 const inventory=JSON.parse(await read("dashboard/data/inventory.json"));
 assert.deepEqual(inventory.subjects.biology.tasks.find(x=>x.id==="RBSE-XII-BIO-SP-B03").sourceItemIds,ids);
 const row=parseCsv(await read("data/catalogues/phase4_1_unlinked_item_followup_biology_utr​​icularia_embedded_specimen_2026_12_24.csv".replace("utr​​icularia","utricularia")))[0];
 assert.equal(row.promotion_status,"NOT_PROMOTED");assert.equal(row.operational_task_link_changed,"FALSE");assert.equal(row.inventory_or_stock_changed,"FALSE");
 assert.match(row.safety_and_expert_status,/NO_PHYSICAL_STOCK_OR_SAFETY_APPROVAL_ESTABLISHED/);
});
