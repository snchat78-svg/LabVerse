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
const ITEM="NCERT-BIO-WM-SPEC-074";
const TASK="RBSE-XI-BIO-BM-04";
const oldIds="NCERT-BIO-WM-SPEC-003;NCERT-BIO-WM-SPEC-057;NCERT-BIO-WM-SPEC-065;NCERT-BIO-WM-SPEC-069;NCERT-BIO-WM-SPEC-078;NCERT-BIO-WM-SPEC-070";
const expectedIds=oldIds+";"+ITEM;
const ledgerPath="data/catalogues/phase4_1_unlinked_item_followup_biology_cotton_roll_2026_12_24.csv";
const ledger=parseCsv(await read(ledgerPath),ledgerPath);
assert.equal(ledger.length,1);
const record=ledger[0];
assert.equal(record.followup_id,"PH4.1-BIO-COTTON-01");
assert.equal(record.item_id,ITEM);
assert.equal(record.item_name,"Cotton Roll");
assert.equal(record.target_rbse_task_id,TASK);
assert.equal(record.manual_exercise,"Exercise 24");
assert.equal(record.manual_printed_page,"Printed p.40");
assert.equal(record.manual_item_index_number,"75");
assert.match(record.manual_evidence_scope,/lists cotton and describes cotton being placed/i);
assert.match(record.supported_substep_scope,/general cotton placement/i);
assert.match(record.excluded_scope,/does not establish that the manual's item-index no.75 is the same identifier/i);
assert.equal(record.relationship_type,"NCERT_PREPARATION_STEP_COMPARATOR_CANDIDATE_ONLY");
assert.equal(record.task_candidate_status,"CANDIDATE_MATCH_NOT_EXPERT_VERIFIED");
assert.equal(record.promotion_status,"NOT_PROMOTED");
assert.equal(record.operational_task_link_added,"FALSE");
assert.equal(record.inventory_or_stock_changed,"FALSE");
assert.match(record.source_identity_status,/NOT_BYTE_AUTHENTICATED/);
assert.match(record.source_detail_visual_status,/NOT_VISUALLY_CHECKED_THIS_PASS/);
assert.match(record.rights_status,/ALL RIGHTS RESERVED/);
assert.match(record.rights_status,/no reuse licence or permission/i);
assert.match(record.pdf_visual_review_limit,/only extracted text layer/i);

const source=parseCsv(await read("data/catalogues/ncert_biology_with_microscope_spec_items.csv"),"Biology source catalogue")
  .filter(row=>row.source_row_id===ITEM);
assert.equal(source.length,1);
assert.equal(source[0].source_item_label,"Cotton Roll");
assert.equal(source[0].printed_manual_page,"83");
assert.equal(source[0].pdf_page,"88");
assert.equal(source[0].source_material,"Cotton");
assert.equal(source[0].source_dimensions_technical_details,"Weight 50 g");
assert.equal(source[0].source_quantity,"2");
assert.equal(source[0].evidence_status,"OCR_TEXT");
assert.equal(source[0].index_pdf_page,"3");
assert.equal(source[0].index_audit_status,"VISUALLY_CONFIRMED_IN_CURRENT_UPLOAD");
assert.equal(source[0].detail_visual_audit_status,"NOT_VISUALLY_CHECKED_THIS_PASS");
assert.equal(source[0].index_audit_source_sha256,"9df41c69800ae3e8da8cac3fae265b8a6c4a4035e4deec16325c32b225309dcb");
assert.equal(source[0].detail_audit_source_sha256,"");

const xiText=await read("data/catalogues/rbse_xi_biology_traceability.csv");
const xiMirror=await read("data/catalogues/rbse_xi_biology_traceability_consolidated.csv");
assert.equal(xiText,xiMirror,"XI consolidated mirror must remain byte-identical");
const xi=parseCsv(xiText,"XI traceability");
const six=parseCsv(await read("data/catalogues/rbse_six_pack_task_index_traceability.csv"),"six-pack task index");
for(const [rows,field,label] of [
  [xi,"candidate_ncert_biology_source_item_ids","XI traceability"],
  [parseCsv(xiMirror,"XI consolidated"),"candidate_ncert_biology_source_item_ids","XI consolidated"],
  [six,"candidate_source_item_ids","six-pack"]
]){
  const found=rows.filter(row=>row.rbse_task_id===TASK);
  assert.equal(found.length,1,label+": one BM-04 row expected");
  assert.equal(found[0][field],expectedIds,label+": preserve original six IDs/order and append SPEC-074 exactly once");
  assert.equal(found[0].candidate_match_status,"CANDIDATE_MATCH_NOT_EXPERT_VERIFIED");
  assert.match(found[0].implementation_status,/DESIGN_ONLY/);
  assert.match(found[0].unresolved_gaps,/manual's item-index no\.75 is not equated to uploaded specification SPEC-074/i);
}

const crosswalk=parseCsv(await read("data/catalogues/rbse_biology_practical_register_task_crosswalk_2026_11_30.csv"),"canonical Biology crosswalk")
  .filter(row=>row.canonical_task_id===TASK);
assert.equal(crosswalk.length,1);
assert.equal(crosswalk[0].candidate_item_count,"6");
assert.equal(crosswalk[0].exact_catalogue_item_ids,"");
assert.ok(!crosswalk[0].candidate_source_item_ids.split(";").includes(ITEM));
assert.equal(crosswalk[0].candidate_item_link_status,"CANDIDATE_ONLY_NOT_EXACT_ITEM_MATCH_NOT_PHYSICAL_STOCK");

const inventory=JSON.parse(await read("dashboard/data/inventory.json"));
const itemRows=inventory.subjects.biology.inventory.filter(row=>row.id===ITEM);
assert.equal(itemRows.length,1);
assert.equal(itemRows[0].status,"USER_UPLOADED_CANDIDATE / NOT_BYTE_AUTHENTICATED");
const task=inventory.subjects.biology.tasks.find(row=>row.id===TASK);
assert.ok(task);
assert.ok(!(task.sourceItemIds??[]).includes(ITEM));

const stock=parseCsv(await read("data/catalogues/stockroom_item_level_audit_2026_11_23.csv"),"stockroom item audit")
  .filter(row=>row.record_id===ITEM);
assert.equal(stock.length,1);
assert.equal(stock[0].class_links_from_tasks,"NOT_LINKED");
assert.equal(stock[0].linked_task_ids,"");
assert.equal(stock[0].item_page_evidence,"ITEM_PAGE_NOT_PRESENT_IN_READ_MODEL");

const frozen=parseCsv(await read("data/catalogues/unlinked_inventory_reconciliation_2026_12_08.csv"),"frozen unlinked inventory")
  .filter(row=>row.item_id===ITEM);
assert.equal(frozen.length,1);
assert.equal(frozen[0].reconciliation_status,"NO_TASK_CANDIDATE_FOUND_WITHIN_REVIEWED_SCOPE");
assert.equal(frozen[0].existing_candidate_task_ids,"");
assert.equal(frozen[0].task_link_added,"FALSE");
assert.equal(frozen[0].catalogue_mutated,"FALSE");

const report=await read("docs/PHASE_4_1_UNLINKED_ITEM_FOLLOWUP_BIOLOGY_COTTON_ROLL_2026_12_24.md");
assert.match(report,/manual item-index number 75 is not the uploaded specification's item ID SPEC-074/i);
assert.match(report,/Exercise 24/);
assert.match(report,/RBSE-XI-BIO-BM-04/);
assert.match(report,/NOT_PROMOTED/);
assert.match(report,/ALL RIGHTS RESERVED/);
assert.match(report,/No reuse licence or permission/);
assert.match(report,/individual detail page remains NOT_VISUALLY_CHECKED_THIS_PASS/i);

const workflow=await read(".github/workflows/labverse-source-data-check.yml");
assert.match(workflow,/phase4_1_unlinked_item_followup_biology_cotton_roll_2026_12_24\.csv/);
assert.match(workflow,/node scripts\/validate-phase4-1-biology-cotton-roll-followup\.mjs/);
assert.match(workflow,/node --test scripts\/tests\/phase4-1-biology-cotton-roll-followup\.test\.mjs/);

console.log("LabVerse Phase 4.1 Biology Cotton Roll follow-up: PASS");
console.log("One comparator candidate appended; source identity, operational and promotion gates retained.");
