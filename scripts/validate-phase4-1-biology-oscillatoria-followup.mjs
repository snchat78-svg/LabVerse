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
const load=async p=>csv(await read(p),p),ID="NCERT-BIO-WM-SPEC-142",TASK="RBSE-XI-BIO-SP-02";
const [l,q,idx,xi,mirror,six,cross,stock]=await Promise.all([
 load("data/catalogues/phase4_1_unlinked_item_followup_biology_oscillatoria_2026_12_25.csv"),
 load("data/catalogues/biology_with_microscope_detail_audit_queue_2026_11_10.csv"),
 load("data/catalogues/ncert_biology_with_microscope_index_audit_2026_11_10.csv"),
 load("data/catalogues/rbse_xi_biology_traceability.csv"),
 load("data/catalogues/rbse_xi_biology_traceability_consolidated.csv"),
 load("data/catalogues/rbse_six_pack_task_index_traceability.csv"),
 load("data/catalogues/rbse_biology_practical_register_task_crosswalk_2026_11_30.csv"),
 load("data/catalogues/stockroom_item_level_audit_2026_11_23.csv")
]);
assert.equal(l.length,1);const x=l[0];assert.equal(x.item_id,ID);assert.equal(x.item_name,"Permanent Slide - W.M. Oscillatoria");assert.equal(x.target_rbse_task_id,TASK);
assert.match(x.rbse_source_scope,/2025–2026.*Section B.*item 2.*Oscillatoria/);assert.match(x.rbse_source_scope,/rajeduboard\.rajasthan\.gov\.in/);
assert.match(x.ncert_comparator_scope,/Category \(F\).*W\.M\. Oscillatoria.*Exercise 2/);assert.match(x.ncert_comparator_scope,/ncert\.nic\.in/);
assert.match(x.uploaded_source_index_scope,/printed manual page 159.*indexed specification PDF page 164/);assert.match(x.uploaded_source_index_scope,/NOT_VISUALLY_CHECKED_THIS_PASS/);assert.match(x.uploaded_source_index_scope,/9df41c69800ae3e8da8cac3fae265b8a6c4a4035e4deec16325c32b225309dcb/);
assert.equal(x.relationship_type,"NCERT_OSCILLATORIA_PERMANENT_SLIDE_RBSE_SP02_EXISTING_CANDIDATE_ONLY_NOT_EXACT_ITEM_VERIFIED");
assert.match(x.supported_substep_scope,/already-present.*without adding a duplicate/i);assert.match(x.excluded_scope,/does not prove.*same physical\/design specification/i);assert.match(x.excluded_scope,/SPEC-104 Visual Card.*different catalogue modality/);
assert.equal(x.task_candidate_status,"CANDIDATE_MATCH_NOT_EXPERT_VERIFIED");assert.equal(x.promotion_status,"NOT_PROMOTED");assert.equal(x.operational_task_link_added,"FALSE");assert.equal(x.inventory_or_stock_changed,"FALSE");
assert.match(x.source_identity_status,/NOT_BYTE_AUTHENTICATED/);assert.equal(x.source_detail_visual_status,"NOT_VISUALLY_CHECKED_THIS_PASS");
assert.match(x.expert_and_safety_status,/NEEDS_QUALIFIED_BIOLOGY_REVIEW.*SAFETY_REVIEW_REQUIRED/);assert.match(x.rights_status,/reuse permission is not inferred/i);
const queued=q.find(r=>r.source_id===ID);assert.ok(queued);assert.equal(queued.queue_order,"117");assert.equal(queued.record_class,"PERMANENT_SLIDE");assert.equal(queued.printed_manual_page,"159");assert.equal(queued.indexed_detail_pdf_page,"164");assert.equal(queued.detail_visual_audit_status,"NOT_VISUALLY_CHECKED_THIS_PASS");
const index=idx.find(r=>r.source_id===ID);assert.ok(index);assert.equal(index.catalogue_item_label,x.item_name);assert.equal(index.index_pdf_page,"4");assert.equal(index.record_class,"PERMANENT_SLIDE");assert.equal(index.detail_visual_audit_status,"NOT_VISUALLY_CHECKED_THIS_PASS");
assert.equal(await read("data/catalogues/rbse_xi_biology_traceability.csv"),await read("data/catalogues/rbse_xi_biology_traceability_consolidated.csv"),"XI and consolidated mirror must remain byte-identical");
for(const [rows,field] of [[xi,"candidate_ncert_biology_source_item_ids"],[mirror,"candidate_ncert_biology_source_item_ids"],[six,"candidate_source_item_ids"]]){const r=rows.find(v=>v.rbse_task_id===TASK);assert.ok(r);assert.equal(r[field].split(";").filter(v=>v===ID).length,1,"the pre-existing reference must remain exactly once");}
const c=cross.find(r=>r.canonical_task_id===TASK);assert.ok(c);assert.equal(c.candidate_item_count,"16");assert.equal(c.candidate_source_item_ids.split(";").filter(v=>v===ID).length,1);
assert.equal(c.candidate_item_link_status,"CANDIDATE_ONLY_NOT_EXACT_ITEM_MATCH_NOT_PHYSICAL_STOCK");assert.equal(c.exact_catalogue_item_ids,"");assert.equal(c.exact_item_link_status,"NOT_ESTABLISHED_AUTHENTICATION_AND_ITEM_MATCH_REVIEW_OPEN");assert.equal(c.candidate_match_status,"CANDIDATE_MATCH_NOT_EXPERT_VERIFIED");
const inv=JSON.parse(await read("dashboard/data/inventory.json")),task=inv.subjects.biology.tasks.find(r=>r.id===TASK);assert.ok(task);assert.equal(task.sourceItemIds.filter(v=>v===ID).length,1);
const s=stock.find(r=>r.record_id===ID);assert.ok(s);assert.equal(s.class_links_from_tasks,"XI");assert.ok(s.linked_task_ids.split(";").includes(TASK));assert.match(s.record_evidence_status,/INDEX_ONLY.*individual slide page not inspected/);assert.match(s.record_status,/USER_UPLOADED_CANDIDATE.*NOT_BYTE_AUTHENTICATED/);assert.equal(s.asset_readiness,"NOT_ASSESSED");assert.equal(s.action_contract_readiness,"NOT_ASSESSED");
const report=await read("docs/PHASE_4_1_UNLINKED_ITEM_FOLLOWUP_BIOLOGY_OSCILLATORIA_2026_12_25.md");assert.match(report,/Category \(F\).*W\.M\. Oscillatoria/);assert.match(report,/session 2025–2026/);assert.match(report,/SPEC-104.*separate/);assert.match(report,/does not append another ID/);assert.match(report,/queue order 118.*SPEC-143/);
console.log("Biology SPEC-142 Oscillatoria candidate audit: PASS");
console.log("Existing candidate retained exactly once; 16-item canonical count and runtime reference unchanged.");
console.log("Detail-page inspection, source identity, expert/safety/rights review and physical-stock status remain open.");
