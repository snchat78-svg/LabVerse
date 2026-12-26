#!/usr/bin/env node
import assert from "node:assert/strict";
import {readFile} from "node:fs/promises";
const root=new URL("../",import.meta.url),read=async p=>readFile(new URL(p,root),"utf8");
function parseCsv(source,path){
 const rows=[];let row=[],value="",quoted=false;
 for(let i=0;i<source.length;i++){const c=source[i];if(quoted){if(c==='"'&&source[i+1]==='"'){value+='"';i++;}else if(c==='"')quoted=false;else value+=c;}else if(c==='"')quoted=true;else if(c===","){row.push(value);value="";}else if(c==="\n"){row.push(value.replace(/\r$/,""));rows.push(row);row=[];value="";}else if(c!=="\r")value+=c;}
 if(quoted)throw Error(path+": unterminated CSV quote");if(value.length||row.length){row.push(value);rows.push(row);}
 const headers=rows.shift();assert.ok(headers?.length,path+": missing header");assert.equal(new Set(headers).size,headers.length,path+": duplicate header");
 for(const [i,r] of rows.entries())assert.equal(r.length,headers.length,path+": width mismatch at row "+(i+2));
 return rows.filter(r=>r.some(x=>x.length)).map(r=>Object.fromEntries(headers.map((h,i)=>[h,r[i]??""])));
}
const split=v=>String(v||"").split(";").map(x=>x.trim()).filter(Boolean);
const ID="NCERT-BIO-WM-SPEC-149",ROOT_APEX="NCERT-BIO-WM-SPEC-150",TASK="RBSE-XI-BIO-SP-04";
const paths=[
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
const rows=await Promise.all(paths.map(async p=>parseCsv(await read(p),p)));
const [queue,index,spec,adjud,cross,gaps,primary,mirror,six,stock,register]=rows;
assert.equal(await read(paths[6]),await read(paths[7]),"primary/consolidated Biology XI traceability mirrors must remain byte-identical");
const inventory=JSON.parse(await read("dashboard/data/inventory.json"));
const task=inventory.subjects.biology.tasks.find(x=>x.id===TASK);
const get=(label,items,pred)=>{const found=items.filter(pred);assert.equal(found.length,1,label+" must occur exactly once");return found[0];};
const q=get("queue item",queue,x=>x.source_id===ID);
const ix=get("index audit item",index,x=>x.source_id===ID);
const item=get("catalogue item",spec,x=>x.source_row_id===ID);
const decision=get("SP-04 candidate adjudication",adjud,x=>x.catalogue_candidate_item_id===ID&&x.rbse_task_id===TASK);
const crossRow=get("canonical crosswalk task",cross,x=>x.canonical_task_id===TASK);
const gap=get("task-level gap register task",gaps,x=>x.rbse_task_id===TASK);
const primaryRow=get("primary XI traceability task",primary,x=>x.rbse_task_id===TASK);
const mirrorRow=get("consolidated XI traceability task",mirror,x=>x.rbse_task_id===TASK);
const sixRow=get("six-pack traceability task",six,x=>x.rbse_task_id===TASK);
const stockRow=get("stockroom record",stock,x=>x.record_id===ID);
const registerRow=get("RBSE practical register row",register,x=>x.class==="XI"&&x.subject==="Biology"&&x.source_file==="11_2027_copy.pdf"&&x.source_title?.includes("Plant/animal cells and tissues"));
assert.ok(task,"dashboard SP-04 missing");
assert.equal(q.queue_order,"124");assert.equal(q.index_no,"149");assert.equal(q.printed_manual_page,"166");assert.equal(q.indexed_detail_pdf_page,"171");assert.equal(q.index_pdf_page,"4");
assert.equal(q.item_label,"Permanent Slide - V.S. of Shoot Apex of a Dicot");
assert.equal(q.index_audit_status,"VISUALLY_CONFIRMED_IN_CURRENT_UPLOAD");assert.equal(q.detail_visual_audit_status,"NOT_VISUALLY_CHECKED_THIS_PASS");
assert.match(q.catalogue_evidence_status,/INDEX_ONLY/);
assert.equal(ix.specification_pdf_page,"171");assert.equal(ix.index_pdf_page,"4");assert.equal(ix.detail_visual_audit_status,"NOT_VISUALLY_CHECKED_THIS_PASS");
assert.equal(item.pdf_page,"171");assert.equal(item.source_material,"NOT_VERIFIED");assert.equal(item.source_dimensions_technical_details,"NOT_VERIFIED");
assert.equal(item.detail_visual_audit_status,"NOT_VISUALLY_CHECKED_THIS_PASS");
assert.equal(decision.record_id,"RBSE-XI-BIO-SP-04-ITEM-149");assert.equal(decision.decision_class,"POSSIBLE_ROLE_OR_VARIANT");
assert.equal(decision.promotion_status,"NOT_PROMOTED");assert.equal(decision.approval_status,"NOT_APPROVED");
assert.equal(decision.exact_catalogue_item_ids,"");assert.equal(decision.physical_stock_status,"NOT_ESTABLISHED");
assert.equal(decision.detail_visual_audit_status,"NOT_VISUALLY_CHECKED_THIS_PASS");
assert.match(decision.decision_notes,/Exercise 4, Section A/i);assert.match(decision.decision_notes,/meristem/i);
assert.match(decision.decision_notes,/not mapped to SP-05 \(onion root-tip\/grasshopper mitosis slides\) or SP-07 \(apical-bud-removal experimental setup\)/);
assert.equal(crossRow.candidate_item_count,"13");assert.equal(split(crossRow.candidate_source_item_ids).length,13);
assert.equal(split(crossRow.candidate_source_item_ids).filter(x=>x===ID).length,1);
assert.equal(gap.candidate_reference_count,"13");assert.equal(split(gap.candidate_source_item_ids).length,13);
assert.equal(split(gap.candidate_source_item_ids).filter(x=>x===ID).length,1);
assert.equal(task.sourceItemIds.length,13);assert.equal(task.sourceItemIds.filter(x=>x===ID).length,1);
assert.deepEqual(task.candidateAdjudicationCounts,{directSourceLabelCandidates:5,possibleRoleOrVariantCandidates:8,noVerifiedCatalogueEquivalentCandidates:0,requirementGapRecords:2});
for(const [label,values] of [["primary",primaryRow.candidate_ncert_biology_source_item_ids],["mirror",mirrorRow.candidate_ncert_biology_source_item_ids],["six-pack",sixRow.candidate_source_item_ids]]){
 assert.equal(split(values).filter(x=>x===ID).length,1,label+" must include SPEC-149 once");
 assert.equal(split(values).filter(x=>x===ROOT_APEX).length,1,label+" must retain SPEC-150 once");
 assert.equal(split(values).length,14,label+" legacy list should retain SPEC-077, SPEC-149 and SPEC-150");
 assert.ok(split(values).includes("NCERT-BIO-WM-SPEC-077"),label+" SPEC-077 comparator was removed");
}
assert.equal(registerRow.catalogue_item_ids,"");assert.equal(registerRow.mapping_status,"PENDING_ITEM_LEVEL_JOIN");
assert.equal(stockRow.linked_task_ids,TASK);assert.equal(stockRow.record_status,"USER_UPLOADED_CANDIDATE / NOT_BYTE_AUTHENTICATED");
assert.equal(stockRow.item_page_evidence,"ITEM_PAGE_NOT_PRESENT_IN_READ_MODEL");assert.equal(stockRow.procurement_or_supply_note,"1 per indexed slide");
assert.equal(stockRow.asset_readiness,"NOT_ASSESSED");assert.equal(stockRow.action_contract_readiness,"NOT_ASSESSED");
assert.match(stockRow.audit_flags,/SP04_MERISTEM_ROLE_VARIANT_CANDIDATE_ONLY/);assert.match(stockRow.audit_flags,/DETAIL_PAGE_NOT_INSPECTED/);
const ledger=parseCsv(await read("data/catalogues/phase4_1_unlinked_item_followup_biology_shoot_apex_2026_12_25.csv"),"follow-up ledger");
assert.equal(ledger.length,1);assert.equal(ledger[0].item_id,ID);assert.equal(ledger[0].relationship_type,"POSSIBLE_ROLE_OR_VARIANT");
assert.equal(ledger[0].operational_task_link_changed,"FALSE");assert.equal(ledger[0].physical_stock_or_procurement_changed,"FALSE");
assert.equal(ledger[0].promotion_status,"NOT_PROMOTED");assert.equal(ledger[0].source_detail_page_status,"NOT_VISUALLY_CHECKED_THIS_PASS");
assert.match(ledger[0].excluded_scope,/SP-05/);assert.match(ledger[0].excluded_scope,/SP-07/);
const report=await read("docs/PHASE_4_1_UNLINKED_ITEM_FOLLOWUP_BIOLOGY_SHOOT_APEX_2026_12_25.md");
assert.match(report,/Exercise 4, independently lists permanent vertical sections \(V\.S\.\) of shoot apex and root apex among the required slides \(Section A\)/);assert.match(report,/for meristem/);assert.match(report,/queue order \*\*126\*\*.*SPEC-151/);
assert.match(report,/detail page 171 remains NOT_VISUALLY_CHECKED_THIS_PASS/);assert.match(report,/RBSE-XI-BIO-SP-05:?\\s+onion[- ]root-tip/i);assert.match(report,/RBSE-XI-BIO-SP-07:?\\s+apical-bud-removal/i);
assert.ok(report.includes("https://ncert.nic.in/pdf/publication/sciencelaboratorymanuals/classXI/biology/kelm304.pdf"));
const workflow=await read(".github/workflows/labverse-source-data-check.yml");
assert.equal(workflow.split("Validate Phase 4.1 Biology SPEC-149 shoot apex meristem role audit").length-1,1);
assert.equal(workflow.split("Test Phase 4.1 Biology SPEC-149 shoot apex meristem role audit").length-1,1);
console.log("LabVerse Phase 4.1 Biology SPEC-149 shoot-apex meristem role audit: PASS");
console.log("Queue 124 / pages 166 and 171; index label is verified, individual detail page remains uninspected.");
console.log("SP-04 candidate count 13; SPEC-149 occurs once in canonical and each legacy view; SPEC-077 preserved.");
console.log("Possible role only; no exact item, physical stock, procurement, promotion or asset approval claimed.");
