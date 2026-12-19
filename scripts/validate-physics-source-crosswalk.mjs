import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const root = new URL("../", import.meta.url);
function parseCsv(source, path) {
  const rows = [];
  let row = [];
  let value = "";
  let quoted = false;
  for (let i = 0; i < source.length; i += 1) {
    const ch = source[i];
    if (quoted) {
      if (ch === '"' && source[i + 1] === '"') {
        value += '"';
        i += 1;
      } else if (ch === '"') {
        quoted = false;
      } else {
        value += ch;
      }
    } else if (ch === '"') {
      quoted = true;
    } else if (ch === ",") {
      row.push(value);
      value = "";
    } else if (ch === "\n") {
      row.push(value);
      rows.push(row);
      row = [];
      value = "";
    } else if (ch !== "\r") {
      value += ch;
    }
  }
  if (quoted) throw new Error(path + ": unterminated CSV quoted field");
  if (value.length > 0 || row.length > 0) {
    row.push(value);
    rows.push(row);
  }
  const headers = rows.shift();
  assert.ok(headers?.length, path + ": CSV headers missing");
  assert.equal(new Set(headers).size, headers.length, path + ": duplicate header");
  return rows
    .filter((record) => record.some((cell) => cell.length > 0))
    .map((record) => Object.fromEntries(headers.map((header, index) => [header, record[index] ?? ""])));
}

async function readCsv(path) {
  return parseCsv(await readFile(new URL(path, root), "utf8"), path);
}

// The legacy activity traceability file has an unrelated ACT-A07 narrative row
// with an unescaped quote. Read only its header and ACT-B01 record here; do not
// rewrite or silently normalise another activity's source data in this task.
async function readCsvSubset(path, includeRecordLine) {
  const source = await readFile(new URL(path, root), "utf8");
  const lines = source.split(/\r?\n/);
  const header = lines[0];
  const records = lines.slice(1).filter((line) => line.length > 0 && includeRecordLine(line));
  assert.ok(records.length > 0, path + ": selected CSV records missing");
  return parseCsv([header, ...records].join("\n"), path);
}

const [physicsItems, candidateItems, methodPairs, taskGaps, stockroomAudit, labelComparison, imageVariantReview, sourceGaps, itemAdjudication, activityTraceability] = await Promise.all([
  readCsv("data/catalogues/ncert_physics_item_serial_page_crosswalk_2026_11_25.csv"),
  readCsv("data/catalogues/ncert_physics_candidate_item_index_readback_2026_11_25.csv"),
  readCsv("data/curriculum/rbse_xi_physics_ncert_method_alignment_audit_2026_11_25.csv"),
  readCsv("data/curriculum/rbse_xi_physics_method_equipment_gap_review_2026_11_25.csv"),
  readCsv("data/catalogues/stockroom_item_level_audit_2026_11_23.csv"),
  readCsv("data/catalogues/ncert_physics_catalogue_label_comparison_2026_11_25.csv"),
  readCsv("data/catalogues/ncert_physics_item_image_variant_review_2026_11_26.csv"),
  readCsv("data/catalogues/phase1_source_authentication_procurement_gaps.csv"),
  readCsv("data/curriculum/rbse_xi_physics_additional_item_relevance_adjudication_2026_11_26.csv"),
  readCsvSubset("data/catalogues/rbse_xi_physics_activity_traceability.csv", (line) => line.startsWith('"RBSE-XI-PHY-ACT-B01",'))
]);

const pageRanges = [
  [2, 5, "xi"], [6, 12, "xii"], [13, 18, "xiii"], [19, 26, "xiv"],
  [27, 35, "xv"], [36, 44, "xvi"], [45, 50, "xvii"], [51, 57, "xviii"],
  [58, 64, "xix"], [65, 71, "xx"], [72, 79, "xxi"], [80, 87, "xxii"],
  [88, 94, "xxiii"], [95, 103, "xxiv"], [104, 106, "xxv"]
];
function pageForSerial(serial) {
  return pageRanges.find(([start, end]) => serial >= start && serial <= end)?.[2] ?? null;
}
function assertUnique(values, message) {
  assert.equal(new Set(values).size, values.length, message);
}

// 1) Complete Physics catalogue item schedule crosswalk: one row per serial/ID.
assert.equal(physicsItems.length, 105, "Physics source item crosswalk must contain 105 rows");
assertUnique(physicsItems.map((row) => row.catalogue_record_id), "Physics source item IDs must be unique");
assertUnique(physicsItems.map((row) => row.ncert_item_serial_number), "NCERT item serials must be unique");
assert.deepEqual(
  physicsItems.map((row) => Number(row.ncert_item_serial_number)).sort((a, b) => a - b),
  Array.from({ length: 105 }, (_, index) => index + 2),
  "NCERT item serials must be exactly 2–106"
);
for (const row of physicsItems) {
  const serial = Number(row.ncert_item_serial_number);
  assert.equal(row.catalogue_record_id, "NCERT-PHY-KIT-" + String(serial).padStart(3, "0"));
  assert.equal(row.ncert_item_schedule_printed_page, pageForSerial(serial), row.catalogue_record_id + ": item schedule page mismatch");
  assert.ok(row.ncert_manual_item_name.trim(), row.catalogue_record_id + ": source item name missing");
  assert.ok(row.ncert_manual_item_use_paraphrase.trim(), row.catalogue_record_id + ": source item use missing");
  assert.equal(row.item_label_status, "NCERT_INDEX_TABLE_TEXT_READ; ITEM_IMAGE_AND_PHYSICAL_VARIANT_REVIEW_OPEN");
  assert.ok(row.ncert_item_name_use_text_status.includes("PRIMARY_SOURCE_ITEM_SCHEDULE_TEXT_READ"));
}
const item49 = physicsItems.find((row) => Number(row.ncert_item_serial_number) === 49);
assert.equal(item49?.ncert_manual_item_name, "Wire gauge");
assert.match(item49?.ncert_manual_item_use_paraphrase ?? "", /base kept on a tripod stand for uniform heating/i);
const item79 = physicsItems.find((row) => Number(row.ncert_item_serial_number) === 79);
assert.equal(item79?.ncert_manual_item_name, "Maganin wire", "Preserve the NCERT schedule's printed item label");

// 2) Candidate-only subset must be exactly the set referenced by the method audit.
assert.equal(candidateItems.length, 52, "Candidate item index subset must contain 52 unique Physics IDs");
assertUnique(candidateItems.map((row) => row.catalogue_record_id), "Candidate item IDs must be unique");
const candidateIds = new Set(candidateItems.map((row) => row.catalogue_record_id));

// 3) Method pair audit must preserve task/item identity, source text and review boundaries.
assert.equal(methodPairs.length, 219, "Physics method audit must contain 219 task/item pairs");
assertUnique(methodPairs.map((row) => row.curriculum_record_id + "|" + row.candidate_item_id), "Method pair keys must be unique");
assert.equal(new Set(methodPairs.map((row) => row.candidate_item_id)).size, 52);
assert.equal(new Set(methodPairs.map((row) => row.curriculum_record_id)).size, 40,
  "Exactly 40 of the 41 page-confirmed tasks currently have candidate links");
const itemById = new Map(physicsItems.map((row) => [row.catalogue_record_id, row]));
for (const row of methodPairs) {
  const item = itemById.get(row.candidate_item_id);
  assert.ok(item, "Missing source item row for " + row.candidate_item_id);
  assert.equal(row.ncert_item_schedule_printed_page, item.ncert_item_schedule_printed_page);
  assert.equal(row.ncert_manual_item_name, item.ncert_manual_item_name);
  assert.equal(row.ncert_manual_item_use_paraphrase, item.ncert_manual_item_use_paraphrase);
  assert.equal(row.ncert_item_text_read_status, "NCERT_ITEM_SCHEDULE_TABLE_TEXT_READ; IMAGE_VARIANT_AND_PROCUREMENT_REVIEW_OPEN");
  assert.equal(row.promotion_status, "NOT_PROMOTED");
}
assert.deepEqual([...candidateIds].sort(), [...new Set(methodPairs.map((row) => row.candidate_item_id))].sort(),
  "52-row candidate index subset must match method audit IDs exactly");

const expectedStatuses = {
  EXPLICIT_METHOD_COMPONENT: 81,
  CONDITIONAL_OR_ANCILLARY: 66,
  NOT_CONFIRMED_IN_METHOD: 6,
  NOT_A_SUBSTITUTE_FOR_ABSENT_SEARLE_APPARATUS: 5,
  ITEM_ROLE_OR_VARIANT_MISMATCH: 18,
  NO_COMPARABLE_NCERT_METHOD: 43
};
const actualStatuses = methodPairs.reduce((result, row) => {
  result[row.method_alignment_status] = (result[row.method_alignment_status] ?? 0) + 1;
  return result;
}, {});
assert.deepEqual(actualStatuses, expectedStatuses, "Method alignment status totals changed; update reviewed expectations explicitly");
const e12Gauge = methodPairs.find((row) =>
  row.curriculum_record_id === "RBSE-XI-PHY-EXP-14" && row.candidate_item_id === "NCERT-PHY-KIT-049"
);
assert.equal(e12Gauge?.method_alignment_status, "NOT_CONFIRMED_IN_METHOD",
  "Item 49 is not listed in the E12 cooling-curve apparatus");
assert.equal(e12Gauge?.promotion_status, "NOT_PROMOTED");

// 4) Every source-confirmed Physics task is present in the 41-row equipment/gap register.
assert.equal(taskGaps.length, 41);
assertUnique(taskGaps.map((row) => row.rbse_task_id), "Task gap register IDs must be unique");
const e12Gap = taskGaps.find((row) => row.rbse_task_id === "RBSE-XI-PHY-EXP-14");
assert.match(e12Gap?.equipment_or_material_gaps_not_resolved_by_current_kit_crosswalk ?? "", /double-walled/i);
assert.match(e12Gap?.equipment_or_material_gaps_not_resolved_by_current_kit_crosswalk ?? "", /second thermometer/i);
assert.match(e12Gap?.equipment_or_material_gaps_not_resolved_by_current_kit_crosswalk ?? "", /item 49.*not listed in E12/i);

// 5) Stockroom audit must carry page/text evidence for every Physics row without changing total rows.
assert.equal(stockroomAudit.length, 515);
const physicsAudit = stockroomAudit.filter((row) => row.subject === "physics");
assert.equal(physicsAudit.length, 105);
for (const row of physicsAudit) {
  const item = itemById.get(row.record_id);
  assert.ok(item, "Physics stockroom audit row has no crosswalk item: " + row.record_id);
  assert.match(row.item_page_evidence, new RegExp("NCERT_ITEM_SCHEDULE_PRINTED_PAGE_" + item.ncert_item_schedule_printed_page.toUpperCase()));
  assert.match(row.item_page_evidence, /TABLE_TEXT_READ; IMAGE_VARIANT_REVIEW_OPEN/);
}
assertUnique(stockroomAudit.map((row) => row.record_id), "Stockroom audit IDs must be unique across all subjects");


/* 6) Label comparison identifies, but never auto-edits, source/detail differences. */
assert.equal(labelComparison.length, 105, "Physics catalogue label comparison must contain all 105 rows");
assertUnique(labelComparison.map((row) => row.catalogue_record_id), "Label comparison item IDs must be unique");
const labelMismatch = labelComparison.filter((row) => row.normalized_label_match === "FALSE");
assert.equal(labelMismatch.length, 1, "Expected one source-label/detail difference in this audited snapshot");
assert.equal(labelMismatch[0]?.catalogue_record_id, "NCERT-PHY-KIT-095");
assert.equal(labelMismatch[0]?.comparison_status, "DETAIL_QUANTITY_NOT_PRESERVED_IN_LABVERSE_LABEL");
assert.match(labelMismatch[0]?.manual_schedule_quantity_breakdown ?? "", /20 Ω × 2/);
assert.match(labelMismatch[0]?.review_action ?? "", /Keep the catalogue label unchanged/);

// 7) Image/edition/physical-variant review keeps partial visual inspection explicit.
assert.equal(imageVariantReview.length, 105, "Image/variant review must contain all 105 Physics catalogue rows");
assertUnique(imageVariantReview.map((row) => row.catalogue_record_id), "Image/variant review IDs must be unique");
assertUnique(imageVariantReview.map((row) => row.ncert_item_serial_number), "Image/variant review serials must be unique");
const imageReviewById = new Map(imageVariantReview.map((row) => [row.catalogue_record_id, row]));
const expectedVisualSerials = [2, 3, 4, 5, 19, 20, 21, 22, 23, 24, 25, 26];
for (const row of imageVariantReview) {
  const item = itemById.get(row.catalogue_record_id);
  const comparison = labelComparison.find((candidate) => candidate.catalogue_record_id === row.catalogue_record_id);
  assert.ok(item, "Image review row has no Physics item crosswalk: " + row.catalogue_record_id);
  assert.equal(Number(row.ncert_item_serial_number), Number(item.ncert_item_serial_number));
  assert.equal(row.ncert_item_schedule_printed_page, item.ncert_item_schedule_printed_page);
  assert.equal(row.ncert_manual_item_name, item.ncert_manual_item_name);
  assert.equal(row.catalogue_item_name, item.catalogue_item_name_from_current_inventory);
  assert.equal(row.catalogue_label_comparison_status, comparison?.comparison_status);
  assert.equal(row.source_image_column_status, "PRESENT_IN_OFFICIAL_ITEM_SCHEDULE_IMAGE_FIGURE_APPEARANCE_COLUMN");
  assert.match(row.source_edition_history, /October 2018.*January 2019.*March 2020.*August 2024/);
  assert.equal(row.exact_pdf_impression_status, "EXACT_ONLINE_PDF_IMPRESSION_NOT_IDENTIFIED");
  assert.equal(row.physical_variant_status, "NOT_VERIFIED_AGAINST_CURRENT_PHYSICAL_SAMPLE_OR_PROCUREMENT_SPEC");
  assert.equal(row.physical_dimensions_status, "NOT_SPECIFIED_IN_ITEM_SCHEDULE");
  assert.equal(row.rights_status, "ALL_RIGHTS_RESERVED_PRIOR_PERMISSION_REQUIRED_FOR_REPRODUCTION");
  assert.equal(row.image_asset_reuse_status, "DO_NOT_REUSE_NCERT_ITEM_IMAGES_UNTIL_WRITTEN_PERMISSION_IS_CONFIRMED");
  assert.equal(row.procurement_and_school_stock_status, "NOT_ESTABLISHED_BY_MANUAL; SCHOOL_STOCK_AND_PROCUREMENT_NOT_VERIFIED");
  if (expectedVisualSerials.includes(Number(row.ncert_item_serial_number))) {
    assert.equal(row.visual_review_status, "VISUALLY_CHECKED_FROM_OFFICIAL_PDF_SCREENSHOT");
    assert.ok(row.visual_review_note.length > 0, row.catalogue_record_id + ": visual note missing");
    const expectedPdfPage = Number(row.ncert_item_serial_number) <= 5 ? "12" : "15";
    assert.equal(row.visual_review_pdf_zero_based_page, expectedPdfPage);
  } else {
    assert.equal(row.visual_review_status, "NOT_VISUALLY_CHECKED_THIS_PASS");
    assert.equal(row.visual_review_pdf_zero_based_page, "");
    assert.equal(row.visual_review_note, "");
  }
}
const visuallyCheckedSerials = imageVariantReview
  .filter((row) => row.visual_review_status === "VISUALLY_CHECKED_FROM_OFFICIAL_PDF_SCREENSHOT")
  .map((row) => Number(row.ncert_item_serial_number)).sort((a, b) => a - b);
assert.deepEqual(visuallyCheckedSerials, expectedVisualSerials);
assert.equal(imageVariantReview.filter((row) => row.visual_review_status === "NOT_VISUALLY_CHECKED_THIS_PASS").length, 93);
assert.match(imageReviewById.get("NCERT-PHY-KIT-007")?.source_rating_capacity_or_composition_note ?? "", /boss heads \(2 each\)/i);
assert.equal(imageReviewById.get("NCERT-PHY-KIT-007")?.quantity_status, "ASSEMBLY_COMPONENT_LIST_ONLY_NOT_TOTAL_KIT_QUANTITY");
assert.match(imageReviewById.get("NCERT-PHY-KIT-095")?.source_rating_capacity_or_composition_note ?? "", /20Ω × 2/);
assert.equal(imageReviewById.get("NCERT-PHY-KIT-095")?.quantity_status, "EXPLICIT_MANUAL_SET_COMPOSITION_NOT_SCHOOL_STOCK_COUNT");

// 8) Official NCERT PDF text-layer appearance descriptions cover every catalogue serial.
// This is source text extraction, NOT pixel-level visual verification.
assert.equal(imageVariantReview.length, 105, 'Official PDF appearance audit must cover all 105 catalogue rows');
assertUnique(imageVariantReview.map(row => row.catalogue_record_id), 'Official PDF appearance IDs must be unique');
assertUnique(imageVariantReview.map(row => row.ncert_item_serial_number), 'Official PDF appearance serials must be unique');
for (const row of imageVariantReview) {
  assert.ok(row.official_pdf_appearance_description.trim(), row.catalogue_record_id + ': official PDF appearance text missing');
  assert.equal(row.official_pdf_description_evidence_status, 'OFFICIAL_PDF_TEXT_LAYER_EXTRACTION');
  assert.equal(row.official_pdf_source_url, 'https://ncert.nic.in/division/dek/pdf/Manual_Secondary_Stage_Physics_Laboratory_Kit-11%2612_EN.pdf');
  const serial = Number(row.ncert_item_serial_number);
  if ([2,3,4,5,19,20,21,22,23,24,25,26].includes(serial)) {
    assert.equal(row.visual_review_status, 'VISUALLY_CHECKED_FROM_OFFICIAL_PDF_SCREENSHOT');
  } else {
    assert.equal(row.visual_review_status, 'NOT_VISUALLY_CHECKED_THIS_PASS', row.catalogue_record_id + ': text-layer extraction cannot promote a visual check');
  }
}
// 9) The current NCERT Physics procurement specification is a separate source gate.
// Keep the old 13164 manual and the 105-item GeM discovery separate; never invent a BOM.
const physicsSpecGap = sourceGaps.find(row => row.gap_id === 'SRC-MISSING-PHYSICS-INSTRUMENTS');
const physicsManualGap = sourceGaps.find(row => row.gap_id === 'SRC-NCERT-PHY-MANUAL-13164');
const physicsTenderGap = sourceGaps.find(row => row.gap_id === 'SRC-GEM-PHYSICS-105-106');
assert.ok(physicsSpecGap, 'Physics current procurement specification blocker must exist');
assert.equal(physicsSpecGap.severity, 'BLOCKER_PHASE_1', 'Physics specification severity must not be replaced by attribute prose');
assert.match(physicsSpecGap.official_url_or_discovery_url, /SSPhyLaboratoryKit\.pdf/);
assert.match(physicsSpecGap.required_next_action, /without requesting a repeat upload/i);
assert.match(physicsSpecGap.uploaded_copy_provenance_and_hash, /prior Physics specification PDF submission is acknowledged/i);
assert.match(physicsSpecGap.retrieval_authentication_status, /No official specification bytes, SHA-256/i);
assert.ok(physicsManualGap && /106-row item schedule/.test(physicsManualGap.evidence_level_and_limit), '2018 manual identity must remain separate');
assert.ok(physicsTenderGap && /106 numbered item rows/.test(physicsTenderGap.evidence_level_and_limit), 'GeM 105-item discovery must remain an unresolved separate source');
assert.equal(physicsSpecGap.severity, 'BLOCKER_PHASE_1');
assert.match(physicsSpecGap.retrieval_authentication_status, /no identifiable SSPhyLaboratoryKit\/Physics specification filename/i);

// 10) Full Class XI Physics task-to-item adjudication remains evidence-separated and unpromoted.
assert.equal(itemAdjudication.length, 139, 'Class XI Physics task/item adjudication must contain 139 records');
assertUnique(itemAdjudication.map(row => row.curriculum_record_id + '|' + row.candidate_group_id + '|' + row.candidate_item_id + '|' + row.adjudication_class), 'Physics task-item adjudication pair keys must be unique');
assert.equal(new Set(itemAdjudication.map(row => row.curriculum_record_id)).size, 41, 'All 41 RBSE Class XI Physics tasks must have adjudication decisions');
const taskIdsInAdjudication = new Set(itemAdjudication.map(row => row.curriculum_record_id));
assert.deepEqual([...taskIdsInAdjudication].sort(), taskGaps.map(row => row.rbse_task_id).sort(), 'Adjudicated task IDs must equal the full 41-row canonical RBSE Physics gap register');
const exactNcertCandidates = itemAdjudication.filter(row => row.adjudication_class === 'EXPLICIT_NCERT_METHOD_COMPONENT_NOT_RBSE_PROVEN');
const possibleNcertCandidates = itemAdjudication.filter(row => row.adjudication_class.startsWith('POSSIBLE_SUPPORTING_ITEM'));
const unresolvedNcertRequirements = itemAdjudication.filter(row => row.adjudication_class === 'UNRESOLVED_METHOD_REQUIREMENT_NO_CATALOGUE_ID_ASSIGNED');
const notSubstituteCandidates = itemAdjudication.filter(row => row.adjudication_class === 'NOT_SUBSTITUTE_FOR_EXPLICITLY_UNAVAILABLE_SEARLE_APPARATUS');
const noEquivalentTasks = itemAdjudication.filter(row => row.adjudication_class === 'NO_EQUIVALENT_NCERT_METHOD_NO_ITEM_RELATION_CONFIRMED');
assert.equal(exactNcertCandidates.length, 68, 'Expected 68 explicit NCERT analogue-method components');
assert.equal(possibleNcertCandidates.length, 46, 'Expected 46 possible/variant/role/sample candidates');
assert.equal(unresolvedNcertRequirements.length, 13, 'Expected 13 unresolved apparatus/material requirements without invented IDs');
assert.equal(notSubstituteCandidates.length, 5, 'Expected five candidate items explicitly rejected as Searle apparatus substitutes');
assert.equal(noEquivalentTasks.length, 7, 'Expected seven no-equivalent NCERT method task decisions');
const taskItemCounts = itemAdjudication.reduce((out, row) => { out[row.curriculum_record_id] = (out[row.curriculum_record_id] ?? 0) + 1; return out; }, {});
assert.deepEqual(taskItemCounts, {
  'RBSE-XI-PHY-EXP-01': 1,
  'RBSE-XI-PHY-EXP-02': 2,
  'RBSE-XI-PHY-EXP-03': 3,
  'RBSE-XI-PHY-EXP-04': 1,
  'RBSE-XI-PHY-EXP-05': 7,
  'RBSE-XI-PHY-EXP-06': 6,
  'RBSE-XI-PHY-EXP-07': 4,
  'RBSE-XI-PHY-EXP-08': 3,
  'RBSE-XI-PHY-EXP-09': 6,
  'RBSE-XI-PHY-EXP-10': 1,
  'RBSE-XI-PHY-EXP-11': 3,
  'RBSE-XI-PHY-EXP-12': 5,
  'RBSE-XI-PHY-EXP-13': 1,
  'RBSE-XI-PHY-EXP-14': 7,
  'RBSE-XI-PHY-EXP-15': 9,
  'RBSE-XI-PHY-EXP-16': 2,
  'RBSE-XI-PHY-EXP-17': 1,
  'RBSE-XI-PHY-ACT-A01': 3,
  'RBSE-XI-PHY-ACT-A02': 2,
  'RBSE-XI-PHY-ACT-A03': 3,
  'RBSE-XI-PHY-ACT-A04': 8,
  'RBSE-XI-PHY-ACT-A05': 3,
  'RBSE-XI-PHY-ACT-A06': 5,
  'RBSE-XI-PHY-ACT-A07': 7,
  'RBSE-XI-PHY-ACT-B01': 7,
  'RBSE-XI-PHY-ACT-B02': 3,
  'RBSE-XI-PHY-ACT-B03': 5,
  'RBSE-XI-PHY-ACT-B04': 5,
  'RBSE-XI-PHY-ACT-B05': 1,
  'RBSE-XI-PHY-ACT-B06': 3,
  'RBSE-XI-PHY-PRJ-01': 5,
  'RBSE-XI-PHY-PRJ-02': 1,
  'RBSE-XI-PHY-PRJ-03': 1,
  'RBSE-XI-PHY-PRJ-04': 1,
  'RBSE-XI-PHY-PRJ-05': 1,
  'RBSE-XI-PHY-PRJ-06': 1,
  'RBSE-XI-PHY-PRJ-07': 1,
  'RBSE-XI-PHY-PRJ-08': 1,
  'RBSE-XI-PHY-PRJ-09': 4,
  'RBSE-XI-PHY-PRJ-10': 1,
  'RBSE-XI-PHY-PRJ-11': 5
}, 'Task-to-item one-to-many group sizes changed');
for (const row of itemAdjudication) {
  const task = taskGaps.find(candidate => candidate.rbse_task_id === row.curriculum_record_id);
  assert.ok(task, 'Adjudication row task missing from canonical task-gap register: ' + row.curriculum_record_id);
  assert.equal(row.rbse_source_pdf_page, task.rbse_pdf_page_confirmed);
  assert.equal(row.rbse_task_title, task.rbse_task_title);
  assert.equal(row.ncert_comparable_section, task.ncert_comparable_section);
  assert.equal(row.ncert_method_printed_page, task.ncert_method_page);
  if (row.candidate_item_id === 'NCERT-PHY-KIT-016' || row.candidate_item_id === 'NCERT-PHY-KIT-047') {
    // NCERT kit-manual Experiment 10 is a syringe/added-weight Boyle method.
    // Current EXP-11 traceability follows the different 2025-26 mercury U-tube method.
    assert.equal(row.analogue_strength, 'ALTERNATE_NCERT_KIT_METHOD_ONLY_NOT_RBSE_METHOD_EQUIVALENT');
    assert.ok(row.rbse_method_scope_status.includes('CURRENT_TRACEABILITY_USES_NCERT_2025_26_EXP11_MERCURY_U_TUBE'));
    if (row.candidate_item_id === 'NCERT-PHY-KIT-016') {
      assert.ok(row.rbse_method_scope_status.includes('KIT_MANUAL_EXP10_SYRINGE_BLOCK_IS_ALTERNATE_METHOD'));
    } else {
      assert.ok(row.rbse_method_scope_status.includes('KIT_MANUAL_EXP10_GREASE_IS_FOR_ALTERNATE_SYRINGE_METHOD'));
      assert.ok(row.ncert_method_evidence.includes('greases the syringe piston'));
    }
  } else if (row.candidate_item_id === 'NCERT-PHY-KIT-052') {
    // The water-stop role matches, but pinch clip and pinch cock identity is not proven.
    assert.equal(row.analogue_strength, 'PARTIAL_ANALOGUE');
    assert.equal(row.adjudication_class, 'POSSIBLE_SUPPORTING_ITEM_TERMINOLOGY_NOT_IDENTICAL');
    assert.ok(row.ncert_method_evidence.includes('pinch cock'));
    assert.ok(row.ncert_method_evidence.includes('2025-26 NCERT Class XI Physics Experiment 16'));
    assert.equal(row.rbse_method_scope_status, 'RBSE_SYLLABUS_TITLE_ONLY_NO_DETAILED_APPARATUS_LIST_IN_SOURCE_PAGE');
  } else {
    assert.equal(row.analogue_strength, task.method_strength);
    assert.equal(row.rbse_method_scope_status, 'RBSE_SYLLABUS_TITLE_ONLY_NO_DETAILED_APPARATUS_LIST_IN_SOURCE_PAGE');
  }
  if (row.candidate_item_id) {
    const item = itemById.get(row.candidate_item_id);
    assert.ok(item, 'Adjudication item ID absent from 105-row item crosswalk: ' + row.candidate_item_id);
    assert.equal(row.candidate_item_name, item.catalogue_item_name_from_current_inventory);
    assert.equal(row.ncert_item_schedule_serial, item.ncert_item_serial_number);
    assert.equal(row.ncert_item_schedule_printed_page, item.ncert_item_schedule_printed_page);
    assert.equal(row.ncert_item_schedule_name, item.ncert_manual_item_name);
    assert.equal(row.catalogue_link_promotion_status, 'NOT_PROMOTED');
  } else if (row.adjudication_class === 'UNRESOLVED_METHOD_REQUIREMENT_NO_CATALOGUE_ID_ASSIGNED') {
    assert.equal(row.catalogue_link_promotion_status, 'NO_ITEM_ID_ASSIGNED_NO_PROMOTION');
    if (row.curriculum_record_id === 'RBSE-XI-PHY-ACT-B06') {
      assert.match(row.ncert_method_evidence, /five weights, each 200g/i);
      assert.match(row.ncert_item_evidence, /no item label.*200g/i);
    } else if (row.curriculum_record_id === 'RBSE-XI-PHY-EXP-09') {
      // The manual describes the assembly as paired-wire Searle frames;
      // the item-index evidence separately records the absence of a dedicated kit row.
      assert.match(row.ncert_method_evidence, /paired reference\/experimental wires/i);
      assert.match(row.ncert_method_evidence, /Searle frames/i);
      assert.match(row.ncert_item_evidence, /No complete Searle apparatus.*105-row NCERT 13164 Physics kit item index/i);
    } else if (row.curriculum_record_id === 'RBSE-XI-PHY-EXP-14') {
      assert.match(row.ncert_method_evidence, /double-walled apparatus/i);
      assert.match(row.ncert_item_evidence, /No separate outer vessel/i);
    } else if (row.curriculum_record_id === 'RBSE-XI-PHY-EXP-15') {
      assert.match(row.ncert_method_evidence, /hanger|paper rider/i);
      assert.match(row.ncert_item_evidence, /No separate .* item ID/i);
    } else if (row.curriculum_record_id === 'RBSE-XI-PHY-ACT-A01') {
      assert.match(row.ncert_method_evidence, /white paper sheet/i);
      assert.match(row.ncert_item_evidence, /No separate rows/i);
    } else if (row.curriculum_record_id === 'RBSE-XI-PHY-ACT-A03') {
      assert.match(row.ncert_method_evidence, /graph paper/i);
      assert.match(row.ncert_item_evidence, /No separate graph-paper ID/i);
    } else if (row.curriculum_record_id === 'RBSE-XI-PHY-ACT-A05') {
      assert.match(row.ncert_method_evidence, /PVC or rubber pipe/i);
      assert.match(row.ncert_item_evidence, /No dedicated pipe\/nozzle/i);
    } else if (row.curriculum_record_id === 'RBSE-XI-PHY-ACT-A06') {
      assert.match(row.ncert_method_evidence, /curved metal channel/i);
      assert.match(row.ncert_item_evidence, /No separate curved channel/i);
    } else if (row.curriculum_record_id === 'RBSE-XI-PHY-ACT-A07') {
      assert.match(row.ncert_method_evidence, /sheet of paper and cotton/i);
      assert.match(row.ncert_item_evidence, /No separate paper-sheet\/cotton/i);
    } else if (row.curriculum_record_id === 'RBSE-XI-PHY-ACT-B01') {
      assert.match(row.ncert_method_evidence, /500 mL.*paraffin wax/i);
      assert.match(row.ncert_item_evidence, /No 500 mL metallic jug/i);
    } else if (row.curriculum_record_id === 'RBSE-XI-PHY-ACT-B03') {
      assert.match(row.ncert_method_evidence, /glycerine/i);
      assert.match(row.ncert_item_evidence, /No glycerine item ID/i);
    } else if (row.curriculum_record_id === 'RBSE-XI-PHY-PRJ-08') {
      assert.match(row.ncert_method_evidence, /Fortin barometer/i);
      assert.match(row.ncert_item_evidence, /No Fortin barometer/i);
    } else {
      assert.equal(false, true, 'Unexpected unresolved no-ID task: ' + row.curriculum_record_id);
    }
  } else if (row.adjudication_class === 'NO_EQUIVALENT_NCERT_METHOD_NO_ITEM_RELATION_CONFIRMED') {
    assert.equal(row.catalogue_link_promotion_status, 'NO_ITEM_ID_ASSIGNED_NO_PROMOTION');
    assert.ok(row.curriculum_record_id === 'RBSE-XI-PHY-ACT-B05' || /^RBSE-XI-PHY-PRJ-(02|03|04|05|06|10)$/.test(row.curriculum_record_id), 'Unexpected no-equivalent task');
  } else {
    assert.equal(false, true, 'No-ID row must be unresolved or explicit no-equivalent');
  }
  if (row.curriculum_record_id === 'RBSE-XI-PHY-EXP-09') {
    assert.equal(row.analogue_strength, 'DIRECT_ANALOGUE');
  }
  assert.equal(row.physical_procurement_status, 'UNKNOWN_NOT_ESTABLISHED_BY_MANUAL');
  assert.equal(row.safety_status, 'NOT_REVIEWED_NO_EXECUTION_APPROVAL');
}
assert.equal(itemAdjudication.filter(row => row.catalogue_link_promotion_status === 'NOT_PROMOTED').length, 119, 'All item-backed candidate rows must remain unpromoted');
// 11) ACT-B01 gate regression: keep task-level traceability and item-level
// adjudication as separate evidence views. Their candidate sets intentionally
// differ; never silently merge them or promote a possible substitute.
const b01TaskRows = activityTraceability.filter(row => row.rbse_task_id === "RBSE-XI-PHY-ACT-B01");
assert.equal(b01TaskRows.length, 1, "ACT-B01 must have exactly one task-level traceability row");
const b01Task = b01TaskRows[0];
const b01TaskCandidateIds = b01Task.candidate_ncert_source_item_ids.split(";").filter(Boolean);
assert.equal(new Set(b01TaskCandidateIds).size, b01TaskCandidateIds.length, "ACT-B01 task-level candidate IDs must remain unique");
assert.deepEqual([...b01TaskCandidateIds].sort(), [
  "NCERT-PHY-KIT-009",
  "NCERT-PHY-KIT-029",
  "NCERT-PHY-KIT-031",
  "NCERT-PHY-KIT-034",
  "NCERT-PHY-KIT-035",
  "NCERT-PHY-KIT-049",
  "NCERT-PHY-KIT-050"
].sort(), "ACT-B01 task-level traceability candidates changed; review source evidence before editing");
assert.ok(b01Task.source_evidence_status.includes("OFFICIAL_RBSE_BYTES_AND_REVISION_UNVERIFIED"),
  "ACT-B01 must not claim official RBSE byte/revision authentication without new evidence");
assert.equal(b01Task.candidate_match_status, "CANDIDATE_MATCH_NOT_EXPERT_VERIFIED");
assert.equal(b01Task.safety_status, "VIRTUAL_ONLY_OR_BOUNDED; NEEDS_REVIEW");
assert.match(b01Task.rights_status, /NCERT manual content use requires rights review/i);
assert.equal(b01Task.expert_review_status, "NEEDS_PHYSICS_SUBJECT_EXPERT_REVIEW");
assert.match(b01Task.implementation_status, /MODEL_NOT_IMPLEMENTED/);
assert.match(b01Task.implementation_status, /TESTS_NOT_RUN/);

// Retain the source-audit record of the unresolved NCERT temperature wording
// and the manual-specific rights notice until qualified evidence adjudicates them.
const b01SourceAudit = await readFile(
  new URL("docs/PHASE_3_ACT_B01_MOLTEN_WAX_COOLING_CURVE_SOURCE_AUDIT_2026_12_12.md", root),
  "utf8"
);
assert.ok(b01SourceAudit.includes("at least 20 °C above"), "B01 source audit must retain the procedure wording");
assert.ok(b01SourceAudit.includes("not be heated more than 20 °C above"), "B01 source audit must retain the precaution wording");
assert.match(b01SourceAudit, /ALL RIGHTS RESERVED/i);
console.log("ACT-B01 unresolved method and rights source boundaries: PASS");

const b01Adjudications = itemAdjudication.filter(row => row.curriculum_record_id === "RBSE-XI-PHY-ACT-B01");
const b01ExactIds = b01Adjudications
  .filter(row => row.adjudication_class === "EXPLICIT_NCERT_METHOD_COMPONENT_NOT_RBSE_PROVEN")
  .map(row => row.candidate_item_id).sort();
assert.deepEqual(b01ExactIds, [
  "NCERT-PHY-KIT-007",
  "NCERT-PHY-KIT-009",
  "NCERT-PHY-KIT-031",
  "NCERT-PHY-KIT-034"
].sort(), "ACT-B01 explicit analogue candidates must remain distinct from RBSE-proven equipment");
const b01PossibleIds = b01Adjudications
  .filter(row => row.adjudication_class.startsWith("POSSIBLE_SUPPORTING_ITEM"))
  .map(row => row.candidate_item_id).sort();
assert.deepEqual(b01PossibleIds, [
  "NCERT-PHY-KIT-035",
  "NCERT-PHY-KIT-050"
].sort(), "ACT-B01 possible-only alternatives must not be upgraded to exact matches");
const b01Unresolved = b01Adjudications.filter(row =>
  row.adjudication_class === "UNRESOLVED_METHOD_REQUIREMENT_NO_CATALOGUE_ID_ASSIGNED"
);
assert.equal(b01Unresolved.length, 1, "ACT-B01 must retain its unresolved metallic-jug/wax requirement");
assert.equal(b01Unresolved[0].candidate_item_id, "", "Do not invent an item ID for the missing jug/wax requirement");
assert.equal(b01Unresolved[0].candidate_group_id, "XI-PHY-B01-METAL-JUG-WAX");
assert.match(b01Unresolved[0].ncert_method_evidence, /500 mL.*paraffin wax/i);
assert.match(b01Unresolved[0].ncert_item_evidence, /No 500 mL metallic jug/i);
assert.equal(b01Unresolved[0].catalogue_link_promotion_status, "NO_ITEM_ID_ASSIGNED_NO_PROMOTION");
for (const row of b01Adjudications.filter(row => row.candidate_item_id)) {
  assert.equal(row.catalogue_link_promotion_status, "NOT_PROMOTED");
  assert.equal(row.physical_procurement_status, "UNKNOWN_NOT_ESTABLISHED_BY_MANUAL");
  assert.equal(row.safety_status, "NOT_REVIEWED_NO_EXECUTION_APPROVAL");
  assert.equal(row.rights_status, "NCERT_ALL_RIGHTS_RESERVED_PRIOR_PERMISSION_REQUIRED");
}
console.log("ACT-B01 task/equipment crosswalk evidence gates: PASS");
const exp12RubberBand = itemAdjudication.find(row => row.curriculum_record_id === 'RBSE-XI-PHY-EXP-12' && row.candidate_group_id === 'XI-PHY-EXP12-RUBBER-BAND');
assert.ok(exp12RubberBand, 'EXP-12 rubber-band candidate must remain in the task crosswalk');
assert.equal(exp12RubberBand.candidate_item_id, 'NCERT-PHY-KIT-048', 'Use the existing Physics rubber-band item rather than leaving a false no-ID gap');
assert.equal(exp12RubberBand.adjudication_class, 'POSSIBLE_SUPPORTING_ITEM_CONSUMABLE_ROLE');
assert.equal(exp12RubberBand.catalogue_link_promotion_status, 'NOT_PROMOTED');

const pinchClipCandidates = itemAdjudication.filter(row => row.candidate_item_id === "NCERT-PHY-KIT-052");
assert.equal(pinchClipCandidates.length, 1, "KIT-052 must retain one EXP-16 candidate-only relationship");
assert.equal(pinchClipCandidates[0].curriculum_record_id, "RBSE-XI-PHY-EXP-16");
assert.equal(pinchClipCandidates[0].analogue_strength, "PARTIAL_ANALOGUE");
assert.equal(pinchClipCandidates[0].adjudication_class, "POSSIBLE_SUPPORTING_ITEM_TERMINOLOGY_NOT_IDENTICAL");
assert.equal(pinchClipCandidates[0].decision, "SOURCE_SUPPORTED_CANDIDATE_FOR_EXPERT_REVIEW_ONLY");
assert.equal(pinchClipCandidates[0].catalogue_link_promotion_status, "NOT_PROMOTED");
assert.match(pinchClipCandidates[0].reviewer_notes, /exact mechanical design.*not established/i);
const pinchClipImageReview = imageReviewById.get("NCERT-PHY-KIT-052");
assert.equal(pinchClipImageReview?.visual_review_status, "NOT_VISUALLY_CHECKED_THIS_PASS",
  "Text-layer appearance evidence must not be promoted to a visual review");
assert.equal(pinchClipImageReview?.official_pdf_description_evidence_status, "OFFICIAL_PDF_TEXT_LAYER_EXTRACTION");
console.log("LabVerse Physics source-data crosswalk integrity: PASS");
console.log("Physics item schedule text rows:", physicsItems.length);
console.log("Candidate-linked Physics item IDs:", candidateItems.length);
console.log("RBSE task/item method pairs:", methodPairs.length);
console.log("Source-confirmed task gap rows:", taskGaps.length);
console.log("Stockroom inventory/reagent audit rows:", stockroomAudit.length);
console.log("Catalogue label comparisons (one detail exception):", labelComparison.length, "/", labelMismatch.length);
console.log("Physics image/variant review rows (visual screenshots checked):", imageVariantReview.length, "/", visuallyCheckedSerials.length, "; pending:", imageVariantReview.length - visuallyCheckedSerials.length);
console.log("Method classifications:", JSON.stringify(actualStatuses));
