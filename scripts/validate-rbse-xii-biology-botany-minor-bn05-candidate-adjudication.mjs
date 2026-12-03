#!/usr/bin/env node
/** BN-05 homologous/analogous organs candidate validator. Documentary checks only. */
import fs from "node:fs";import path from "node:path";
const read=p=>fs.readFileSync(path.join(process.cwd(),p),"utf8");
function parse(s){const a=[];let v="",q=false;for(let i=0;i<s.length;i++){const c=s[i];if(c==='"'){if(q&&s[i+1]==='"'){v+='"';i++;}else q=!q;}else if(c===","&&!q){a.push(v);v="";}else v+=c;}a.push(v);return a;}
function csv(s){const l=s.replace(/\r/g,"").trimEnd().split("\n"),h=parse(l[0]);return l.slice(1).filter(Boolean).map(x=>{const v=parse(x);return Object.fromEntries(h.map((k,i)=>[k,v[i]??""]));});}
let pass=0,fail=0;const check=(x,m)=>{if(x){console.log("PASS: "+m);pass++;}else{console.error("FAIL: "+m);fail++;}};
const ids=["NCERT-BIO-WM-SPEC-038","NCERT-BIO-WM-SPEC-058","NCERT-BIO-WM-SPEC-107","NCERT-BIO-WM-SPEC-132","NCERT-BIO-WM-SPEC-133"],roles={"NCERT-BIO-WM-SPEC-038":"Herbarium reference-material candidate only","NCERT-BIO-WM-SPEC-058":"Optical magnification support only","NCERT-BIO-WM-SPEC-107":"Index-only lichen visual-card candidate","NCERT-BIO-WM-SPEC-132":"Index-only homologous-organs card candidate","NCERT-BIO-WM-SPEC-133":"Index-only analogous-organs card candidate"};
const ledger=csv(read("data/catalogues/rbse_xii_biology_botany_minor_bn05_candidate_adjudication_2026_12_03.csv")),spec=csv(read("data/catalogues/ncert_biology_with_microscope_spec_items.csv")),idx=csv(read("data/catalogues/ncert_biology_with_microscope_index_audit_2026_11_10.csv")),queue=csv(read("data/catalogues/biology_with_microscope_detail_audit_queue_2026_11_10.csv")),manifest=csv(read("data/catalogues/asset_provenance_license_manifest_2026_11_29.csv"));
const cross=read("data/catalogues/rbse_xii_biology_traceability.csv"),gap=read("data/catalogues/biology_task_level_gap_register.csv"),phase=read("docs/PHASE_STATE.md"),road=read("docs/ROADMAP.md"),report=read("docs/PHASE_1_1_CLASS_XII_BIOLOGY_BOTANY_MINOR_BN05_CANDIDATE_ADJUDICATION_2026_12_03.md"),workflow=read(".github/workflows/labverse-source-data-check.yml");
check(ledger.length===5,"five BN-05 rows");check(ledger.map(x=>x.source_item_id).join(";")===ids.join(";"),"five source IDs and canonical order");
const cw=cross.split(/\r?\n/).filter(x=>x.startsWith('"RBSE-XII-BIO-BN-05"')),gp=gap.split(/\r?\n/).filter(x=>x.startsWith('"RBSE-XII-BIO-BN-05""));
check(cw.length===1&&gp.length===1,"one canonical BN-05 crosswalk and task-gap row");
check(cw[0]?.includes("Homologous and analogous organs in plants")&&gp[0]?.includes("Homologous and analogous organs in plants"),"BN-05 task title matches");
check(cw[0]?.includes("Cards 132/133 are index-only combined plant/animal aids; their visual content and examples are not individually inspected.")&&gp[0]?.includes("ITEM_OR_CONTENT_VERIFICATION_GAP"),"combined card content/example gap preserved");
for(const id of ids){const l=ledger.find(x=>x.source_item_id===id),s=spec.find(x=>x.source_row_id===id),i=idx.find(x=>x.source_id===id),a=manifest.find(x=>x.record_id===id);
check(!!(l&&s&&i&&a),id+" joins catalogue, index and provenance manifest");if(!(l&&s&&i&&a))continue;
check(l.source_label===s.source_item_label&&l.printed_manual_page===s.printed_manual_page&&l.specification_pdf_page===s.pdf_page,id+" label/page join");
check(l.index_record_class===i.record_class&&l.index_audit_status===i.index_audit_status&&l.detail_visual_audit_status===s.detail_visual_audit_status,id+" index/detail state join");
check(l.candidate_role_assessment===roles[id],id+" candidate role is correct");
check(l.candidate_decision==="CANDIDATE_MATCH_NOT_EXPERT_VERIFIED",id+" remains candidate, not expert approved");
check(l.source_identity_status.includes("OFFICIAL_BYTE_IDENTITY_NOT_VERIFIED")&&l.rights_review_status==="PENDING_RESOURCE_SPECIFIC_RIGHTS_REVIEW",id+" source identity/rights remain open");
check(l.asset_status==="NOT_CREATED"&&l.asset_approval_status==="NOT_APPROVED"&&l.physical_stock_status==="NOT_ESTABLISHED",id+" asset/stock status not overstated");
check(l.expert_review_status==="NEEDS_BIOLOGY_SUBJECT_EXPERT_REVIEW",id+" expert review required");
check(l.detail_visual_audit_status==="NOT_VISUALLY_CHECKED_THIS_PASS"&&queue.some(x=>x.source_id===id),id+" individual detail remains uninspected");
}
check(ledger.every(x=>x.index_audit_status==="VISUALLY_CONFIRMED_IN_CURRENT_UPLOAD"),"all five index labels confirmed only");
check(ledger.every(x=>x.detail_visual_audit_status==="NOT_VISUALLY_CHECKED_THIS_PASS"),"all five detail pages pending");
for(const id of ["NCERT-BIO-WM-SPEC-107","NCERT-BIO-WM-SPEC-132","NCERT-BIO-WM-SPEC-133"])check(ledger.find(x=>x.source_item_id===id)?.candidate_limitations.includes("Do not copy NCERT card artwork"),id+" card-art reuse boundary retained");
check(ledger.find(x=>x.source_item_id==="NCERT-BIO-WM-SPEC-038")?.source_material==="Not specified","herbarium sheet material remains unspecified");
check(ledger.find(x=>x.source_item_id==="NCERT-BIO-WM-SPEC-058")?.source_dimensions_technical_details.includes("Focal length 120 mm"),"magnifying-glass optical specification retained");
check(report.includes("data/catalogues/rbse_xii_biology_botany_minor_bn05_candidate_adjudication_2026_12_03.csv")&&report.includes("all five individual item detail pages remain uninspected"),"report links ledger and records five pending details");
check(phase.includes("data/catalogues/rbse_xii_biology_botany_minor_bn05_candidate_adjudication_2026_12_03.csv")&&phase.includes("scripts/validate-rbse-xii-biology-botany-minor-bn05-candidate-adjudication.mjs")&&road.includes("data/catalogues/rbse_xii_biology_botany_minor_bn05_candidate_adjudication_2026_12_03.csv")&&road.includes("scripts/validate-rbse-xii-biology-botany-minor-bn05-candidate-adjudication.mjs"),"Phase State and Roadmap link BN-05 artifacts");
check(workflow.includes("data/catalogues/rbse_xii_biology_botany_minor_bn05_candidate_adjudication_2026_12_03.csv")&&workflow.includes("scripts/validate-rbse-xii-biology-botany-minor-bn05-candidate-adjudication.mjs")&&workflow.includes("node scripts/validate-rbse-xii-biology-botany-minor-bn05-candidate-adjudication.mjs"),"source-data CI includes BN-05 validator");
if(fail){console.error("BN-05 documentary adjudication failed: "+fail+" failed / "+pass+" passed");process.exit(1);}console.log("BN-05 documentary candidate adjudication passed: "+pass+" checks; no biological conclusion or source-card reuse approval implied.");
