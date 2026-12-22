#!/usr/bin/env node
/**
 * ZM-04 traceability/evidence-boundary validator.
 * This deliberately validates documentary joins only; it does not approve
 * microorganisms, water samples, taxonomy, microscopy methods, assets or safety.
 */
const fs = require("node:fs");
const path = require("node:path");
const root = process.cwd();
const read = (p) => fs.readFileSync(path.join(root, p), "utf8");
const crosswalk = read("data/catalogues/rbse_xii_biology_traceability.csv");
const gaps = read("data/catalogues/biology_task_level_gap_register.csv");
const roadmap = read("docs/PHASE_STATE.md");
const reportPath = "docs/PHASE_1_1_CLASS_XII_BIOLOGY_ZOOLOGY_MAJOR_ZM04_EVIDENCE_BOUNDARY_2026_12_03.md";
const report = read(reportPath);
const methodReportPath = "docs/PHASE_4_1_BIOLOGY_ZM04_NCERT_METHOD_AND_BIOSAFETY_BOUNDARY_2026_12_22.md";
const methodReport = read(methodReportPath);
const id = "RBSE-XII-BIO-ZM-04";
const task = "Living microorganisms in water samples";
const items = [
  "NCERT-BIO-WM-SPEC-006","NCERT-BIO-WM-SPEC-009",
  "NCERT-BIO-WM-SPEC-012","NCERT-BIO-WM-SPEC-014",
  "NCERT-BIO-WM-SPEC-023","NCERT-BIO-WM-SPEC-047",
  "NCERT-BIO-WM-SPEC-057","NCERT-BIO-WM-SPEC-060",
  "NCERT-BIO-WM-SPEC-073","NCERT-BIO-WM-SPEC-176",
  "NCERT-BIO-WM-SPEC-003","NCERT-BIO-WM-SPEC-008",
  "NCERT-BIO-WM-SPEC-051","NCERT-BIO-WM-SPEC-063"
];
const row = (csv) => csv.split(/\r?\n/).find((line) => line.startsWith('"'+id+'"'));
function check(ok, message) {
  if (!ok) { console.error("FAIL: "+message); process.exitCode=1; }
  else console.log("PASS: "+message);
}
const c = row(crosswalk), g = row(gaps);
check(Boolean(c), "one canonical RBSE crosswalk row exists");
check(Boolean(g), "one task-gap register row exists");
check(crosswalk.split(/\r?\n/).filter((line)=>line.startsWith('"'+id+'"')).length===1, "crosswalk contains exactly one ZM-04 row");
check(gaps.split(/\r?\n/).filter((line)=>line.startsWith('"'+id+'"')).length===1, "gap register contains exactly one ZM-04 row");
check(c?.includes('"XII","Biology","ZOOLOGY_MAJOR","ZOOLOGY_MAJOR_ANY_ONE","144-147","'+task+'"'), "class, subject, choice group, page range and task title match");
check(g?.includes('"XII","ZOOLOGY_MAJOR","'+task+'"'), "gap-register task identity matches");
for (const item of items) {
  check(c?.includes(item) && g?.includes(item), item+" is preserved in both registers");
}
check(c?.includes("DESIGN_ONLY; MODEL_NOT_IMPLEMENTED; TESTS_NOT_RUN"), "model remains explicitly design-only");
check(report.includes("fixed/preserved") && report.includes("Do not culture or handle unknown environmental/clinical samples"), "new comparator report records fixed-specimen and no-culture boundary");
check(c?.includes("NEEDS_BIOLOGY_SUBJECT_EXPERT_REVIEW"), "qualified Biology review remains required");
check(c?.includes("CREATE_ORIGINAL_ASSETS; NCERT/uploaded source rights review pending"), "asset originality and source-rights gate remains open");
check(g?.includes("SOURCE_AUTHENTICATION_OPEN") && g?.includes("METHOD_AND_RESULT_VALIDATION_OPEN") && g?.includes("SAMPLE_OR_SPECIMEN_GAP"), "source, method and specimen gaps remain open");
check(report.includes("does not invent or assert") && report.includes("Physical stock: NOT_ESTABLISHED"), "original report preserves no-inference and stock-status boundary");
check(methodReport.includes("fixed/preserved") && methodReport.includes("Do not culture or handle unknown environmental/clinical samples"), "new comparator report records fixed-specimen and no-culture boundary");
check(methodReport.includes("about 1 litre") && methodReport.includes("about 200 mL"), "distinct NCERT sample-volume variants are documented");
check(methodReport.includes("SPEC-008") && methodReport.includes("one-litre"), "one-litre cylinder mismatch is visible");
check(roadmap.includes("ZM-04") && roadmap.includes(reportPath), "phase state links the ZM-04 evidence report");
if (process.exitCode) process.exit(process.exitCode);
console.log("ZM-04 documentary integrity passed. No scientific or safety approval is implied.");
