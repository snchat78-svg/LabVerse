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
const load=async p=>csv(await read(p),p),ID="NCERT-BIO-WM-SPEC-146",TASK="RBSE-XI-BIO-SP-03",WRONG="RBSE-XI-BIO-SP-02";
const [primary,mirror,six,cross,stock,adjud,queue,index,register]=await Promise.all([
 load("data/catalogues/rbse_xi_biology_traceability.csv"),
 load("data/catalogues/rbse_xi_biology_traceability_consolidated.csv"),
 load("data/catalogues/rbse_six_pack_task_index_traceability.csv"),
 load("data/catalogues/rbse_biology_practical_register_task_crosswalk_2026_11_30.csv"),
 load("data/catalogues/stockroom_item_level_audit_2026_11_23.csv"),
 load("data/catalogues/rbse_xi_biology_spotting_candidate_adjudication_2026_11_30.csv"),
 load("data/catalogues/biology_with_microscope_detail_audit_queue_2026_11_10.csv"),
 load("data/catalogues/ncert_biology_with_microscope_index_audit_2026_11_10.csv"),
 load("data/curriculum/rbse_2026_27_practical_register_xi_xii.csv")
]);
const once=s=>String(s||"").split(";").filter(v=>v===ID).length;
const p=primary.find(x=>x.rbse_task_id===TASK),m=mirror.find(x=>x.rbse_task_id===TASK),s=six.find(x=>x.rbse_task_id===TASK),c=cross.find(x=>x.canonical_task_id===TASK);
assert.ok(p&&m&&s&&c);
for(const [label,record,field] of [["primary",p,"candidate_ncert_biology_source_item_ids"],["mirror",m,"candidate_ncert_biology_source_item_ids"],["six-pack",s,"candidate_source_item_ids"],["practical crosswalk",c,"candidate_source_item_ids"]]){
 const ids=record[field].split(";");assert.equal(ids.length,18,label+" candidate count");assert.equal(once(record[field]),1,label+" must contain SPEC-146 exactly once");
}
assert.equal(await read("data/catalogues/rbse_xi_biology_traceability.csv"),await read("data/catalogues/rbse_xi_biology_traceability_consolidated.csv"),"primary/consolidated Biology XI mirror must remain byte-identical");
assert.ok(!primary.find(x=>x.rbse_task_id===WRONG).candidate_ncert_biology_source_item_ids.split(";").includes(ID),"Amoeba must not map to plant/microbe SP-02");
assert.equal(c.candidate_item_count,"18");assert.equal(c.candidate_item_link_status,"CANDIDATE_ONLY_NOT_EXACT_ITEM_MATCH_NOT_PHYSICAL_STOCK");assert.equal(c.exact_catalogue_item_ids,"");assert.equal(c.exact_item_link_status,"NOT_ESTABLISHED_AUTHENTICATION_AND_ITEM_MATCH_REVIEW_OPEN");assert.equal(c.candidate_match_status,"CANDIDATE_MATCH_NOT_EXPERT_VERIFIED");assert.match(c.notes,/does not complete.*animal specimen set/i);
const inventory=JSON.parse(await read("dashboard/data/inventory.json")),task=inventory.subjects.biology.tasks.find(x=>x.id===TASK);assert.ok(task);assert.equal(task.sourceItemIds.length,18);assert.equal(task.sourceItemIds.filter(x=>x===ID).length,1);assert.equal(inventory.subjects.biology.inventory.filter(x=>x.id===ID).length,1);assert.equal(task.candidateAdjudicationCounts.directSourceLabelCandidates,14);assert.equal(task.candidateAdjudicationCounts.possibleRoleOrVariantCandidates,4);assert.equal(task.candidateAdjudicationCounts.requirementGapRecords,1);
const stockRow=stock.find(x=>x.record_id===ID);assert.ok(stockRow);assert.equal(stockRow.linked_task_ids,TASK);assert.equal(stockRow.class_links_from_tasks,"XI");assert.match(stockRow.audit_flags,/CANDIDATE_ONLY_TASK_LINK_ADDED/);assert.match(stockRow.audit_flags,/EXACT_ITEM_MATCH_NOT_ESTABLISHED/);assert.equal(stockRow.record_status,"USER_UPLOADED_CANDIDATE / NOT_BYTE_AUTHENTICATED");assert.equal(stockRow.item_page_evidence,"ITEM_PAGE_NOT_PRESENT_IN_READ_MODEL");assert.equal(stockRow.asset_readiness,"NOT_ASSESSED");assert.equal(stockRow.action_contract_readiness,"NOT_ASSESSED");assert.equal(stockRow.procurement_or_supply_note,"1 per indexed slide");
const decision=adjud.find(x=>x.catalogue_candidate_item_id===ID);assert.ok(decision);assert.equal(decision.rbse_task_id,TASK);assert.equal(decision.decision_class,"POSSIBLE_ROLE_OR_VARIANT");assert.equal(decision.promotion_status,"NOT_PROMOTED");assert.equal(decision.approval_status,"NOT_APPROVED");assert.equal(decision.detail_visual_audit_status,"NOT_VISUALLY_CHECKED_THIS_PASS");assert.match(decision.decision_notes,/Amoeba microscopy subcomponent only/);assert.equal(decision.exact_catalogue_item_ids,"");assert.equal(decision.physical_stock_status,"NOT_ESTABLISHED");
const gap=adjud.find(x=>x.record_id==="RBSE-XI-BIO-SP-03-GAP-01");assert.ok(gap);assert.equal(gap.decision_class,"NO_VERIFIED_CATALOGUE_EQUIVALENT");assert.match(gap.decision_notes,/does not establish a live\/preserved whole-organism specimen/i);
const q=queue.find(x=>x.source_id===ID),ix=index.find(x=>x.source_id===ID);assert.ok(q&&ix);assert.equal(q.queue_order,"121");assert.equal(q.printed_manual_page,"163");assert.equal(q.indexed_detail_pdf_page,"168");assert.equal(q.index_pdf_page,"4");assert.equal(q.detail_visual_audit_status,"NOT_VISUALLY_CHECKED_THIS_PASS");assert.equal(ix.specification_pdf_page,"168");assert.equal(ix.detail_visual_audit_status,"NOT_VISUALLY_CHECKED_THIS_PASS");
const reg=register.find(x=>x.class==="XI"&&x.subject==="Biology"&&x.source_file==="11_2027_copy.pdf"&&x.source_title?.includes("Amoeba"));assert.ok(reg);assert.equal(reg.pdf_pages,"133–134");assert.equal(reg.practical_kind,"SPOTTING");assert.equal(reg.catalogue_item_ids,"");assert.equal(reg.mapping_status,"PENDING_ITEM_LEVEL_JOIN");
const report=await read("docs/PHASE_4_1_UNLINKED_ITEM_FOLLOWUP_BIOLOGY_AMOEBA_2026_12_25.md");assert.match(report,/Section B spotting/);assert.match(report,/item 3/i);assert.match(report,/permanent-slide candidate/);assert.match(report,/POSSIBLE_ROLE_OR_VARIANT/);assert.match(report,/18 candidate references/);assert.match(report,/complete (?:the requested )?(?:live\/preserved )?animal specimen set/i);assert.match(report,/None proves that uploaded SPEC-146 is byte-identical to an NCERT source/i);assert.match(report,/queue order 122.*SPEC-147/);
console.log("Biology SPEC-146 Amoeba candidate audit: PASS");
console.log("Correct RBSE SP-03 animal-specimen subcomponent mapping; no SP-02 mapping.");
console.log("NCERT comparator support is candidate-only; uploaded item detail page remains uninspected.");
console.log("SPEC-146 retained once across five SP-03 views; list count 18; full-specimen requirement gap retained.");
console.log("No exact item join, operational link, physical stock, procurement, asset or simulator behaviour approved.");
