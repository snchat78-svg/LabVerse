import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
const root=new URL("../",import.meta.url);
async function csv(path){const s=await readFile(new URL(path,root),"utf8"),rows=[];let row=[],v="",q=false;for(let i=0;i<s.length;i++){const c=s[i];if(q){if(c==='"'&&s[i+1]==='"'){v+='"';i++;}else if(c==='"')q=false;else v+=c;}else if(c==='"')q=true;else if(c===","){row.push(v);v="";}else if(c==="\n"){row.push(v.replace(/\r$/,""));rows.push(row);row=[];v="";}else if(c!=="\r")v+=c;}if(q)throw Error(path+": unclosed CSV quote");if(v.length||row.length){row.push(v.replace(/\r$/,""));rows.push(row);}const h=rows.shift();assert.equal(new Set(h).size,h.length);for(const r of rows)assert.equal(r.length,h.length,path+": CSV width mismatch");return rows.filter(r=>r.some(x=>x.length)).map(r=>Object.fromEntries(h.map((k,i)=>[k,r[i]??""])));}
const ids=["NCERT-BIO-WM-SPEC-003","NCERT-BIO-WM-SPEC-008","NCERT-BIO-WM-SPEC-020","NCERT-BIO-WM-SPEC-024","NCERT-BIO-WM-SPEC-045","NCERT-BIO-WM-SPEC-049","NCERT-BIO-WM-SPEC-057","NCERT-BIO-WM-SPEC-063","NCERT-BIO-WM-SPEC-068","NCERT-BIO-WM-SPEC-078"];
const taskId="RBSE-XII-BIO-ZM-01",ledgerPath="data/catalogues/rbse_xii_biology_zoology_major_zm01_candidate_adjudication_2026_12_03.csv";
const [gaps,spec,index,queue,cross,ledger,stock,assets]=await Promise.all([
csv("data/catalogues/biology_task_level_gap_register.csv"),csv("data/catalogues/ncert_biology_with_microscope_spec_items.csv"),
csv("data/catalogues/ncert_biology_with_microscope_index_audit_2026_11_10.csv"),csv("data/catalogues/biology_with_microscope_detail_audit_queue_2026_11_10.csv"),
csv("data/catalogues/rbse_biology_practical_register_task_crosswalk_2026_11_30.csv"),csv(ledgerPath),
csv("data/catalogues/stockroom_item_level_audit_2026_11_23.csv"),csv("data/catalogues/asset_provenance_license_manifest_2026_11_29.csv")]);
const inv=JSON.parse(await readFile(new URL("dashboard/data/inventory.json",root),"utf8"));
const task=inv.subjects.biology.tasks.find(x=>x.id===taskId),gap=gaps.find(x=>x.rbse_task_id===taskId),src=cross.filter(x=>x.canonical_task_id===taskId);
assert.ok(task&&gap);assert.equal(spec.length,177);assert.equal(index.length,177);assert.equal(queue.length,150);assert.equal(src.length,1);
assert.equal(src[0].source_register_subject_row_ordinal,"20");assert.equal(src[0].rbse_source_file,"12_2027_copy.pdf");
assert.equal(src[0].rbse_source_pdf_page_range,"144–147");assert.equal(src[0].rbse_source_official_byte_identity_status,"NOT_VERIFIED");
assert.equal(src[0].canonical_choice_group,"ZOOLOGY_MAJOR_ANY_ONE");assert.equal(src[0].relationship_type,"ONE_REGISTER_ROW_TO_ONE_CANONICAL_TASK");
const split=x=>(x||"").split(";").map(y=>y.trim()).filter(Boolean);
assert.deepEqual(split(gap.candidate_source_item_ids),ids);assert.deepEqual(split(src[0].candidate_source_item_ids),ids);assert.deepEqual(task.sourceItemIds,ids);
assert.equal(ledger.length,16);const c=ledger.filter(x=>x.record_type==="CANDIDATE_DECISION"),g=ledger.filter(x=>x.record_type==="REQUIREMENT_GAP");
assert.equal(c.length,10);assert.equal(g.length,6);assert.deepEqual(c.map(x=>x.catalogue_candidate_item_id),ids);
const sm=new Map(spec.map(x=>[x.source_row_id,x])),im=new Map(index.map(x=>[x.source_id,x])),qm=new Map(queue.map(x=>[x.source_id,x]));
const stm=new Map(stock.map(x=>[x.record_id,x])),am=new Map(assets.filter(x=>x.collection==="inventory").map(x=>[x.record_id,x]));
const classes={"NCERT-BIO-WM-SPEC-003":"POSSIBLE_ROLE_OR_VARIANT","NCERT-BIO-WM-SPEC-008":"POSSIBLE_ROLE_OR_VARIANT","NCERT-BIO-WM-SPEC-020":"NO_VERIFIED_CATALOGUE_EQUIVALENT","NCERT-BIO-WM-SPEC-024":"POSSIBLE_ROLE_OR_VARIANT","NCERT-BIO-WM-SPEC-045":"NO_VERIFIED_CATALOGUE_EQUIVALENT","NCERT-BIO-WM-SPEC-049":"NO_VERIFIED_CATALOGUE_EQUIVALENT","NCERT-BIO-WM-SPEC-057":"POSSIBLE_ROLE_OR_VARIANT","NCERT-BIO-WM-SPEC-063":"NO_VERIFIED_CATALOGUE_EQUIVALENT","NCERT-BIO-WM-SPEC-068":"POSSIBLE_ROLE_OR_VARIANT","NCERT-BIO-WM-SPEC-078":"POSSIBLE_ROLE_OR_VARIANT"};
for(const id of ids){const r=c.find(x=>x.catalogue_candidate_item_id===id),a=sm.get(id),b=im.get(id),st=stm.get(id),asset=am.get(id);assert.ok(r&&a&&b&&st&&asset,id+": join missing");
assert.equal(r.catalogue_item_label,a.source_item_label);assert.equal(r.catalogue_index_no,a.index_no);assert.equal(r.printed_manual_page,a.printed_manual_page);assert.equal(r.specification_pdf_page,a.pdf_page);
assert.equal(r.labverse_category,a.labverse_category);assert.equal(r.source_material,a.source_material);assert.equal(r.source_technical_details,a.source_dimensions_technical_details);assert.equal(r.source_quantity,a.source_quantity);
assert.equal(r.catalogue_evidence_status,a.evidence_status);assert.equal(r.index_pdf_page,b.index_pdf_page);assert.equal(r.index_audit_status,b.index_audit_status);
assert.equal(r.detail_pdf_page_checked,a.detail_pdf_page_checked);assert.equal(r.detail_visual_audit_status,a.detail_visual_audit_status);assert.equal(r.decision_class,classes[id]);
assert.equal(Boolean(qm.get(id)),a.detail_visual_audit_status==="NOT_VISUALLY_CHECKED_THIS_PASS");
assert.equal(st.record_status,"USER_UPLOADED_CANDIDATE / NOT_BYTE_AUTHENTICATED");assert.equal(asset.asset_status,"NOT_CREATED");assert.equal(asset.asset_approval_status,"NOT_APPROVED");
assert.equal(asset.physical_stock_status,"NOT_ESTABLISHED");assert.equal(asset.rights_review_status,"PENDING_RESOURCE_SPECIFIC_RIGHTS_REVIEW");
assert.equal(r.approval_status,"NOT_APPROVED");assert.equal(r.promotion_status,"NOT_PROMOTED");assert.equal(r.exact_catalogue_item_ids,"");assert.equal(r.physical_stock_status,"NOT_ESTABLISHED");}
assert.equal(c.filter(x=>x.decision_class==="POSSIBLE_ROLE_OR_VARIANT").length,6);assert.equal(c.filter(x=>x.decision_class==="NO_VERIFIED_CATALOGUE_EQUIVALENT").length,4);
assert.deepEqual(queue.filter(x=>ids.includes(x.source_id)).map(x=>x.source_id).sort(),["NCERT-BIO-WM-SPEC-003","NCERT-BIO-WM-SPEC-008","NCERT-BIO-WM-SPEC-020","NCERT-BIO-WM-SPEC-024","NCERT-BIO-WM-SPEC-049","NCERT-BIO-WM-SPEC-068","NCERT-BIO-WM-SPEC-078"].sort());
for(const k of ["SOIL_SAMPLE_PROVENANCE_AND_TYPE","SIEVE_SET_AND_MESH_SIZES","HYDROMETER_AND_PARTICLE_SIZE_CALIBRATION","SOIL_TEXTURE_METHOD_AND_SAMPLE_PREPARATION","PARTICLE_SIZE_CALCULATIONS_AND_RESULT_CRITERIA","SOURCE_AUTHENTICATION_RIGHTS_EXPERT_AND_SAFETY_REVIEW"])assert.ok(g.some(x=>x.requirement_component===k));
assert.ok(g.every(x=>x.approval_status==="NOT_APPROVED"&&x.promotion_status==="NOT_PROMOTED"));
assert.equal(task.candidateAdjudicationCrosswalkPath,ledgerPath);assert.equal(task.candidateAdjudicationStatus,"LABEL_LEVEL_ADJUDICATION_RECORDED; NOT_EXPERT_APPROVED; NOT_EXACT_PHYSICAL_MATCH");
assert.deepEqual(task.candidateAdjudicationCounts,{directSourceLabelCandidates:0,possibleRoleOrVariantCandidates:6,noVerifiedCatalogueEquivalentCandidates:4,requirementGapRecords:6});
console.log("ZM-01 validator PASS: ten IDs, 0 direct, 6 possible, 4 no-equivalent, six requirement gaps; no promotion, stock or asset.");
