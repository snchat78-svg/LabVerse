#!/usr/bin/env node
/** ZM-05 source-item evidence validator; documentary traceability only. */
import fs from "node:fs";
import path from "node:path";
const read=p=>fs.readFileSync(path.join(process.cwd(),p),"utf8");
function parse(s){const a=[];let v="",q=false;for(let i=0;i<s.length;i++){const c=s[i];if(c==='"'){if(q&&s[i+1]==='"'){v+='"';i++;}else q=!q;}else if(c===","&&!q){a.push(v);v="";}else v+=c;}a.push(v);return a;}
function csv(s){const l=s.replace(/\r/g,"").trimEnd().split("\n"),h=parse(l[0]);return l.slice(1).filter(Boolean).map(x=>{const v=parse(x);return Object.fromEntries(h.map((k,i)=>[k,v[i]??""]));});}
let pass=0,fail=0;const check=(x,m)=>{if(x){console.log("PASS: "+m);pass++;}else{console.error("FAIL: "+m);fail++;}};
const ids=["NCERT-BIO-WM-SPEC-003","NCERT-BIO-WM-SPEC-008","NCERT-BIO-WM-SPEC-057","NCERT-BIO-WM-SPEC-063","NCERT-BIO-WM-SPEC-068","NCERT-BIO-WM-SPEC-078"];
const ledger=csv(read("data/catalogues/rbse_xii_biology_zoology_major_zm05_candidate_adjudication_2026_12_03.csv"));
const spec=csv(read("data/catalogues/ncert_biology_with_microscope_spec_items.csv"));
const index=csv(read("data/catalogues/ncert_biology_with_microscope_index_audit_2026_11_10.csv"));
const queue=csv(read("data/catalogues/biology_with_microscope_detail_audit_queue_2026_11_10.csv"));
const manifest=csv(read("data/catalogues/asset_provenance_license_manifest_2026_11_29.csv"));
const cross=read("data/catalogues/rbse_xii_biology_traceability.csv");
const gap=read("data/catalogues/biology_task_level_gap_register.csv");
const register=read("data/catalogues/rbse_biology_practical_register_task_crosswalk_2026_11_30.csv");
const phase=read("docs/PHASE_STATE.md"),roadmap=read("docs/ROADMAP.md");
const report=read("docs/PHASE_1_1_CLASS_XII_BIOLOGY_ZOOLOGY_MAJOR_ZM05_CANDIDATE_ADJUDICATION_2026_12_03.md"),workflow=read(".github/workflows/labverse-source-data-check.yml");
check(ledger.length===6,"six ZM-05 rows");
check(ledger.map(x=>x.source_item_id).join(";")===ids.join(";"),"six source IDs and order preserved");
const cw=cross.split(/\r?\n/).filter(x=>x.startsWith('"RBSE-XII-BIO-ZM-05"'));
const gp=gap.split(/\r?\n/).filter(x=>x.startsWith('"RBSE-XII-BIO-ZM-05"'));
check(cw.length===1&&gp.length===1,"single canonical ZM-05 row in both registers");
for(const id of ids){
 const l=ledger.find(x=>x.source_item_id===id),s=spec.find(x=>x.source_row_id===id),i=index.find(x=>x.source_id===id),a=manifest.find(x=>x.record_id===id);
 check(!!(l&&s&&i&&a),id+" joins catalogue, index and provenance source");
 if(!(l&&s&&i&&a))continue;
 check(l.source_label===s.source_item_label&&l.printed_manual_page===s.printed_manual_page&&l.specification_pdf_page===s.pdf_page,id+" label and page evidence match catalogue");
 check(l.index_record_class===i.record_class&&l.index_audit_status===i.index_audit_status&&l.detail_visual_audit_status===s.detail_visual_audit_status,id+" visual-audit states reconcile");
 check(l.candidate_decision==="ROLE_SUPPORT_ONLY_NOT_MEASUREMENT_EQUIVALENT",id+" remains support-only");
 check(l.source_identity_status.includes("OFFICIAL_BYTE_IDENTITY_NOT_VERIFIED")&&l.rights_review_status==="PENDING_RESOURCE_SPECIFIC_RIGHTS_REVIEW",id+" source identity and reuse rights remain open");
 check(l.asset_status==="NOT_CREATED"&&l.asset_approval_status==="NOT_APPROVED"&&l.physical_stock_status==="NOT_ESTABLISHED",id+" asset and stock status are not overstated");
 check(l.expert_review_status==="NEEDS_BIOLOGY_SUBJECT_EXPERT_REVIEW",id+" requires qualified Biology review");
}
check(ledger.filter(x=>x.detail_visual_audit_status==="VISUALLY_CHECKED_CURRENT_UPLOAD").length===2,"two detail pages checked");
check(ledger.filter(x=>x.detail_visual_audit_status==="NOT_VISUALLY_CHECKED_THIS_PASS").length===4,"four detail pages pending");
for(const id of ["NCERT-BIO-WM-SPEC-003","NCERT-BIO-WM-SPEC-008","NCERT-BIO-WM-SPEC-068","NCERT-BIO-WM-SPEC-078"])check(queue.some(x=>x.source_id===id),id+" remains in detail audit queue");
check(ledger.find(x=>x.source_item_id==="NCERT-BIO-WM-SPEC-063")?.safety_or_review_note.includes("NEVER HEAT"),"watch glass never-heat warning retained");
check(ledger.find(x=>x.source_item_id==="NCERT-BIO-WM-SPEC-003")?.candidate_limitations.includes("not a turbidity measurement instrument"),"beaker is not misrepresented as turbidity meter");
check(ledger.find(x=>x.source_item_id==="NCERT-BIO-WM-SPEC-078")?.candidate_limitations.includes("measures mass"),"digital balance is limited to mass measurement");
check(cw[0]?.includes("No turbidimeter/nephelometer or certified standards")&&gp[0]?.includes("MEASUREMENT_OR_APPARATUS_GAP"),"missing turbidity instrument and standards remain an open gap");
const pr=csv(register).find(x=>x.canonical_task_id==="RBSE-XII-BIO-ZM-05")||{};
check(pr.source_register_subject_row_ordinal==="24"&&pr.relationship_type==="ONE_REGISTER_ROW_TO_ONE_CANONICAL_TASK","practical-register row 24 one-to-one mapping retained");
const next=cross.split(/\r?\n/).find(x=>x.startsWith('"RBSE-XII-BIO-ZM-06"'))||"";
const nextGap=gap.split(/\r?\n/).find(x=>x.startsWith('"RBSE-XII-BIO-ZM-06"'))||"";
check(next.includes("Suspended particulate matter (SPM) in city air at different sites")&&nextGap.includes("Suspended particulate matter (SPM) in city air at different sites"),"next canonical ZM-06 task exists");
check(next.includes("NCERT-BIO-WM-SPEC-049;NCERT-BIO-WM-SPEC-068;NCERT-BIO-WM-SPEC-072;NCERT-BIO-WM-SPEC-078"),"next ZM-06 four IDs preserved");
check(phase.includes("data/catalogues/rbse_xii_biology_zoology_major_zm05_candidate_adjudication_2026_12_03.csv")&&phase.includes("scripts/validate-rbse-xii-biology-zoology-major5-candidate-adjudication.mjs")&&roadmap.includes("data/catalogues/rbse_xii_biology_zoology_major_zm05_candidate_adjudication_2026_12_03.csv")&&roadmap.includes("scripts/validate-rbse-xii-biology-zoology-major5-candidate-adjudication.mjs"),"Phase State and Roadmap link ZM-05 artifacts");
check(workflow.includes("data/catalogues/rbse_xii_biology_zoology_major_zm05_candidate_adjudication_2026_12_03.csv")&&workflow.includes("scripts/validate-rbse-xii-biology-zoology-major5-candidate-adjudication.mjs")&&workflow.includes("node scripts/validate-rbse-xii-biology-zoology-major5-candidate-adjudication.mjs"),"source-data CI invokes ZM-05 validator");
check(report.includes("data/catalogues/rbse_xii_biology_zoology_major_zm05_candidate_adjudication_2026_12_03.csv")&&report.includes("Four detail pages remain explicitly uninspected (003, 008, 068 and 078)"),"report links ledger and four pending details");
if(fail){console.error("ZM-05 evidence checks failed: "+fail+" failed / "+pass+" passed");process.exit(1);}
console.log("ZM-05 documentary candidate adjudication passed: "+pass+" checks; no scientific or safety approval implied.");
