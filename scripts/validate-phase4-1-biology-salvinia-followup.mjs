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
 return rows.filter(values=>values.some(value=>value.length))
  .map(values=>Object.fromEntries(headers.map((header,index)=>[header,values[index]??""])));
}
const ITEM="NCERT-BIO-WM-SPEC-139", TASK="RBSE-XI-BIO-SP-02";
const oldIds=["NCERT-BIO-WM-SPEC-103","NCERT-BIO-WM-SPEC-104","NCERT-BIO-WM-SPEC-105","NCERT-BIO-WM-SPEC-106","NCERT-BIO-WM-SPEC-107","NCERT-BIO-WM-SPEC-108","NCERT-BIO-WM-SPEC-109","NCERT-BIO-WM-SPEC-110","NCERT-BIO-WM-SPEC-111","NCERT-BIO-WM-SPEC-112","NCERT-BIO-WM-SPEC-135","NCERT-BIO-WM-SPEC-136","NCERT-BIO-WM-SPEC-142","NCERT-BIO-WM-SPEC-143","NCERT-BIO-WM-SPEC-144","NCERT-BIO-WM-SPEC-145"];
const expectedIds=[...oldIds,ITEM,"NCERT-BIO-WM-SPEC-140","NCERT-BIO-WM-SPEC-138","NCERT-BIO-WM-SPEC-141"];
const ledgerPath="data/catalogues/phase4_1_unlinked_item_followup_biology_salvinia_2026_12_24.csv";
const ledger=parseCsv(await read(ledgerPath),ledgerPath);
assert.equal(ledger.length,1);
const rec=ledger[0];
assert.equal(rec.followup_id,"PH4.1-BIO-SALVINIA-01");
assert.equal(rec.item_id,ITEM);
assert.equal(rec.item_name,"Embedded Specimen - Salvinia");
assert.equal(rec.target_rbse_task_id,TASK);
assert.match(rec.rbse_source_scope,/spotting Section B item 2 lists Fern/i);
assert.match(rec.ncert_comparator_scope,/Figure 3\.3.*printed p\.31.*Pteridophytes.*Fern.*Salvinia/i);
assert.match(rec.uploaded_source_index_scope,/PDF p\.161.*printed p\.156/i);
assert.match(rec.uploaded_source_index_scope,/not inspected/i);
assert.match(rec.uploaded_source_index_scope,/9df41c69800ae3e8da8cac3fae265b8a6c4a4035e4deec16325c32b225309dcb/);
assert.equal(rec.relationship_type,"NCERT_PTERIDOPHYTE_GROUP_SPOTTING_COMPARATOR_CANDIDATE_ONLY");
assert.match(rec.supported_substep_scope,/Pteridophyte\/fern group/i);
assert.match(rec.excluded_scope,/does not establish.*RBSE specifically asks for Salvinia/i);
assert.equal(rec.task_candidate_status,"CANDIDATE_MATCH_NOT_EXPERT_VERIFIED");
assert.equal(rec.promotion_status,"NOT_PROMOTED");
assert.equal(rec.operational_task_link_added,"FALSE");
assert.equal(rec.inventory_or_stock_changed,"FALSE");
assert.match(rec.source_identity_status,/NOT_BYTE_AUTHENTICATED/);
assert.equal(rec.source_detail_visual_status,"NOT_VISUALLY_CHECKED_THIS_PASS");
assert.match(rec.taxonomic_identity_and_provenance_status,/require Biology expert verification/i);
assert.match(rec.rights_status,/no republication or digital-package reuse permission/i);
assert.match(rec.safety_and_expert_status,/SAFETY_REVIEW_REQUIRED/);
assert.match(rec.pdf_visual_review_limit,/detail page was not visually inspected/i);

const spec=parseCsv(await read("data/catalogues/ncert_biology_with_microscope_spec_items.csv"),"source catalogue")
 .filter(row=>row.source_row_id===ITEM);
assert.equal(spec.length,1);
assert.equal(spec[0].index_no,"139");
assert.equal(spec[0].source_item_label,"Embedded Specimen - Salvinia");
assert.equal(spec[0].printed_manual_page,"156");
assert.equal(spec[0].pdf_page,"161");
assert.equal(spec[0].labverse_category,"EMBEDDED_SPECIMEN");
assert.equal(spec[0].source_material,"NOT_VERIFIED");
assert.equal(spec[0].source_dimensions_technical_details,"NOT_VERIFIED");
assert.match(spec[0].evidence_status,/INDEX_ONLY; individual page not inspected/);
assert.equal(spec[0].index_pdf_page,"4");
assert.equal(spec[0].index_audit_status,"VISUALLY_CONFIRMED_IN_CURRENT_UPLOAD");
assert.equal(spec[0].index_audit_source_sha256,"9df41c69800ae3e8da8cac3fae265b8a6c4a4035e4deec16325c32b225309dcb");
assert.equal(spec[0].detail_pdf_page_checked,"");
assert.equal(spec[0].detail_visual_audit_status,"NOT_VISUALLY_CHECKED_THIS_PASS");
assert.equal(spec[0].detail_audit_source_sha256,"");

const xiText=await read("data/catalogues/rbse_xi_biology_traceability.csv");
const xiMirror=await read("data/catalogues/rbse_xi_biology_traceability_consolidated.csv");
assert.equal(xiText,xiMirror,"XI consolidated mirror must remain byte-identical");
for(const [path,field] of [
 ["data/catalogues/rbse_xi_biology_traceability.csv","candidate_ncert_biology_source_item_ids"],
 ["data/catalogues/rbse_xi_biology_traceability_consolidated.csv","candidate_ncert_biology_source_item_ids"],
 ["data/catalogues/rbse_six_pack_task_index_traceability.csv","candidate_source_item_ids"]
]){
 const rows=parseCsv(await read(path),path);
 const found=rows.filter(row=>row.rbse_task_id===TASK);
 assert.equal(found.length,1,path+": exactly one SP-02 row");
 assert.deepEqual(found[0][field].split(";"),expectedIds,path+": preserve original candidate order and append audited SPEC-139/140/138/141 references exactly once");
 assert.equal(new Set(found[0][field].split(";")).size,expectedIds.length,path+": no duplicate candidate ID");
 assert.equal(found[0].candidate_match_status,"CANDIDATE_MATCH_NOT_EXPERT_VERIFIED");
 assert.match(found[0].source_evidence_status,/FIGURE_3_3_PTERIDOPHYTE_GROUP_COMPARATOR/);
 assert.match(found[0].unresolved_gaps,/does not prove the uploaded item.*RBSE specifically requires Salvinia|not proof of exact kit identity, RBSE-required Salvinia/i);
 assert.match(found[0].implementation_status,/DESIGN_ONLY/);
}

const canonical=parseCsv(await read("data/catalogues/rbse_biology_practical_register_task_crosswalk_2026_11_30.csv"),"canonical task crosswalk")
 .filter(row=>row.canonical_task_id===TASK);
assert.equal(canonical.length,1);
assert.equal(canonical[0].candidate_item_count,"16");
assert.ok(!canonical[0].candidate_source_item_ids.split(";").includes(ITEM));
assert.equal(canonical[0].exact_catalogue_item_ids,"");
assert.equal(canonical[0].candidate_item_link_status,"CANDIDATE_ONLY_NOT_EXACT_ITEM_MATCH_NOT_PHYSICAL_STOCK");

const inventory=JSON.parse(await read("dashboard/data/inventory.json"));
const task=inventory.subjects.biology.tasks.find(row=>row.id===TASK);
assert.ok(task);
assert.ok(!(task.sourceItemIds??[]).includes(ITEM));
const stock=parseCsv(await read("data/catalogues/stockroom_item_level_audit_2026_11_23.csv"),"stockroom item audit")
 .filter(row=>row.record_id===ITEM);
assert.equal(stock.length,1);
assert.equal(stock[0].class_links_from_tasks,"NOT_LINKED");
assert.equal(stock[0].linked_task_ids,"");
assert.equal(stock[0].item_page_evidence,"ITEM_PAGE_NOT_PRESENT_IN_READ_MODEL");
const frozen=parseCsv(await read("data/catalogues/unlinked_inventory_reconciliation_2026_12_08.csv"),"frozen reconciliation")
 .filter(row=>row.item_id===ITEM);
assert.equal(frozen.length,1);
assert.equal(frozen[0].existing_candidate_task_ids,"");
assert.equal(frozen[0].reconciliation_status,"NO_TASK_CANDIDATE_FOUND_WITHIN_REVIEWED_SCOPE");
assert.equal(frozen[0].task_link_added,"FALSE");
assert.equal(frozen[0].catalogue_mutated,"FALSE");

const report=await read("docs/PHASE_4_1_UNLINKED_ITEM_FOLLOWUP_BIOLOGY_SALVINIA_2026_12_24.md");
assert.match(report,/Figure 3\.3 \(printed p\.31\)/);
assert.match(report,/Fern and Salvinia/);
assert.match(report,/NOT_PROMOTED/);
assert.match(report,/authenticate this copy against the registered original NCERT specification/i);
assert.match(report,/NOT_VISUALLY_CHECKED_THIS_PASS/);
assert.match(report,/does not establish that the RBSE spotting station specifically requires Salvinia/i);
assert.match(report,/no NCERT illustration, photo, textbook page image or copied lesson text/i);

const workflow=await read(".github/workflows/labverse-source-data-check.yml");
assert.match(workflow,/phase4_1_unlinked_item_followup_biology_salvinia_2026_12_24\.csv/);
assert.match(workflow,/docs\/PHASE_4_1_UNLINKED_ITEM_FOLLOWUP_BIOLOGY_SALVINIA_2026_12_24\.md/);
assert.match(workflow,/node scripts\/validate-phase4-1-biology-salvinia-followup\.mjs/);
assert.match(workflow,/node --test scripts\/tests\/phase4-1-biology-salvinia-followup\.test\.mjs/);
console.log("LabVerse Phase 4.1 Biology Salvinia follow-up: PASS");
console.log("One taxonomy/group comparator candidate appended; no operational mapping or promotion.");
