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
const ITEM="NCERT-BIO-WM-SPEC-138", TASK="RBSE-XI-BIO-SP-02";
const originalIds=["NCERT-BIO-WM-SPEC-103","NCERT-BIO-WM-SPEC-104","NCERT-BIO-WM-SPEC-105","NCERT-BIO-WM-SPEC-106","NCERT-BIO-WM-SPEC-107","NCERT-BIO-WM-SPEC-108","NCERT-BIO-WM-SPEC-109","NCERT-BIO-WM-SPEC-110","NCERT-BIO-WM-SPEC-111","NCERT-BIO-WM-SPEC-112","NCERT-BIO-WM-SPEC-135","NCERT-BIO-WM-SPEC-136","NCERT-BIO-WM-SPEC-142","NCERT-BIO-WM-SPEC-143","NCERT-BIO-WM-SPEC-144","NCERT-BIO-WM-SPEC-145"];
const expectedIds=[...originalIds,"NCERT-BIO-WM-SPEC-139","NCERT-BIO-WM-SPEC-140",ITEM,"NCERT-BIO-WM-SPEC-141"];
const ledgerPath="data/catalogues/phase4_1_unlinked_item_followup_biology_marsilea_2026_12_24.csv";
const ledger=parseCsv(await read(ledgerPath),ledgerPath);
assert.equal(ledger.length,1);
const rec=ledger[0];
assert.equal(rec.followup_id,"PH4.1-BIO-MARSILEA-01");
assert.equal(rec.item_id,ITEM);
assert.equal(rec.item_name,"Embedded Specimen - Marsilea");
assert.equal(rec.target_rbse_task_id,TASK);
assert.match(rec.rbse_source_scope,/SP-02.*Fern/i);
assert.match(rec.ncert_comparator_scope,/Category \(E\).*Marsilea.*Exercise 51.*hydric/i);
assert.match(rec.bsi_taxonomy_scope,/Marsilea quadrifolia.*Polypodiidae.*Salviniales.*Marsileaceae/i);
assert.match(rec.uploaded_source_index_scope,/PDF p\.160.*printed p\.155/i);
assert.match(rec.uploaded_source_index_scope,/NOT_VISUALLY_CHECKED_THIS_PASS/);
assert.match(rec.uploaded_source_index_scope,/9df41c69800ae3e8da8cac3fae265b8a6c4a4035e4deec16325c32b225309dcb/);
assert.equal(rec.relationship_type,"NCERT_PTERIDOPHYTE_FERN_ALLY_GROUP_COMPARATOR_CANDIDATE_ONLY");
assert.match(rec.supported_substep_scope,/fern substep/i);
assert.match(rec.excluded_scope,/does not establish.*RBSE specifically requires Marsilea/i);
assert.equal(rec.task_candidate_status,"CANDIDATE_MATCH_NOT_EXPERT_VERIFIED");
assert.equal(rec.promotion_status,"NOT_PROMOTED");
assert.equal(rec.operational_task_link_added,"FALSE");
assert.equal(rec.inventory_or_stock_changed,"FALSE");
assert.match(rec.source_identity_status,/NOT_BYTE_AUTHENTICATED/);
assert.equal(rec.source_detail_visual_status,"NOT_VISUALLY_CHECKED_THIS_PASS");
assert.match(rec.taxonomic_identity_and_provenance_status,/uploaded SPEC-138 detail page remains uninspected/i);
assert.match(rec.rights_status,/No NCERT wording, specimen photograph, illustration or page image is copied/i);
assert.match(rec.safety_and_expert_status,/SAFETY_REVIEW_REQUIRED/);
assert.match(rec.pdf_visual_review_limit,/uploaded SPEC-138 item-detail page was not visually inspected/i);

const spec=parseCsv(await read("data/catalogues/ncert_biology_with_microscope_spec_items.csv"),"source catalogue").filter(row=>row.source_row_id===ITEM);
assert.equal(spec.length,1);
assert.equal(spec[0].index_no,"138");
assert.equal(spec[0].source_item_label,"Embedded Specimen - Marsilea");
assert.equal(spec[0].printed_manual_page,"155");
assert.equal(spec[0].pdf_page,"160");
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

const xi=await read("data/catalogues/rbse_xi_biology_traceability.csv");
assert.equal(xi,await read("data/catalogues/rbse_xi_biology_traceability_consolidated.csv"),"XI consolidated mirror must remain byte-identical");
for(const [path,field] of [
 ["data/catalogues/rbse_xi_biology_traceability.csv","candidate_ncert_biology_source_item_ids"],
 ["data/catalogues/rbse_xi_biology_traceability_consolidated.csv","candidate_ncert_biology_source_item_ids"],
 ["data/catalogues/rbse_six_pack_task_index_traceability.csv","candidate_source_item_ids"]
]){
 const rows=parseCsv(await read(path),path),found=rows.filter(row=>row.rbse_task_id===TASK);
 assert.equal(found.length,1,path+": exactly one SP-02 row");
 assert.deepEqual(found[0][field].split(";"),expectedIds,path+": preserve 18 prior candidates and append SPEC-138 exactly once");
 assert.equal(new Set(found[0][field].split(";")).size,expectedIds.length,path+": no duplicate candidate ID");
 assert.equal(found[0].candidate_match_status,"CANDIDATE_MATCH_NOT_EXPERT_VERIFIED");
 assert.match(found[0].source_evidence_status,/OFFICIAL_NCERT_BIOLOGY_KIT_MANUAL_MARSILEA_EMBEDDED_SPECIMEN_AND_EXERCISE_51/);
 assert.match(found[0].source_evidence_status,/BOTANICAL_SURVEY_OF_INDIA_MARSILEA_PTERIDOPHYTE_TAXONOMY/);
 assert.match(found[0].unresolved_gaps,/detail page.*actual specimen identity, species label and provenance remain unverified/i);
 assert.match(found[0].unresolved_gaps,/not as the exact Dryopteris\/fern item or a confirmed RBSE-required substitute/i);
 assert.match(found[0].implementation_status,/DESIGN_ONLY/);
}
const canonical=parseCsv(await read("data/catalogues/rbse_biology_practical_register_task_crosswalk_2026_11_30.csv"),"canonical crosswalk").filter(row=>row.canonical_task_id===TASK);
assert.equal(canonical.length,1);
assert.equal(canonical[0].candidate_item_count,"16");
assert.ok(!canonical[0].candidate_source_item_ids.split(";").includes(ITEM));
assert.equal(canonical[0].exact_catalogue_item_ids,"");
assert.equal(canonical[0].candidate_item_link_status,"CANDIDATE_ONLY_NOT_EXACT_ITEM_MATCH_NOT_PHYSICAL_STOCK");
const inventory=JSON.parse(await read("dashboard/data/inventory.json"));
const task=inventory.subjects.biology.tasks.find(row=>row.id===TASK);
assert.ok(task);
assert.ok(!(task.sourceItemIds??[]).includes(ITEM));
const stock=parseCsv(await read("data/catalogues/stockroom_item_level_audit_2026_11_23.csv"),"stockroom audit").filter(row=>row.record_id===ITEM);
assert.equal(stock.length,1);
assert.equal(stock[0].class_links_from_tasks,"NOT_LINKED");
assert.equal(stock[0].linked_task_ids,"");
assert.equal(stock[0].item_page_evidence,"ITEM_PAGE_NOT_PRESENT_IN_READ_MODEL");
const frozen=parseCsv(await read("data/catalogues/unlinked_inventory_reconciliation_2026_12_08.csv"),"frozen reconciliation").filter(row=>row.item_id===ITEM);
assert.equal(frozen.length,1);
assert.equal(frozen[0].existing_candidate_task_ids,"");
assert.equal(frozen[0].reconciliation_status,"NO_TASK_CANDIDATE_FOUND_WITHIN_REVIEWED_SCOPE");
assert.equal(frozen[0].task_link_added,"FALSE");
assert.equal(frozen[0].catalogue_mutated,"FALSE");
const report=await read("docs/PHASE_4_1_UNLINKED_ITEM_FOLLOWUP_BIOLOGY_MARSILEA_2026_12_24.md");
assert.match(report,/Category \(E\).*Acrylic Embedded Specimens/);
assert.match(report,/Exercise 51.*hydric and xeric plants/);
assert.match(report,/Marsilea quadrifolia L/);
assert.match(report,/NOT_PROMOTED/);
assert.match(report.replaceAll("**",""),/does not establish byte identity with the registered original NCERT specification/i);
assert.match(report,/NOT_VISUALLY_CHECKED_THIS_PASS/);
assert.match(report,/do not establish that the uploaded acrylic object is/i);
assert.match(report,/No NCERT manual artwork, photos, specimen images and copied manual text are not included|NCERT manual artwork, photos, specimen images and copied manual text are not included/i);
const workflow=await read(".github/workflows/labverse-source-data-check.yml");
assert.match(workflow,/phase4_1_unlinked_item_followup_biology_marsilea_2026_12_24\.csv/);
assert.match(workflow,/docs\/PHASE_4_1_UNLINKED_ITEM_FOLLOWUP_BIOLOGY_MARSILEA_2026_12_24\.md/);
assert.match(workflow,/node scripts\/validate-phase4-1-biology-marsilea-followup\.mjs/);
assert.match(workflow,/node --test scripts\/tests\/phase4-1-biology-marsilea-followup\.test\.mjs/);
console.log("LabVerse Phase 4.1 Biology Marsilea follow-up: PASS");
console.log("One fern-allied Pteridophyte comparator candidate appended; no operational mapping or promotion.");
