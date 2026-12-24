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
test("Phase 4.1 Biology Meiosis Visual Card validator passes",()=>{
 const result=spawnSync(process.execPath,["scripts/validate-phase4-1-biology-meiosis-visual-card-followup.mjs"],{cwd:new URL("../../",import.meta.url),encoding:"utf8"});
 assert.equal(result.status,0,result.stderr||result.stdout);
 assert.match(result.stdout,/Biology Meiosis Visual Card follow-up: PASS/);
});
test("SPEC-122 is an index-only visual card with its detail page still uninspected",async()=>{
 const source=parseCsv(await read("data/catalogues/ncert_biology_with_microscope_spec_items.csv")).find(row=>row.source_row_id==="NCERT-BIO-WM-SPEC-122");
 assert.ok(source);
 assert.equal(source.index_no,"122");
 assert.equal(source.printed_manual_page,"133");
 assert.equal(source.pdf_page,"138");
 assert.equal(source.labverse_category,"VISUAL_CARD");
 assert.equal(source.source_material,"NOT_VERIFIED");
 assert.equal(source.source_dimensions_technical_details,"NOT_VERIFIED");
 assert.equal(source.detail_visual_audit_status,"NOT_VISUALLY_CHECKED_THIS_PASS");
 assert.equal(source.detail_audit_source_sha256,"");
});
test("NCERT Exercise 39 uses five visual cards alongside permanent meiosis slides",async()=>{
 const rows=parseCsv(await read("data/catalogues/phase4_1_unlinked_item_followup_biology_meiosis_visual_card_2026_12_24.csv"));
 assert.equal(rows.length,1);
 assert.match(rows[0].ncert_manual_evidence,/VA-39.*39_a.*39_e.*5 pcs/i);
 assert.match(rows[0].ncert_manual_evidence,/Exercise 39.*VA-39a.*VA-39e.*AND permanent slides/i);
 for(const stage of ["Prophase-I Leptotene-Zygotene","Prophase-I Pachytene","Prophase-I Diplotene-Diakinesis","Metaphase-I","Anaphase-I","Telophase-I","Metaphase-II","Anaphase-II","Telophase-II"]) assert.ok(rows[0].ncert_manual_evidence.includes(stage));
 assert.equal(rows[0].relationship_type,"MEIOSIS_VISUAL_AID_SUPPORT_ONLY_NOT_PERMANENT_SLIDE");
 assert.match(rows[0].excluded_scope,/must not replace SPEC-167 through SPEC-175/);
});
test("RBSE 2026-27 BN-03 permanent-slide source and upload review are preserved",async()=>{
 const rows=parseCsv(await read("data/catalogues/rbse_biology_practical_register_task_crosswalk_2026_11_30.csv"));
 const row=rows.find(x=>x.canonical_task_id==="RBSE-XII-BIO-BN-03");
 assert.ok(row);
 assert.equal(row.source_register_subject_row_ordinal,"28");
 assert.equal(row.rbse_source_file,"12_2027_copy.pdf");
 assert.equal(row.rbse_source_pdf_page_range,"144–147");
 assert.equal(row.rbse_source_official_byte_identity_status,"NOT_VERIFIED");
 assert.equal(row.rbse_source_page_image_review_status,"PAGE_IMAGE_REVIEWED_IN_THIS_RUN");
 assert.match(row.rbse_source_title,/Study meiosis stages using permanent slide/i);
});
test("SPEC-122 does not change or enter BN-03 task candidate/runtime IDs",async()=>{
 const expected=["NCERT-BIO-WM-SPEC-047","NCERT-BIO-WM-SPEC-073","NCERT-BIO-WM-SPEC-060","NCERT-BIO-WM-SPEC-167","NCERT-BIO-WM-SPEC-168","NCERT-BIO-WM-SPEC-169","NCERT-BIO-WM-SPEC-170","NCERT-BIO-WM-SPEC-171","NCERT-BIO-WM-SPEC-172","NCERT-BIO-WM-SPEC-173","NCERT-BIO-WM-SPEC-174","NCERT-BIO-WM-SPEC-175","NCERT-BIO-WM-SPEC-176"];
 const trace=parseCsv(await read("data/catalogues/rbse_xii_biology_traceability.csv")).find(x=>x.rbse_task_id==="RBSE-XII-BIO-BN-03");
 assert.deepEqual(trace.candidate_ncert_biology_source_item_ids.split(";"),expected);
 const cross=parseCsv(await read("data/catalogues/rbse_biology_practical_register_task_crosswalk_2026_11_30.csv")).find(x=>x.canonical_task_id==="RBSE-XII-BIO-BN-03");
 assert.equal(cross.candidate_item_count,"13");
 assert.deepEqual(cross.candidate_source_item_ids.split(";"),expected);
 const gap=parseCsv(await read("data/catalogues/biology_task_level_gap_register.csv")).find(x=>x.rbse_task_id==="RBSE-XII-BIO-BN-03");
 assert.equal(gap.candidate_reference_count,"13");
 assert.deepEqual(gap.candidate_source_item_ids.split(";"),expected);
 const inventory=JSON.parse(await read("dashboard/data/inventory.json"));
 const task=inventory.subjects.biology.tasks.find(x=>x.id==="RBSE-XII-BIO-BN-03");
 assert.deepEqual(task.sourceItemIds,expected);
 assert.ok(!task.sourceItemIds.includes("NCERT-BIO-WM-SPEC-122"));
});
test("SPEC-122 remains support-only, unpromoted, and source/rights/safety gates open",async()=>{
 const row=parseCsv(await read("data/catalogues/phase4_1_unlinked_item_followup_biology_meiosis_visual_card_2026_12_24.csv"))[0];
 assert.equal(row.task_candidate_status,"SUPPORTING_VISUAL_AID_ONLY_NOT_TASK_EQUIPMENT_CANDIDATE");
 assert.equal(row.promotion_status,"NOT_PROMOTED");
 assert.equal(row.operational_task_link_added,"FALSE");
 assert.equal(row.inventory_or_stock_changed,"FALSE");
 assert.match(row.source_identity_status,/NOT_BYTE_AUTHENTICATED/);
 assert.equal(row.source_detail_visual_status,"NOT_VISUALLY_CHECKED_THIS_PASS");
 assert.match(row.manual_item_identity_status,/no uploaded SPEC-122-to-VA-39a/);
 assert.match(row.rights_status,/Do not reproduce NCERT VA-39 card artwork/);
 assert.match(row.safety_and_expert_status,/NO_PHYSICAL_STOCK_OR_SAFETY_APPROVAL_ESTABLISHED/);
 assert.match(row.pdf_visual_review_limit,/MSCL_copy\.pdf.*65-page scan.*does not match.*SPEC-122 upload fingerprint/);
});
