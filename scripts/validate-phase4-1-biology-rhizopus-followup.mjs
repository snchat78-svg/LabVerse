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
const load=async p=>csv(await read(p),p),ID="NCERT-BIO-WM-SPEC-144",TASK="RBSE-XI-BIO-SP-02";
const [follow,q,idx,xi,mirror,six,cross,stock,register]=await Promise.all([
 load("data/catalogues/phase4_1_unlinked_item_followup_biology_rhizopus_2026_12_25.csv"),
 load("data/catalogues/biology_with_microscope_detail_audit_queue_2026_11_10.csv"),
 load("data/catalogues/ncert_biology_with_microscope_index_audit_2026_11_10.csv"),
 load("data/catalogues/rbse_xi_biology_traceability.csv"),
 load("data/catalogues/rbse_xi_biology_traceability_consolidated.csv"),
 load("data/catalogues/rbse_six_pack_task_index_traceability.csv"),
 load("data/catalogues/rbse_biology_practical_register_task_crosswalk_2026_11_30.csv"),
 load("data/catalogues/stockroom_item_level_audit_2026_11_23.csv"),
 load("data/curriculum/rbse_2026_27_practical_register_xi_xii.csv")
]);
assert.equal(follow.length,1);const f=follow[0];assert.equal(f.item_id,ID);assert.equal(f.item_name,"Permanent Slide - W.M. Rhizopus");assert.equal(f.target_rbse_task_id,TASK);
assert.match(f.rbse_source_scope,/2026–2027.*Section B spotting item 2.*Rhizopus/);assert.match(f.rbse_source_scope,/11_2027_copy\.pdf/);assert.match(f.rbse_source_scope,/23,343,499 bytes.*a1899f74bdf72303c0ada379c96b515f11ac3e61ba0d10c30f146b56e345a8c5/);assert.match(f.rbse_source_scope,/official-byte-identity status remains NOT_VERIFIED/);
assert.match(f.ncert_comparator_scope,/Category \(F\).*W\.M\. Rhizopus.*1 pc/);assert.match(f.ncert_comparator_scope,/Exercise 2.*Rhizopus.*permanent-slide/);assert.match(f.ncert_comparator_scope,/2025–2026.*Rhizopus.*permanent slides/);assert.match(f.ncert_comparator_scope,/ncert\.nic\.in/);
assert.match(f.uploaded_source_index_scope,/printed manual page 161.*indexed specification PDF page 166.*index PDF page 4/);assert.match(f.uploaded_source_index_scope,/NOT_VISUALLY_CHECKED_THIS_PASS/);assert.match(f.uploaded_source_index_scope,/9df41c69800ae3e8da8cac3fae265b8a6c4a4035e4deec16325c32b225309dcb/);
assert.equal(f.relationship_type,"NCERT_RHIZOPUS_PERMANENT_SLIDE_RBSE_SP02_EXISTING_CANDIDATE_ONLY_NOT_EXACT_ITEM_VERIFIED");
assert.match(f.supported_substep_scope,/existing candidate references exactly once/);assert.match(f.excluded_scope,/Does not prove.*same physical\/design slide/);
assert.equal(f.task_candidate_status,"CANDIDATE_MATCH_NOT_EXPERT_VERIFIED");assert.equal(f.promotion_status,"NOT_PROMOTED");assert.equal(f.operational_task_link_added,"FALSE");assert.equal(f.inventory_or_stock_changed,"FALSE");
assert.match(f.source_identity_status,/OFFICIAL_ORIGIN_NOT_VERIFIED.*NOT_BYTE_AUTHENTICATED/);assert.equal(f.source_detail_visual_status,"NOT_VISUALLY_CHECKED_THIS_PASS");assert.match(f.expert_and_safety_status,/NEEDS_QUALIFIED_BIOLOGY_REVIEW.*SAFETY_REVIEW_REQUIRED/);assert.match(f.rights_status,/reuse permission is not inferred/i);
const queued=q.find(r=>r.source_id===ID);assert.ok(queued);assert.equal(queued.queue_order,"119");assert.equal(queued.record_class,"PERMANENT_SLIDE");assert.equal(queued.item_label,f.item_name);assert.equal(queued.printed_manual_page,"161");assert.equal(queued.indexed_detail_pdf_page,"166");assert.equal(queued.index_pdf_page,"4");assert.equal(queued.detail_visual_audit_status,"NOT_VISUALLY_CHECKED_THIS_PASS");assert.match(queued.catalogue_evidence_status,/INDEX_ONLY/);
const index=idx.find(r=>r.source_id===ID);assert.ok(index);assert.equal(index.catalogue_item_label,f.item_name);assert.equal(index.printed_manual_page,"161");assert.equal(index.specification_pdf_page,"166");assert.equal(index.index_pdf_page,"4");assert.equal(index.detail_visual_audit_status,"NOT_VISUALLY_CHECKED_THIS_PASS");
const reg=register.find(r=>r.class==="XI"&&r.subject==="Biology"&&r.source_file==="11_2027_copy.pdf"&&r.source_title?.includes("Rhizopus"));assert.ok(reg);assert.equal(reg.pdf_pages,"133–134");assert.equal(reg.practical_kind,"SPOTTING");
assert.equal(await read("data/catalogues/rbse_xi_biology_traceability.csv"),await read("data/catalogues/rbse_xi_biology_traceability_consolidated.csv"),"XI and consolidated mirror must remain byte-identical");
for(const [rows,field] of [[xi,"candidate_ncert_biology_source_item_ids"],[mirror,"candidate_ncert_biology_source_item_ids"],[six,"candidate_source_item_ids"]]){const r=rows.find(v=>v.rbse_task_id===TASK);assert.ok(r);assert.equal(r[field].split(";").filter(v=>v===ID).length,1,"pre-existing one-to-many reference must remain exactly once");}
const c=cross.find(r=>r.canonical_task_id===TASK);assert.ok(c);assert.equal(c.candidate_item_count,"16");assert.equal(c.candidate_source_item_ids.split(";").filter(v=>v===ID).length,1);assert.equal(c.candidate_item_link_status,"CANDIDATE_ONLY_NOT_EXACT_ITEM_MATCH_NOT_PHYSICAL_STOCK");assert.equal(c.exact_catalogue_item_ids,"");assert.equal(c.exact_item_link_status,"NOT_ESTABLISHED_AUTHENTICATION_AND_ITEM_MATCH_REVIEW_OPEN");assert.equal(c.candidate_match_status,"CANDIDATE_MATCH_NOT_EXPERT_VERIFIED");
const inv=JSON.parse(await read("dashboard/data/inventory.json")),task=inv.subjects.biology.tasks.find(r=>r.id===TASK);assert.ok(task);assert.equal(task.sourceItemIds.filter(v=>v===ID).length,1);
const s=stock.find(r=>r.record_id===ID);assert.ok(s);assert.equal(s.name,f.item_name);assert.equal(s.record_type,"slide");assert.equal(s.class_links_from_tasks,"XI");assert.ok(s.linked_task_ids.split(";").includes(TASK));assert.equal(s.item_page_evidence,"ITEM_PAGE_NOT_PRESENT_IN_READ_MODEL");assert.match(s.record_evidence_status,/INDEX_ONLY.*individual slide page not inspected/);assert.match(s.record_status,/USER_UPLOADED_CANDIDATE.*NOT_BYTE_AUTHENTICATED/);assert.equal(s.procurement_or_supply_note,"1 per indexed slide");assert.equal(s.asset_readiness,"NOT_ASSESSED");assert.equal(s.action_contract_readiness,"NOT_ASSESSED");
const report=await read("docs/PHASE_4_1_UNLINKED_ITEM_FOLLOWUP_BIOLOGY_RHIZOPUS_2026_12_25.md");assert.match(report,/Category \(F\).*W\.M\. Rhizopus/);assert.match(report,/RBSE Class XI, session 2026–2027/);assert.match(report,/Exercise 2.*Rhizopus/);assert.match(report,/NCERT Class XI Biology Laboratory Manual \(2025–2026\)/);assert.match(report,/detail page remains.*NOT_VISUALLY_CHECKED_THIS_PASS/);assert.match(report,/does not establish an exact uploaded-item match/i);assert.match(report,/No duplicate was appended/);assert.match(report,/queue order 120.*SPEC-145/);
console.log("Biology SPEC-144 Rhizopus candidate audit: PASS");
console.log("RBSE registered Library-copy SHA-256 and byte count match; official-origin flag remains NOT_VERIFIED.");
console.log("NCERT kit-manual Category (F), Exercise 2 and 2025–2026 Exercise 2 support task-scope candidate only; item detail page remains uninspected.");
console.log("Existing task references retained exactly once; 16-item crosswalk and runtime/stock records unchanged.");
