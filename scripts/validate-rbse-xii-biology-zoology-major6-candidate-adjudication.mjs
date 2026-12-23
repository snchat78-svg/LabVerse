#!/usr/bin/env node
/** ZM-06 SPM candidate/method comparator validator. Documentary checks only. */
import fs from "node:fs";import path from "node:path";
const read=p=>fs.readFileSync(path.join(process.cwd(),p),"utf8");
function parse(s){const a=[];let v="",q=false;for(let i=0;i<s.length;i++){const c=s[i];if(c==='"'){if(q&&s[i+1]==='"'){v+='"';i++;}else q=!q;}else if(c===","&&!q){a.push(v);v="";}else v+=c;}a.push(v);return a;}
function csv(s){const l=s.replace(/\r/g,"").trimEnd().split("\n"),h=parse(l[0]);return l.slice(1).filter(Boolean).map(x=>{const v=parse(x);return Object.fromEntries(h.map((k,i)=>[k,v[i]??""]));});}
let pass=0,fail=0;const check=(x,m)=>{if(x){console.log("PASS: "+m);pass++;}else{console.error("FAIL: "+m);fail++;}};
const oldIds=["NCERT-BIO-WM-SPEC-049","NCERT-BIO-WM-SPEC-068","NCERT-BIO-WM-SPEC-072","NCERT-BIO-WM-SPEC-078"],newIds=["NCERT-BIO-WM-SPEC-034","NCERT-BIO-WM-SPEC-040","NCERT-BIO-WM-SPEC-042","NCERT-BIO-WM-SPEC-071","NCERT-BIO-WM-SPEC-076","NCERT-BIO-WM-SPEC-081"],all=[...oldIds,...newIds];
const ledger=csv(read("data/catalogues/rbse_xii_biology_zoology_major_zm06_candidate_adjudication_2026_12_03.csv")),methods=csv(read("data/catalogues/rbse_xii_biology_zm06_spm_method_comparator_2026_12_23.csv")),spec=csv(read("data/catalogues/ncert_biology_with_microscope_spec_items.csv"));
const gap=csv(read("data/catalogues/biology_task_level_gap_register.csv")),trace=csv(read("data/catalogues/rbse_xii_biology_traceability.csv")),con=csv(read("data/catalogues/rbse_xii_biology_traceability_consolidated.csv")),cross=csv(read("data/catalogues/rbse_biology_practical_register_task_crosswalk_2026_11_30.csv"));
const inventory=JSON.parse(read("dashboard/data/inventory.json")),report=read("docs/PHASE_4_1_BIOLOGY_ZM06_SPM_METHOD_COMPARATOR_2026_12_23.md"),workflow=read(".github/workflows/labverse-source-data-check.yml");
const task=inventory.subjects.biology.tasks.find(x=>x.id==="RBSE-XII-BIO-ZM-06");
check(ledger.length===10&&ledger.map(x=>x.source_item_id).join(";")===all.join(";"),"four legacy candidates retained; six possible-role candidates appended");
for(const id of all){const r=ledger.find(x=>x.source_item_id===id),s=spec.find(x=>x.source_row_id===id);check(!!(r&&s),id+" resolves to catalogue");if(!r||!s)continue;
check(r.source_label===s.source_item_label&&r.printed_manual_page===s.printed_manual_page&&r.specification_pdf_page===s.pdf_page,id+" source labels/pages reconcile");
check(r.index_pdf_page===s.index_pdf_page&&r.index_audit_status===s.index_audit_status&&r.detail_visual_audit_status===s.detail_visual_audit_status,id+" index/detail audit states reconcile");
check(r.raw_source_evidence_status===s.evidence_status&&r.source_material===s.source_material&&r.source_dimensions_technical_details===s.source_dimensions_technical_details&&r.source_quantity===s.source_quantity,id+" raw catalogue specs retained");
check(r.detail_visual_audit_status==="NOT_VISUALLY_CHECKED_THIS_PASS"&&r.detail_pdf_page_checked==="",id+" detail page remains uninspected");
check(r.source_identity_status.includes("OFFICIAL_BYTE_IDENTITY_NOT_VERIFIED")&&r.rights_review_status==="PENDING_RESOURCE_SPECIFIC_RIGHTS_REVIEW",id+" identity and rights remain open");
check(r.asset_status==="NOT_CREATED"&&r.asset_approval_status==="NOT_APPROVED"&&r.physical_stock_status==="NOT_ESTABLISHED",id+" assets/stock not overstated");
check(r.expert_review_status==="NEEDS_BIOLOGY_SUBJECT_EXPERT_REVIEW",id+" qualified review remains required");
}
for(const id of oldIds)check(ledger.find(x=>x.source_item_id===id)?.candidate_decision==="NO_MATCH_TO_NCERT_LEAF_DEPOSITION_VARIANTS",id+" preserved as leaf-method mismatch");
for(const id of newIds)check(ledger.find(x=>x.source_item_id===id)?.candidate_decision==="POSSIBLE_ROLE_OR_VARIANT",id+" possible role only");
check(task?.sourceItemIds.join(";")===newIds.join(";"),"dashboard maps only six possible-role IDs");
const t=trace.find(x=>x.rbse_task_id==="RBSE-XII-BIO-ZM-06"),g=gap.find(x=>x.rbse_task_id==="RBSE-XII-BIO-ZM-06"),c=con.find(x=>x.rbse_task_id==="RBSE-XII-BIO-ZM-06"),w=cross.find(x=>x.canonical_task_id==="RBSE-XII-BIO-ZM-06");
check([t,g,c,w].every(Boolean),"canonical task registers exist");
check(t.candidate_ncert_biology_source_item_ids===newIds.join(";")&&g.candidate_source_item_ids===newIds.join(";")&&c.candidate_ncert_biology_source_item_ids===newIds.join(";")&&w.candidate_source_item_ids===newIds.join(";"),"six candidate IDs reconcile across canonical registers");
check(g.candidate_reference_count==="6"&&w.candidate_item_count==="6"&&w.source_register_subject_row_ordinal==="25","ZM-06 count and practical row 25 reconcile");
const bn=cross.find(x=>x.canonical_task_id==="RBSE-XII-BIO-BN-01");
check(bn?.source_register_subject_row_ordinal==="26"&&bn?.candidate_item_count==="10"&&bn?.candidate_source_item_ids==="NCERT-BIO-WM-SPEC-005;NCERT-BIO-WM-SPEC-006;NCERT-BIO-WM-SPEC-007;NCERT-BIO-WM-SPEC-009;NCERT-BIO-WM-SPEC-031;NCERT-BIO-WM-SPEC-043;NCERT-BIO-WM-SPEC-057;NCERT-BIO-WM-SPEC-060;NCERT-BIO-WM-SPEC-073;NCERT-BIO-WM-SPEC-176","BN-01 row 26 and ten original IDs preserved");
check(methods.length===4,"four method comparators present");
const a=methods.find(x=>x.exercise_or_section==="Exercise 22"),b=methods.find(x=>x.exercise_or_section==="Exercise 57"),h=methods.find(x=>x.method_variant==="HIGH_VOLUME_GRAVIMETRIC_SPM"),p=methods.find(x=>x.method_variant==="SIZE_SELECTIVE_PM10_GRAVIMETRIC");
check(!!(a&&b&&h&&p),"two NCERT leaf and two CPCB gravimetric methods present");
check(a.output_unit==="mg/cm² leaf area"&&b.output_unit==="mg/cm² leaf area"&&a.sampling_normalization.includes("no sampled-air volume"),"NCERT methods are leaf-area normalised");
check(h.output_unit==="µg/m³"&&h.sampling_normalization.includes("1132 L/min")&&h.required_calibration_or_conditioning.includes("Calibrated"),"CPCB high-volume method requires known air volume");
check(p.output_unit==="µg/m³"&&p.method_scope.includes("PM10")&&p.required_calibration_or_conditioning.includes("Calibrated"),"CPCB PM10 remains separate and size-selective");
check(methods.every(x=>x.RBSE_approval_status.includes("NOT_RBSE_METHOD_APPROVAL")&&x.visual_review_status.includes("PIXEL_REVIEW_NOT_CLAIMED")),"no RBSE approval or PDF pixel review overstated");
check(ledger.find(x=>x.source_item_id==="NCERT-BIO-WM-SPEC-078")?.candidate_limitations.includes("milligrams or less"),"pocket-balance mismatch explicit");
check(report.includes("mg/cm²")&&report.includes("µg/m³")&&report.includes("SPEC-081")&&report.includes("BN-01"),"report covers measurement, candidate and next-task boundaries");
check(workflow.split("data/catalogues/rbse_xii_biology_zm06_spm_method_comparator_2026_12_23.csv").length===3&&workflow.split("docs/PHASE_4_1_BIOLOGY_ZM06_SPM_METHOD_COMPARATOR_2026_12_23.md").length===3,"push and PR filters include comparator/report files");
if(fail){console.error("ZM-06 SPM validator failed: "+fail+" / "+pass);process.exit(1);}
console.log("ZM-06 SPM documentary validation PASS: "+pass+" checks; no field collection, calibration or result implied.");
