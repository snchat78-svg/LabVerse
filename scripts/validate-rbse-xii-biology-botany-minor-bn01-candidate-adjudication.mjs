#!/usr/bin/env node
/** BN-01 candidate adjudication validator. Documentary integrity only. */
import fs from "node:fs";import path from "node:path";
const read=p=>fs.readFileSync(path.join(process.cwd(),p),"utf8");
function parse(s){const a=[];let v="",q=false;for(let i=0;i<s.length;i++){const c=s[i];if(c==='"'){if(q&&s[i+1]==='"'){v+='"';i++;}else q=!q;}else if(c===","&&!q){a.push(v);v="";}else v+=c;}a.push(v);return a;}
function csv(s){const l=s.replace(/\r/g,"").trimEnd().split("\n"),h=parse(l[0]);return l.slice(1).filter(Boolean).map(x=>{const v=parse(x);return Object.fromEntries(h.map((k,i)=>[k,v[i]??""]));});}
let pass=0,fail=0;const check=(x,m)=>{if(x){console.log("PASS: "+m);pass++;}else{console.error("FAIL: "+m);fail++;}};
const ids=["NCERT-BIO-WM-SPEC-005","NCERT-BIO-WM-SPEC-006","NCERT-BIO-WM-SPEC-007","NCERT-BIO-WM-SPEC-009","NCERT-BIO-WM-SPEC-031","NCERT-BIO-WM-SPEC-043","NCERT-BIO-WM-SPEC-057","NCERT-BIO-WM-SPEC-060","NCERT-BIO-WM-SPEC-073","NCERT-BIO-WM-SPEC-176"];
const roles={"NCERT-BIO-WM-SPEC-005":"Volume-transfer support only","NCERT-BIO-WM-SPEC-006":"Microscopy carrier only","NCERT-BIO-WM-SPEC-007":"Liquid-container support only","NCERT-BIO-WM-SPEC-009":"Graduated liquid-transfer support only","NCERT-BIO-WM-SPEC-031":"Manual handling tool only","NCERT-BIO-WM-SPEC-043":"Dropwise liquid-transfer support only","NCERT-BIO-WM-SPEC-057":"Sample-container support only","NCERT-BIO-WM-SPEC-060":"Microscopy cover only","NCERT-BIO-WM-SPEC-073":"Blank slide carrier only","NCERT-BIO-WM-SPEC-176":"Microscope hardware only"};
const pending=new Set(["NCERT-BIO-WM-SPEC-007","NCERT-BIO-WM-SPEC-009"]);
const ledger=csv(read("data/catalogues/rbse_xii_biology_botany_minor_bn01_candidate_adjudication_2026_12_03.csv")),spec=csv(read("data/catalogues/ncert_biology_with_microscope_spec_items.csv")),
 index=csv(read("data/catalogues/ncert_biology_with_microscope_index_audit_2026_11_10.csv")),
 queue=csv(read("data/catalogues/biology_with_microscope_detail_audit_queue_2026_11_10.csv")),
 manifest=csv(read("data/catalogues/asset_provenance_license_manifest_2026_11_29.csv"));
const cross=read("data/catalogues/rbse_xii_biology_traceability.csv"),gap=read("data/catalogues/biology_task_level_gap_register.csv"),
 register=read("data/catalogues/rbse_biology_practical_register_task_crosswalk_2026_11_30.csv"),
 phase=read("docs/PHASE_STATE.md"),roadmap=read("docs/ROADMAP.md"),report=read("docs/PHASE_1_1_CLASS_XII_BIOLOGY_BOTANY_MINOR_BN01_CANDIDATE_ADJUDICATION_2026_12_03.md"),
 workflow=read(".github/workflows/labverse-source-data-check.yml");
check(ledger.length===10,"ten BN-01 candidate rows");
check(ledger.map(x=>x.source_item_id).join(";")===ids.join(";"),"ten source IDs and canonical order preserved");
const crossRows=csv(cross),gapRows=csv(gap),registerRows=csv(register);
const cw=crossRows.filter(x=>x.canonical_task_id==="RBSE-XII-BIO-BN-01"),gp=gapRows.filter(x=>x.rbse_task_id==="RBSE-XII-BIO-BN-01");
check(cw.length===1&&gp.length===1,"existing BN-01 crosswalk and task-gap rows remain unique");
check(cw[0]?.canonical_task_title==="Percentage pollen-germination"&&gp[0]?.task_title==="Percentage pollen-germination","BN-01 title matches both canonical registers");
check(gp[0]?.unresolved_gap_text.includes("Pollen sample, germination medium/sucrose, incubation conditions and verified reference micrographs are not listed.")&&gp[0]?.gap_tags.includes("REAGENT_OR_MEDIA_GAP"),"sample/media/incubation/reference-image gaps remain explicit");
for(const id of ids){
 const l=ledger.find(x=>x.source_item_id===id),s=spec.find(x=>x.source_row_id===id),i=index.find(x=>x.source_id===id),a=manifest.find(x=>x.record_id===id);
 check(!!(l&&s&&i&&a),id+" joins source catalogue, index audit and provenance manifest");
 if(!(l&&s&&i&&a))continue;
 check(l.source_label===s.source_item_label&&l.printed_manual_page===s.printed_manual_page&&l.specification_pdf_page===s.pdf_page,id+" source label and pages match catalogue");
 check(l.index_record_class===i.record_class&&l.detail_visual_audit_status===s.detail_visual_audit_status,id+" index class and detail status reconcile");
 check(l.candidate_role_assessment===roles[id],id+" has correct apparatus role");
 check(l.candidate_decision==="ROLE_SUPPORT_ONLY_NOT_TASK_EQUIVALENT",id+" remains support-only, not a validated pollen method");
 check(l.source_identity_status.includes("OFFICIAL_BYTE_IDENTITY_NOT_VERIFIED")&&l.rights_review_status==="PENDING_RESOURCE_SPECIFIC_RIGHTS_REVIEW",id+" source identity and reuse rights remain open");
 check(l.asset_status==="NOT_CREATED"&&l.asset_approval_status==="NOT_APPROVED"&&l.physical_stock_status==="NOT_ESTABLISHED",id+" asset and physical stock states not overstated");
 check(l.expert_review_status==="NEEDS_BIOLOGY_SUBJECT_EXPERT_REVIEW",id+" requires subject expert review");
}
check(ledger.filter(x=>x.detail_visual_audit_status==="VISUALLY_CHECKED_CURRENT_UPLOAD").length===8,"eight detail pages already visually checked");
check(ledger.filter(x=>x.detail_visual_audit_status==="NOT_VISUALLY_CHECKED_THIS_PASS").length===2,"two detail pages pending");
for(const id of pending)check(queue.some(x=>x.source_id===id),id+" remains in detail audit queue");
check(ledger.find(x=>x.source_item_id==="NCERT-BIO-WM-SPEC-031")?.safety_or_review_note.includes("Sharp point"),"forceps sharp-point hazard retained");
check(ledger.find(x=>x.source_item_id==="NCERT-BIO-WM-SPEC-176")?.index_record_class==="MICROSCOPE_ITEM_INDEX_HEADING_MISMATCH","SPEC-176 microscope/index-heading mismatch retained");
const row=registerRows.find(x=>x.canonical_task_id==="RBSE-XII-BIO-BN-01")||{};
check(row.source_register_subject_row_ordinal==="26"&&row.relationship_type==="ONE_REGISTER_ROW_TO_ONE_CANONICAL_TASK"&&row.candidate_source_item_ids===ids.join(";"),"register row 26 and ten source IDs match");
const next=crossRows.find(x=>x.canonical_task_id==="RBSE-XII-BIO-BN-02")||{},ng=gapRows.find(x=>x.rbse_task_id==="RBSE-XII-BIO-BN-02")||{},nr=registerRows.find(x=>x.canonical_task_id==="RBSE-XII-BIO-BN-02")||{};
check(next.canonical_task_title==="Pollen-tube development on flower stigma"&&ng.task_title==="Pollen-tube development on flower stigma"&&nr.source_register_subject_row_ordinal==="27","next canonical BN-02 is row 27");
check(phase.includes("data/catalogues/rbse_xii_biology_botany_minor_bn01_candidate_adjudication_2026_12_03.csv")&&phase.includes("scripts/validate-rbse-xii-biology-botany-minor-bn01-candidate-adjudication.mjs")&&roadmap.includes("data/catalogues/rbse_xii_biology_botany_minor_bn01_candidate_adjudication_2026_12_03.csv")&&roadmap.includes("scripts/validate-rbse-xii-biology-botany-minor-bn01-candidate-adjudication.mjs"),"Phase State and Roadmap link BN-01 artifacts");
check(workflow.includes("data/catalogues/rbse_xii_biology_botany_minor_bn01_candidate_adjudication_2026_12_03.csv")&&workflow.includes("scripts/validate-rbse-xii-biology-botany-minor-bn01-candidate-adjudication.mjs")&&workflow.includes("node scripts/validate-rbse-xii-biology-botany-minor-bn01-candidate-adjudication.mjs"),"source-data CI invokes BN-01 validator");
check(report.includes("data/catalogues/rbse_xii_biology_botany_minor_bn01_candidate_adjudication_2026_12_03.csv")&&report.includes("Two detail pages remain explicitly uninspected (007 and 009)"),"report links ledger and identifies two pending detail pages");
if(fail){console.error("BN-01 documentary adjudication failed: "+fail+" failed / "+pass+" passed");process.exit(1);}
console.log("BN-01 documentary candidate adjudication passed: "+pass+" checks; no scientific or safety approval implied.");
