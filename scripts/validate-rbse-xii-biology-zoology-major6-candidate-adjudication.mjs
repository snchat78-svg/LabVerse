#!/usr/bin/env node
/** ZM-06 source-item evidence validator. Documentary checks only. */
import fs from "node:fs";import path from "node:path";
const read=p=>fs.readFileSync(path.join(process.cwd(),p),"utf8");
function parse(s){const a=[];let v="",q=false;for(let i=0;i<s.length;i++){const c=s[i];if(c==='"'){if(q&&s[i+1]==='"'){v+='"';i++;}else q=!q;}else if(c===","&&!q){a.push(v);v="";}else v+=c;}a.push(v);return a;}
function csv(s){const l=s.replace(/\r/g,"").trimEnd().split("\n"),h=parse(l[0]);return l.slice(1).filter(Boolean).map(x=>{const v=parse(x);return Object.fromEntries(h.map((k,i)=>[k,v[i]??""]));});}
let pass=0,fail=0;const check=(x,m)=>{if(x){console.log("PASS: "+m);pass++;}else{console.error("FAIL: "+m);fail++;}};
const ids=["NCERT-BIO-WM-SPEC-049","NCERT-BIO-WM-SPEC-068","NCERT-BIO-WM-SPEC-072","NCERT-BIO-WM-SPEC-078"];
const expectedRoles={"NCERT-BIO-WM-SPEC-049":"Filter-paper consumable only","NCERT-BIO-WM-SPEC-068":"Storage support only","NCERT-BIO-WM-SPEC-072":"Linear-distance support only","NCERT-BIO-WM-SPEC-078":"Mass-measurement support only"};
const ledger=csv(read("data/catalogues/rbse_xii_biology_zoology_major_zm06_candidate_adjudication_2026_12_03.csv")),spec=csv(read("data/catalogues/ncert_biology_with_microscope_spec_items.csv")),
 index=csv(read("data/catalogues/ncert_biology_with_microscope_index_audit_2026_11_10.csv")),
 queue=csv(read("data/catalogues/biology_with_microscope_detail_audit_queue_2026_11_10.csv")),
 manifest=csv(read("data/catalogues/asset_provenance_license_manifest_2026_11_29.csv"));
const cross=read("data/catalogues/rbse_xii_biology_traceability.csv"),gap=read("data/catalogues/biology_task_level_gap_register.csv"),
 register=read("data/catalogues/rbse_biology_practical_register_task_crosswalk_2026_11_30.csv"),
 phase=read("docs/PHASE_STATE.md"),roadmap=read("docs/ROADMAP.md"),report=read("docs/PHASE_1_1_CLASS_XII_BIOLOGY_ZOOLOGY_MAJOR_ZM06_CANDIDATE_ADJUDICATION_2026_12_03.md"),
 workflow=read(".github/workflows/labverse-source-data-check.yml");
check(ledger.length===4,"four ZM-06 candidate rows");
check(ledger.map(x=>x.source_item_id).join(";")===ids.join(";"),"four ZM-06 IDs and canonical order preserved");
const cw=cross.split(/\r?\n/).filter(x=>x.startsWith('"RBSE-XII-BIO-ZM-06"'));
const gp=gap.split(/\r?\n/).filter(x=>x.startsWith('"RBSE-XII-BIO-ZM-06"'));
check(cw.length===1&&gp.length===1,"one canonical ZM-06 row exists in each task register");
for(const id of ids){
 const l=ledger.find(x=>x.source_item_id===id),s=spec.find(x=>x.source_row_id===id),i=index.find(x=>x.source_id===id),a=manifest.find(x=>x.record_id===id);
 check(!!(l&&s&&i&&a),id+" joins source catalogue, index audit and provenance manifest");
 if(!(l&&s&&i&&a))continue;
 check(l.source_label===s.source_item_label&&l.printed_manual_page===s.printed_manual_page&&l.specification_pdf_page===s.pdf_page,id+" source label and pages match catalogue");
 check(l.index_record_class===i.record_class&&l.index_audit_status===i.index_audit_status&&l.detail_visual_audit_status===s.detail_visual_audit_status,id+" index/detail evidence state reconciles");
 check(l.candidate_decision==="ROLE_SUPPORT_ONLY_NOT_SPM_MEASUREMENT_EQUIVALENT",id+" remains support-only, not an SPM measurement system");
 check(l.candidate_role_assessment===expectedRoles[id],id+" has the correct item-specific descriptive role");
 check(l.detail_visual_audit_status==="NOT_VISUALLY_CHECKED_THIS_PASS"&&queue.some(x=>x.source_id===id),id+" detail-page inspection remains open");
 check(l.source_identity_status.includes("OFFICIAL_BYTE_IDENTITY_NOT_VERIFIED")&&l.rights_review_status==="PENDING_RESOURCE_SPECIFIC_RIGHTS_REVIEW",id+" source authentication and rights remain open");
 check(l.asset_status==="NOT_CREATED"&&l.asset_approval_status==="NOT_APPROVED"&&l.physical_stock_status==="NOT_ESTABLISHED",id+" does not imply assets or stock");
 check(l.expert_review_status==="NEEDS_BIOLOGY_SUBJECT_EXPERT_REVIEW",id+" retains qualified Biology review");
}
check(ledger.every(x=>!x.detail_pdf_page_checked),"no uninspected item is presented as detail-page verified");
check(cw[0]?.includes("No calibrated air sampler, flow meter, PM monitor or conditioning protocol")&&gp[0]?.includes("MEASUREMENT_OR_APPARATUS_GAP"),"calibrated sampler/flow/PM-monitor/conditioning gap remains open");
check(ledger.find(x=>x.source_item_id==="NCERT-BIO-WM-SPEC-049")?.candidate_limitations.includes("not source-verified as a calibrated SPM collection medium"),"generic handmade filter paper is not promoted to validated SPM medium");
check(ledger.find(x=>x.source_item_id==="NCERT-BIO-WM-SPEC-078")?.candidate_limitations.includes("least count of 0.1 g"),"balance 0.1 g least count retained without overclaiming suitability");
const registerRows=csv(register);
const current=registerRows.find(x=>x.canonical_task_id==="RBSE-XII-BIO-ZM-06")||{};
check(current.source_register_subject_row_ordinal==="25"&&current.relationship_type==="ONE_REGISTER_ROW_TO_ONE_CANONICAL_TASK","ZM-06 practical-register row 25 mapping retained");
const next=registerRows.find(x=>x.canonical_task_id==="RBSE-XII-BIO-BN-01")||{};
check(next.source_register_subject_row_ordinal==="26"&&next.canonical_task_title.includes("Percentage pollen-germination")&&next.canonical_choice_group==="BOTANY_MINOR_ANY_ONE","next register task BN-01 is row 26");
check(next.candidate_source_item_ids==="NCERT-BIO-WM-SPEC-005;NCERT-BIO-WM-SPEC-006;NCERT-BIO-WM-SPEC-007;NCERT-BIO-WM-SPEC-009;NCERT-BIO-WM-SPEC-031;NCERT-BIO-WM-SPEC-043;NCERT-BIO-WM-SPEC-057;NCERT-BIO-WM-SPEC-060;NCERT-BIO-WM-SPEC-073;NCERT-BIO-WM-SPEC-176","next BN-01 ten source IDs preserved");
check(phase.includes("data/catalogues/rbse_xii_biology_zoology_major_zm06_candidate_adjudication_2026_12_03.csv")&&phase.includes("scripts/validate-rbse-xii-biology-zoology-major6-candidate-adjudication.mjs")&&roadmap.includes("data/catalogues/rbse_xii_biology_zoology_major_zm06_candidate_adjudication_2026_12_03.csv")&&roadmap.includes("scripts/validate-rbse-xii-biology-zoology-major6-candidate-adjudication.mjs"),"Phase State and Roadmap link ZM-06 artifacts");
check(workflow.includes("data/catalogues/rbse_xii_biology_zoology_major_zm06_candidate_adjudication_2026_12_03.csv")&&workflow.includes("scripts/validate-rbse-xii-biology-zoology-major6-candidate-adjudication.mjs")&&workflow.includes("node scripts/validate-rbse-xii-biology-zoology-major6-candidate-adjudication.mjs"),"source-data CI invokes ZM-06 validator");
check(report.includes("data/catalogues/rbse_xii_biology_zoology_major_zm06_candidate_adjudication_2026_12_03.csv")&&report.includes("All four detail pages remain uninspected"),"report links ledger and says all four details uninspected");
if(fail){console.error("ZM-06 documentary evidence failed: "+fail+" failed / "+pass+" passed");process.exit(1);}
console.log("ZM-06 documentary candidate adjudication passed: "+pass+" checks; no scientific or safety approval implied.");
