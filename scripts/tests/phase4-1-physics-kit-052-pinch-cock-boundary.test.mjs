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
  for (const record of records) assert.equal(record.length, headers.length, "CSV row width must match headers");
  return records.filter(record => record.some(cell => cell.length)).map(record =>
    Object.fromEntries(headers.map((header, index) => [header, record[index] ?? ""]))
  );
}

test("KIT-052 source ledger reconciles the clip/cock functional role without claiming identity", async () => {
  const [evidenceText, candidatesText, imageReviewText] = await Promise.all([
    read("data/catalogues/phase4_1_physics_kit_052_pinch_cock_boundary_2026_12_19.csv"),
    read("data/curriculum/rbse_xi_physics_additional_item_relevance_adjudication_2026_11_26.csv"),
    read("data/catalogues/ncert_physics_item_image_variant_review_2026_11_26.csv")
  ]);
  const evidence = parseCsv(evidenceText);
  const candidates = parseCsv(candidatesText).filter(row => row.candidate_item_id === "NCERT-PHY-KIT-052");
  const imageReview = parseCsv(imageReviewText).find(row => row.catalogue_record_id === "NCERT-PHY-KIT-052");

  assert.equal(evidence.length, 1, "KIT-052 evidence must be one item-level review row");
  assert.equal(candidates.length, 1, "The existing task-candidate relationship must remain unique");
  const row = evidence[0];
  assert.equal(row.item_id, "NCERT-PHY-KIT-052");
  assert.equal(row.source_item_printed_page, "xviii");
  assert.match(row.item_identity_evidence, /spring-operated metal clip/i);
  assert.match(row.item_identity_evidence, /circular finger ring/i);
  assert.match(row.method_2018, /Experiment 14/);
  assert.match(row.method_2018_operating_evidence, /steps 6, 8 and 9/i);
  assert.match(row.method_2018_operating_evidence, /step 12/i);
  assert.match(row.method_2025_26, /Experiment 16/);
  assert.equal(row.method_2025_26_printed_page, "printed p.115");
  assert.match(row.method_2025_26_role, /provided with the rubber tube/i);
  assert.match(row.method_2025_26_operating_evidence, /steps 6, 8 and 9/i);
  assert.match(row.method_2025_26_operating_evidence, /step 12/i);
  assert.equal(row.rbse_task_id, "RBSE-XI-PHY-EXP-16");
  assert.match(row.rbse_method_status, /TITLE_ONLY/);
  assert.equal(row.analogue_strength, "PARTIAL_ANALOGUE");
  assert.match(row.functional_match, /FUNCTIONAL_ROLE_MATCH/);
  assert.match(row.construction_equivalence_status, /NOT_ESTABLISHED_BY_TEXT/);

  const candidate = candidates[0];
  assert.equal(candidate.analogue_strength, "PARTIAL_ANALOGUE");
  assert.equal(candidate.adjudication_class, "POSSIBLE_SUPPORTING_ITEM_TERMINOLOGY_NOT_IDENTICAL");
  assert.equal(candidate.decision, "SOURCE_SUPPORTED_CANDIDATE_FOR_EXPERT_REVIEW_ONLY");
  assert.equal(candidate.catalogue_link_promotion_status, "NOT_PROMOTED");
  assert.match(candidate.reviewer_notes, /exact mechanical design.*not established/i);

  assert.equal(imageReview?.visual_review_status, "NOT_VISUALLY_CHECKED_THIS_PASS");
  assert.equal(imageReview?.official_pdf_description_evidence_status, "OFFICIAL_PDF_TEXT_LAYER_EXTRACTION");
});

test("KIT-052 remains physically unverified and has no operational EXP-16 link", async () => {
  const [evidenceText, stockroomText, taskTraceabilityText, inventoryText] = await Promise.all([
    read("data/catalogues/phase4_1_physics_kit_052_pinch_cock_boundary_2026_12_19.csv"),
    read("data/catalogues/stockroom_unlinked_item_reconciliation_2026_12_08.csv"),
    read("data/catalogues/rbse_xi_physics_traceability.csv"),
    read("dashboard/data/inventory.json")
  ]);
  const evidence = parseCsv(evidenceText);
  const stockroom = parseCsv(stockroomText).find(row => row.item_id === "NCERT-PHY-KIT-052");
  const item = JSON.parse(inventoryText).subjects.physics.inventory.find(row => row.id === "NCERT-PHY-KIT-052");
  const taskLine = taskTraceabilityText.split(/\r?\n/).find(line => line.startsWith('"RBSE-XI-PHY-EXP-16",'));

  assert.equal(evidence.length, 1);
  assert.equal(evidence[0].current_task_link_count, "0");
  assert.equal(evidence[0].promotion_status, "NOT_PROMOTED");
  assert.equal(evidence[0].physical_variant_status.startsWith("NOT_VERIFIED"), true);
  assert.equal(evidence[0].physical_stock_status, "NOT_VERIFIED");
  assert.equal(evidence[0].procurement_status, "NOT_AUTHENTICATED");
  assert.match(evidence[0].rights_status, /ALL RIGHTS RESERVED/);
  assert.match(evidence[0].qualified_review_status, /NO_EXECUTION_APPROVAL/);
  assert.equal(stockroom?.current_task_link_count, "0");
  assert.equal(stockroom?.reconciliation_status, "SOURCE_SUPPORTED_CANDIDATE_ONLY_NOT_PROMOTED");
  assert.equal(stockroom?.catalogue_promotion_status, "NOT_PROMOTED");
  assert.ok(taskLine, "Canonical EXP-16 traceability row must exist");
  assert.equal(taskLine.includes("NCERT-PHY-KIT-052"), false, "Candidate-only KIT-052 must not enter operational task item IDs");
  assert.equal(item?.name, "Pinch clip");
  assert.equal(item?.procurement, "NOT_ESTABLISHED_BY_ITEM_SCHEDULE");
});
