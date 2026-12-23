#!/usr/bin/env node
/** BN-01 method comparator validator. Documentary/source-boundary checks only. */
import fs from "node:fs";
import path from "node:path";
const read=p=>fs.readFileSync(path.join(process.cwd(),p),"utf8");
function parseLine(s){const out=[];let v="",q=false;for(let i=0;i<s.length;i++){const c=s[i];if(c==='"'){if(q&&s[i+1]==='"'){v+='"';i++;}else q=!q;}else if(c===","&&!q){out.push(v);v="";}else v+=c;}out.push(v);return out;}
function csv(s){const lines=s.replace(/\r/g,"").trimEnd().split("\n"),head=parseLine(lines[0]);return lines.slice(1).filter(Boolean).map(line=>{const a=parseLine(line);return Object.fromEntries(head.map((h,i)=>[h,a[i]??""]));});}
let pass=0,fail=0;const check=(ok,label)=>{if(ok){console.log("PASS: "+label);pass++;}else{console.error("FAIL: "+label);fail++;}};
const comp=csv(read("data/catalogues/rbse_xii_biology_bn01_pollen_germination_method_comparator_2026_12_23.csv"));
const triage=csv(read("data/catalogues/rbse_xii_biology_bn01_additional_candidate_triage_2026_12_23.csv"));
const existing=csv(read("data/catalogues/rbse_xii_biology_botany_minor_bn01_candidate_adjudication_2026_12_03.csv"));
const reagents=csv(read("data/catalogues/ncert_biology_manual_reagents_58.csv"));
const gap=csv(read("data/catalogues/biology_task_level_gap_register.csv")).find(x=>x.rbse_task_id==="RBSE-XII-BIO-BN-01");
const cross=csv(read("data/catalogues/rbse_biology_practical_register_task_crosswalk_2026_11_30.csv"));
const audit=read("data/catalogues/stockroom_reagent_reference_task_evidence_audit_2026_12_08.csv");
const report=read("docs/PHASE_4_1_BIOLOGY_BN01_POLLEN_GERMINATION_METHOD_COMPARATOR_2026_12_23.md");
const prior=read("docs/PHASE_1_1_CLASS_XII_BIOLOGY_BOTANY_MINOR_BN01_CANDIDATE_ADJUDICATION_2026_12_03.md");
const phase=read("docs/PHASE_STATE.md"),roadmap=read("docs/ROADMAP.md"),workflow=read(".github/workflows/labverse-source-data-check.yml");
check(comp.length===3,"three distinct method/evidence layers are recorded");
const classXii=comp.find(x=>x.source_layer==="NCERT_CLASS_XII_BIOLOGY_LAB_MANUAL");
const kit=comp.find(x=>x.source_layer==="NCERT_SECONDARY_STAGE_BIOLOGY_KIT_MANUAL");
const rbse=comp.find(x=>x.source_layer==="RBSE_2026_27_PRACTICAL_REGISTER");
check(!!classXii&&!!kit&&!!rbse,"Class XII manual, kit-manual variant and RBSE title-only row are separate");
check(classXii?.medium_or_material_requirements.includes("10 mg boric acid")&&kit?.medium_or_material_requirements.includes("10 g boric acid"),"10 mg versus 10 g boric-acid difference is retained without normalization");
check(classXii?.procedure_and_timing.includes("10 minutes")&&kit?.procedure_and_timing.includes("20 minutes"),"10-minute and 20-minute observation variants remain distinct");
check(classXii?.procedure_and_timing.includes("3–5")&&kit?.observation_and_calculation.includes("Three microscope fields"),"observation-field variants remain source-specific");
check(rbse?.method_variant==="TITLE_ONLY_NO_METHOD"&&rbse?.rbse_method_approval_status.includes("TITLE_ONLY"),"RBSE entry is not overstated as a detailed or approved method");
check(comp.every(x=>x.implementation_status.includes("NO_SIMULATOR")||x.implementation_status.includes("NO_LIVE_SAMPLE")),"no specimen, simulator or result is claimed");
check([classXii,kit].every(x=>x.visual_review_status.toLowerCase().includes("pixel review not claimed"))&&rbse?.visual_review_status.includes("source binary identity remains open"),"NCERT PDF pixel review and RBSE page-image/source-identity states are not conflated");
for(const [id,label] of [["NCERT-BIO-MANUAL-REAG-009","Boric Acid"],["NCERT-BIO-MANUAL-REAG-013","Calcium Nitrate"],["NCERT-BIO-MANUAL-REAG-052","Sucrose Crystals"]]){
 const row=reagents.find(x=>x[Object.keys(x)[0]]===id);
 check(!!row&&Object.values(row).some(v=>v===label),id+" is present in the Biology reference reagent register");
 check(!!row&&Object.values(row).some(v=>String(v).includes("NOT_SUPPLIED_WITH_KIT"))&&Object.values(row).some(v=>String(v).includes("NO_LIVE_USE_APPROVAL")),id+" remains not supplied/reference-only and not approved for live use");
 check(audit.split("\n").some(l=>l.includes(id)&&l.includes("NO_EXACT_CANDIDATE_ID_REFERENCE_FOUND")&&l.includes("REFERENCE_ONLY; NO_LIVE_USE_APPROVAL")),id+" has no false task/supply claim in reagent evidence audit");
}
const triageIds=["NCERT-BIO-WM-SPEC-003","NCERT-BIO-WM-SPEC-008","NCERT-BIO-WM-SPEC-055","NCERT-BIO-WM-SPEC-059","NCERT-BIO-WM-SPEC-076"];
check(triage.length===5&&triage.map(x=>x.source_item_id).join(";")===triageIds.join(";"),"five additional apparatus candidates are listed in stable order");
check(triage.every(x=>x.candidate_decision==="POSSIBLE_ROLE_ONLY_NOT_PROMOTED"&&x.task_link_status==="NOT_LINKED_TO_BN01"),"additional candidates are explicitly not promoted or task-linked");
check(triage.find(x=>x.source_item_id==="NCERT-BIO-WM-SPEC-055")?.hazard_or_fit_limit.includes("Sharp pointed"),"dissecting needle sharp-point hazard is preserved");
check(triage.filter(x=>x.detail_visual_audit_status==="NOT_VISUALLY_CHECKED_THIS_PASS").length===4,"four additional item details remain pending");
check(existing.length===10&&existing.every(x=>x.candidate_decision==="ROLE_SUPPORT_ONLY_NOT_TASK_EQUIVALENT"),"original ten candidate rows and support-only decisions remain unchanged");
check(existing.filter(x=>x.detail_visual_audit_status==="NOT_VISUALLY_CHECKED_THIS_PASS").map(x=>x.source_item_id).join(";")==="NCERT-BIO-WM-SPEC-007;NCERT-BIO-WM-SPEC-009","original SPEC-007/009 detail-page queue is preserved");
check(gap?.unresolved_gap_text.includes("Pollen sample, germination medium/sucrose, incubation conditions and verified reference micrographs are not listed.")&&gap.unresolved_gap_text.includes("1000x")&&gap.unresolved_gap_text.includes("10 mg vs 10 g"),"task gap carries prior missing-evidence statement and new method conflict");
check(gap?.gap_tags.includes("METHOD_VARIANT_CONFLICT")&&gap.gap_tags.includes("REFERENCE_REAGENTS_NOT_SUPPLIED"),"task gap tags method conflict and reagent-supply boundary");
const row26=cross.find(x=>x.canonical_task_id==="RBSE-XII-BIO-BN-01"),row27=cross.find(x=>x.canonical_task_id==="RBSE-XII-BIO-BN-02");
check(row26?.source_register_subject_row_ordinal==="26"&&row27?.source_register_subject_row_ordinal==="27","BN-01 and next BN-02 register order remain separate");
const newPaths=["data/catalogues/rbse_xii_biology_bn01_pollen_germination_method_comparator_2026_12_23.csv","data/catalogues/rbse_xii_biology_bn01_additional_candidate_triage_2026_12_23.csv","scripts/validate-rbse-xii-biology-botany-minor-bn01-method-comparator.mjs"];
check(newPaths.every(p=>report.includes(p)),"report lists the comparator, triage and validator paths");
check(newPaths.every(p=>phase.includes(p)&&roadmap.includes(p)),"Phase State and Roadmap include the new handoff paths");
check(workflow.includes("node scripts/validate-rbse-xii-biology-botany-minor-bn01-method-comparator.mjs"),"source-data CI invokes the new method-comparator validator");
check(prior.includes("2026-12-23 method comparator addendum")&&prior.includes("10 mg")&&prior.includes("10 g"),"existing candidate report carries the dated evidence addendum");
if(fail){console.error("BN-01 method comparator validation failed: "+fail+" failed / "+pass+" passed");process.exit(1);}
console.log("BN-01 method comparator validation passed: "+pass+" checks; documentary evidence only.");
