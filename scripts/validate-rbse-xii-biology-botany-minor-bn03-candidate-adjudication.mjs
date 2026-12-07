#!/usr/bin/env node
/** BN-03 meiosis slide candidate validator. Documentary evidence only. */
import fs from "node:fs";import path from "node:path";
const read=p=>fs.readFileSync(path.join(process.cwd(),p),"utf8");
function parse(s){const a=[];let v="",q=false;for(let i=0;i<s.length;i++){const c=s[i];if(c==='"'){if(q&&s[i+1]==='"'){v+='"';i++;}else q=!q;}else if(c===","&&!q){a.push(v);v="";}else v+=c;}a.push(v);return a;}
function csv(s){const l=s.replace(/\r/g,"").trimEnd().split("\n"),h=parse(l[0]);return l.slice(1).filter(Boolean).map(x=>{const v=parse(x);return Object.fromEntries(h.map((k,i)=>[k,v[i]??""]));});}
let pass=0,fail=0;const check=(x,m)=>{if(x){console.log("PASS: "+m);pass++;}else{console.error("FAIL: "+m);fail++;}};
const ids=["NCERT-BIO-WM-SPEC-047","NCERT-BIO-WM-SPEC-073","NCERT-BIO-WM-SPEC-060","NCERT-BIO-WM-SPEC-167","NCERT-BIO-WM-SPEC-168","NCERT-BIO-WM-SPEC-169","NCERT-BIO-WM-SPEC-170","NCERT-BIO-WM-SPEC-171","NCERT-BIO-WM-SPEC-172","NCERT-BIO-WM-SPEC-173","NCERT-BIO-WM-SPEC-174","NCERT-BIO-WM-SPEC-175","NCERT-BIO-WM-SPEC-176"],slides=ids.filter(x=>/^NCERT-BIO-WM-SPEC-(16[7-9]|17[0-5])$/.test(x));
const ledger=csv(read("data/catalogues/rbse_xii_biology_botany_minor_bn03_candidate_adjudication_2026_12_03.csv")),spec=csv(read("data/catalogues/ncert_biology_with_microscope_spec_items.csv")),idx=csv(read("data/catalogues/ncert_biology_with_microscope_index_audit_2026_11_10.csv")),queue=csv(read("data/catalogues/biology_with_microscope_detail_audit_queue_2026_11_10.csv")),manifest=csv(read("data/catalogues/asset_provenance_license_manifest_2026_11_29.csv"));
const cross=read("data/catalogues/rbse_xii_biology_traceability.csv"),gap=read("data/catalogues/biology_task_level_gap_register.csv"),phase=read("docs/PHASE_STATE.md"),road=read("docs/ROADMAP.md"),report=read("docs/PHASE_1_1_CLASS_XII_BIOLOGY_BOTANY_MINOR_BN03_CANDIDATE_ADJUDICATION_2026_12_03.md"),workflow=read(".github/workflows/labverse-source-data-check.yml");
check(ledger.length===13,"thirteen BN-03 rows");check(ledger.map(x=>x.source_item_id).join(";")===ids.join(";"),"13 IDs and canonical order");
const cw=cross.split(/\r?\n/).filter(x=>x.startsWith('"RBSE-XII-BIO-BN-03"')),gp=gap.split(/\r?\n/).filter(x=>x.startsWith('"RBSE-XII-BIO-BN-03"'));
check(cw.length===1&&gp.length===1,"single canonical BN-03 crosswalk/gap rows");check(cw[0]?.includes("Meiosis stages using permanent slides")&&gp[0]?.includes("Meiosis stages using permanent slides"),"BN-03 title matches");
check(cw[0]?.includes("Slides 167–175 are index-only")&&gp[0]?.includes("Slides 167–175 are index-only"),"index-only slide content gap retained");
for(const id of ids){const l=ledger.find(x=>x.source_item_id===id),s=spec.find(x=>x.source_row_id===id),i=idx.find(x=>x.source_id===id),a=manifest.find(x=>x.record_id===id);
check(!!(l&&s&&i&&a),id+" joins source catalogue/index/provenance");if(!(l&&s&&i&&a))continue;
check(l.source_label===s.source_item_label&&l.printed_manual_page===s.printed_manual_page&&l.specification_pdf_page===s.pdf_page,id+" source label/pages match");
check(l.index_record_class===i.record_class&&l.detail_visual_audit_status===s.detail_visual_audit_status,id+" index/detail states match");
check(l.source_identity_status.includes("OFFICIAL_BYTE_IDENTITY_NOT_VERIFIED")&&l.rights_review_status==="PENDING_RESOURCE_SPECIFIC_RIGHTS_REVIEW",id+" source authentication/rights remain open");
check(l.asset_status==="NOT_CREATED"&&l.asset_approval_status==="NOT_APPROVED"&&l.physical_stock_status==="NOT_ESTABLISHED",id+" asset/stock status not overstated");
check(l.expert_review_status==="NEEDS_BIOLOGY_SUBJECT_EXPERT_REVIEW",id+" requires expert review");}
check(slides.length===9&&ledger.filter(x=>slides.includes(x.source_item_id)&&x.raw_source_evidence_status.startsWith("INDEX_ONLY")).length===9,"nine meiotic slide entries remain index-only");
check(slides.every(id=>ledger.find(x=>x.source_item_id===id)?.candidate_decision==="INDEX_ONLY_NOT_CONTENT_VERIFIED"),"no index-only slide promoted to content-verified");
for(const id of slides)check(queue.some(x=>x.source_id===id),id+" remains in individual detail audit queue");
check(ledger.filter(x=>x.detail_visual_audit_status==="VISUALLY_CHECKED_CURRENT_UPLOAD").length===3,"three non-slide detail pages previously checked");
check(ledger.filter(x=>x.detail_visual_audit_status==="NOT_VISUALLY_CHECKED_THIS_PASS").length===10,"ten detail pages remain uninspected");
check(ledger.find(x=>x.source_item_id==="NCERT-BIO-WM-SPEC-047")?.candidate_role_assessment==="Slide storage support only","slide box is storage only");
check(ledger.find(x=>x.source_item_id==="NCERT-BIO-WM-SPEC-073")?.candidate_role_assessment==="Blank slide carrier only","glass slide is blank carrier only");
check(ledger.find(x=>x.source_item_id==="NCERT-BIO-WM-SPEC-176")?.index_record_class==="MICROSCOPE_ITEM_INDEX_HEADING_MISMATCH","microscope heading mismatch retained");
check(report.includes("data/catalogues/rbse_xii_biology_botany_minor_bn03_candidate_adjudication_2026_12_03.csv")&&report.includes("Nine meiosis slides (SPEC-167 through SPEC-175) are **INDEX_ONLY**"),"report links ledger and preserves index-only boundary");
check(phase.includes("data/catalogues/rbse_xii_biology_botany_minor_bn03_candidate_adjudication_2026_12_03.csv")&&phase.includes("scripts/validate-rbse-xii-biology-botany-minor-bn03-candidate-adjudication.mjs")&&road.includes("data/catalogues/rbse_xii_biology_botany_minor_bn03_candidate_adjudication_2026_12_03.csv")&&road.includes("scripts/validate-rbse-xii-biology-botany-minor-bn03-candidate-adjudication.mjs"),"Phase State/Roadmap link BN-03 artifacts");
check(workflow.includes("data/catalogues/rbse_xii_biology_botany_minor_bn03_candidate_adjudication_2026_12_03.csv")&&workflow.includes("scripts/validate-rbse-xii-biology-botany-minor-bn03-candidate-adjudication.mjs")&&workflow.includes("node scripts/validate-rbse-xii-biology-botany-minor-bn03-candidate-adjudication.mjs"),"source-data CI includes BN-03 validator");
if(fail){console.error("BN-03 documentary adjudication failed: "+fail+" failed / "+pass+" passed");process.exit(1);}console.log("BN-03 documentary candidate adjudication passed: "+pass+" checks; no scientific or slide-content approval implied.");
