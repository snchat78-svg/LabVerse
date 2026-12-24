#!/usr/bin/env node
import assert from "node:assert/strict";
import {readFile} from "node:fs/promises";
const root=new URL("../",import.meta.url);
const read=async path=>readFile(new URL(path,root),"utf8");
function parseCsv(source,label){
 const rows=[];let row=[],value="",quoted=false;
 for(let i=0;i<source.length;i+=1){
  const ch=source[i];
  if(quoted){if(ch==='"'&&source[i+1]==='"'){value+='"';i+=1;}else if(ch==='"')quoted=false;else value+=ch;}
  else if(ch==='"')quoted=true;
  else if(ch===","){row.push(value);value="";}
  else if(ch==="\n"){row.push(value.replace(/\r$/,""));rows.push(row);row=[];value="";}
  else if(ch!=="\r")value+=ch;
 }
 if(quoted)throw new Error(label+": unterminated quoted field");
 if(value.length||row.length){row.push(value.replace(/\r$/,""));rows.push(row);}
 const headers=rows.shift();assert.ok(headers?.length,label+": missing headers");
 assert.equal(new Set(headers).size,headers.length,label+": duplicate headers");
 for(const values of rows)assert.equal(values.length,headers.length,label+": column-count mismatch");
 return rows.filter(values=>values.some(value=>value.length)).map(values=>Object.fromEntries(headers.map((header,index)=>[header,values[index]??""])));
}
const ITEM="NCERT-BIO-WM-SPEC-125",TASK="RBSE-XII-BIO-ZN-01";
const ids=["NCERT-BIO-WM-SPEC-047","NCERT-BIO-WM-SPEC-073","NCERT-BIO-WM-SPEC-060","NCERT-BIO-WM-SPEC-125","NCERT-BIO-WM-SPEC-176"];
const ledgerPath="data/catalogues/phase4_1_unlinked_item_followup_biology_blastula_visual_card_2026_12_24.csv";
const ledger=parseCsv(await read(ledgerPath),ledgerPath);
assert.equal(ledger.length,1);
const rec=ledger[0];
assert.equal(rec.followup_id,"PH4.1-BIO-BLASTULA-CARD-01");
assert.equal(rec.item_id,ITEM);
assert.equal(rec.item_name,"Visual Card - T.S. of Mammalian Blastocyst (Blastula stage)");
assert.equal(rec.target_rbse_task_id,TASK);
assert.match(rec.rbse_source_scope,/2026–2027.*PDF page 145.*blastula stage/i);
assert.match(rec.rbse_source_scope,/2249c6233817ba625460a97b1fab829d57d5ce6842a19bb12be80794c40e7e34.*18,279,805 bytes/);
assert.match(rec.ncert_manual_evidence,/VA-42.*T\.S\. of Mammalian Blastocyst.*1 pc/i);
assert.match(rec.ncert_manual_evidence,/Exercise 40.*permanent slide, chart, model or photograph.*visual card VA-42/i);
assert.match(rec.uploaded_source_index_scope,/printed manual page 140.*indexed PDF page 145/i);
assert.match(rec.uploaded_source_index_scope,/NOT_VISUALLY_CHECKED_THIS_PASS/);
assert.match(rec.uploaded_source_index_scope,/9df41c69800ae3e8da8cac3fae265b8a6c4a4035e4deec16325c32b225309dcb/);
assert.equal(rec.relationship_type,"EXISTING_CANDIDATE_VISUAL_AID_ONLY_NOT_VERIFIED_ITEM_IDENTITY");
assert.equal(rec.candidate_link_state_before,"EXISTING_UNVERIFIED_CANDIDATE_ID_ALREADY_PRESENT");
assert.equal(rec.candidate_link_state_after,"EXISTING_UNVERIFIED_CANDIDATE_ID_RETAINED_UNCHANGED");
assert.equal(rec.task_candidate_status,"EXISTING_UNVERIFIED_VISUAL_AID_CANDIDATE_NOT_CONTENT_VERIFIED");
assert.equal(rec.promotion_status,"NOT_PROMOTED");
assert.equal(rec.operational_task_link_changed,"FALSE");
assert.equal(rec.inventory_or_stock_changed,"FALSE");
assert.match(rec.source_identity_status,/NOT_BYTE_AUTHENTICATED/);
assert.equal(rec.source_detail_visual_status,"NOT_VISUALLY_CHECKED_THIS_PASS");
assert.match(rec.manual_item_identity_status,/no uploaded SPEC-125-to-VA-42 exact item-identity crosswalk/i);
assert.match(rec.rights_status,/Do not copy NCERT VA-42 card artwork/i);
assert.match(rec.safety_and_expert_status,/NEEDS_QUALIFIED_BIOLOGY_SUBJECT_REVIEW/);
assert.match(rec.pdf_visual_review_limit,/MSCL_copy\.pdf.*65-page PDF.*does not match.*9df41c69800ae3e8da8cac3fae265b8a6c4a4035e4deec16325c32b225309dcb/i);

const spec=parseCsv(await read("data/catalogues/ncert_biology_with_microscope_spec_items.csv"),"source catalogue").filter(row=>row.source_row_id===ITEM);
assert.equal(spec.length,1);
assert.equal(spec[0].index_no,"125");
assert.equal(spec[0].printed_manual_page,"140");
assert.equal(spec[0].pdf_page,"145");
assert.equal(spec[0].source_item_label,"Visual Card - T.S. of Mammalian Blastocyst (Blastula stage)");
assert.equal(spec[0].labverse_category,"VISUAL_CARD");
assert.equal(spec[0].source_material,"NOT_VERIFIED");
assert.equal(spec[0].source_dimensions_technical_details,"NOT_VERIFIED");
assert.equal(spec[0].index_pdf_page,"4");
assert.equal(spec[0].detail_pdf_page_checked,"");
assert.equal(spec[0].detail_visual_audit_status,"NOT_VISUALLY_CHECKED_THIS_PASS");

const queue=parseCsv(await read("data/catalogues/biology_with_microscope_detail_audit_queue_2026_11_10.csv"),"detail queue").filter(row=>row.source_id===ITEM);
assert.equal(queue.length,1);
assert.equal(queue[0].queue_order,"100");
assert.equal(queue[0].printed_manual_page,"140");
assert.equal(queue[0].indexed_detail_pdf_page,"145");
assert.equal(queue[0].detail_visual_audit_status,"NOT_VISUALLY_CHECKED_THIS_PASS");

const cross=parseCsv(await read("data/catalogues/rbse_biology_practical_register_task_crosswalk_2026_11_30.csv"),"canonical crosswalk").filter(row=>row.canonical_task_id===TASK);
assert.equal(cross.length,1);
assert.equal(cross[0].candidate_item_count,"5");
assert.deepEqual(cross[0].candidate_source_item_ids.split(";"),ids);
assert.equal(cross[0].canonical_task_title,"Blastula stage of mammalian embryonic development");
assert.equal(cross[0].source_register_subject_row_ordinal,"31");
assert.equal(cross[0].rbse_source_file,"12_2027_copy.pdf");
assert.equal(cross[0].rbse_source_pdf_page_range,"144–147");
assert.equal(cross[0].rbse_source_official_byte_identity_status,"NOT_VERIFIED");
assert.equal(cross[0].rbse_source_page_image_review_status,"PAGE_IMAGE_REVIEWED_IN_THIS_RUN");
assert.ok(!cross[0].candidate_source_item_ids.split(";").includes("NCERT-BIO-WM-SPEC-122"));
const inventory=JSON.parse(await read("dashboard/data/inventory.json"));
const task=inventory.subjects.biology.tasks.find(row=>row.id===TASK);
assert.ok(task);
assert.deepEqual(task.sourceItemIds,ids);
assert.match(task.title,/Blastula stage of mammalian embryonic development/i);
assert.match(task.status,/DESIGN_ONLY.*MODEL_NOT_IMPLEMENTED.*TESTS_NOT_RUN/);

console.log("Biology Mammalian Blastula Visual Card role audit: PASS");
