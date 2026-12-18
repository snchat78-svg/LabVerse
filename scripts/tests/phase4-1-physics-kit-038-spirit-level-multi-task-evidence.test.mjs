import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const root = new URL("../../", import.meta.url);
const read = path => readFile(new URL(path, root), "utf8");
function parseCsv(source) {
  const records = [];
  let row = [], value = "", quoted = false;
  for (let i = 0; i < source.length; i += 1) {
    const ch = source[i];
    if (quoted) {
      if (ch === '"' && source[i + 1] === '"') { value += '"'; i += 1; }
      else if (ch === '"') quoted = false;
      else value += ch;
    } else if (ch === '"') quoted = true;
    else if (ch === ",") { row.push(value); value = ""; }
    else if (ch === "\n") { row.push(value.replace(/\r$/, "")); records.push(row); row = []; value = ""; }
    else if (ch !== "\r") value += ch;
  }
  if (quoted) throw new Error("unterminated CSV");
  if (value.length || row.length) { row.push(value); records.push(row); }
  const headers = records.shift();
  assert.ok(headers?.length, "CSV headers are required");
  assert.equal(new Set(headers).size, headers.length, "CSV headers must be unique");
  return records.filter(record => record.some(cell => cell.length)).map(record =>
    Object.fromEntries(headers.map((header, index) => [header, record[index] ?? ""]))
  );
}

test("KIT-038 retains the five existing candidate-task relationships and is not promoted", async () => {
  const [evidenceText, candidateText, stockroomText, inventoryText] = await Promise.all([
    read("data/catalogues/phase4_1_physics_kit_038_spirit_level_multi_task_evidence_2026_12_18.csv"),
    read("data/curriculum/rbse_xi_physics_additional_item_relevance_adjudication_2026_11_26.csv"),
    read("data/catalogues/stockroom_unlinked_item_reconciliation_2026_12_08.csv"),
    read("dashboard/data/inventory.json")
  ]);
  const evidence = parseCsv(evidenceText);
  const candidates = parseCsv(candidateText).filter(row => row.candidate_item_id === "NCERT-PHY-KIT-038");
  const stockroom = parseCsv(stockroomText).find(row => row.item_id === "NCERT-PHY-KIT-038");
  const inventory = JSON.parse(inventoryText);
  const expected = [
    "RBSE-XI-PHY-ACT-A02", "RBSE-XI-PHY-ACT-A04", "RBSE-XI-PHY-ACT-A06",
    "RBSE-XI-PHY-EXP-07", "RBSE-XI-PHY-EXP-08"
  ];

  assert.equal(evidence.length, 5);
  assert.equal(candidates.length, 5);
  assert.deepEqual(evidence.map(row => row.rbse_task_id).sort(), expected);
  assert.deepEqual(candidates.map(row => row.curriculum_record_id).sort(), expected);
  assert.equal(new Set(evidence.map(row => row.rbse_task_id)).size, 5);
  for (const candidate of candidates) {
    assert.equal(candidate.analogue_strength, "DIRECT_ANALOGUE");
    assert.equal(candidate.adjudication_class, "EXPLICIT_NCERT_METHOD_COMPONENT_NOT_RBSE_PROVEN");
    assert.equal(candidate.catalogue_link_promotion_status, "NOT_PROMOTED");
    const expectedDecisionByTask = {
      "RBSE-XI-PHY-EXP-07": "SOURCE_SUPPORTED_CANDIDATE_FOR_EXPERT_REVIEW_ONLY",
      "RBSE-XI-PHY-EXP-08": "SOURCE_SUPPORTED_CANDIDATE_FOR_EXPERT_REVIEW_ONLY",
      "RBSE-XI-PHY-ACT-A02": "SOURCE_SUPPORTED_CANDIDATE_FOR_EXPERT_REVIEW_ONLY",
      "RBSE-XI-PHY-ACT-A04": "SOURCE_SUPPORTED_NCERT_ANALOGUE_CANDIDATE_ONLY",
      "RBSE-XI-PHY-ACT-A06": "SOURCE_SUPPORTED_NCERT_ANALOGUE_CANDIDATE_ONLY"
    };
    assert.equal(candidate.decision, expectedDecisionByTask[candidate.curriculum_record_id]);
    assert.equal(candidate.rbse_method_scope_status, "RBSE_SYLLABUS_TITLE_ONLY_NO_DETAILED_APPARATUS_LIST_IN_SOURCE_PAGE");
  }
  for (const row of evidence) {
    assert.equal(row.item_id, "NCERT-PHY-KIT-038");
    assert.equal(row.promotion_status, "NOT_PROMOTED");
    assert.equal(row.current_task_link_count, "0");
    assert.equal(row.physical_stock_status, "NOT_VERIFIED");
    assert.equal(row.procurement_status, "NOT_AUTHENTICATED");
    assert.ok(row.relationship_boundary.includes("no RBSE-specific method equivalence"));
  }
  assert.ok(evidence.find(row => row.rbse_task_id === "RBSE-XI-PHY-EXP-07").procedure_role.includes("Procedure step 3"));
  assert.ok(evidence.find(row => row.rbse_task_id === "RBSE-XI-PHY-EXP-08").procedure_role.includes("Precaution 1"));
  const activity2 = evidence.find(row => row.rbse_task_id === "RBSE-XI-PHY-ACT-A02");
  assert.ok(activity2.procedure_role.includes("2018 kit-manual procedure"));
  assert.ok(activity2.procedure_role.includes("2025–26 NCERT Physics manual"));
  assert.ok(activity2.source_references.includes("kelm108.pdf"));
  assert.ok(evidence.find(row => row.rbse_task_id === "RBSE-XI-PHY-ACT-A04").procedure_role.includes("Procedure step 2"));
  assert.ok(evidence.find(row => row.rbse_task_id === "RBSE-XI-PHY-ACT-A06").procedure_role.includes("Procedure step 1"));
  assert.equal(stockroom.current_task_link_count, "0");
  assert.equal(stockroom.reconciliation_status, "SOURCE_SUPPORTED_CANDIDATE_ONLY_NOT_PROMOTED");
  assert.equal(stockroom.catalogue_promotion_status, "NOT_PROMOTED");
  const item = inventory.subjects.physics.inventory.find(row => row.id === "NCERT-PHY-KIT-038");
  assert.ok(item, "KIT-038 must remain in canonical inventory");
  assert.equal(item.name, "Spirit level");
});

test("KIT-038 evidence does not claim image verification, stock, rights, or scientific approval", async () => {
  const rows = parseCsv(await read("data/catalogues/phase4_1_physics_kit_038_spirit_level_multi_task_evidence_2026_12_18.csv"));
  for (const row of rows) {
    assert.ok(row.visual_verification_status.includes("NO_PHYSICAL_ITEM_IMAGE"));
    assert.ok(row.rights_status.includes("no reproduction/adaptation permission claimed"));
    assert.equal(row.qualified_review_status, "NEEDS_QUALIFIED_PHYSICS_REVIEW; NO_EXECUTION_APPROVAL");
    assert.equal(row.physical_stock_status, "NOT_VERIFIED");
    assert.equal(row.promotion_status, "NOT_PROMOTED");
  }
});
