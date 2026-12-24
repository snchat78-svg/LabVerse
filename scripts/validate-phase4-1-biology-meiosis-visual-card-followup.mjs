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
const ITEM="NCERT-BIO-WM-SPEC-122",TASK="RBSE-XII-BIO-BN-03";
const expectedIds=["NCERT-BIO-WM-SPEC-047","NCERT-BIO-WM-SPEC-073","NCERT-BIO-WM-SPEC-060","NCERT-BIO-WM-SPEC-167","NCERT-BIO-WM-SPEC-168","NCERT-BIO-WM-SPEC-169","NCERT-BIO-WM-SPEC-170","NCERT-BIO-WM-SPEC-171","NCERT-BIO-WM-SPEC-172","NCERT-BIO-WM-SPEC-173","NCERT-BIO-WM-SPEC-174","NCERT-BIO-WM-SPEC-175","NCERT-BIO-WM-SPEC-176"];
const ledgerPath="data/catalogues/phase4_1_unlinked_item_followup_biology_meiosis_visual_card_2026_12_24.csv";
const follow=parseCsv(await read(ledgerPath),ledgerPath);
assert.equal(follow.length,1);
const rec=follow[0];
assert.equal(rec.followup_id,"PH4.1-BIO-MEIOSIS-CARD-01");
assert.equal(rec.item_id,ITEM);
assert.equal(rec.item_name,"Visual Card - Meiosis");
assert.equal(rec.target_rbse_task_id,TASK);
assert.match(rec.rbse_source_scope,/2026–2027.*PDF page 145.*permanent slide/i);
assert.match(rec.rbse_source_scope,/2249c6233817ba625460a97b1fab829d57d5ce6842a19bb12be80794c40e7e34/);
assert.match(rec.ncert_manual_evidence,/VA-39.*39_a.*39_e.*5 pcs/i);
assert.match(rec.ncert_manual_evidence,/Exercise 39.*VA-39a.*VA-39e.*AND permanent slides/i);
for(const stage of ["Prophase-I Leptotene-Zygotene","Prophase-I Pachytene","Prophase-I Diplotene-Diakinesis","Metaphase-I","Anaphase-I","Telophase-I","Metaphase-II","Anaphase-II","Telophase-II"]) assert.ok(rec.ncert_manual_evidence.includes(stage),stage+" slide evidence");
assert.match(rec.uploaded_source_index_scope,/printed manual page 133.*indexed PDF page 138/i);
assert.match(rec.uploaded_source_index_scope,/NOT_VISUALLY_CHECKED_THIS_PASS/);
assert.match(rec.uploaded_source_index_scope,/9df41c69800ae3e8da8cac3fae265b8a6c4a4035e4deec16325c32b225309dcb/);
assert.equal(rec.relationship_type,"MEIOSIS_VISUAL_AID_SUPPORT_ONLY_NOT_PERMANENT_SLIDE");
assert.match(rec.supported_substep_scope,/supplementary.*stage-recognition/i);
assert.match(rec.excluded_scope,/not a permanent microscope slide/i);
assert.match(rec.excluded_scope,/must not replace SPEC-167 through SPEC-175/i);
assert.equal(rec.task_candidate_status,"SUPPORTING_VISUAL_AID_ONLY_NOT_TASK_EQUIPMENT_CANDIDATE");
assert.equal(rec.promotion_status,"NOT_PROMOTED");
assert.equal(rec.operational_task_link_added,"FALSE");
assert.equal(rec.inventory_or_stock_changed,"FALSE");
assert.match(rec.source_identity_status,/NOT_BYTE_AUTHENTICATED/);
assert.equal(rec.source_detail_visual_status,"NOT_VISUALLY_CHECKED_THIS_PASS");
assert.match(rec.manual_item_identity_status,/no uploaded SPEC-122-to-VA-39a/);
assert.match(rec.rights_status,/Do not reproduce NCERT VA-39 card artwork/i);
assert.match(rec.safety_and_expert_status,/NEEDS_QUALIFIED_BIOLOGY_SUBJECT_REVIEW/);
assert.match(rec.pdf_visual_review_limit,/MSCL_copy\.pdf.*65-page scan.*does not match.*9df41c69800ae3e8da8cac3fae265b8a6c4a4035e4deec16325c32b225309dcb/i);

const spec=parseCsv(await read("data/catalogues/ncert_biology_with_microscope_spec_items.csv"),"source catalogue").filter(row=>row.source_row_id===ITEM);
assert.equal(spec.length,1);
assert.equal(spec[0].index_no,"122");
assert.equal(spec[0].printed_manual_page,"133");
assert.equal(spec[0].pdf_page,"138");
assert.equal(spec[0].source_item_label,"Visual Card - Meiosis");
assert.equal(spec[0].labverse_category,"VISUAL_CARD");
assert.equal(spec[0].source_material,"NOT_VERIFIED");
assert.equal(spec[0].source_dimensions_technical_details,"NOT_VERIFIED");
assert.equal(spec[0].index_pdf_page,"4");
assert.equal(spec[0].index_audit_status,"VISUALLY_CONFIRMED_IN_CURRENT_UPLOAD");
assert.equal(spec[0].index_audit_source_sha256,"9df41c69800ae3e8da8cac3fae265b8a6c4a4035e4deec16325c32b225309dcb");
assert.equal(spec[0].detail_pdf_page_checked,"");
assert.equal(spec[0].detail_visual_audit_status,"NOT_VISUALLY_CHECKED_THIS_PASS");
assert.equal(spec[0].detail_audit_source_sha256,"");

const queue=parseCsv(await read("data/catalogues/biology_with_microscope_detail_audit_queue_2026_11_10.csv"),"detail queue").filter(row=>row.source_id===ITEM);
assert.equal(queue.length,1);
assert.equal(queue[0].queue_order,"97");
assert.equal(queue[0].printed_manual_page,"133");
assert.equal(queue[0].indexed_detail_pdf_page,"138");
assert.equal(queue[0].detail_visual_audit_status,"NOT_VISUALLY_CHECKED_THIS_PASS");
assert.equal(queue[0].index_audit_upload_sha256,"9df41c69800ae3e8da8cac3fae265b8a6c4a4035e4deec16325c32b225309dcb");

const cross=parseCsv(await read("data/catalogues/rbse_biology_practical_register_task_crosswalk_2026_11_30.csv"),"canonical crosswalk").filter(row=>row.canonical_task_id===TASK);
assert.equal(cross.length,1);
assert.equal(cross[0].candidate_item_count,"13");
assert.deepEqual(cross[0].candidate_source_item_ids.split(";"),expectedIds);
assert.equal(cross[0].candidate_item_link_status,"CANDIDATE_ONLY_NOT_EXACT_ITEM_MATCH_NOT_PHYSICAL_STOCK");
assert.match(cross[0].canonical_task_title,/Meiosis stages using permanent slides/i);
assert.equal(cross[0].rbse_source_file,"12_2027_copy.pdf");
assert.equal(cross[0].rbse_source_pdf_page_range,"144–147");
assert.equal(cross[0].rbse_source_sha256,"2249c6233817ba625460a97b1fab829d57d5ce6842a19bb12be80794c40e7e34");
assert.equal(cross[0].rbse_source_bytes,"18279805");
assert.equal(cross[0].rbse_source_official_byte_identity_status,"NOT_VERIFIED");
assert.equal(cross[0].rbse_source_page_image_review_status,"PAGE_IMAGE_REVIEWED_IN_THIS_RUN");
assert.equal(cross[0].source_register_subject_row_ordinal,"28");
assert.ok(!cross[0].candidate_source_item_ids.split(";").includes(ITEM));

const trace=parseCsv(await read("data/catalogues/rbse_xii_biology_traceability.csv"),"XII traceability").filter(row=>row.rbse_task_id===TASK);
assert.equal(trace.length,1);
assert.deepEqual(trace[0].candidate_ncert_biology_source_item_ids.split(";"),expectedIds);
const gap=parseCsv(await read("data/catalogues/biology_task_level_gap_register.csv"),"task gap register").filter(row=>row.rbse_task_id===TASK);
assert.equal(gap.length,1);
assert.deepEqual(gap[0].candidate_source_item_ids.split(";"),expectedIds);
assert.equal(gap[0].candidate_reference_count,"13");

const inventory=JSON.parse(await read("dashboard/data/inventory.json"));
const task=inventory.subjects.biology.tasks.find(row=>row.id===TASK);
assert.ok(task);
assert.deepEqual(task.sourceItemIds,expectedIds,"runtime BN-03 IDs must remain unchanged");
assert.ok(!task.sourceItemIds.includes(ITEM));
assert.match(task.title,/Meiosis stages using permanent slides/i);
assert.match(task.status,/DESIGN_ONLY.*MODEL_NOT_IMPLEMENTED.*TESTS_NOT_RUN/);

console.log("Biology Meiosis Visual Card follow-up: PASS");
