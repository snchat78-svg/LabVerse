import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const root = new URL("../", import.meta.url);
const file = path => readFile(new URL(path, root), "utf8");
const paths = {
  inventory: "dashboard/data/inventory.json",
  coverage: "data/catalogues/stockroom_item_metadata_coverage_2026_12_08.csv",
  matrix: "data/catalogues/rbse_chemistry_task_reagent_evidence_matrix.csv",
  crosswalk: "data/catalogues/rbse_mscl_reagent_crosswalk_reconciliation_2026_11_10.csv",
  safety: "data/catalogues/ncert_mscl_manual_reagent_safety_screen.csv",
  biologyIndex: "data/catalogues/ncert_biology_manual_reagents_58.csv",
  biologyBm06: "data/catalogues/rbse_xii_biology_botany_major_bm06_candidate_adjudication_2026_12_03.csv",
  biologyGap: "data/catalogues/biology_task_level_gap_register.csv",
  biologyRegister: "data/catalogues/rbse_biology_practical_register_task_crosswalk_2026_11_30.csv",
  output: "data/catalogues/stockroom_reagent_reference_task_evidence_audit_2026_12_08.csv"
};
const biologyCandidateLedgers = [
  "data/catalogues/rbse_xi_biology_botany_major_candidate_adjudication_2026_12_01.csv",
  "data/catalogues/rbse_xi_biology_botany_minor_candidate_adjudication_2026_12_02.csv",
  "data/catalogues/rbse_xi_biology_spotting_candidate_adjudication_2026_11_30.csv",
  "data/catalogues/rbse_xi_biology_zoology_major_candidate_adjudication_2026_12_01.csv",
  "data/catalogues/rbse_xi_biology_zoology_minor_candidate_adjudication_2026_12_02.csv",
  "data/catalogues/rbse_xii_biology_botany_major_candidate_adjudication_2026_12_02.csv",
  "data/catalogues/rbse_xii_biology_botany_major_bm02_candidate_adjudication_2026_12_02.csv",
  "data/catalogues/rbse_xii_biology_botany_major_bm03_candidate_adjudication_2026_12_02.csv",
  "data/catalogues/rbse_xii_biology_botany_major_bm04_candidate_adjudication_2026_12_02.csv",
  "data/catalogues/rbse_xii_biology_botany_major_bm05_candidate_adjudication_2026_12_03.csv",
  "data/catalogues/rbse_xii_biology_botany_major_bm06_candidate_adjudication_2026_12_03.csv",
  "data/catalogues/rbse_xii_biology_botany_minor_bn01_candidate_adjudication_2026_12_03.csv",
  "data/catalogues/rbse_xii_biology_botany_minor_bn02_candidate_adjudication_2026_12_03.csv",
  "data/catalogues/rbse_xii_biology_botany_minor_bn03_candidate_adjudication_2026_12_03.csv",
  "data/catalogues/rbse_xii_biology_botany_minor_bn04_candidate_adjudication_2026_12_03.csv",
  "data/catalogues/rbse_xii_biology_botany_minor_bn05_candidate_adjudication_2026_12_03.csv",
  "data/catalogues/rbse_xii_biology_zoology_major_zm01_candidate_adjudication_2026_12_03.csv",
  "data/catalogues/rbse_xii_biology_zoology_major_zm02_candidate_adjudication_2026_12_03.csv",
  "data/catalogues/rbse_xii_biology_zoology_major_zm03_candidate_adjudication_2026_12_03.csv",
  "data/catalogues/rbse_xii_biology_zoology_major_zm04_candidate_adjudication_2026_12_03.csv",
  "data/catalogues/rbse_xii_biology_zoology_major_zm05_candidate_adjudication_2026_12_03.csv",
  "data/catalogues/rbse_xii_biology_zoology_major_zm06_candidate_adjudication_2026_12_03.csv"
];

function parseCsv(source, path) {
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
  if (value.length || row.length) { row.push(value); records.push(row); }
  const headers = records.shift();
  assert.ok(headers?.length, path + ": missing headers");
  assert.equal(new Set(headers).size, headers.length, path + ": duplicate headers");
  for (const record of records) assert.equal(record.length, headers.length, path + ": inconsistent column count");
  return records.filter(record => record.some(cell => cell.length)).map(record =>
    Object.fromEntries(headers.map((header, index) => [header, record[index] ?? ""]))
  );
}
const split = value => (value || "").split(/[;,|]/).map(value => value.trim()).filter(Boolean).map(value => value.split("=")[0].trim());
const unique = values => [...new Set(values.filter(Boolean))].sort();
const cell = value => `"${String(value ?? "").replace(/"/g, '""')}"`;

const [inventoryText, coverageText, matrixText, crosswalkText, safetyText, biologyIndexText, bm06Text, biologyGapText, biologyRegisterText, ...biologyLedgerTexts] =
  await Promise.all([
    paths.inventory, paths.coverage, paths.matrix, paths.crosswalk, paths.safety,
    paths.biologyIndex, paths.biologyBm06, paths.biologyGap, paths.biologyRegister,
    ...biologyCandidateLedgers
  ].map(file));

const inventory = JSON.parse(inventoryText);
const coverage = parseCsv(coverageText, paths.coverage);
const matrix = parseCsv(matrixText, paths.matrix);
const crosswalk = parseCsv(crosswalkText, paths.crosswalk);
const safety = parseCsv(safetyText, paths.safety);
const biologyIndex = parseCsv(biologyIndexText, paths.biologyIndex);
const bm06 = parseCsv(bm06Text, paths.biologyBm06);
const chemistry = inventory.subjects.chemistry.reagents ?? [];
const biology = inventory.subjects.biology.reagents ?? [];
assert.equal(chemistry.length, 124);
assert.equal(biology.length, 58);
assert.equal(biologyIndex.length, 58);
const allIds = new Set([...chemistry, ...biology].map(record => record.id));
assert.equal(allIds.size, 182);

const coverageMap = new Map(coverage.map(row => [row.item_id, row]));
for (const subject of ["chemistry", "biology"]) {
  const ids = new Set(inventory.subjects[subject].reagents.map(record => record.id));
  for (const record of inventory.subjects[subject].reagents) {
    const row = coverageMap.get(record.id);
    assert.ok(row, record.id + ": item metadata coverage row missing");
    assert.equal(row.collection, "reagents");
    assert.equal(Number(row.linked_task_count), 0, record.id + ": direct task link unexpectedly exists");
  }
  for (const task of inventory.subjects[subject].tasks ?? []) {
    for (const itemId of task.sourceItemIds ?? []) {
      assert.ok(!ids.has(itemId), subject + ": reagent ID unexpectedly present in task.sourceItemIds: " + itemId);
    }
  }
}

const matrixMap = new Map();
for (const row of matrix) {
  for (const id of split(row.candidate_manual_reagent_record_ids)) {
    if (!allIds.has(id)) continue;
    if (!matrixMap.has(id)) matrixMap.set(id, []);
    matrixMap.get(id).push(row);
  }
}
const crosswalkFields = [
  "raw_full_document_screen_candidate_ids", "task_scoped_screen_candidate_ids",
  "excluded_nonreagent_or_outofscope_screen_ids", "matrix_candidate_reagent_ids",
  "shared_task_scoped_candidate_ids", "screen_only_task_candidate_ids", "matrix_only_candidate_ids"
];
const crosswalkMap = new Map();
const crosswalkSets = Object.fromEntries(crosswalkFields.map(field => [field, new Set()]));
for (const row of crosswalk) {
  for (const field of crosswalkFields) {
    for (const id of split(row[field])) {
      if (!allIds.has(id)) continue;
      crosswalkSets[field].add(id);
      if (!crosswalkMap.has(id)) crosswalkMap.set(id, []);
      crosswalkMap.get(id).push({ task: row.rbse_task_id, field, status: row.scope_reconciliation_status });
    }
  }
}
assert.equal(matrix.length, 41);
assert.equal(matrixMap.size, 22);
assert.equal(matrix.reduce((count, row) => count + split(row.candidate_manual_reagent_record_ids).filter(id => allIds.has(id)).length, 0), 34);
assert.equal(new Set(matrix.filter(row => split(row.candidate_manual_reagent_record_ids).some(id => allIds.has(id))).map(row => row.rbse_task_id)).size, 16);
assert.equal(crosswalk.length, 41);
assert.equal(crosswalkSets.raw_full_document_screen_candidate_ids.size, 18);
assert.equal(crosswalkSets.task_scoped_screen_candidate_ids.size, 12);
assert.equal(crosswalkSets.excluded_nonreagent_or_outofscope_screen_ids.size, 6);
assert.equal(crosswalkSets.matrix_candidate_reagent_ids.size, 22);
assert.equal(crosswalkSets.shared_task_scoped_candidate_ids.size, 12);
assert.equal(crosswalkSets.matrix_only_candidate_ids.size, 11);
assert.equal(crosswalkSets.screen_only_task_candidate_ids.size, 0);

const safetyMap = new Map();
for (const row of safety) {
  if (!new Set(chemistry.map(record => record.id)).has(row.record_id)) continue;
  if (!safetyMap.has(row.record_id)) safetyMap.set(row.record_id, []);
  safetyMap.get(row.record_id).push(row);
}
assert.equal(safetyMap.size, 124);
for (const record of chemistry) {
  const rows = safetyMap.get(record.id);
  assert.ok(rows?.some(row => row.record_type === "NUMBERED_MANUAL_LABEL"), record.id + ": missing numbered safety-screen row");
  assert.ok(rows.every(row => row.live_use_status === "BLOCKED_NO_LIVE_USE; SIMULATION_REFERENCE_ONLY"));
  assert.ok(rows.every(row => row.supply_status === "NOT_A_CURRENT_SUPPLY_OR_BOM_RECORD"));
}
const chemistryScreenRows = [...safetyMap.values()].flat();
assert.equal(chemistryScreenRows.filter(row => row.rbse_linkage_status.startsWith("EXACT_LABEL_TEXT_OCCURRENCE_CANDIDATE")).length, 18);
assert.equal(chemistryScreenRows.filter(row => row.rbse_linkage_status.startsWith("NO_EXACT_LABEL_TEXT_MATCH")).length, 106);
assert.equal(safety.filter(row => row.record_type === "SUPPLEMENTAL_INTERNAL_MANUAL_REFERENCE").length, 2);

const bioIdSet = new Set(biology.map(record => record.id));
const biologyRefRows = bm06.filter(row => row.record_type === "REAGENT_REFERENCE" && bioIdSet.has(row.reference_record_id));
assert.equal(biologyRefRows.length, 1);
const acetocarmine = biologyRefRows[0];
assert.equal(acetocarmine.reference_record_id, "NCERT-BIO-MANUAL-REAG-001");
assert.equal(acetocarmine.decision_class, "REFERENCE_ONLY_NOT_KIT_ITEM");
assert.equal(acetocarmine.approval_status, "NOT_APPROVED");
assert.equal(acetocarmine.promotion_status, "NOT_PROMOTED");
assert.equal(acetocarmine.reference_use_status, "REFERENCE_ONLY; NO_LIVE_USE_APPROVAL");
assert.equal(acetocarmine.reference_supply_status, "NOT_SUPPLIED_WITH_KIT; institution/school/teacher/related staff managed");

const biologyTaskLedgers = [
  { path: paths.biologyGap, text: biologyGapText },
  { path: paths.biologyRegister, text: biologyRegisterText },
  ...biologyCandidateLedgers.map((path, index) => ({ path, text: biologyLedgerTexts[index] }))
];
for (const record of biology) {
  const mentions = biologyTaskLedgers.filter(entry => entry.text.includes(record.id));
  if (record.id === "NCERT-BIO-MANUAL-REAG-001") {
    assert.equal(mentions.length, 1);
    assert.equal(mentions[0].path, paths.biologyCandidateLedgers ?? biologyCandidateLedgers[10]);
  } else {
    assert.equal(mentions.length, 0, record.id + ": unexpected ID in Biology task/candidate ledgers");
  }
}

const headers = [
  "subject", "record_id", "record_name", "source_category", "source_reference", "evidence_state",
  "record_status", "current_task_link_count", "task_evidence_class", "matrix_candidate_task_ids",
  "matrix_candidate_task_titles", "matrix_candidate_mapping_basis", "matrix_candidate_notes",
  "matrix_validation_status", "crosswalk_task_ids", "crosswalk_field_types",
  "crosswalk_reconciliation_statuses", "screen_linkage_status", "screen_task_scope_status",
  "safety_screening_class", "live_use_status", "supply_status", "sds_review_status",
  "expert_approval_status", "safety_note", "source_supply_note", "biology_reference_task_id",
  "biology_reference_disposition", "biology_reference_promotion_status", "reviewed_evidence_scope"
];
const biologyIndexMap = new Map(biologyIndex.map(row => [row.source_id, row]));
const expected = [];
for (const [subject, records] of [["chemistry", chemistry], ["biology", biology]]) {
  for (const record of records) {
    const coverageRow = coverageMap.get(record.id);
    const matrixRows = matrixMap.get(record.id) ?? [];
    const crossRows = crosswalkMap.get(record.id) ?? [];
    const safetyRows = safetyMap.get(record.id) ?? [];
    const biologyIndexRow = biologyIndexMap.get(record.id);
    const biologyReference = subject === "biology" && record.id === acetocarmine.reference_record_id ? acetocarmine : null;
    const safetyRow = safetyRows.find(row => row.record_type === "NUMBERED_MANUAL_LABEL") ?? {};
    const taskEvidenceClass = subject === "chemistry"
      ? matrixRows.length ? "DOCUMENTARY_TASK_CANDIDATE_ONLY_NOT_PROMOTED"
        : crossRows.length ? "LEXICAL_OR_EXCLUDED_CROSSWALK_MENTION_ONLY_NOT_LINKED"
          : "NO_EXACT_CANDIDATE_ID_REFERENCE_FOUND_IN_REVIEWED_CHEMISTRY_LEDGERS"
      : biologyReference ? "REFERENCE_ONLY_NOT_KIT_ITEM_NOT_PROMOTED"
        : "NO_EXACT_CANDIDATE_ID_REFERENCE_FOUND_IN_REVIEWED_BIOLOGY_LEDGERS";
    expected.push({
      subject, record_id: record.id, record_name: record.name, source_category: record.category,
      source_reference: record.source, evidence_state: record.evidence, record_status: record.status,
      current_task_link_count: coverageRow.linked_task_count, task_evidence_class: taskEvidenceClass,
      matrix_candidate_task_ids: unique(matrixRows.map(row => row.rbse_task_id)).join(";"),
      matrix_candidate_task_titles: unique(matrixRows.map(row => row.task_title)).join(" | "),
      matrix_candidate_mapping_basis: unique(matrixRows.map(row => row.reagent_mapping_basis)).join(";"),
      matrix_candidate_notes: unique(matrixRows.map(row => row.reagent_mapping_note)).join(" | "),
      matrix_validation_status: unique(matrixRows.map(row => row.validation_status)).join(";"),
      crosswalk_task_ids: unique(crossRows.map(row => row.task)).join(";"),
      crosswalk_field_types: unique(crossRows.map(row => row.field)).join(";"),
      crosswalk_reconciliation_statuses: unique(crossRows.map(row => row.status)).join(";"),
      screen_linkage_status: unique(safetyRows.map(row => row.rbse_linkage_status)).join(";"),
      screen_task_scope_status: unique(safetyRows.map(row => row.task_scope_review_status)).join(";"),
      safety_screening_class: unique(safetyRows.map(row => row.screening_class)).join(";"),
      live_use_status: subject === "chemistry" ? safetyRow.live_use_status : biologyIndexRow.labverse_use_status,
      supply_status: subject === "chemistry" ? safetyRow.supply_status : biologyIndexRow.source_supply_note,
      sds_review_status: subject === "chemistry" ? safetyRow.sds_review_status : biologyIndexRow.safety_review_status,
      expert_approval_status: subject === "chemistry" ? unique(safetyRows.map(row => row.expert_approval_status)).join(";") : biologyIndexRow.safety_review_status,
      safety_note: record.safety,
      source_supply_note: subject === "biology" ? biologyIndexRow.source_supply_note : "",
      biology_reference_task_id: biologyReference?.rbse_task_id ?? "",
      biology_reference_disposition: biologyReference?.decision_class ?? "",
      biology_reference_promotion_status: biologyReference?.promotion_status ?? "",
      reviewed_evidence_scope: subject === "chemistry"
        ? "124-row 2018 MSCL numbered reagent index; 41-row task-reagent evidence matrix; 41-row raw/task-scope reconciliation; 124-row numbered-reagent safety screen (two supplemental omission records kept separate)."
        : "58-row Biology manual reagent register; 22 XI/XII Biology candidate-adjudication ledgers; Biology task-gap register; Biology practical-register/task crosswalk."
    });
  }
}
expected.sort((a, b) => ["chemistry", "biology"].indexOf(a.subject) - ["chemistry", "biology"].indexOf(b.subject) || a.record_id.localeCompare(b.record_id));
const expectedCsv = [headers.join(","), ...expected.map(row => headers.map(header => cell(row[header])).join(","))].join("\n") + "\n";
assert.equal(await file(paths.output), expectedCsv, "Reagent-reference evidence audit is stale or differs from canonical evidence");
assert.equal(expected.length, 182);
assert.equal(expected.filter(row => row.current_task_link_count !== "0").length, 0);
assert.equal(expected.filter(row => row.subject === "chemistry" && row.task_evidence_class === "DOCUMENTARY_TASK_CANDIDATE_ONLY_NOT_PROMOTED").length, 22);
assert.equal(expected.filter(row => row.subject === "chemistry" && row.task_evidence_class === "LEXICAL_OR_EXCLUDED_CROSSWALK_MENTION_ONLY_NOT_LINKED").length, 6);
assert.equal(expected.filter(row => row.subject === "chemistry" && row.task_evidence_class === "NO_EXACT_CANDIDATE_ID_REFERENCE_FOUND_IN_REVIEWED_CHEMISTRY_LEDGERS").length, 96);
assert.equal(expected.filter(row => row.subject === "biology" && row.task_evidence_class === "REFERENCE_ONLY_NOT_KIT_ITEM_NOT_PROMOTED").length, 1);
assert.equal(expected.filter(row => row.subject === "biology" && row.task_evidence_class === "NO_EXACT_CANDIDATE_ID_REFERENCE_FOUND_IN_REVIEWED_BIOLOGY_LEDGERS").length, 57);

console.log("LabVerse reagent-reference task-evidence audit: PASS");
console.log("182 reference records; zero direct task sourceItemIds. Chemistry: 22 documentary candidates, 6 lexical/excluded mentions, 96 without exact candidate ID. Biology: 1 reference-only acetocarmine mention, 57 without exact task-ledger ID.");
console.log("All numbered MSCL references remain no-live-use/reference-only; Biology manual reagents remain not-supplied/reference-only.");
