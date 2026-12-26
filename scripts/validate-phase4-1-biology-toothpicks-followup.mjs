#!/usr/bin/env node
import assert from "node:assert/strict";
import {readFile} from "node:fs/promises";
const root=new URL("../",import.meta.url);
const read=async p=>readFile(new URL(p,root),"utf8");
function parseCsv(source,label){
 const rows=[];let row=[],value="",quoted=false;
 for(let i=0;i<source.length;i+=1){const ch=source[i];if(quoted){if(ch==='"'&&source[i+1]==='"'){value+='"';i+=1;}else if(ch==='"')quoted=false;else value+=ch;}else if(ch==='"')quoted=true;else if(ch===","){row.push(value);value="";}else if(ch==="\n"){row.push(value.replace(/\r$/,""));rows.push(row);row=[];value="";}else if(ch!=="\r")value+=ch;}
 if(quoted)throw new Error(label+": unterminated quoted field");if(value.length||row.length){row.push(value);rows.push(row);}
 const headers=rows.shift();assert.ok(headers?.length,label+": missing header");assert.equal(new Set(headers).size,headers.length,label+": duplicate header");for(const r of rows)assert.equal(r.length,headers.length,label+": row width mismatch");
 return rows.filter(r=>r.some(v=>v.length)).map(r=>Object.fromEntries(headers.map((h,i)=>[h,r[i]??""])));
}
const ITEM="NCERT-BIO-WM-SPEC-077",TASK="RBSE-XI-BIO-SP-04";
const SHOOT_APEX="NCERT-BIO-WM-SPEC-149",ROOT_APEX="NCERT-BIO-WM-SPEC-150";
const prior="NCERT-BIO-WM-SPEC-073;NCERT-BIO-WM-SPEC-147;NCERT-BIO-WM-SPEC-148;NCERT-BIO-WM-SPEC-151;NCERT-BIO-WM-SPEC-152;NCERT-BIO-WM-SPEC-153;NCERT-BIO-WM-SPEC-154;NCERT-BIO-WM-SPEC-155;NCERT-BIO-WM-SPEC-126;NCERT-BIO-WM-SPEC-127;NCERT-BIO-WM-SPEC-176",expectedIds=prior+";"+ITEM+";"+SHOOT_APEX+";"+ROOT_APEX;
const ledgerPath="data/catalogues/phase4_1_unlinked_item_followup_biology_toothpicks_2026_12_24.csv";
const led=parseCsv(await read(ledgerPath),ledgerPath);assert.equal(led.length,1);
const rec=led[0];
assert.equal(rec.followup_id,"PH4.1-BIO-TOOTHPICK-01");assert.equal(rec.item_id,ITEM);assert.equal(rec.item_name,"A Box of Toothpicks");
assert.equal(rec.target_rbse_task_id,TASK);assert.equal(rec.manual_exercise,"Exercise 5");assert.equal(rec.manual_printed_page,"Printed p.4");
assert.match(rec.manual_evidence_scope,/toothpick/i);assert.match(rec.supported_substep_scope,/cheek-cell\/squamous-epithelium sample-preparation substep/i);
assert.match(rec.excluded_scope,/does not prove this uploaded toothpick is an NCERT-supplied kit item/i);
assert.equal(rec.relationship_type,"NCERT_PREPARATION_STEP_COMPARATOR_CANDIDATE_ONLY");
assert.equal(rec.promotion_status,"NOT_PROMOTED");assert.equal(rec.operational_task_link_added,"FALSE");assert.equal(rec.inventory_or_stock_changed,"FALSE");
assert.match(rec.source_identity_status,/NOT_BYTE_AUTHENTICATED/);assert.match(rec.source_detail_visual_status,/NOT_VISUALLY_CHECKED_THIS_PASS/);
assert.match(rec.rights_status,/ALL RIGHTS RESERVED/);assert.match(rec.rights_status,/No reuse licence or permission/);
assert.match(rec.safety_status,/consent process/);assert.match(rec.pdf_visual_review_limit,/screenshot endpoint was unavailable/i);

const src=parseCsv(await read("data/catalogues/ncert_biology_with_microscope_spec_items.csv"),"Biology source catalogue").filter(r=>r.source_row_id===ITEM);assert.equal(src.length,1);
assert.equal(src[0].source_item_label,"A Box of Toothpicks");assert.equal(src[0].printed_manual_page,"86");assert.equal(src[0].pdf_page,"91");
assert.equal(src[0].source_material,"Wooden; one pointed end");assert.equal(src[0].source_dimensions_technical_details,"Length 63 mm");assert.equal(src[0].source_quantity,"1 box of 100");
assert.equal(src[0].evidence_status,"OCR_TEXT");assert.equal(src[0].index_audit_status,"VISUALLY_CONFIRMED_IN_CURRENT_UPLOAD");
assert.equal(src[0].detail_visual_audit_status,"NOT_VISUALLY_CHECKED_THIS_PASS");assert.equal(src[0].index_audit_source_sha256,"9df41c69800ae3e8da8cac3fae265b8a6c4a4035e4deec16325c32b225309dcb");

const xiText=await read("data/catalogues/rbse_xi_biology_traceability.csv"),xiConText=await read("data/catalogues/rbse_xi_biology_traceability_consolidated.csv");
assert.equal(xiText,xiConText,"XI consolidated mirror synchronized");
const xi=parseCsv(xiText,"XI traceability"),six=parseCsv(await read("data/catalogues/rbse_six_pack_task_index_traceability.csv"),"six-pack");
for(const [rows,field,label] of [[xi,"candidate_ncert_biology_source_item_ids","XI traceability"],[parseCsv(xiConText,"XI consolidated"),"candidate_ncert_biology_source_item_ids","XI consolidated"],[six,"candidate_source_item_ids","six-pack"]]){
 const found=rows.filter(r=>r.rbse_task_id===TASK);assert.equal(found.length,1);
 assert.equal(found[0][field],expectedIds,label+": existing IDs preserved; SPEC-077, SPEC-149 and SPEC-150 remain once in order");
 assert.equal((found[0][field].match(/NCERT-BIO-WM-SPEC-077/g)||[]).length,1);
 assert.equal((found[0][field].match(/NCERT-BIO-WM-SPEC-149/g)||[]).length,1,label+": SPEC-149 occurs once after SPEC-077");
 assert.equal((found[0][field].match(/NCERT-BIO-WM-SPEC-150/g)||[]).length,1,label+": SPEC-150 occurs once after SPEC-149");
 assert.ok(found[0][field].indexOf(ITEM)<found[0][field].indexOf(SHOOT_APEX),label+": SPEC-149 follows SPEC-077");
 assert.ok(found[0][field].indexOf(SHOOT_APEX)<found[0][field].indexOf(ROOT_APEX),label+": SPEC-150 follows SPEC-149");
 assert.equal(found[0].candidate_match_status,"CANDIDATE_MATCH_NOT_EXPERT_VERIFIED");
 assert.match(found[0].implementation_status,/DESIGN_ONLY/);assert.match(found[0].expert_review_status,/NEEDS_BIOLOGY_SUBJECT_EXPERT_REVIEW/);
 assert.match(found[0].unresolved_gaps,/SPEC-077 is only an NCERT comparator for the cheek-cell preparation substep/i);
}

const cross=parseCsv(await read("data/catalogues/rbse_biology_practical_register_task_crosswalk_2026_11_30.csv"),"canonical crosswalk").filter(r=>r.canonical_task_id===TASK);assert.equal(cross.length,1);
assert.ok(!cross[0].candidate_source_item_ids.split(";").includes(ITEM));assert.equal(cross[0].exact_catalogue_item_ids,"");
assert.equal(cross[0].candidate_item_link_status,"CANDIDATE_ONLY_NOT_EXACT_ITEM_MATCH_NOT_PHYSICAL_STOCK");

const inventory=JSON.parse(await read("dashboard/data/inventory.json"));
const itemRows=inventory.subjects.biology.inventory.filter(x=>x.id===ITEM);assert.equal(itemRows.length,1);
assert.equal(itemRows[0].status,"USER_UPLOADED_CANDIDATE / NOT_BYTE_AUTHENTICATED");
const task=inventory.subjects.biology.tasks.find(t=>t.id===TASK);assert.ok(task);assert.ok(!(task.sourceItemIds??[]).includes(ITEM));

const stock=parseCsv(await read("data/catalogues/stockroom_item_level_audit_2026_11_23.csv"),"stockroom item audit").filter(r=>r.record_id===ITEM);assert.equal(stock.length,1);
assert.equal(stock[0].class_links_from_tasks,"NOT_LINKED");assert.equal(stock[0].linked_task_ids,"");
assert.equal(stock[0].item_page_evidence,"ITEM_PAGE_NOT_PRESENT_IN_READ_MODEL");assert.equal(stock[0].record_status,"USER_UPLOADED_CANDIDATE / NOT_BYTE_AUTHENTICATED");
const old=parseCsv(await read("data/catalogues/stockroom_unlinked_item_reconciliation_2026_12_08.csv"),"historic stockroom snapshot").filter(r=>r.item_id===ITEM);assert.equal(old.length,1);
assert.equal(old[0].current_task_link_count,"0");assert.equal(old[0].reconciliation_status,"NO_EXISTING_TASK_CANDIDATE_REFERENCE_FOUND_IN_REVIEWED_LEDGERS");
const old2=parseCsv(await read("data/catalogues/unlinked_inventory_reconciliation_2026_12_08.csv"),"historic inventory snapshot").filter(r=>r.item_id===ITEM);assert.equal(old2.length,1);
assert.equal(old2[0].task_link_added,"FALSE");assert.equal(old2[0].catalogue_mutated,"FALSE");

const report=await read("docs/PHASE_4_1_UNLINKED_ITEM_FOLLOWUP_BIOLOGY_TOOTHPICKS_2026_12_24.md");
assert.match(report,/Exercise 5/);assert.match(report,/RBSE-XI-BIO-SP-04/);assert.match(report,/NOT_PROMOTED/);
assert.match(report,/ALL RIGHTS RESERVED/);assert.match(report,/No reuse permission/);assert.match(report,/screenshot endpoint was unavailable/);
const wf=await read(".github/workflows/labverse-source-data-check.yml");
assert.match(wf,/node scripts\/validate-phase4-1-biology-toothpicks-followup\.mjs/);
assert.match(wf,/node --test scripts\/tests\/phase4-1-biology-toothpicks-followup\.test\.mjs/);
assert.match(wf,/phase4_1_unlinked_item_followup_biology_toothpicks_2026_12_24\.csv/);
console.log("LabVerse Phase 4.1 Biology Toothpicks follow-up: PASS");
console.log("One comparator-only candidate preserved; 8-Dec snapshots, canonical crosswalk and runtime mapping remain unchanged.");
console.log("No RBSE procedure, kit supply, physical stock, safety, rights, asset or simulator approval is claimed.");
