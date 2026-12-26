import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
const root = new URL("../", import.meta.url);
async function readCsv(path) {
  const source = await readFile(new URL(path, root), "utf8");
  const records = []; let row = [], value = "", quoted = false;
  for (let i = 0; i < source.length; i += 1) {
    const char = source[i];
    if (quoted) {
      if (char === '"' && source[i + 1] === '"') { value += '"'; i += 1; }
      else if (char === '"') quoted = false;
      else value += char;
    } else if (char === '"') quoted = true;
    else if (char === ",") { row.push(value); value = ""; }
    else if (char === "\n") { row.push(value.replace(/\r$/, "")); records.push(row); row = []; value = ""; }
    else if (char !== "\r") value += char;
  }
  if (quoted) throw new Error(path + ": unterminated CSV quote");
  if (value.length || row.length) { row.push(value.replace(/\r$/, "")); records.push(row); }
  const headers = records.shift();
  assert.ok(headers?.length, path + ": missing headers");
  assert.equal(new Set(headers).size, headers.length, path + ": duplicate headers");
  for (const record of records) assert.equal(record.length, headers.length, path + ": inconsistent column count");
  return records.filter(record => record.some(cell => cell.length)).map(record => Object.fromEntries(headers.map((header, index) => [header, record[index] ?? ""])));
}
const split = value => (value || "").split(";").map(value => value.trim()).filter(Boolean);
const practicalPath = "data/curriculum/rbse_2026_27_practical_register_xi_xii.csv";
const gapPath = "data/catalogues/biology_task_level_gap_register.csv";
const registryPath = "data/catalogues/source_pdf_registry_2026_11_10.csv";
const crosswalkPath = "data/catalogues/rbse_biology_practical_register_task_crosswalk_2026_11_30.csv";
const [practicalAll, gaps, xi, xii, registry, crosswalk] = await Promise.all([
  readCsv(practicalPath), readCsv(gapPath),
  readCsv("data/catalogues/rbse_xi_biology_traceability_consolidated.csv"),
  readCsv("data/catalogues/rbse_xii_biology_traceability_consolidated.csv"),
  readCsv(registryPath), readCsv(crosswalkPath)
]);
const practical = practicalAll.filter(row => row.subject === "Biology");
const dashboard = JSON.parse(await readFile(new URL("dashboard/data/inventory.json", root), "utf8"));
const biology = dashboard.subjects.biology;
const tasks = new Map(biology.tasks.map(task => [task.id, task]));
const gapMap = new Map(gaps.map(row => [row.rbse_task_id, row]));
const traceMap = new Map([...xi, ...xii].map(row => [row.rbse_task_id, row]));
const itemIds = new Set(biology.inventory.map(item => item.id));
assert.equal(practical.length, 51);
assert.equal(xi.length, 22);
assert.equal(xii.length, 28);
assert.equal(gaps.length, 50);
assert.equal(tasks.size, 50);
assert.equal(crosswalk.length, 52);
const practicalRows = crosswalk.filter(row => row.source_register_subject_row_ordinal !== "");
assert.equal(practicalRows.length, 51);
assert.deepEqual(practicalRows.map(row => Number(row.source_register_subject_row_ordinal)).sort((a,b)=>a-b), Array.from({length:51},(_,i)=>i+1));
const projectRows = crosswalk.filter(row => row.relationship_type === "PROJECT_SOURCE_ENTRY_SEPARATE_FROM_EXPERIMENT_SPOTTING_ROWS");
assert.equal(projectRows.length, 1);
const project = projectRows[0];
assert.equal(project.canonical_task_id, "RBSE-XII-BIO-PRJ-01");
assert.equal(project.source_register_subject_row_ordinal, "");
assert.equal(project.rbse_source_pdf_page_range, "144;146");
assert.equal(project.candidate_source_item_ids, "");
assert.equal(project.candidate_item_count, "0");
assert.equal(project.exact_catalogue_item_ids, "");
assert.equal(project.canonical_choice_group, "TEACHER_ASSIGNED_TOPIC");
assert.equal(project.dashboard_task_link_status, "EXACT_CANONICAL_TASK_ID_PRESENT");
assert.equal(project.rbse_source_official_byte_identity_status, "NOT_VERIFIED");
const linkedIds = new Set(crosswalk.map(row => row.canonical_task_id));
assert.equal(linkedIds.size, 50);
assert.deepEqual([...linkedIds].sort(), [...tasks.keys()].sort());
const registryMap = new Map(registry.map(row => [row.source_id, row]));
for (const row of practicalRows) {
  const ordinal = Number(row.source_register_subject_row_ordinal), source = practical[ordinal - 1];
  assert.ok(source);
  assert.equal(row.rbse_source_file, source.source_file);
  assert.equal(row.rbse_source_pdf_page_range, source.pdf_pages);
  assert.equal(row.rbse_source_title, source.source_title);
  assert.equal(row.source_register_path, practicalPath);
  assert.equal(row.dashboard_inventory_task_id, row.canonical_task_id);
  assert.equal(row.dashboard_task_link_status, "EXACT_CANONICAL_TASK_ID_PRESENT");
  const gap = gapMap.get(row.canonical_task_id), task = tasks.get(row.canonical_task_id), trace = traceMap.get(row.canonical_task_id);
  assert.ok(gap && task && trace);
  assert.equal(row.canonical_task_title, gap.task_title);
  assert.equal(row.canonical_task_group, gap.task_group);
  assert.equal(row.candidate_source_item_ids, gap.candidate_source_item_ids);
  assert.equal(Number(row.candidate_item_count), Number(gap.candidate_reference_count));
  assert.equal(row.candidate_source_evidence_status, gap.candidate_source_evidence_status);
  assert.equal(row.candidate_match_status, gap.candidate_match_status);
  assert.equal(row.safety_status, gap.safety_status);
  assert.equal(row.rights_status, gap.rights_status);
  assert.equal(row.expert_review_status, gap.expert_review_status);
  assert.equal(row.implementation_status, gap.implementation_status);
  assert.equal(row.exact_catalogue_item_ids, "");
  assert.equal(row.exact_item_link_status, "NOT_ESTABLISHED_AUTHENTICATION_AND_ITEM_MATCH_REVIEW_OPEN");
  assert.equal(row.rbse_source_official_byte_identity_status, "NOT_VERIFIED");
  const sourceId = source.class === "XI" ? "RBSE-XI-SYLLABUS-2026-27" : "RBSE-XII-SYLLABUS-2026-27";
  const meta = registryMap.get(sourceId);
  assert.ok(meta);
  assert.equal(row.rbse_source_registry_id, sourceId);
  assert.equal(row.rbse_source_sha256, meta.sha256);
  assert.equal(row.rbse_source_bytes, meta.bytes);
  assert.equal(row.rbse_source_page_image_review_status, "PAGE_IMAGE_REVIEWED_IN_THIS_RUN");
  for (const id of split(gap.candidate_source_item_ids)) assert.ok(itemIds.has(id), row.canonical_task_id + ": unresolved Biology item " + id);
  assert.ok(Array.isArray(task.practicalRegisterRowRefs));
  assert.ok(task.practicalRegisterRowRefs.some(ref => ref.biologyRowOrdinal === ordinal && ref.sourceTitle === source.source_title));
  assert.equal(task.practicalRegisterCrosswalkPath, crosswalkPath);
  assert.ok(task.practicalRegisterMappingStatus);
}
assert.equal(gaps.reduce((sum,row)=>sum+split(row.candidate_source_item_ids).length,0), 399, "Candidate references include BM-06, ZM-02, ZM-03 and ZM-04 comparator additions; preserve all task-specific candidate relationships");
const sp06 = practicalRows.filter(row => row.canonical_task_id === "RBSE-XI-BIO-SP-06");
assert.equal(sp06.length, 3);
assert.ok(sp06.every(row => row.relationship_type === "ONE_CANONICAL_TASK_TO_MULTIPLE_REGISTER_ROWS"));
assert.deepEqual(sp06.map(row => row.rbse_source_title), ["Root, stem and leaf modifications","Identify types of inflorescence","Identify root, stem and leaf types and features"]);
const xiiSpotting = practicalRows.filter(row => row.canonical_task_group === "SPOTTING_BOTANY" || row.canonical_task_group === "SPOTTING_ZOOLOGY");
assert.equal(xiiSpotting.length, 6);
assert.equal(xiiSpotting.filter(row => row.canonical_choice_group === "SPOTTING_BOTANY_ANY_ONE").length, 3);
assert.equal(xiiSpotting.filter(row => row.canonical_choice_group === "SPOTTING_ZOOLOGY_ANY_ONE").length, 3);
for (const row of xiiSpotting) assert.ok(row.rbse_source_alternatives.includes("one from each"));
assert.equal(tasks.get("RBSE-XII-BIO-PRJ-01").practicalRegisterRowRefs.length, 0);
assert.equal(tasks.get("RBSE-XII-BIO-PRJ-01").practicalRegisterMappingStatus, "RBSE_PROJECT_LISTED_SEPARATELY_NOT_A_PRACTICAL_REGISTER_ROW");
console.log("LabVerse RBSE Biology practical-register to task-catalogue crosswalk: PASS");
console.log("51/51 practical rows; 50/50 canonical tasks; 52 relationship records including separate project.");
console.log("Class XI SP-06 3-to-1 relationship and all six Class XII one-from-each spotting records preserved.");
console.log("399 task-specific candidate references resolve; SPEC-146 is a possible Amoeba microscopy-format candidate; exact item IDs remain blank; complete animal-specimen, source-byte, rights, safety and expert gates remain open.");
