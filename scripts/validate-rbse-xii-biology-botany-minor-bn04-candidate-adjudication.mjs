#!/usr/bin/env node
/** BN-04 Mendelian independent-assortment candidate validator. Documentary checks only. */
import fs from "node:fs";import path from "node:path";
const read=p=>fs.readFileSync(path.join(process.cwd(),p),"utf8");
function parse(s){const a=[];let v="",q=false;for(let i=0;i<s.length;i++){const c=s[i];if(c==='"'){if(q&&s[i+1]==='"'){v+='"';i++;}else q=!q;}else if(c===","&&!q){a.push(v);v="";}else v+=c;}a.push(v);return a;}
function csv(s){const l=s.replace(/\r/g,"").trimEnd().split("\n"),h=parse(l[0]);return l.slice(1).filter(Boolean).map(x=>{const v=parse(x);return Object.fromEntries(h.map((k,i)=>[k,v[i]??""]));});}
let pass=0,fail=0;const check=(x,m)=>{if(x){console.log("PASS: "+m);pass++;}else{console.error("FAIL: "+m);fail++;}};
const ids=["NCERT-BIO-WM-SPEC-027","NCERT-BIO-WM-SPEC-028","NCERT-BIO-WM-SPEC-029","NCERT-BIO-WM-SPEC-030","NCERT-BIO-WM-SPEC-040"],roles={"NCERT-BIO-WM-SPEC-027":"Yellow cube candidate; allele/trait semantics unverified","NCERT-BIO-WM-SPEC-028":"Green cube candidate; allele/trait semantics unverified","NCERT-BIO-WM-SPEC-029":"Red cube candidate; allele/trait semantics unverified","NCERT-BIO-WM-SPEC-030":"White cube candidate; allele/trait semantics unverified","NCERT-BIO-WM-SPEC-040":"Data-recording support only"};
const ledger=csv(read("data/catalogues/rbse_xii_biology_botany_minor_bn04_candidate_adjudication_2026_12_03.csv")),spec=csv(read("data/catalogues/ncert_biology_with_microscope_spec_items.csv")),idx=csv(read("data/catalogues/ncert_biology_with_microscope_index_audit_2026_11_10.csv")),queue=csv(read("data/catalogues/biology_with_microscope_detail_audit_queue_2026_11_10.csv")),manifest=csv(read("data/catalogues/asset_provenance_license_manifest_2026_11_29.csv"));
const cross=read("data/catalogues/rbse_xii_biology_traceability.csv"),gap=read("data/catalogues/biology_task_level_gap_register.csv"),phase=read("docs/PHASE_STATE.md"),road=read("docs/ROADMAP.md"),report=read("docs/PHASE_1_1_CLASS_XII_BIOLOGY_BOTANY_MINOR_BN04_CANDIDATE_ADJUDICATION_2026_12_03.md"),workflow=read(".github/workflows/labverse-source-data-check.yml");
check(ledger.length===5,"five BN-04 candidate rows");check(ledger.map(x=>x.source_item_id).join(";")===ids.join(";"),"five IDs and canonical order");
const cw=cross.split(/\r?\n/).filter(x=>x.startsWith('"RBSE-XII-BIO-BN-04"')),gp=gap.split(/\r?\n/).filter(x=>x.startsWith('"RBSE-XII-BIO-BN-04"'));
check(cw.length===1&&gp.length===1,"unique BN-04 crosswalk and gap rows");
check(cw[0]?.includes("Mendel’s law of independent assortment")&&gp[0]?.includes("Mendel’s law of independent assortment"),"BN-04 task title matches");
check(cw[0]?.includes("Four coloured genetics cube items are OCR-listed; allele/trait assignment and inheritance assumptions require curriculum review.")&&gp[0]?.includes("BIOLOGY_EXPERT_REVIEW_REQUIRED"),"allele/trait semantics and expert-review gate preserved");
for(const id of ids){const l=ledger.find(x=>x.source_item_id===id),s=spec.find(x=>x.source_row_id===id),i=idx.find(x=>x.source_id===id),a=manifest.find(x=>x.record_id===id);
check(!!(l&&s&&i&&a),id+" joins source catalogue/index/provenance");if(!(l&&s&&i&&a))continue;
check(l.source_label===s.source_item_label&&l.printed_manual_page===s.printed_manual_page&&l.specification_pdf_page===s.pdf_page,id+" label/page join");
check(l.index_record_class===i.record_class&&l.index_audit_status===i.index_audit_status&&l.detail_visual_audit_status===s.detail_visual_audit_status,id+" index/detail state join");
check(l.candidate_role_assessment===roles[id],id+" item-specific role");
check(l.candidate_decision==="CANDIDATE_MATCH_NOT_EXPERT_VERIFIED",id+" remains unapproved candidate");
check(l.source_identity_status.includes("OFFICIAL_BYTE_IDENTITY_NOT_VERIFIED")&&l.rights_review_status==="PENDING_RESOURCE_SPECIFIC_RIGHTS_REVIEW",id+" source identity/rights open");
check(l.asset_status==="NOT_CREATED"&&l.asset_approval_status==="NOT_APPROVED"&&l.physical_stock_status==="NOT_ESTABLISHED",id+" asset/stock states");
check(l.expert_review_status==="NEEDS_BIOLOGY_SUBJECT_EXPERT_REVIEW",id+" expert review required");
check(l.detail_visual_audit_status==="NOT_VISUALLY_CHECKED_THIS_PASS"&&queue.some(x=>x.source_id===id),id+" detail page remains uninspected and queued");}
check(ledger.every(x=>x.index_audit_status==="VISUALLY_CONFIRMED_IN_CURRENT_UPLOAD"),"five index labels visually confirmed only");
check(ledger.every(x=>x.detail_visual_audit_status==="NOT_VISUALLY_CHECKED_THIS_PASS"),"all five detail pages remain uninspected");
check(ids.slice(0,4).every(id=>ledger.find(x=>x.source_item_id===id)?.source_material==="Polypropylene plastic"),"four cube material records are polypropylene");
check(ids.slice(0,4).every(id=>ledger.find(x=>x.source_item_id===id)?.source_dimensions_technical_details==="1 cubic centimetre each"&&ledger.find(x=>x.source_item_id===id)?.source_quantity==="1 packet of 72"),"cube size and 72-per-colour packet quantities retained");
check(ledger.find(x=>x.source_item_id==="NCERT-BIO-WM-SPEC-040")?.candidate_role_assessment==="Data-recording support only","graph paper is data-recording support");
check(!/yellow is dominant|green is recessive|red is dominant|white is recessive/i.test(ledger.map(x=>x.candidate_limitations).join(" ")),"no colour-to-allele or dominance mapping invented");
const pendingDetailCount=(report.match(/NOT_VISUALLY_CHECKED_THIS_PASS/g)||[]).length;
check(report.includes("data/catalogues/rbse_xii_biology_botany_minor_bn04_candidate_adjudication_2026_12_03.csv")&&report.includes("all five individual specification/detail pages remain uninspected")&&pendingDetailCount===5,"report links ledger and records five pending detail pages");
check(phase.includes("data/catalogues/rbse_xii_biology_botany_minor_bn04_candidate_adjudication_2026_12_03.csv")&&phase.includes("scripts/validate-rbse-xii-biology-botany-minor-bn04-candidate-adjudication.mjs")&&road.includes("data/catalogues/rbse_xii_biology_botany_minor_bn04_candidate_adjudication_2026_12_03.csv")&&road.includes("scripts/validate-rbse-xii-biology-botany-minor-bn04-candidate-adjudication.mjs"),"Phase State/Roadmap link BN-04 artifacts");
check(workflow.includes("data/catalogues/rbse_xii_biology_botany_minor_bn04_candidate_adjudication_2026_12_03.csv")&&workflow.includes("scripts/validate-rbse-xii-biology-botany-minor-bn04-candidate-adjudication.mjs")&&workflow.includes("node scripts/validate-rbse-xii-biology-botany-minor-bn04-candidate-adjudication.mjs"),"source-data CI includes BN-04 validator");
if(fail){console.error("BN-04 documentary evidence failed: "+fail+" failed / "+pass+" passed");process.exit(1);}console.log("BN-04 documentary candidate adjudication passed: "+pass+" checks; no inheritance model or scientific approval implied.");
