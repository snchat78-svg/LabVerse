#!/usr/bin/env node
import assert from "node:assert/strict";
import {readFile} from "node:fs/promises";
const root=new URL("../",import.meta.url),read=async p=>readFile(new URL(p,root),"utf8");
function parseCsv(source,path){
 const rows=[];let row=[],value="",quoted=false;
 for(let i=0;i<source.length;i++){const c=source[i];if(quoted){if(c==='"'&&source[i+1]==='"'){value+='"';i++;}else if(c==='"')quoted=false;else value+=c;}else if(c==='"')quoted=true;else if(c===","){row.push(value);value="";}else if(c==="\n"){row.push(value.replace(/\r$/,""));rows.push(row);row=[];value="";}else if(c!=="\r")value+=c;}
 if(quoted)throw Error(path+": unterminated CSV quote");if(value.length||row.length){row.push(value.replace(/\r$/,""));rows.push(row);}
 const headers=rows.shift();assert.ok(headers?.length,path+": missing header");assert.equal(new Set(headers).size,headers.length,path+": duplicate header");
 for(const [i,r] of rows.entries())assert.equal(r.length,headers.length,path+": width mismatch at row "+(i+2));
 return rows.filter(r=>r.some(x=>x.length)).map(r=>Object.fromEntries(headers.map((h,i)=>[h,r[i]??""])));
}
const split=v=>String(v||"").split(";").map(x=>x.trim()).filter(Boolean);
const ID="NCERT-BIO-WM-SPEC-147",SHOOT_APEX="NCERT-BIO-WM-SPEC-149",ROOT_APEX="NCERT-BIO-WM-SPEC-150",TASK="RBSE-XI-BIO-SP-04";
const filePaths=[
"data/catalogues/biology_with_microscope_detail_audit_queue_2026_11_10.csv",
"data/catalogues/ncert_biology_with_microscope_index_audit_2026_11_10.csv",
"data/catalogues/ncert_biology_with_microscope_spec_items.csv",
"data/catalogues/rbse_xi_biology_spotting_candidate_adjudication_2026_11_30.csv",
"data/catalogues/rbse_biology_practical_register_task_crosswalk_2026_11_30.csv",
"data/catalogues/biology_task_level_gap_register.csv",
"data/catalogues/rbse_xi_biology_traceability.csv",
"data/catalogues/rbse_xi_biology_traceability_consolidated.csv",
"data/catalogues/rbse_six_pack_task_index_traceability.csv",
"data/catalogues/stockroom_item_level_audit_2026_11_23.csv",
"data/curriculum/rbse_2026_27_practical_register_xi_xii.csv"
];
const rows=await Promise.all(filePaths.map(async p=>parseCsv(await read(p),p)));
const [queue,index,spec,adjud,cross,gaps,primary,mirror,six,stock,register]=rows;
assert.equal(await read(filePaths[6]),await read(filePaths[7]),"primary/consolidated Biology XI mirrors must remain byte-identical");
const inventory=JSON.parse(await read("dashboard/data/inventory.json"));
const task=inventory.subjects.biology.tasks.find(x=>x.id===TASK);
const gap=gaps.find(x=>x.rbse_task_id===TASK);
const crossRow=cross.find(x=>x.canonical_task_id===TASK);
const decisionRows=adjud.filter(x=>x.rbse_task_id===TASK);
const decision=decisionRows.find(x=>x.catalogue_candidate_item_id===ID);
const gapRows=decisionRows.filter(x=>x.record_type==="REQUIREMENT_GAP");
const primaryRow=primary.find(x=>x.rbse_task_id===TASK);
const mirrorRow=mirror.find(x=>x.rbse_task_id===TASK);
const sixRow=six.find(x=>x.rbse_task_id===TASK);
const stockRow=stock.find(x=>x.record_id===ID);
const q=queue.find(x=>x.source_id===ID),ix=index.find(x=>x.source_id===ID),item=spec.find(x=>x.source_row_id===ID);
for(const [label,x] of Object.entries({task,gap,crossRow,decision,primaryRow,mirrorRow,sixRow,stockRow,q,ix,item}))assert.ok(x,label+" row missing");
assert.equal(decision.record_id,"RBSE-XI-BIO-SP-04-ITEM-147");
assert.equal(decision.decision_class,"POSSIBLE_ROLE_OR_VARIANT");
assert.equal(decision.decision_basis,"RELATED_ROLE_VARIANT_OR_FORMAT_REQUIRES_SUBJECT_ADJUDICATION");
assert.equal(decision.requirement_component,"Palisade and spongy leaf-mesophyll tissue microscopy subcomponent of RBSE-XI-BIO-SP-04");
assert.equal(decision.promotion_status,"NOT_PROMOTED");assert.equal(decision.approval_status,"NOT_APPROVED");
assert.equal(decision.exact_catalogue_item_ids,"");assert.equal(decision.physical_stock_status,"NOT_ESTABLISHED");
assert.equal(decision.detail_visual_audit_status,"NOT_VISUALLY_CHECKED_THIS_PASS");assert.equal(decision.detail_pdf_page_checked,"");
assert.match(decision.decision_notes,/NCERT Laboratory Manual: Biology Class XI, Exercise 4, Section B/i);
assert.match(decision.decision_notes,/spongy and palisade tissue/i);
assert.match(decision.decision_notes,/RBSE does not name Nerium/i);
assert.match(decision.decision_notes,/detail page 169 remains uninspected/i);
assert.equal(decision.source_upload_identity_status,"HISTORICAL_UPLOAD_VARIANT_HASH_RECORDED; OFFICIAL_BYTE_IDENTITY_NOT_VERIFIED");
assert.equal(decision.rights_status,"NCERT_UPLOADED_CONTENT_REUSE_RIGHTS_PENDING");
assert.equal(decision.expert_review_status,"NEEDS_BIOLOGY_SUBJECT_EXPERT_REVIEW");
assert.equal(decision.index_audit_source_sha256,"9df41c69800ae3e8da8cac3fae265b8a6c4a4035e4deec16325c32b225309dcb");
assert.equal(decision.index_audit_status,"VISUALLY_CONFIRMED_IN_CURRENT_UPLOAD");
assert.equal(q.queue_order,"122");assert.equal(q.index_no,"147");assert.equal(q.printed_manual_page,"164");assert.equal(q.indexed_detail_pdf_page,"169");assert.equal(q.index_pdf_page,"4");
assert.equal(q.detail_visual_audit_status,"NOT_VISUALLY_CHECKED_THIS_PASS");
assert.equal(q.catalogue_evidence_status,"INDEX_ONLY; individual slide page not inspected");
assert.equal(ix.specification_pdf_page,"169");assert.equal(ix.detail_visual_audit_status,"NOT_VISUALLY_CHECKED_THIS_PASS");
assert.equal(item.pdf_page,"169");assert.equal(item.source_material,"NOT_VERIFIED");assert.equal(item.source_dimensions_technical_details,"NOT_VERIFIED");
assert.equal(item.detail_visual_audit_status,"NOT_VISUALLY_CHECKED_THIS_PASS");
assert.equal(crossRow.candidate_item_count,"13");assert.equal(gap.candidate_reference_count,"13");
assert.equal(split(crossRow.candidate_source_item_ids).length,12);assert.equal(split(gap.candidate_source_item_ids).length,12);
assert.equal(task.sourceItemIds.length,12);assert.equal(task.sourceItemIds.filter(x=>x===ID).length,1);
for(const [label,ids] of [
 ["practical crosswalk",crossRow.candidate_source_item_ids],["task-level gap register",gap.candidate_source_item_ids],
 ["dashboard task",task.sourceItemIds.join(";")],["primary traceability",primaryRow.candidate_ncert_biology_source_item_ids],
 ["consolidated traceability",mirrorRow.candidate_ncert_biology_source_item_ids],["six-pack",sixRow.candidate_source_item_ids]
])assert.equal(split(ids).filter(x=>x===ID).length,1,label+" must retain SPEC-147 exactly once");
for(const [label,ids] of [["practical crosswalk",crossRow.candidate_source_item_ids],["task-level gap register",gap.candidate_source_item_ids],["dashboard task",task.sourceItemIds.join(";")],["primary traceability",primaryRow.candidate_ncert_biology_source_item_ids],["consolidated traceability",mirrorRow.candidate_ncert_biology_source_item_ids],["six-pack",sixRow.candidate_source_item_ids]]){assert.equal(split(ids).filter(x=>x===SHOOT_APEX).length,1,label+" must retain SPEC-149 exactly once");assert.equal(split(ids).filter(x=>x===ROOT_APEX).length,1,label+" must retain SPEC-150 exactly once");}
for(const ids of [primaryRow.candidate_ncert_biology_source_item_ids,mirrorRow.candidate_ncert_biology_source_item_ids,sixRow.candidate_source_item_ids]){
 assert.equal(split(ids).length,13);assert.ok(split(ids).includes("NCERT-BIO-WM-SPEC-077"));assert.equal(split(ids).filter(x=>x===SHOOT_APEX).length,1);
}
assert.equal(crossRow.candidate_item_link_status,"CANDIDATE_ONLY_NOT_EXACT_ITEM_MATCH_NOT_PHYSICAL_STOCK");
assert.equal(crossRow.exact_catalogue_item_ids,"");assert.equal(crossRow.exact_item_link_status,"NOT_ESTABLISHED_AUTHENTICATION_AND_ITEM_MATCH_REVIEW_OPEN");
assert.deepEqual(task.candidateAdjudicationCounts,{directSourceLabelCandidates:5,possibleRoleOrVariantCandidates:8,noVerifiedCatalogueEquivalentCandidates:0,requirementGapRecords:2});
assert.equal(decisionRows.length,14);assert.equal(gapRows.length,2);
assert.match(gap.unresolved_gap_text,/SPEC-147.*spongy and palisade tissue/i);
assert.match(gap.unresolved_gap_text,/does not name Nerium/i);
assert.match(gap.unresolved_gap_text,/guard cells are not specifically established/i);
assert.match(gap.unresolved_gap_text,/SPEC-077 is only an NCERT comparator for the cheek-cell preparation substep; it remains a separate comparator reference/i);
assert.equal(stockRow.linked_task_ids,TASK);assert.equal(stockRow.record_status,"USER_UPLOADED_CANDIDATE / NOT_BYTE_AUTHENTICATED");
assert.equal(stockRow.item_page_evidence,"ITEM_PAGE_NOT_PRESENT_IN_READ_MODEL");
assert.equal(stockRow.procurement_or_supply_note,"1 per indexed slide");
assert.equal(stockRow.asset_readiness,"NOT_ASSESSED");assert.equal(stockRow.action_contract_readiness,"NOT_ASSESSED");
assert.match(stockRow.audit_flags,/NCERT_MANUAL_ROLE_COMPARATOR_CONFIRMED/);
assert.match(stockRow.audit_flags,/TASK_ROLE_ONLY_NOT_EXACT_ITEM/);
assert.match(stockRow.audit_flags,/DETAIL_PAGE_NOT_INSPECTED/);
const reg=register.find(x=>x.class==="XI"&&x.subject==="Biology"&&x.source_file==="11_2027_copy.pdf"&&x.source_title?.includes("Plant/animal cells and tissues"));
assert.ok(reg);assert.equal(reg.pdf_pages,"133–134");assert.equal(reg.practical_kind,"SPOTTING");
assert.equal(reg.source_title,"Plant/animal cells and tissues via temporary/permanent slides (examples listed in source)");assert.equal(reg.catalogue_item_ids,"");assert.equal(reg.mapping_status,"PENDING_ITEM_LEVEL_JOIN");
const ledger=parseCsv(await read("data/catalogues/phase4_1_unlinked_item_followup_biology_nerium_2026_12_25.csv"),"Nerium ledger");
assert.equal(ledger.length,1);assert.equal(ledger[0].item_id,ID);assert.equal(ledger[0].existing_canonical_reference_count,"11");
assert.match(ledger[0].ncert_manual_comparator_scope,/Exercise 4, Section B/);
assert.equal(ledger[0].operational_task_link_changed,"FALSE");assert.equal(ledger[0].physical_stock_or_procurement_changed,"FALSE");
const report=await read("docs/PHASE_4_1_UNLINKED_ITEM_FOLLOWUP_BIOLOGY_NERIUM_2026_12_25.md");
assert.match(report,/Exercise 4, Section B/);assert.match(report,/spongy and palisade tissue/i);
assert.match(report,/The RBSE source does \*\*not\*\* name Nerium/);
assert.match(report,/detail page 169 remains `?NOT_VISUALLY_CHECKED_THIS_PASS`?/);
assert.match(report,/SPEC-077 as a separate cheek-cell preparation comparator/);
assert.match(report,/No 3D slide asset/);assert.match(report,/queue order 123.*SPEC-148/);
assert.ok(report.includes("https://ncert.nic.in/pdf/publication/sciencelaboratorymanuals/classXI/biology/kelm304.pdf"));
const workflow=await read(".github/workflows/labverse-source-data-check.yml");
assert.equal((workflow.match(/Validate Phase 4\.1 Biology SPEC-147 Nerium slide role audit/g)||[]).length,1);
assert.equal((workflow.match(/Test Phase 4\.1 Biology SPEC-147 Nerium slide role audit/g)||[]).length,1);
console.log("LabVerse Phase 4.1 Biology SPEC-147 Nerium slide-role audit: PASS");
console.log("Existing SP-04 reference occurs once; canonical candidate count remains 13; legacy SPEC-077 comparator remains separate.");
console.log("NCERT Exercise 4 supports spongy/palisade tissue only; exact RBSE Nerium match, uploaded detail page and physical stock remain unverified.");
console.log("No new task link, procurement, physical stock, 3D asset or simulator rule created.");
