import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

export const LEDGER_PATH = "data/curriculum/rbse_xi_physics_exp17_formula_provenance_2026_12_11.csv";
export const GAP_PATH = "data/curriculum/rbse_xi_physics_method_equipment_gap_review_2026_11_25.csv";
export const TRACE_PATH = "data/catalogues/rbse_xi_physics_traceability.csv";
export const PAGE_PATH = "data/curriculum/rbse_xi_physics_source_page_adjudication_2026_11_25.csv";
export const INVENTORY_PATH = "dashboard/data/inventory.json";

const EXPECTED_IDS = [
  "EXP17-2025-SOLID",
  "EXP17-2025-LIQUID",
  "EXP17-2018-LIQUID",
  "EXP17-2025-T2-SEMANTICS",
  "EXP17-HEAT-LOSS",
  "EXP17-CALORIMETER-CAPACITY",
  "EXP17-RBSE-BOUNDARY"
].sort();

const EXPECTED_CANDIDATES = [
  "NCERT-PHY-KIT-032",
  "NCERT-PHY-KIT-031",
  "NCERT-PHY-KIT-006",
  "NCERT-PHY-KIT-029",
  "NCERT-PHY-KIT-034",
  "NCERT-PHY-KIT-035",
  "NCERT-PHY-KIT-049",
  "NCERT-PHY-KIT-014",
  "NCERT-PHY-KIT-015"
];

export function parseCsv(source, label = "CSV") {
  const rows = [];
  let row = [];
  let value = "";
  let quoted = false;
  for (let index = 0; index < source.length; index += 1) {
    const ch = source[index];
    if (quoted) {
      if (ch === '"' && source[index + 1] === '"') {
        value += '"';
        index += 1;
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
  if (quoted) throw new Error(label + ": unterminated quoted field");
  if (value.length > 0 || row.length > 0) {
    row.push(value);
    rows.push(row);
  }
  while (rows.length && rows[rows.length - 1].every(cell => cell === "")) rows.pop();
  const headers = rows.shift();
  assert.ok(headers?.length, label + ": headers missing");
  assert.equal(new Set(headers).size, headers.length, label + ": duplicate headers");
  return rows.map((cells, index) => {
    assert.equal(cells.length, headers.length, label + ": row " + (index + 2) + " width mismatch");
    return Object.fromEntries(headers.map((header, column) => [header, cells[column]]));
  });
}

function findInventoryTask(value, targetId) {
  if (Array.isArray(value)) {
    for (const child of value) {
      const found = findInventoryTask(child, targetId);
      if (found) return found;
    }
  } else if (value && typeof value === "object") {
    if (value.id === targetId) return value;
    for (const child of Object.values(value)) {
      const found = findInventoryTask(child, targetId);
      if (found) return found;
    }
  }
  return null;
}

function splitIds(value) {
  return String(value || "").split(";").map(item => item.trim()).filter(Boolean);
}

export function validateExp17Provenance({ ledger, gaps, traceability, pageAdjudication, inventory }) {
  assert.equal(ledger.length, EXPECTED_IDS.length, "EXP-17 evidence ledger row count changed");
  const ids = ledger.map(row => row.record_id).sort();
  assert.deepEqual(ids, EXPECTED_IDS, "EXP-17 evidence rows missing, duplicated or reordered by identity");
  const rows = new Map(ledger.map(row => [row.record_id, row]));
  for (const row of ledger) {
    assert.equal(row.task_id, "RBSE-XI-PHY-EXP-17", row.record_id + ": wrong task");
    assert.ok(row.source_reference.trim(), row.record_id + ": source reference missing");
    assert.ok(row.printed_pages.trim(), row.record_id + ": printed page reference missing");
    assert.ok(row.evidence_summary.trim(), row.record_id + ": evidence summary missing");
    assert.ok(row.consistency_status.trim(), row.record_id + ": evidence status missing");
    assert.ok(row.implementation_gate.trim(), row.record_id + ": implementation gate missing");
    assert.match(row.rights_and_scope, /rights|RBSE|scope|approval/i, row.record_id + ": scope disclosure missing");
    assert.doesNotMatch(row.consistency_status + " " + row.implementation_gate, /APPROVED|PROMOTED|VERIFIED_METHOD/i,
      row.record_id + ": source audit must not convert candidate evidence into an approval");
  }

  assert.equal(rows.get("EXP17-2025-SOLID").consistency_status, "SOURCE_BRANCH_INTERNALLY_COHERENT");
  assert.match(rows.get("EXP17-2025-SOLID").implementation_gate, /PART_A_MAY_BE_IMPLEMENTED_AS_STUDENT_INPUT_ONLY/);

  const currentLiquid = rows.get("EXP17-2025-LIQUID");
  assert.equal(currentLiquid.consistency_status, "SOURCE_INTERNAL_TEMPERATURE_DELTA_CONFLICT");
  assert.match(currentLiquid.evidence_summary, /t1 to t3/i);
  assert.match(currentLiquid.evidence_summary, /t2 minus t1/i);
  assert.match(currentLiquid.implementation_gate, /^DO_NOT_IMPLEMENT_LIQUID_BRANCH/);

  const kitLiquid = rows.get("EXP17-2018-LIQUID");
  assert.equal(kitLiquid.consistency_status, "CROSS_EDITION_DISCREPANCY_REPEATS");
  assert.match(kitLiquid.evidence_summary, /t1 to t3/i);
  assert.match(kitLiquid.evidence_summary, /t2 minus t1/i);
  assert.match(kitLiquid.implementation_gate, /^DO_NOT_TREAT_OLDER_MANUAL_AS_CORRECTION/);

  assert.equal(rows.get("EXP17-2025-T2-SEMANTICS").consistency_status, "MEASUREMENT_PROVENANCE_ASSUMPTION");
  assert.equal(rows.get("EXP17-HEAT-LOSS").consistency_status, "NO_NUMERICAL_CORRECTION_SPECIFIED");
  assert.match(rows.get("EXP17-HEAT-LOSS").implementation_gate, /DO_NOT_INVENT_HEAT_LOSS_CORRECTION/);
  assert.equal(rows.get("EXP17-CALORIMETER-CAPACITY").consistency_status, "THERMAL_CAPACITY_BOUNDARY_REQUIRES_REVIEW");

  const board = rows.get("EXP17-RBSE-BOUNDARY");
  assert.equal(board.consistency_status, "RBSE_TITLE_ONLY_NO_METHOD_EQUIVALENCE");
  assert.equal(board.source_reference, PAGE_PATH);
  assert.match(board.implementation_gate, /^NO_NCERT_METHOD_OR_CANDIDATE_LINK_PROMOTION/);

  const gap = gaps.find(row => row.rbse_task_id === "RBSE-XI-PHY-EXP-17");
  assert.ok(gap, "EXP-17 task equipment-gap row missing");
  assert.deepEqual(splitIds(gap.candidate_item_ids_current_crosswalk), EXPECTED_CANDIDATES,
    "Existing EXP-17 one-to-many candidate item relationships changed");
  assert.match(gap.additional_kit_item_ids_to_consider_not_auto_link, /NCERT-PHY-KIT-025/);
  assert.match(gap.review_decision_boundary, /Do not promote existing candidates or add kit links automatically/i);

  const trace = traceability.find(row => row.rbse_task_id === "RBSE-XI-PHY-EXP-17");
  assert.ok(trace, "EXP-17 task traceability row missing");
  assert.deepEqual(splitIds(trace.candidate_ncert_source_item_ids), EXPECTED_CANDIDATES,
    "EXP-17 traceability candidate IDs changed");
  assert.equal(trace.candidate_match_status, "CANDIDATE_MATCH_NOT_EXPERT_VERIFIED");
  assert.equal(trace.implementation_status, "CALCULATOR_IMPLEMENTED; STUDENT_INPUT_ONLY; DOMAIN_REVIEW_PENDING; CI_BROWSER_TESTED");
  assert.equal(trace.expert_review_status, "NEEDS_PHYSICS_SUBJECT_EXPERT_REVIEW");

  const boardPage = pageAdjudication.find(row => row.curriculum_record_id === "RBSE-XI-PHY-EXP-17");
  assert.ok(boardPage, "RBSE EXP-17 page-adjudication row missing");
  assert.equal(boardPage.source_pdf_pages_verified, "118");
  assert.equal(boardPage.source_page_adjudication, "SOURCE_PAGE_CONFIRMED");
  assert.equal(boardPage.catalogue_item_ids_promotion_status, "NOT_PROMOTED");

  const inventoryTask = findInventoryTask(inventory, "RBSE-XI-PHY-EXP-17");
  assert.ok(inventoryTask, "Canonical EXP-17 inventory task missing");
  assert.deepEqual(inventoryTask.sourceItemIds, EXPECTED_CANDIDATES,
    "Canonical EXP-17 inventory item relationships changed");
  assert.equal(inventoryTask.status, "CALCULATOR_IMPLEMENTED; STUDENT_INPUT_ONLY; DOMAIN_REVIEW_PENDING; CI_BROWSER_TESTED");

  return true;
}

async function main() {
  const root = new URL("../", import.meta.url);
  const [ledgerText, gapsText, traceText, pageText, inventoryText] = await Promise.all([
    readFile(new URL(LEDGER_PATH, root), "utf8"),
    readFile(new URL(GAP_PATH, root), "utf8"),
    readFile(new URL(TRACE_PATH, root), "utf8"),
    readFile(new URL(PAGE_PATH, root), "utf8"),
    readFile(new URL(INVENTORY_PATH, root), "utf8")
  ]);
  validateExp17Provenance({
    ledger: parseCsv(ledgerText, LEDGER_PATH),
    gaps: parseCsv(gapsText, GAP_PATH),
    traceability: parseCsv(traceText, TRACE_PATH),
    pageAdjudication: parseCsv(pageText, PAGE_PATH),
    inventory: JSON.parse(inventoryText)
  });
  console.log("LabVerse EXP-17 source-formula provenance: PASS");
  console.log("Source rows:", EXPECTED_IDS.length);
  console.log("Liquid branch: held for authoritative formula adjudication");
  console.log("Existing candidate item IDs: 9 retained; no promotion");
  console.log("Additional candidate: NCERT-PHY-KIT-025 retained as unpromoted review-only");
}

if (import.meta.url === new URL(process.argv[1], "file:").href) {
  await main();
}
