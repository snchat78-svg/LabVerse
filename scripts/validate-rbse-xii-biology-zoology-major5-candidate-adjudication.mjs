#!/usr/bin/env node
/** ZM-05 documentary source/candidate validator. No scientific approval is implied. */
import fs from "node:fs";
import path from "node:path";
const read=p=>fs.readFileSync(path.join(process.cwd(),p),"utf8");
function parse(s){const a=[];let v="",q=false;for(let i=0;i<s.length;i++){const c=s[i];if(c==='"'){if(q&&s[i+1]==='"'){v+='"';i++;}else q=!q;}else if(c===","&&!q){a.push(v);v="";}else v+=c;}a.push(v);return a;}
function csv(s){const l=s.replace(/\r/g,"").trimEnd().split("\n"),h=parse(l[0]);return l.slice(1).filter(Boolean).map(x=>{const v=parse(x);return Object.fromEntries(h.map((k,i)=>[k,v[i]??""]));});}
let pass=0,fail=0;const check=(x,m)=>{if(x){console.log("PASS: "+m);pass++;}else{console.error("FAIL: "+m);fail++;}};
const ids=["NCERT-BIO-WM-SPEC-003","NCERT-BIO-WM-SPEC-008","NCERT-BIO-WM-SPEC-057","NCERT-BIO-WM-SPEC-063","NCERT-BIO-WM-SPEC-068","NCERT-BIO-WM-SPEC-078","NCERT-BIO-WM-SPEC-036","NCERT-BIO-WM-SPEC-076"];
const ledger=csv(read("data/catalogues/rbse_xii_biology_zoology_major_zm05_candidate_adjudication_2026_12_03.csv"));
const comparator=csv(read("data/catalogues/rbse_xii_biology_zm05_water_turbidity_method_comparator_2026_12_23.csv"));
const spec=csv(read("data/catalogues/ncert_biology_with_microscope_spec_items.csv"));
const index=csv(read("data/catalogues/ncert_biology_with_microscope_index_audit_2026_11_10.csv"));
const queue=csv(read("data/catalogues/biology_with_microscope_detail_audit_queue_2026_11_10.csv"));
const manifest=csv(read("data/catalogues/asset_provenance_license_manifest_2026_11_29.csv"));
const cross=csv(read("data/catalogues/rbse_xii_biology_traceability.csv"));
const gap=csv(read("data/catalogues/biology_task_level_gap_register.csv"));
const consolidated=csv(read("data/catalogues/rbse_xii_biology_traceability_consolidated.csv"));
const register=csv(read("data/catalogues/rbse_biology_practical_register_task_crosswalk_2026_11_30.csv"));
const inventory=JSON.parse(read("dashboard/data/inventory.json"));
const task=inventory.subjects.biology.tasks.find(x=>x.id==="RBSE-XII-BIO-ZM-05");
const phase=read("docs/PHASE_STATE.md"),roadmap=read("docs/ROADMAP.md");
const report=read("docs/PHASE_4_1_BIOLOGY_ZM05_TURBIDITY_METHOD_COMPARATOR_2026_12_23.md");
const workflow=read(".github/workflows/labverse-source-data-check.yml");
check(ledger.length===8,"eight ZM-05 candidate rows");
check(ledger.map(x=>x.source_item_id).join(";")===ids.join(";"),"six original IDs/order preserved; two existing possible-role candidates appended");
for(const id of ids){
 const l=ledger.find(x=>x.source_item_id===id),s=spec.find(x=>x.source_row_id===id),i=index.find(x=>x.source_id===id),a=manifest.find(x=>x.record_id===id);
 check(!!(l&&s&&i&&a),id+" joins catalogue, index and provenance source");
 if(!(l&&s&&i&&a))continue;
 check(l.source_label===s.source_item_label&&l.printed_manual_page===s.printed_manual_page&&l.specification_pdf_page===s.pdf_page,id+" label/page evidence matches catalogue");
 check(l.index_record_class===i.record_class&&l.index_audit_status===i.index_audit_status&&l.detail_visual_audit_status===s.detail_visual_audit_status,id+" index/detail states reconcile");
 check(l.source_identity_status.includes("OFFICIAL_BYTE_IDENTITY_NOT_VERIFIED")&&l.rights_review_status==="PENDING_RESOURCE_SPECIFIC_RIGHTS_REVIEW",id+" identity/rights remain open");
 check(l.asset_status==="NOT_CREATED"&&l.asset_approval_status==="NOT_APPROVED"&&l.physical_stock_status==="NOT_ESTABLISHED",id+" asset/stock are not overstated");
 check(l.expert_review_status==="NEEDS_BIOLOGY_SUBJECT_EXPERT_REVIEW",id+" requires qualified Biology review");
}
for(const id of ids.slice(0,6))check(ledger.find(x=>x.source_item_id===id)?.candidate_decision==="ROLE_SUPPORT_ONLY_NOT_MEASUREMENT_EQUIVALENT",id+" original support-only decision preserved");
for(const id of ids.slice(6)){const l=ledger.find(x=>x.source_item_id===id);check(l.candidate_decision==="POSSIBLE_ROLE_OR_VARIANT",id+" is possible-only, not exact");check(l.detail_visual_audit_status==="NOT_VISUALLY_CHECKED_THIS_PASS"&&queue.some(x=>x.source_id===id),id+" remains in detail-audit queue");}
check(ledger.filter(x=>x.detail_visual_audit_status==="VISUALLY_CHECKED_CURRENT_UPLOAD").length===2,"two previously checked details preserved");
check(ledger.filter(x=>x.detail_visual_audit_status==="NOT_VISUALLY_CHECKED_THIS_PASS").length===6,"six detail pages remain pending");
check(ledger.find(x=>x.source_item_id==="NCERT-BIO-WM-SPEC-063")?.safety_or_review_note.includes("NEVER HEAT"),"watch-glass NEVER HEAT warning retained");
check(ledger.find(x=>x.source_item_id==="NCERT-BIO-WM-SPEC-003")?.candidate_limitations.includes("not a turbidity measurement instrument"),"beaker not misrepresented as turbidity meter");
check(comparator.length===4,"four distinct source-method variants recorded");
check(comparator.some(x=>x.exercise==="20(I)"&&x.method_variant==="SECCHI_DISC_VISIBILITY_DEPTH"&&x.unit_or_category==="cm"),"Class XII Exercise 20 Secchi visibility-depth output recorded");
check(comparator.some(x=>x.exercise==="20(II)"&&x.method_variant==="SAME_HEIGHT_500_ML_CYLINDER_SEDIMENTATION"&&x.requirements_summary.includes("three 500 mL")),"Class XII 500 mL same-height cylinder alternative kept separate");
check(comparator.some(x=>x.exercise==="55(A)"&&x.method_variant==="SECCHI_DISK_VISIBILITY_DEPTH"),"2018 kit-manual Secchi alternative kept separate");
check(comparator.some(x=>x.exercise==="55(B)"&&x.method_variant==="100_ML_CYLINDER_OR_GLASS_TUMBLER_SEDIMENTATION"),"2018 kit-manual 100 mL sedimentation alternative kept separate");
check(comparator.every(x=>x.RBSE_approval_status.includes("NOT_RBSE_APPROVAL")&&x.implementation_status.includes("NO_MODEL_ASSET_RUNTIME_OR_RESULT")),"no RBSE approval or runtime is claimed");
check(comparator.every(x=>!x.observed_or_calculated_output.toLowerCase().includes("ntu")&&!["ntu","nephelometric turbidity units"].includes(x.unit_or_category.trim().toLowerCase())),"no NTU measurement output invented");
check(comparator.find(x=>x.exercise==="20(I)")?.safety_boundary.includes("drowning")&&comparator.find(x=>x.exercise==="20(I)")?.safety_boundary.includes("teacher supervision"),"Class XII fieldwork drowning warning retained");
check(comparator.find(x=>x.exercise==="55(B)")?.rights_status.includes("ALL_RIGHTS_RESERVED")&&comparator.find(x=>x.exercise==="55(B)")?.rights_status.includes("REUSE_PERMISSION_NOT_RECORDED"),"2018 manual rights gate recorded");
check(comparator.every(x=>x.visual_review_status.includes("PIXEL_REVIEW_NOT_CLAIMED")),"PDF screenshot failure is not represented as page-image inspection");
check(task?.sourceItemIds.join(";")===ids.join(";")&&task.evidence.includes("NCERT METHOD COMPARATOR ONLY"),"dashboard task links the eight IDs and keeps design-only boundary");
const cw=cross.find(x=>x.rbse_task_id==="RBSE-XII-BIO-ZM-05"),gp=gap.find(x=>x.rbse_task_id==="RBSE-XII-BIO-ZM-05"),con=consolidated.find(x=>x.rbse_task_id==="RBSE-XII-BIO-ZM-05"),cr=register.find(x=>x.canonical_task_id==="RBSE-XII-BIO-ZM-05");
check([cw,gp,con,cr].every(Boolean),"traceability, gap, consolidated and practical-crosswalk rows exist");
check(cw.candidate_ncert_biology_source_item_ids===ids.join(";")&&gp.candidate_source_item_ids===ids.join(";")&&con.candidate_ncert_biology_source_item_ids===ids.join(";")&&cr.candidate_source_item_ids===ids.join(";"),"candidate relationships reconcile across all canonical files");
check(gp.candidate_reference_count==="8"&&cr.candidate_item_count==="8","candidate count reconciles to eight");
check(cr.source_register_subject_row_ordinal==="24"&&cr.relationship_type==="ONE_REGISTER_ROW_TO_ONE_CANONICAL_TASK","RBSE register row 24 one-to-one link retained");
check(cross.find(x=>x.rbse_task_id==="RBSE-XII-BIO-ZM-06")?.candidate_ncert_biology_source_item_ids==="NCERT-BIO-WM-SPEC-034;NCERT-BIO-WM-SPEC-040;NCERT-BIO-WM-SPEC-042;NCERT-BIO-WM-SPEC-071;NCERT-BIO-WM-SPEC-076;NCERT-BIO-WM-SPEC-081","next ZM-06 six possible-role IDs preserved");
check(phase.includes("data/catalogues/rbse_xii_biology_zm05_water_turbidity_method_comparator_2026_12_23.csv")&&roadmap.includes("data/catalogues/rbse_xii_biology_zm05_water_turbidity_method_comparator_2026_12_23.csv"),"Phase State and Roadmap link the new method data");
check(report.includes("SPEC-036")&&report.includes("SPEC-076")&&report.includes("strict teacher supervision")&&report.includes("The catalogue has no turbidimeter/nephelometer"),"report records role, safety and unit boundaries");
check(workflow.includes("data/catalogues/rbse_xii_biology_zm05_water_turbidity_method_comparator_2026_12_23.csv")&&workflow.includes("docs/PHASE_4_1_BIOLOGY_ZM05_TURBIDITY_METHOD_COMPARATOR_2026_12_23.md")&&workflow.split("data/catalogues/rbse_xii_biology_zm05_water_turbidity_method_comparator_2026_12_23.csv").length===3,"both push and pull_request path filters include comparator files");
if(fail){console.error("ZM-05 method comparator: "+fail+" failures / "+pass+" passes");process.exit(1);}
console.log("ZM-05 source-method comparator and candidate validator PASS: "+pass+" checks; documentary evidence only.");
