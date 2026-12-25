#!/usr/bin/env node
import assert from "node:assert/strict";
import {readFile} from "node:fs/promises";
const root=new URL("../",import.meta.url),read=p=>readFile(new URL(p,root),"utf8");
function csv(source,path){
 const rows=[];let row=[],value="",quoted=false;
 for(let i=0;i<source.length;i++){const c=source[i];if(quoted){if(c==='"'&&source[i+1]==='"'){value+='"';i++;}else if(c==='"')quoted=false;else value+=c;}else if(c==='"')quoted=true;else if(c===","){row.push(value);value="";}else if(c==="\n"){row.push(value.replace(/\r$/,""));rows.push(row);row=[];value="";}else if(c!=="\r")value+=c;}
 if(quoted)throw Error(path+": unterminated CSV quote");if(value.length||row.length){row.push(value.replace(/\r$/,""));rows.push(row);}
 const h=rows.shift();assert.ok(h?.length,path+": missing header");assert.equal(new Set(h).size,h.length,path+": duplicate header");
 for(const [i,r] of rows.entries())assert.equal(r.length,h.length,path+": inconsistent columns at "+(i+2));
 return rows.filter(r=>r.some(v=>v.length)).map(r=>Object.fromEntries(h.map((k,i)=>[k,r[i]])));
}
const load=async p=>csv(await read(p),p),ID="NCERT-BIO-WM-SPEC-145",TASK="RBSE-XI-BIO-SP-02";
const [follow,q,idx,xi,mirror,six,cross,stock,register]=await Promise.all([
 load("data/catalogues/phase4_1_unlinked_item_followup_biology_yeast_budding_2026_12_25.csv"),
 load("data/catalogues/biology_with_microscope_detail_audit_queue_2026_11_10.csv"),
 load("data/catalogues/ncert_biology_with_microscope_index_audit_2026_11_10.csv"),
 load("data/catalogues/rbse_xi_biology_traceability.csv"),
 load("data/catalogues/rbse_xi_biology_traceability_consolidated.csv"),
 load("data/catalogues/rbse_six_pack_task_index_traceability.csv"),
 load("data/catalogues/rbse_biology_practical_register_task_crosswalk_2026_11_30.csv"),
 load("data/catalogues/stockroom_item_level_audit_2026_11_23.csv"),
 load("data/curriculum/rbse_2026_27_practical_register_xi_xii.csv")
]);
assert.equal(follow.length,1);const f=follow[0];assert.equal(f.item_id,ID);assert.equal(f.item_name,"Permanent Slide - W.M. Yeast Budding");assert.equal(f.target_rbse_task_id,TASK);
assert.match(f.rbse_source_scope,/2026–2027.*Section B spotting item 2.*Yeast/);assert.match(f.rbse_source_scope,/11_2027_copy\.pdf/);assert.match(f.rbse_source_scope,/23,343,499 bytes.*a1899f74bdf72303c0ada379c96b515f11ac3e61ba0d10c30f146b56e345a8c5/);assert.match(f.rbse_source_scope,/official-byte-identity status remains NOT_VERIFIED/);assert.match(f.rbse_source_scope,/RBSE names Yeast generically/);
assert.match(f.ncert_kit_manual_scope,/Category \(F\).*W\.M\. Yeast budding.*1 pc/);assert.match(f.ncert_kit_manual_scope,/Exercise 2.*Yeast budding.*permanent slides/);assert.match(f.ncert_kit_manual_scope,/ncert\.nic\.in/);
assert.match(f.ncert_class_xi_manual_scope,/2025–2026.*Saccharomyces \(Yeast\)/);assert.match(f.ncert_class_xi_manual_scope,/oval or spherical cells/);assert.match(f.ncert_class_xi_manual_scope,/chains of buds/);assert.match(f.ncert_class_xi_manual_scope,/ncert\.nic\.in/);
assert.match(f.uploaded_source_index_scope,/printed manual page 162.*indexed specification PDF page 167.*index PDF page 4/);assert.match(f.uploaded_source_index_scope,/NOT_VISUALLY_CHECKED_THIS_PASS/);assert.match(f.uploaded_source_index_scope,/9df41c69800ae3e8da8cac3fae265b8a6c4a4035e4deec16325c32b225309dcb/);
assert.equal(f.relationship_type,"NCERT_YEAST_BUDDING_PERMANENT_SLIDE_RBSE_SP02_EXISTING_CANDIDATE_ONLY_NOT_EXACT_ITEM_VERIFIED");
assert.match(f.supported_substep_scope,/existing candidate references exactly once/);assert.match(f.excluded_scope,/Does not prove.*same physical\/design slide/);assert.match(f.excluded_scope,/A permanent-slide record is not interchangeable/);
assert.equal(f.task_candidate_status,"CANDIDATE_MATCH_NOT_EXPERT_VERIFIED");assert.equal(f.promotion_status,"NOT_PROMOTED");assert.equal(f.operational_task_link_added,"FALSE");assert.equal(f.inventory_or_stock_changed,"FALSE");
assert.match(f.source_identity_status,/OFFICIAL_ORIGIN_NOT_VERIFIED.*NOT_BYTE_AUTHENTICATED/);assert.equal(f.source_detail_visual_status,"NOT_VISUALLY_CHECKED_THIS_PASS");assert.match(f.expert_and_safety_status,/NEEDS_QUALIFIED_BIOLOGY_REVIEW.*SAFETY_REVIEW_REQUIRED/);assert.match(f.rights_status,/reuse permission is not inferred/i);
const queued=q.find(r=>r.source_id===ID);assert.ok(queued);assert.equal(queued.queue_order,"120");assert.equal(queued.record_class,"PERMANENT_SLIDE");assert.equal(queued.item_label,f.item_name);assert.equal(queued.printed_manual_page,"162");assert.equal(queued.indexed_detail_pdf_page,"167");assert.equal(queued.index_pdf_page,"4");assert.equal(queued.detail_visual_audit_status,"NOT_VISUALLY_CHECKED_THIS_PASS");assert.match(queued.catalogue_evidence_status,/INDEX_ONLY/);
const index=idx.find(r=>r.source_id===ID);assert.ok(index);assert.equal(index.catalogue_item_label,f.item_name);assert.equal(index.printed_manual_page,"162");assert.equal(index.specification_pdf_page,"167");assert.equal(index.index_pdf_page,"4");assert.equal(index.detail_visual_audit_status,"NOT_VISUALLY_CHECKED_THIS_PASS");
const reg=register.find(r=>r.class==="XI"&&r.subject==="Biology"&&r.source_file==="11_2027_copy.pdf"&&r.source_title?.toLowerCase().includes("yeast"));assert.ok(reg);assert.equal(reg.pdf_pages,"133–134");assert.equal(reg.practical_kind,"SPOTTING");
assert.equal(await read("data/catalogues/rbse_xi_biology_traceability.csv"),await read("data/catalogues/rbse_xi_biology_traceability_consolidated.csv"),"XI and consolidated mirror must remain byte-identical");
for(const [rows,field,count] of [[xi,"candidate_ncert_biology_source_item_ids",20],[mirror,"candidate_ncert_biology_source_item_ids",20],[six,"candidate_source_item_ids",20]]){const r=rows.find(v=>v.rbse_task_id===TASK);assert.ok(r);const ids=r[field].split(";");assert.equal(ids.length,count);assert.equal(ids.filter(v=>v===ID).length,1,"preserve existing one-to-many reference exactly once");}
const c=cross.find(r=>r.canonical_task_id===TASK);assert.ok(c);assert.equal(c.candidate_item_count,"16");assert.equal(c.candidate_source_item_ids.split(";").length,16);assert.equal(c.candidate_source_item_ids.split(";").filter(v=>v===ID).length,1);assert.equal(c.candidate_item_link_status,"CANDIDATE_ONLY_NOT_EXACT_ITEM_MATCH_NOT_PHYSICAL_STOCK");assert.equal(c.exact_catalogue_item_ids,"");assert.equal(c.exact_item_link_status,"NOT_ESTABLISHED_AUTHENTICATION_AND_ITEM_MATCH_REVIEW_OPEN");assert.equal(c.candidate_match_status,"CANDIDATE_MATCH_NOT_EXPERT_VERIFIED");
const inv=JSON.parse(await read("dashboard/data/inventory.json")),task=inv.subjects.biology.tasks.find(r=>r.id===TASK);assert.ok(task);assert.equal(task.sourceItemIds.length,16);assert.equal(task.sourceItemIds.filter(v=>v===ID).length,1);
const s=stock.find(r=>r.record_id===ID);assert.ok(s);assert.equal(s.name,f.item_name);assert.equal(s.record_type,"slide");assert.equal(s.class_links_from_tasks,"XI");assert.ok(s.linked_task_ids.split(";").includes(TASK));assert.equal(s.item_page_evidence,"ITEM_PAGE_NOT_PRESENT_IN_READ_MODEL");assert.match(s.record_evidence_status,/INDEX_ONLY.*individual slide page not inspected/);assert.match(s.record_status,/USER_UPLOADED_CANDIDATE.*NOT_BYTE_AUTHENTICATED/);assert.equal(s.procurement_or_supply_note,"1 per indexed slide");assert.equal(s.asset_readiness,"NOT_ASSESSED");assert.equal(s.action_contract_readiness,"NOT_ASSESSED");
const report=await read("docs/PHASE_4_1_UNLINKED_ITEM_FOLLOWUP_BIOLOGY_YEAST_BUDDING_2026_12_25.md");assert.match(report,/Category \(F\).*W\.M\. Yeast budding/);assert.match(report,/RBSE Class XI, session 2026–2027/);assert.match(report,/This confirms generic Yeast specimen-identification scope/);assert.match(report,/Saccharomyces \(Yeast\)/);assert.match(report,/individual item detail page remains NOT_VISUALLY_CHECKED_THIS_PASS/);assert.match(report,/does not authenticate the uploaded SPEC-145 detail page/i);assert.match(report,/20 candidate references/);assert.match(report,/crosswalk and dashboard task have 16/);assert.match(report,/No duplicate was appended/);assert.match(report,/queue order 121.*SPEC-146/);
console.log("Biology SPEC-145 Yeast Budding candidate audit: PASS");
console.log("RBSE registered Library-copy hash/size match; NCERT kit manual explicitly lists W.M. Yeast budding and Exercise 2.");
console.log("NCERT Class XI 2025–2026 manual provides Saccharomyces budding morphology comparator; uploaded detail page remains uninspected.");
console.log("20-reference traceability views and 16-reference crosswalk/dashboard preserved; SPEC-145 remains exactly once in each.");
