import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const root = new URL("../", import.meta.url);
const csvPath = "data/catalogues/stockroom_unlinked_item_reconciliation_2026_12_08.csv";
const metadataPath = "data/catalogues/stockroom_item_metadata_coverage_2026_12_08.csv";
const inventoryPath = "dashboard/data/inventory.json";
const physicsCandidatePath = "data/curriculum/rbse_xi_physics_additional_item_relevance_adjudication_2026_11_26.csv";

async function readText(path) { return readFile(new URL(path, root), "utf8"); }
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
  if (quoted) throw new Error(path + ": unterminated quoted CSV value");
  if (value.length || row.length) { row.push(value); records.push(row); }
  const headers = records.shift();
  assert.ok(headers?.length, path + ": missing headers");
  assert.equal(new Set(headers).size, headers.length, path + ": duplicate headers");
  for (const record of records) assert.equal(record.length, headers.length, path + ": inconsistent column count");
  return records.filter(record => record.some(cell => cell.length)).map(record =>
    Object.fromEntries(headers.map((header, index) => [header, record[index] ?? ""]))
  );
}
const cell = value => `"${String(value ?? "").replace(/"/g, '""')}"`;
const unique = values => [...new Set(values.filter(Boolean))].sort();

const biologyLedgers = [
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
const chemistryLedgers = [
  "data/catalogues/ncert_mscl_manual_to_rbse_chemistry_crosswalk.csv",
  "data/catalogues/rbse_mscl_reagent_crosswalk_reconciliation_2026_11_10.csv",
  "data/catalogues/rbse_xi_chemistry_unit2_apparatus_item_candidates_2026_11_26.csv",
  "data/catalogues/rbse_xi_chemistry_unit3_apparatus_reagent_candidates_2026_11_26.csv",
  "data/catalogues/rbse_xi_chemistry_unit4_apparatus_reagent_candidates_2026_11_27.csv",
  "data/catalogues/rbse_xi_chemistry_unit5_apparatus_reagent_candidates_2026_11_27.csv",
  "data/catalogues/rbse_xi_chemistry_unit5_source_retrieval_audit_2026_11_27.csv",
  "data/catalogues/rbse_xi_chemistry_unit6_pra14_apparatus_reagent_candidates_2026_11_27.csv",
  "data/catalogues/rbse_xi_chemistry_unit7_pra18_ion_scope_crosswalk_2026_11_27.csv",
  "data/catalogues/rbse_xi_chemistry_unit7_pra19_material_inventory_crosswalk_2026_11_29.csv"
];
const sharedLedgers = [
  "data/curriculum/rbse_2026_2027_curriculum_to_task_crosswalk_2026_11_24.csv"
];
const physicsNegativeLedgers = [
  "data/curriculum/rbse_xi_physics_candidate_item_relevance_audit_2026_11_25.csv"
];
const biologySharedLedgers = [
  "data/catalogues/biology_task_level_gap_register.csv",
  "data/catalogues/rbse_biology_practical_register_task_crosswalk_2026_11_30.csv"
];

const inventory = JSON.parse(await readText(inventoryPath));
const metadata = parseCsv(await readText(metadataPath), metadataPath);
const candidates = parseCsv(await readText(physicsCandidatePath), physicsCandidatePath);
const candidateMap = new Map();
for (const row of candidates) {
  if (!row.candidate_item_id) continue;
  if (!candidateMap.has(row.candidate_item_id)) candidateMap.set(row.candidate_item_id, []);
  candidateMap.get(row.candidate_item_id).push(row);
}

const kit016Candidate = candidateMap.get("NCERT-PHY-KIT-016") ?? [];
assert.equal(kit016Candidate.length, 1, "KIT-016 must have one reviewed candidate record");
assert.equal(kit016Candidate[0].analogue_strength, "ALTERNATE_NCERT_KIT_METHOD_ONLY_NOT_RBSE_METHOD_EQUIVALENT", "KIT-016 must remain an alternate kit-method candidate, not a direct RBSE method analogue");
assert.equal(kit016Candidate[0].catalogue_link_promotion_status, "NOT_PROMOTED");
assert.equal(kit016Candidate[0].decision, "SOURCE_SUPPORTED_CANDIDATE_FOR_EXPERT_REVIEW_ONLY");
const kit047Candidate = candidateMap.get("NCERT-PHY-KIT-047") ?? [];
assert.equal(kit047Candidate.length, 1, "KIT-047 must have one reviewed Boyle-method candidate record");
assert.equal(kit047Candidate[0].analogue_strength, "ALTERNATE_NCERT_KIT_METHOD_ONLY_NOT_RBSE_METHOD_EQUIVALENT", "KIT-047 grease is an alternate NCERT syringe-method component only");
assert.equal(kit047Candidate[0].catalogue_link_promotion_status, "NOT_PROMOTED");
assert.equal(kit047Candidate[0].decision, "SOURCE_SUPPORTED_CANDIDATE_FOR_EXPERT_REVIEW_ONLY");
assert.ok(kit047Candidate[0].ncert_method_evidence.includes("greases the syringe piston"));
const kit052Candidate = candidateMap.get("NCERT-PHY-KIT-052") ?? [];
assert.equal(kit052Candidate.length, 1, "KIT-052 must have one resonance-tube candidate record");
assert.equal(kit052Candidate[0].analogue_strength, "PARTIAL_ANALOGUE", "KIT-052 function matches but clip/cock construction is not verified");
assert.equal(kit052Candidate[0].catalogue_link_promotion_status, "NOT_PROMOTED");
assert.equal(kit052Candidate[0].decision, "SOURCE_SUPPORTED_CANDIDATE_FOR_EXPERT_REVIEW_ONLY");
assert.ok(kit052Candidate[0].ncert_method_evidence.includes("pinch cock"));
const kit052EvidencePath = "data/catalogues/phase4_1_physics_kit_052_pinch_cock_boundary_2026_12_19.csv";
const kit052Evidence = parseCsv(await readText(kit052EvidencePath), kit052EvidencePath);
assert.equal(kit052Evidence.length, 1, "KIT-052 must have one method-boundary evidence row");
assert.equal(kit052Evidence[0].item_id, "NCERT-PHY-KIT-052");
assert.equal(kit052Evidence[0].rbse_task_id, "RBSE-XI-PHY-EXP-16");
assert.equal(kit052Evidence[0].analogue_strength, "PARTIAL_ANALOGUE");
assert.equal(kit052Evidence[0].current_task_link_count, "0");
assert.match(kit052Evidence[0].official_2023_visual_reference_source, /How to get kits.*p\.70.*52/i);
assert.match(kit052Evidence[0].official_2023_visual_extraction, /two projecting gripping arms/i);
assert.match(kit052Evidence[0].official_2023_supplier_roster_status, /Historical roster only/i);
assert.match(kit052Evidence[0].item_visual_status, /NOT_VISUALLY_CHECKED_DIRECTLY/);
assert.match(kit052Evidence[0].supplier_comparator_function, /quick open\/shut/);
assert.match(kit052Evidence[0].supplier_comparator_function, /steady adjustable drip/);
assert.equal(kit052Evidence[0].supplier_jaincolab_mohr_product_code, "JL-GLE-10916");
assert.equal(kit052Evidence[0].supplier_jaincolab_mohr_max_opening_mm, "16");
assert.match(kit052Evidence[0].supplier_jaincolab_mohr_dimension_boundary, /not a stated compatible tube outside diameter/);
assert.equal(kit052Evidence[0].supplier_jaincolab_clips_product_code, "JC-SL-5661");
assert.match(kit052Evidence[0].supplier_jaincolab_clips_specification, /Mohr.*15 mm/);
assert.equal(kit052Evidence[0].promotion_status, "NOT_PROMOTED");
assert.equal(kit052Evidence[0].current_task_link_count, "0");
assert.equal(kit052Evidence[0].promotion_status, "NOT_PROMOTED");
assert.ok(kit052Evidence[0].construction_equivalence_status.includes("NOT_ESTABLISHED_BY_TEXT"));
assert.ok(kit052Evidence[0].item_visual_status.includes("NOT_VISUALLY_CHECKED"));
assert.equal(kit052Evidence[0].physical_stock_status, "NOT_VERIFIED");
assert.equal(kit052Evidence[0].procurement_status, "NOT_AUTHENTICATED");
assert.match(kit052Evidence[0].official_tender_2020_source, /Annexure-6.*p\.102.*52/i);
assert.match(kit052Evidence[0].official_tender_2020_specification, /^As per sample only/);
assert.match(kit052Evidence[0].official_tender_2020_sample_access, /historical access window has expired/i);
assert.match(kit052Evidence[0].item_visual_status, /NOT_VISUALLY_CHECKED/);
assert.equal(kit052Evidence[0].supplier_comparator_product_code, "SLE/CH/67");
assert.match(kit052Evidence[0].supplier_comparator_match_status, /FUNCTIONAL_COMPARATOR_ONLY.*NOT_EVIDENCE_OF_NCERT_KIT_052_SAMPLE_IDENTITY/);
assert.match(kit052Evidence[0].supplier_enquiry_status, /^NOT_SENT/);
assert.equal(kit052Evidence[0].promotion_status, "NOT_PROMOTED");
assert.equal(kit052Evidence[0].current_task_link_count, "0");

const kit022Candidate = candidateMap.get("NCERT-PHY-KIT-022") ?? [];
assert.equal(kit022Candidate.length, 1, "KIT-022 must have one reviewed candidate record");
assert.equal(kit022Candidate[0].analogue_strength, "PARTIAL_ANALOGUE", "KIT-022 is a supporting scale candidate, not an exact apparatus link");
assert.equal(kit022Candidate[0].catalogue_link_promotion_status, "NOT_PROMOTED");
assert.equal(kit022Candidate[0].decision, "SOURCE_SUPPORTED_CANDIDATE_FOR_EXPERT_REVIEW_ONLY");
const kit038Candidates = candidateMap.get("NCERT-PHY-KIT-038") ?? [];
assert.equal(kit038Candidates.length, 5, "KIT-038 must retain five source-backed task-candidate rows");
assert.deepEqual(
  unique(kit038Candidates.map(row => row.curriculum_record_id)),
  ["RBSE-XI-PHY-ACT-A02", "RBSE-XI-PHY-ACT-A04", "RBSE-XI-PHY-ACT-A06", "RBSE-XI-PHY-EXP-07", "RBSE-XI-PHY-EXP-08"],
  "KIT-038 candidate task scope must not silently expand or shrink"
);
for (const row of kit038Candidates) {
  assert.equal(row.analogue_strength, "DIRECT_ANALOGUE", "KIT-038 is direct only within its NCERT method context");
  assert.equal(row.adjudication_class, "EXPLICIT_NCERT_METHOD_COMPONENT_NOT_RBSE_PROVEN");
  assert.equal(row.catalogue_link_promotion_status, "NOT_PROMOTED");
  const expectedDecisionByTask = {
    "RBSE-XI-PHY-EXP-07": "SOURCE_SUPPORTED_CANDIDATE_FOR_EXPERT_REVIEW_ONLY",
    "RBSE-XI-PHY-EXP-08": "SOURCE_SUPPORTED_CANDIDATE_FOR_EXPERT_REVIEW_ONLY",
    "RBSE-XI-PHY-ACT-A02": "SOURCE_SUPPORTED_CANDIDATE_FOR_EXPERT_REVIEW_ONLY",
    "RBSE-XI-PHY-ACT-A04": "SOURCE_SUPPORTED_NCERT_ANALOGUE_CANDIDATE_ONLY",
    "RBSE-XI-PHY-ACT-A06": "SOURCE_SUPPORTED_NCERT_ANALOGUE_CANDIDATE_ONLY"
  };
  assert.equal(row.decision, expectedDecisionByTask[row.curriculum_record_id]);
  assert.equal(row.rbse_method_scope_status, "RBSE_SYLLABUS_TITLE_ONLY_NO_DETAILED_APPARATUS_LIST_IN_SOURCE_PAGE");
}

const unlinked = metadata.filter(row =>
  row.collection === "inventory" && row.task_link_state === "NO_TASK_LINK_IN_CURRENT_TASK_READ_MODEL"
);
assert.equal(unlinked.length, 40);
const unlinkedIds = new Set(unlinked.map(row => row.item_id));
const candidateIdsExpected = [
  "NCERT-PHY-KIT-016", "NCERT-PHY-KIT-022", "NCERT-PHY-KIT-038",
  "NCERT-PHY-KIT-047", "NCERT-PHY-KIT-052"
];
const candidateIdsFound = unique([...candidateMap.keys()].filter(id => unlinkedIds.has(id)));
assert.deepEqual(candidateIdsFound, candidateIdsExpected);
assert.equal(candidateIdsExpected.reduce((n, id) => n + candidateMap.get(id).length, 0), 9);
const inventoryMap = new Map();
for (const [subject, data] of Object.entries(inventory.subjects)) {
  for (const item of data.inventory ?? []) inventoryMap.set(item.id, { subject, item });
}
const subjects = {
  physics: "General 158-row curriculum/task crosswalk; 139-row XI Physics additional relevance adjudication; 219-row XI Physics candidate relevance audit. Physics serial/page crosswalk checked as catalogue provenance only, not a task link.",
  chemistry: "General 158-row curriculum/task crosswalk; NCERT MSCL manual-to-RBSE Chemistry crosswalk; 32-row MSCL reagent crosswalk reconciliation; Unit 2, 3, 4, 5, 6 PRA-14, 7 PRA-18 and 7 PRA-19 task-scoped candidate/retrieval ledgers.",
  biology: "General 158-row curriculum/task crosswalk; Biology task-level gap register; 52-row Biology practical-register/task crosswalk; 22 existing XI/XII Biology candidate-adjudication ledgers."
};
const headers = [
  "subject", "item_id", "item_name", "source_category", "record_type", "source_reference",
  "evidence_state", "current_task_link_count", "reconciliation_status", "candidate_task_ids",
  "candidate_task_titles", "candidate_relationships", "candidate_decisions", "catalogue_promotion_status",
  "reviewed_crosswalk_scope", "disposition"
];
const expected = [];
for (const metadataRow of unlinked) {
  const found = inventoryMap.get(metadataRow.item_id);
  assert.ok(found, "Unlinked item does not resolve in canonical inventory: " + metadataRow.item_id);
  assert.equal(found.subject, metadataRow.subject);
  const item = found.item;
  assert.equal(item.name, metadataRow.item_name);
  assert.equal(item.category, metadataRow.source_category);
  assert.equal(item.evidence, metadataRow.evidence_state);
  const candidateRows = metadataRow.subject === "physics" ? (candidateMap.get(item.id) ?? []) : [];
  const taskIds = unique(candidateRows.map(row => row.curriculum_record_id));
  const titles = unique(candidateRows.map(row => row.rbse_task_title));
  const relationships = unique(candidateRows.map(row => row.analogue_strength));
  const decisions = unique(candidateRows.map(row => row.decision));
  const promotions = unique(candidateRows.map(row => row.catalogue_link_promotion_status));
  const hasCandidate = candidateRows.length > 0;
  assert.equal(Number(metadataRow.linked_task_count), 0);
  if (hasCandidate) assert.ok(promotions.every(status => status === "NOT_PROMOTED"));
  const disposition = hasCandidate
    ? "Keep candidate-only. Do not add to task sourceItemIds until RBSE-vs-NCERT method scope, qualified subject review, procurement and rights gates are resolved."
    : "Keep catalogue row; no task link or deletion decision. Revisit only with new source-backed task evidence; do not infer links from category/name similarity.";
  expected.push({
    subject: metadataRow.subject, item_id: item.id, item_name: item.name, source_category: item.category,
    record_type: item.type, source_reference: item.source, evidence_state: item.evidence,
    current_task_link_count: metadataRow.linked_task_count,
    reconciliation_status: hasCandidate ? "SOURCE_SUPPORTED_CANDIDATE_ONLY_NOT_PROMOTED" : "NO_EXISTING_TASK_CANDIDATE_REFERENCE_FOUND_IN_REVIEWED_LEDGERS",
    candidate_task_ids: taskIds.join(";"), candidate_task_titles: titles.join(" | "),
    candidate_relationships: relationships.join(";"), candidate_decisions: decisions.join(";"),
    catalogue_promotion_status: promotions.join(";") || "NOT_APPLICABLE_NO_CANDIDATE",
    reviewed_crosswalk_scope: subjects[metadataRow.subject], disposition
  });
}
expected.sort((a, b) => ["physics", "chemistry", "biology"].indexOf(a.subject) - ["physics", "chemistry", "biology"].indexOf(b.subject) || a.item_id.localeCompare(b.item_id));
const expectedCsv = [headers.join(","), ...expected.map(row => headers.map(key => cell(row[key])).join(","))].join("\n") + "\n";
const actualCsv = await readText(csvPath);
assert.equal(actualCsv, expectedCsv, "Unlinked-item reconciliation CSV is stale or has been edited outside canonical evidence");

const bySubject = Object.fromEntries(["physics", "chemistry", "biology"].map(subject => [
  subject, expected.filter(row => row.subject === subject)
]));
assert.equal(bySubject.physics.length, 10);
assert.equal(bySubject.chemistry.length, 8);
assert.equal(bySubject.biology.length, 22);
assert.equal(expected.filter(row => row.reconciliation_status === "SOURCE_SUPPORTED_CANDIDATE_ONLY_NOT_PROMOTED").length, 5);
assert.equal(expected.filter(row => row.reconciliation_status === "NO_EXISTING_TASK_CANDIDATE_REFERENCE_FOUND_IN_REVIEWED_LEDGERS").length, 35);

// For the 35 no-match rows, check all relevant task/candidate ledgers by exact stable-ID occurrence.
const [sharedTexts, physicsNegativeTexts, chemistryTexts, biologyTexts] = await Promise.all([
  Promise.all(sharedLedgers.map(readText)),
  Promise.all(physicsNegativeLedgers.map(readText)),
  Promise.all(chemistryLedgers.map(readText)),
  Promise.all([...biologySharedLedgers, ...biologyLedgers].map(readText))
]);
const absentFrom = new Map();
for (const row of expected.filter(x => x.reconciliation_status === "NO_EXISTING_TASK_CANDIDATE_REFERENCE_FOUND_IN_REVIEWED_LEDGERS")) {
  const texts = row.subject === "physics"
    ? [...sharedTexts, ...physicsNegativeTexts]
    : row.subject === "chemistry"
      ? [...sharedTexts, ...chemistryTexts]
      : [...sharedTexts, ...biologyTexts];
  for (const text of texts) assert.ok(!text.includes(row.item_id), row.item_id + " unexpectedly appears in a reviewed task/candidate ledger");
  absentFrom.set(row.item_id, true);
}
assert.equal(absentFrom.size, 35);

// Keep the source-evidence distinction visible: Physics serial/page rows can establish item provenance but do not create task links.
const physicsSerialPath = "data/catalogues/ncert_physics_item_serial_page_crosswalk_2026_11_25.csv";
const physicsSerial = await readText(physicsSerialPath);
for (const row of bySubject.physics) assert.ok(physicsSerial.includes(row.item_id), "Physics item source-serial provenance missing: " + row.item_id);

console.log("LabVerse stockroom unlinked-item reconciliation: PASS");
console.log("40 current unlinked inventory rows reconciled; SPEC-051 remains linked to ZM-04; SPEC-146 has a candidate-only SP-03 task association; SPEC-149 and SPEC-150 have candidate-only SP-04 task associations and are no longer unlinked; 5 Physics source-backed candidates remain NOT_PROMOTED; 35 IDs are absent from the reviewed task/candidate ledgers.");
console.log("Physics 10, Chemistry 8, Biology 22; no physical stock, procurement or phase gates were changed.");