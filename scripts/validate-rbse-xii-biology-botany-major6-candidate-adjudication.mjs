import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
const root=new URL("../",import.meta.url);
async function csv(path){
 const s=await readFile(new URL(path,root),"utf8"),rows=[];let row=[],value="",quoted=false;
 for(let i=0;i<s.length;i++){const ch=s[i];if(quoted){if(ch==='"'&&s[i+1]==='"'){value+='"';i++;}else if(ch==='"')quoted=false;else value+=ch;}else if(ch==='"')quoted=true;else if(ch===","){row.push(value);value="";}else if(ch==="\n"){row.push(value.replace(/\r$/,""));rows.push(row);row=[];value="";}else if(ch!=="\r")value+=ch;}
 if(quoted)throw new Error(path+": unclosed quote");
 if(value.length||row.length){row.push(value.replace(/\r$/,""));rows.push(row);}
 const header=rows.shift();assert.ok(header.length);assert.equal(new Set(header).size,header.length);
 for(const r of rows)assert.equal(r.length,header.length,path+": CSV width mismatch");
 return rows.filter(r=>r.some(x=>x.length)).map(r=>Object.fromEntries(header.map((k,i)=>[k,r[i]??""])));
}
const ids=["NCERT-BIO-WM-SPEC-006","NCERT-BIO-WM-SPEC-007","NCERT-BIO-WM-SPEC-009","NCERT-BIO-WM-SPEC-031","NCERT-BIO-WM-SPEC-043","NCERT-BIO-WM-SPEC-050","NCERT-BIO-WM-SPEC-055","NCERT-BIO-WM-SPEC-057","NCERT-BIO-WM-SPEC-060","NCERT-BIO-WM-SPEC-073","NCERT-BIO-WM-SPEC-176"];
const taskId="RBSE-XII-BIO-BM-06",ledgerPath="data/catalogues/rbse_xii_biology_botany_major_bm06_candidate_adjudication_2026_12_03.csv";
const [gaps,spec,index,queue,cross,ledger,stock,assets,reagents,discovery]=await Promise.all([
 csv("data/catalogues/biology_task_level_gap_register.csv"),csv("data/catalogues/ncert_biology_with_microscope_spec_items.csv"),
 csv("data/catalogues/ncert_biology_with_microscope_index_audit_2026_11_10.csv"),csv("data/catalogues/biology_with_microscope_detail_audit_queue_2026_11_10.csv"),
 csv("data/catalogues/rbse_biology_practical_register_task_crosswalk_2026_11_30.csv"),csv(ledgerPath),
 csv("data/catalogues/stockroom_item_level_audit_2026_11_23.csv"),csv("data/catalogues/asset_provenance_license_manifest_2026_11_29.csv"),
 csv("data/catalogues/ncert_biology_manual_reagents_58.csv"),readFile(new URL("docs/PHASE_1_1_BIOLOGY_MANUAL_SOURCE_DISCOVERY_2026_11_09.md",root),"utf8")]);
const inv=JSON.parse(await readFile(new URL("dashboard/data/inventory.json",root),"utf8"));
const task=inv.subjects.biology.tasks.find(x=>x.id===taskId),gap=gaps.find(x=>x.rbse_task_id===taskId),src=cross.filter(x=>x.canonical_task_id===taskId);
assert.ok(task&&gap);assert.equal(spec.length,177);assert.equal(index.length,177);assert.equal(queue.length,150);assert.equal(src.length,1);
assert.equal(src[0].source_register_subject_row_ordinal,"19");assert.equal(src[0].rbse_source_file,"12_2027_copy.pdf");
assert.equal(src[0].rbse_source_pdf_page_range,"144–147");assert.equal(src[0].rbse_source_official_byte_identity_status,"NOT_VERIFIED");
assert.equal(src[0].canonical_choice_group,"BOTANY_MAJOR_ANY_ONE");assert.equal(src[0].relationship_type,"ONE_REGISTER_ROW_TO_ONE_CANONICAL_TASK");
const split=x=>(x||"").split(";").map(y=>y.trim()).filter(Boolean);
assert.deepEqual(split(gap.candidate_source_item_ids),ids);assert.deepEqual(split(src[0].candidate_source_item_ids),ids);assert.deepEqual(task.sourceItemIds,ids);
assert.equal(src[0].candidate_item_count,"11");assert.equal(gap.candidate_reference_count,"11");
assert.equal(ledger.length,18);
const c=ledger.filter(x=>x.record_type==="CANDIDATE_DECISION"),g=ledger.filter(x=>x.record_type==="REQUIREMENT_GAP"),rr=ledger.filter(x=>x.record_type==="REAGENT_REFERENCE");
assert.equal(c.length,11);assert.equal(g.length,6);assert.equal(rr.length,1);assert.deepEqual(c.map(x=>x.catalogue_candidate_item_id),ids);
const sm=new Map(spec.map(x=>[x.source_row_id,x])),im=new Map(index.map(x=>[x.source_id,x])),qm=new Map(queue.map(x=>[x.source_id,x]));
const stm=new Map(stock.map(x=>[x.record_id,x])),am=new Map(assets.filter(x=>x.collection==="inventory").map(x=>[x.record_id,x]));
for(const id of ids){const r=c.find(x=>x.catalogue_candidate_item_id===id),a=sm.get(id),b=im.get(id),st=stm.get(id),asset=am.get(id);
 assert.ok(r&&a&&b&&st&&asset,id+" evidence join missing");assert.equal(r.catalogue_item_label,a.source_item_label);
 assert.equal(r.catalogue_index_no,a.index_no);assert.equal(r.printed_manual_page,a.printed_manual_page);assert.equal(r.specification_pdf_page,a.pdf_page);
 assert.equal(r.labverse_category,a.labverse_category);assert.equal(r.source_material,a.source_material);assert.equal(r.source_technical_details,a.source_dimensions_technical_details);
 assert.equal(r.source_quantity,a.source_quantity);assert.equal(r.catalogue_evidence_status,a.evidence_status);assert.equal(r.index_pdf_page,b.index_pdf_page);
 assert.equal(r.index_audit_status,b.index_audit_status);assert.equal(r.detail_pdf_page_checked,a.detail_pdf_page_checked);assert.equal(r.detail_visual_audit_status,a.detail_visual_audit_status);
 assert.equal(Boolean(qm.get(id)),a.detail_visual_audit_status==="NOT_VISUALLY_CHECKED_THIS_PASS");
 assert.equal(st.record_status,"USER_UPLOADED_CANDIDATE / NOT_BYTE_AUTHENTICATED");assert.equal(asset.asset_status,"NOT_CREATED");
 assert.equal(asset.asset_approval_status,"NOT_APPROVED");assert.equal(asset.physical_stock_status,"NOT_ESTABLISHED");
 assert.equal(asset.rights_review_status,"PENDING_RESOURCE_SPECIFIC_RIGHTS_REVIEW");assert.equal(r.approval_status,"NOT_APPROVED");
 assert.equal(r.promotion_status,"NOT_PROMOTED");assert.equal(r.exact_catalogue_item_ids,"");assert.equal(r.physical_stock_status,"NOT_ESTABLISHED");}
assert.equal(c.filter(x=>x.decision_class==="POSSIBLE_ROLE_OR_VARIANT").length,8);
assert.equal(c.filter(x=>x.decision_class==="NO_VERIFIED_CATALOGUE_EQUIVALENT").length,3);
assert.deepEqual(qm.size && queue.filter(x=>ids.includes(x.source_id)).map(x=>x.source_id).sort(),["NCERT-BIO-WM-SPEC-007","NCERT-BIO-WM-SPEC-009","NCERT-BIO-WM-SPEC-050"].sort());
const ref=reagents.find(x=>x.source_id==="NCERT-BIO-MANUAL-REAG-001");
assert.ok(ref);assert.equal(rr[0].reference_source_label,"Acetocarmine");assert.equal(rr[0].reference_record_id,ref.source_id);
assert.equal(rr[0].reference_supply_status,ref.source_supply_note);assert.equal(rr[0].reference_use_status,ref.labverse_use_status);
assert.equal(rr[0].reference_safety_review_status,ref.safety_review_status);assert.equal(rr[0].catalogue_candidate_item_id,"");
assert.ok(discovery.includes("No official Biology kit-manual PDF bytes were obtained."));
for(const k of ["ACETOCARMINE_SUPPLY_FORMULATION_AND_CONCENTRATION","FIXATION_AND_STAINING_METHOD","SAMPLE_TYPE_AND_SPECIMEN_IDENTITY","STAIN_VALIDATION_AND_RESULT_CRITERIA","IDENTITY_SPECIFIC_SDS_AND_LIVE_USE_AUTHORIZATION","SOURCE_AUTHENTICATION_RIGHTS_AND_QUALIFIED_REVIEW"])assert.ok(g.some(x=>x.requirement_component===k));
assert.ok(g.every(x=>x.approval_status==="NOT_APPROVED"&&x.promotion_status==="NOT_PROMOTED"));
assert.equal(task.candidateAdjudicationCrosswalkPath,ledgerPath);
assert.equal(task.candidateAdjudicationStatus,"LABEL_LEVEL_ADJUDICATION_RECORDED; NOT_EXPERT_APPROVED; NOT_EXACT_PHYSICAL_MATCH");
assert.deepEqual(task.candidateAdjudicationCounts,{directSourceLabelCandidates:0,possibleRoleOrVariantCandidates:8,noVerifiedCatalogueEquivalentCandidates:3,requirementGapRecords:6});
const needleCandidate=c.find(x=>x.catalogue_candidate_item_id==="NCERT-BIO-WM-SPEC-055");
assert.ok(needleCandidate);
assert.equal(needleCandidate.decision_class,"POSSIBLE_ROLE_OR_VARIANT");
assert.ok(needleCandidate.decision_notes.includes("Exercise 47"));
assert.ok(needleCandidate.decision_notes.includes("Dissecting Needles (4)"));
assert.ok(needleCandidate.decision_notes.includes("RBSE task source page 144–147"));
assert.equal(needleCandidate.promotion_status,"NOT_PROMOTED");
assert.equal(needleCandidate.approval_status,"NOT_APPROVED");
assert.equal(needleCandidate.exact_catalogue_item_ids,"");
assert.equal(needleCandidate.physical_stock_status,"NOT_ESTABLISHED");
assert.equal(needleCandidate.asset_status,"NOT_CREATED");
assert.equal(needleCandidate.rights_status,"PENDING_RESOURCE_SPECIFIC_RIGHTS_REVIEW");
assert.equal(task.reagentReferenceId,"NCERT-BIO-MANUAL-REAG-001");
assert.equal(task.reagentReferenceStatus,"REFERENCE_ONLY; NOT_SUPPLIED_WITH_KIT; NO_LIVE_USE_APPROVAL");
assert.equal(String(task.practicalRegisterRowRefs[0].biologyRowOrdinal),"19");
console.log("BM-06 validator PASS: eleven candidate IDs; 0 direct, 8 possible, 3 no-equivalent; six gaps; separate reference-only reagent; no promotion, stock or asset.");
