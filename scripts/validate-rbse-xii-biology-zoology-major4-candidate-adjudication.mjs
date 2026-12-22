#!/usr/bin/env node
/** ZM-04 candidate evidence join validator. Documentary checks only. */
import fs from "node:fs";
import path from "node:path";
const read=p=>fs.readFileSync(path.join(process.cwd(),p),"utf8");
function line(s){const a=[];let v="",q=false;for(let i=0;i<s.length;i++){const c=s[i];if(c==='"'){if(q&&s[i+1]==='"'){v+='"';i++;}else q=!q;}else if(c===","&&!q){a.push(v);v="";}else v+=c;}a.push(v);return a;}
function csv(s){const l=s.replace(/\r/g,"").trimEnd().split("\n"),h=line(l[0]);return l.slice(1).filter(Boolean).map(x=>{const v=line(x);return Object.fromEntries(h.map((k,i)=>[k,v[i]??""]));});}
let ok=0,bad=0;const check=(v,m)=>{if(v){console.log("PASS: "+m);ok++;}else{console.error("FAIL: "+m);bad++;}};
const ids=["NCERT-BIO-WM-SPEC-006","NCERT-BIO-WM-SPEC-009","NCERT-BIO-WM-SPEC-012","NCERT-BIO-WM-SPEC-014","NCERT-BIO-WM-SPEC-023","NCERT-BIO-WM-SPEC-047","NCERT-BIO-WM-SPEC-057","NCERT-BIO-WM-SPEC-060","NCERT-BIO-WM-SPEC-073","NCERT-BIO-WM-SPEC-176","NCERT-BIO-WM-SPEC-003","NCERT-BIO-WM-SPEC-008","NCERT-BIO-WM-SPEC-051","NCERT-BIO-WM-SPEC-063"];
const checked=new Set(["NCERT-BIO-WM-SPEC-006","NCERT-BIO-WM-SPEC-057","NCERT-BIO-WM-SPEC-060","NCERT-BIO-WM-SPEC-063","NCERT-BIO-WM-SPEC-073","NCERT-BIO-WM-SPEC-176"]);
const pending=new Set(["NCERT-BIO-WM-SPEC-009","NCERT-BIO-WM-SPEC-012","NCERT-BIO-WM-SPEC-014","NCERT-BIO-WM-SPEC-023","NCERT-BIO-WM-SPEC-047","NCERT-BIO-WM-SPEC-003","NCERT-BIO-WM-SPEC-008","NCERT-BIO-WM-SPEC-051"]);
const ledger=csv(read("data/catalogues/rbse_xii_biology_zoology_major_zm04_candidate_adjudication_2026_12_03.csv"));
const spec=csv(read("data/catalogues/ncert_biology_with_microscope_spec_items.csv"));
const idx=csv(read("data/catalogues/ncert_biology_with_microscope_index_audit_2026_11_10.csv"));
const queue=csv(read("data/catalogues/biology_with_microscope_detail_audit_queue_2026_11_10.csv"));
const manifest=csv(read("data/catalogues/asset_provenance_license_manifest_2026_11_29.csv"));
const cw=read("data/catalogues/rbse_xii_biology_traceability.csv");
const gaps=read("data/catalogues/biology_task_level_gap_register.csv");
const ps=read("docs/PHASE_STATE.md"),road=read("docs/ROADMAP.md"),report=read("docs/PHASE_1_1_CLASS_XII_BIOLOGY_ZOOLOGY_MAJOR_ZM04_EVIDENCE_BOUNDARY_2026_12_03.md");
const wf=read(".github/workflows/labverse-source-data-check.yml");
check(ledger.length===14,"fourteen ZM-04 candidate rows");
check(ledger.slice(0,10).map(x=>x.source_item_id).join(";")===["NCERT-BIO-WM-SPEC-006","NCERT-BIO-WM-SPEC-009","NCERT-BIO-WM-SPEC-012","NCERT-BIO-WM-SPEC-014","NCERT-BIO-WM-SPEC-023","NCERT-BIO-WM-SPEC-047","NCERT-BIO-WM-SPEC-057","NCERT-BIO-WM-SPEC-060","NCERT-BIO-WM-SPEC-073","NCERT-BIO-WM-SPEC-176"].join(";"),"original ten IDs and order preserved");
check(ledger.slice(10).map(x=>x.source_item_id).join(";")==="NCERT-BIO-WM-SPEC-003;NCERT-BIO-WM-SPEC-008;NCERT-BIO-WM-SPEC-051;NCERT-BIO-WM-SPEC-063","four new support references appended in deterministic order");
check(cw.split(/\r?\n/).filter(x=>x.startsWith('"RBSE-XII-BIO-ZM-04"')).length===1&&gaps.split(/\r?\n/).filter(x=>x.startsWith('"RBSE-XII-BIO-ZM-04"')).length===1,"one canonical ZM-04 row in both registers");
for(const id of ids){
 const l=ledger.find(x=>x.source_item_id===id),s=spec.find(x=>x.source_row_id===id),i=idx.find(x=>x.source_id===id),a=manifest.find(x=>x.record_id===id);
 check(!!(l&&s&&i&&a),id+" joined across source catalogue, index audit and provenance manifest");
 if(!(l&&s&&i&&a))continue;
 check(l.source_label===s.source_item_label&&l.printed_manual_page===s.printed_manual_page&&l.specification_pdf_page===s.pdf_page,id+" label/pages match catalogue");
 check(l.index_record_class===i.record_class&&l.index_audit_status===i.index_audit_status&&l.detail_visual_audit_status===s.detail_visual_audit_status,id+" index/detail states match audit sources");
 check(l.candidate_decision==="ROLE_SUPPORT_ONLY_NOT_TASK_EQUIVALENT",id+" remains support-only, not an approved task match");
 check(l.asset_status==="NOT_CREATED"&&l.asset_approval_status==="NOT_APPROVED"&&l.physical_stock_status==="NOT_ESTABLISHED",id+" asset/stock states are not overstated");
 check(l.source_identity_status.includes("OFFICIAL_BYTE_IDENTITY_NOT_VERIFIED")&&l.rights_review_status==="PENDING_RESOURCE_SPECIFIC_RIGHTS_REVIEW",id+" source identity and rights gates remain open");
 check(l.expert_review_status==="NEEDS_BIOLOGY_SUBJECT_EXPERT_REVIEW",id+" qualified subject review remains required");
}
check(ledger.filter(x=>x.detail_visual_audit_status==="VISUALLY_CHECKED_CURRENT_UPLOAD").length===6&&checked.size===6,"six detail pages already visually checked");
check(ledger.filter(x=>x.detail_visual_audit_status==="NOT_VISUALLY_CHECKED_THIS_PASS").length===8&&pending.size===8,"eight detail pages remain explicitly uninspected");
for(const id of pending)check(queue.some(x=>x.source_id===id),id+" remains in source-detail audit queue");
const m=ledger.find(x=>x.source_item_id==="NCERT-BIO-WM-SPEC-176");
check(m?.index_record_class==="MICROSCOPE_ITEM_INDEX_HEADING_MISMATCH"&&m?.source_label==="Student Laboratory Microscope","SPEC-176 mismatch retained: microscope, not permanent slide");
const z05=cw.split(/\r?\n/).find(x=>x.startsWith('"RBSE-XII-BIO-ZM-05"'))||"";
const z05gap=gaps.split(/\r?\n/).find(x=>x.startsWith('"RBSE-XII-BIO-ZM-05"'))||"";
check(z05.includes("Turbidity of water samples")&&z05gap.includes("Turbidity of water samples"),"next canonical ZM-05 task appears in both registers");
check(z05.includes("NCERT-BIO-WM-SPEC-003;NCERT-BIO-WM-SPEC-008;NCERT-BIO-WM-SPEC-057;NCERT-BIO-WM-SPEC-063;NCERT-BIO-WM-SPEC-068;NCERT-BIO-WM-SPEC-078"),"six ZM-05 IDs preserved");
check(z05.includes("No turbidimeter/nephelometer")&&z05gap.includes("MEASUREMENT_OR_APPARATUS_GAP"),"ZM-05 instrument/standards gap remains open");
check(ps.includes("data/catalogues/rbse_xii_biology_zoology_major_zm04_candidate_adjudication_2026_12_03.csv")&&ps.includes("scripts/validate-rbse-xii-biology-zoology-major4-candidate-adjudication.mjs")&&road.includes("data/catalogues/rbse_xii_biology_zoology_major_zm04_candidate_adjudication_2026_12_03.csv")&&road.includes("scripts/validate-rbse-xii-biology-zoology-major4-candidate-adjudication.mjs"),"Phase State and Roadmap link ledger and validator");
check(wf.includes("data/catalogues/rbse_xii_biology_zoology_major_zm04_candidate_adjudication_2026_12_03.csv")&&wf.includes("scripts/validate-rbse-xii-biology-zoology-major4-candidate-adjudication.mjs")&&wf.includes("node scripts/validate-rbse-xii-biology-zoology-major4-candidate-adjudication.mjs"),"push/PR source-data CI invokes candidate validator");
check(report.includes("data/catalogues/rbse_xii_biology_zoology_major_zm04_candidate_adjudication_2026_12_03.csv")&&report.toLowerCase().includes("five remain explicitly uninspected (009, 012, 014, 023 and 047)"),"report links ledger and records five pending detail checks");
for(const id of ["NCERT-BIO-WM-SPEC-003","NCERT-BIO-WM-SPEC-008","NCERT-BIO-WM-SPEC-051","NCERT-BIO-WM-SPEC-063"]){
 const l=ledger.find(x=>x.source_item_id===id);
 check(!!l&&l.candidate_decision==="ROLE_SUPPORT_ONLY_NOT_TASK_EQUIVALENT",id+" remains support-only, not an exact specimen or task match");
 check(l?.asset_status==="NOT_CREATED"&&l?.asset_approval_status==="NOT_APPROVED"&&l?.physical_stock_status==="NOT_ESTABLISHED",id+" has no overstated asset or stock state");
}
const cylinder=ledger.find(x=>x.source_item_id==="NCERT-BIO-WM-SPEC-008");
check(cylinder?.candidate_limitations.includes("only 10/50/100 mL")&&cylinder?.candidate_limitations.includes("one-litre"),"small measuring-cylinder capacity mismatch remains explicit");
check(!/verified species|verified pathogen|verified microbe image/i.test(ledger.map(x=>x.candidate_limitations).join(" ")),"no unsupported microorganism or micrograph assertions");

const methods=csv(read("data/catalogues/rbse_xii_biology_zm04_water_observation_method_comparator_2026_12_22.csv"));
check(methods.length===4,"four method/boundary evidence rows recorded");
const classXII=methods.find(x=>x.evidence_id==="ZM04-METHOD-NCERT-XII-LABMAN-EX21");
const kit=methods.find(x=>x.evidence_id==="ZM04-METHOD-NCERT-SECONDARY-KIT-EX56");
const rbse=methods.find(x=>x.evidence_id==="ZM04-METHOD-RBSE-UPLOADED-TASK-BOUNDARY");
const gate=methods.find(x=>x.evidence_id==="ZM04-DESIGN-GATE-FIXED-VS-LIVE");
check(classXII?.sample_volume_as_stated.includes("1 litre")&&classXII?.method_variant==="ONE_LITRE_SAMPLE_AND_MEASURING_CYLINDER","Class XII NCERT method variant and 1 L vessel preserved");
check(kit?.sample_volume_as_stated.includes("200 mL")&&kit?.sample_volume_as_stated.includes("250 mL")&&kit?.method_variant==="TWO_HUNDRED_ML_SAMPLE_AND_250_ML_BEAKER","separate kit method variant and 250 mL beaker preserved");
check(classXII?.source_named_fixative.includes("FAA")&&kit?.source_named_fixative.includes("FAA"),"both comparator sources record FAA fixation");
check(classXII?.fixation_and_observation_boundary.includes("fixed/preserved")&&kit?.fixation_and_observation_boundary.includes("fixed/preserved")&&gate?.method_variant==="FIXED_PREPARATION_NOT_LIVE_OBSERVATION","fixed-versus-live observation boundary is explicit");
check(rbse?.method_variant==="TITLE_ONLY"&&rbse?.rbse_method_approval_status==="RBSE_TASK_TITLE_CONFIRMED; DETAILED_PROCEDURE_NOT_ESTABLISHED","RBSE detailed method remains unverified");
const reagents=csv(read("data/catalogues/ncert_biology_manual_reagents_58.csv"));
check(!reagents.some(x=>/FAA|Formalin Aceto Alcohol|formalin/i.test(Object.values(x).join(" "))),"no FAA/formalin reagent row is asserted in the current catalogue");
check(reagents.some(x=>/Glacial Acetic Acid/i.test(Object.values(x).join(" "))),"glacial acetic acid is separately catalogued and not inferred to be FAA");
check(methods.every(x=>/RBSE_APPROVAL_NOT_ESTABLISHED|DETAILED_PROCEDURE_NOT_ESTABLISHED|NOT_RBSE_APPROVAL/.test(x.rbse_method_approval_status)),"no comparator is promoted to RBSE method approval");
check(methods.every(x=>/no learner|does not authorize|do not|no actual water-sample/i.test(x.safety_and_learner_boundary)),"learner and unknown-sample safety boundary remains visible");
check(methods.every(x=>x.visual_review_status.includes("SCREENSHOT_ENDPOINT_UNAVAILABLE")||x.visual_review_status.includes("UPLOADED_RBSE")),"NCERT PDF visual screenshot limitation is not overstated");
check(methods.every(x=>x.reuse_rights_status.includes("NOT_DOCUMENTED")||x.reuse_rights_status.includes("ALL_RIGHTS_RESERVED")||x.reuse_rights_status.includes("RIGHTS_REVIEW_OPEN")||x.reuse_rights_status.includes("NO_ILLUSTRATION_REUSE")),"source/illustration reuse permission is not implied");

if(bad){console.error("ZM-04 candidate integrity failed: "+bad+" failed / "+ok+" passed");process.exit(1);}
console.log("ZM-04 documentary candidate integrity passed: "+ok+" checks; no scientific/safety approval implied.");
