import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
const root = new URL("../", import.meta.url);
async function readCsv(path) {
  const source = await readFile(new URL(path, root), "utf8");
  const records = []; let row = [], value = "", quoted = false;
  for (let index = 0; index < source.length; index += 1) {
    const char = source[index];
    if (quoted) { if (char === '"' && source[index + 1] === '"') { value += '"'; index += 1; } else if (char === '"') quoted = false; else value += char; }
    else if (char === '"') quoted = true;
    else if (char === ",") { row.push(value); value = ""; }
    else if (char === "\n") { row.push(value.replace(/\r$/, "")); records.push(row); row = []; value = ""; }
    else if (char !== "\r") value += char;
  }
  if (quoted) throw new Error(path + ": unterminated CSV quote");
  if (value.length || row.length) { row.push(value); records.push(row); }
  const headers = records.shift();
  assert.ok(headers?.length, path + ": missing headers");
  assert.equal(new Set(headers).size, headers.length, path + ": duplicate headers");
  for (const record of records) assert.equal(record.length, headers.length, path + ": inconsistent column count");
  return records.filter(record => record.some(cell => cell.length)).map(record => Object.fromEntries(headers.map((header, index) => [header, record[index] ?? ""])));
}
const split = value => (value || "").split(";").map(x => x.trim()).filter(Boolean);
const [crosswalk, sourceAudit, taskTrace, taskMatrix] = await Promise.all([
  readCsv("data/catalogues/rbse_xi_chemistry_unit7_pra19_material_inventory_crosswalk_2026_11_29.csv"),
  readCsv("data/catalogues/rbse_xi_chemistry_unit7_pra19_source_audit_2026_11_28.csv"),
  readCsv("data/catalogues/rbse_xi_chemistry_practical_traceability.csv"),
  readCsv("data/catalogues/rbse_chemistry_task_reagent_evidence_matrix.csv")
]);
const inventory = JSON.parse(await readFile(new URL("dashboard/data/inventory.json", root), "utf8"));
const chem = inventory.subjects.chemistry;
const taskId = "RBSE-XI-CHEM-PRA-19", sourceId = "NCERT-XI-CHEM-UNIT7-2025-26";
const apparatus = new Map(chem.inventory.map(item => [item.id, item]));
const reagents = new Map(chem.reagents.map(item => [item.id, item]));
assert.equal(crosswalk.length, 11, "Expected 11 p.116 material requirements");
assert.equal(new Set(crosswalk.map(row => row.crosswalk_record_id)).size, 11, "Crosswalk IDs must be unique");
assert.ok(crosswalk.every(row => row.rbse_task_id === taskId));
assert.ok(crosswalk.every(row => row.ncert_support_source_id === sourceId));
assert.ok(crosswalk.every(row => row.relationship_to_rbse === "POSSIBLE_NCERT_METHOD_SUPPORT_NOT_RBSE_EXACT_PROCEDURE"));
assert.ok(crosswalk.every(row => row.current_stock_status.startsWith("NOT_ESTABLISHED")));
assert.ok(crosswalk.every(row => row.rights_boundary.includes("LINK_AND_CITATION_ONLY")));
assert.ok(crosswalk.every(row => !/PROMOTED_FOR_LIVE_USE|LIVE_USE_APPROVED|PHYSICAL_USE_APPROVED/.test(JSON.stringify(row))));
for (const row of crosswalk) {
  for (const id of split(row.candidate_apparatus_item_ids)) assert.ok(apparatus.has(id), row.crosswalk_record_id + ": unresolved apparatus ID " + id);
  for (const id of split(row.candidate_reagent_reference_ids)) assert.ok(reagents.has(id), row.crosswalk_record_id + ": unresolved reagent reference " + id);
}
const find = key => crosswalk.find(row => row.crosswalk_record_id === "PRA19-MAT-" + key);
assert.equal(crosswalk.filter(row => row.relationship_class === "SOURCE_LABEL_EXACT_APPARATUS_CANDIDATE_ONLY").length, 4);
assert.equal(crosswalk.filter(row => row.relationship_class === "SOURCE_LABEL_EXACT_HISTORICAL_REAGENT_REFERENCE_ONLY").length, 2);
assert.equal(crosswalk.filter(row => row.relationship_class === "POSSIBLE_ROLE_OR_VARIANT").length, 3);
assert.equal(crosswalk.filter(row => row.relationship_class === "NO_VERIFIED_EQUIVALENT").length, 2);
assert.deepEqual(split(find("02").candidate_apparatus_item_ids), ["NCERT-MSCL-SPEC-013", "NCERT-MSCL-SPEC-014"], "Funnel one-to-many mapping must remain intact");
assert.deepEqual(split(find("06").candidate_apparatus_item_ids), ["NCERT-MSCL-SPEC-004", "NCERT-MSCL-SPEC-015"], "Test-tube variants must remain separate");
assert.equal(find("04").candidate_apparatus_item_ids, "NCERT-MSCL-SPEC-034");
assert.match(find("04").safety_and_use_boundary, /ASBESTOS_CENTRE.*EXCLUDE/);
assert.equal(find("09").candidate_reagent_reference_ids, "MSCL-MAN-REAG-043");
assert.equal(find("10").candidate_reagent_reference_ids, "MSCL-MAN-REAG-106");
assert.equal(find("11").candidate_reagent_reference_ids, "", "Do not invent a kerosene reagent ID");
assert.equal(find("08").candidate_apparatus_item_ids, "", "Unknown organic sample must remain a no-ID gap");
assert.ok(!crosswalk.some(row => /NCERT-MSCL-SPEC-020/.test(row.candidate_apparatus_item_ids)), "Platinum wire is not a p.116 material-panel match");
assert.ok(!chem.reagents.some(item => /kerosene/i.test(item.name)), "No kerosene catalogue record should be fabricated");
const task = taskTrace.find(row => row.rbse_task_id === taskId);
const matrix = taskMatrix.find(row => row.rbse_task_id === taskId);
const dashboardTask = chem.tasks.find(row => row.id === taskId);
assert.ok(task && matrix && dashboardTask, "PRA-19 must resolve in both task registers and dashboard task catalogue");
const expectedApparatus = ["NCERT-MSCL-SPEC-004","NCERT-MSCL-SPEC-006","NCERT-MSCL-SPEC-011","NCERT-MSCL-SPEC-013","NCERT-MSCL-SPEC-014","NCERT-MSCL-SPEC-015","NCERT-MSCL-SPEC-020","NCERT-MSCL-SPEC-022","NCERT-MSCL-SPEC-024","NCERT-MSCL-SPEC-025","NCERT-MSCL-SPEC-026","NCERT-MSCL-SPEC-034","NCERT-MSCL-SPEC-053"];
assert.deepEqual(split(task.candidate_ncert_mscl_source_item_ids), expectedApparatus);
assert.deepEqual(split(matrix.mscl_candidate_apparatus_item_ids), expectedApparatus);
assert.deepEqual(dashboardTask.sourceItemIds, expectedApparatus);
assert.match(dashboardTask.sourceItemLinkStatus, /CANDIDATE_LINKS_ONLY/);
assert.equal(matrix.candidate_manual_reagent_record_ids, "", "No task reagent IDs are assigned");
assert.equal(matrix.candidate_manual_reagent_labels, "", "No task reagent labels are assigned");
assert.match(matrix.supplemental_manual_body_references, /NCERT-XI-CHEM-UNIT7-2025-26/);
assert.match(matrix.physical_lab_status, /BLOCKED/);
assert.match(task.implementation_status, /NO_SCIENCE_MODEL.*NO_3D_ASSET.*NO_RUNTIME/);
assert.match(task.unresolved_gaps, /rbse_xi_chemistry_unit7_pra19_material_inventory_crosswalk_2026_11_29\.csv/);
assert.match(matrix.source_task_gap_note, /rbse_xi_chemistry_unit7_pra19_material_inventory_crosswalk_2026_11_29\.csv/);
const materialAudit = sourceAudit.find(row => row.audit_record_id === "MATERIAL_PANEL");
assert.ok(materialAudit && materialAudit.assigned_item_ids === "" && materialAudit.assigned_reagent_ids === "");
assert.match(materialAudit.next_action, /rbse_xi_chemistry_unit7_pra19_material_inventory_crosswalk_2026_11_29\.csv/);
const allLinked = new Set(chem.tasks.flatMap(row => row.sourceItemIds || []));
const inventoryIds = new Set([...apparatus.keys(), ...reagents.keys()]);
const unresolved = [...allLinked].filter(id => !inventoryIds.has(id));
assert.equal(unresolved.length, 0, "Dashboard Chemistry task links must resolve to catalogue records");
assert.equal(inventory.traceabilityCoverage.chemistry.unresolvedSourceItemIds, 0);
assert.equal(inventory.traceabilityCoverage.chemistry.uniqueSourceItemIds, allLinked.size);
console.log("LabVerse Chemistry PRA-19 p.116 material-to-inventory crosswalk: PASS");
console.log("11 source requirements: 4 exact-label apparatus candidates, 2 exact-label historical reagent references, 3 possible variants, 2 explicit no-ID gaps.");
console.log("Preserved one-to-many funnel/test-tube links, asbestos wire-gauze exclusion, historical reagent-only references, zero current-stock claims and no live-use approval.");
