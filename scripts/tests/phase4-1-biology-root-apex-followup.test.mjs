import test from "node:test";
import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { readFile } from "node:fs/promises";

const root = new URL("../../", import.meta.url);
const read = async path => readFile(new URL(path, root), "utf8");
function parseCsv(source) {
  const rows = [];
  let row = [], value = "", quoted = false;
  for (let i = 0; i < source.length; i += 1) {
    const char = source[i];
    if (quoted) {
      if (char === '"' && source[i + 1] === '"') { value += '"'; i += 1; }
      else if (char === '"') quoted = false;
      else value += char;
    } else if (char === '"') quoted = true;
    else if (char === ",") { row.push(value); value = ""; }
    else if (char === "\n") { row.push(value.replace(/\r$/, "")); rows.push(row); row = []; value = ""; }
    else if (char !== "\r") value += char;
  }
  if (quoted) throw new Error("unterminated CSV");
  if (value.length || row.length) { row.push(value); rows.push(row); }
  const headers = rows.shift();
  return rows.filter(values => values.some(cell => cell.length))
    .map(values => Object.fromEntries(headers.map((header, index) => [header, values[index] ?? ""])));
}

test("SPEC-150 root-apex follow-up validator passes", () => {
  const result = spawnSync(process.execPath, ["scripts/validate-phase4-1-biology-root-apex-followup.mjs"], {
    cwd: new URL("../../", import.meta.url), encoding: "utf8"
  });
  assert.equal(result.status, 0, result.stderr || result.stdout);
  assert.match(result.stdout, /SPEC-150 root-apex meristem role audit: PASS/);
});

test("SPEC-150 is candidate-only and all detail, identity and approval gates remain open", async () => {
  const rows = parseCsv(await read("data/catalogues/rbse_xi_biology_spotting_candidate_adjudication_2026_11_30.csv"));
  const matches = rows.filter(row => row.catalogue_candidate_item_id === "NCERT-BIO-WM-SPEC-150");
  assert.equal(matches.length, 1);
  const decision = matches[0];
  assert.equal(decision.rbse_task_id, "RBSE-XI-BIO-SP-04");
  assert.equal(decision.decision_class, "POSSIBLE_ROLE_OR_VARIANT");
  assert.equal(decision.promotion_status, "NOT_PROMOTED");
  assert.equal(decision.approval_status, "NOT_APPROVED");
  assert.equal(decision.exact_catalogue_item_ids, "");
  assert.equal(decision.physical_stock_status, "NOT_ESTABLISHED");
  assert.equal(decision.detail_visual_audit_status, "NOT_VISUALLY_CHECKED_THIS_PASS");
  assert.equal(decision.source_material, "NOT_VERIFIED");
  assert.equal(decision.source_technical_details, "NOT_VERIFIED");
  assert.match(decision.decision_notes, /root apex/i);
  assert.match(decision.decision_notes, /not an onion-root-tip\/grasshopper mitosis-stage slide/i);
  assert.match(decision.decision_notes, /not an apical-bud-removal setup/i);
});

test("SP-04 canonical and legacy reference views retain exact counts and order", async () => {
  const [cross, gaps, primary, mirror, six, inventoryText] = await Promise.all([
    read("data/catalogues/rbse_biology_practical_register_task_crosswalk_2026_11_30.csv"),
    read("data/catalogues/biology_task_level_gap_register.csv"),
    read("data/catalogues/rbse_xi_biology_traceability.csv"),
    read("data/catalogues/rbse_xi_biology_traceability_consolidated.csv"),
    read("data/catalogues/rbse_six_pack_task_index_traceability.csv"),
    read("dashboard/data/inventory.json")
  ]);
  assert.equal(primary, mirror, "primary and consolidated traceability must remain byte-identical");
  const crossRow = parseCsv(cross).find(row => row.canonical_task_id === "RBSE-XI-BIO-SP-04");
  const gap = parseCsv(gaps).find(row => row.rbse_task_id === "RBSE-XI-BIO-SP-04");
  assert.equal(crossRow.candidate_item_count, "13");
  assert.equal(gap.candidate_reference_count, "13");
  assert.equal(crossRow.candidate_source_item_ids.split(";").at(-1), "NCERT-BIO-WM-SPEC-150");
  assert.equal(gap.candidate_source_item_ids.split(";").at(-1), "NCERT-BIO-WM-SPEC-150");
  const inv = JSON.parse(inventoryText);
  const task = inv.subjects.biology.tasks.find(row => row.id === "RBSE-XI-BIO-SP-04");
  assert.equal(task.sourceItemIds.length, 13);
  assert.equal(task.sourceItemIds.filter(id => id === "NCERT-BIO-WM-SPEC-150").length, 1);
  assert.deepEqual(task.candidateAdjudicationCounts, {
    directSourceLabelCandidates: 5, possibleRoleOrVariantCandidates: 8,
    noVerifiedCatalogueEquivalentCandidates: 0, requirementGapRecords: 2
  });
  for (const raw of [primary, six]) {
    const row = parseCsv(raw).find(value => value.rbse_task_id === "RBSE-XI-BIO-SP-04");
    const ids = (row.candidate_ncert_biology_source_item_ids ?? row.candidate_source_item_ids).split(";");
    assert.equal(ids.length, 14);
    assert.ok(ids.indexOf("NCERT-BIO-WM-SPEC-077") < ids.indexOf("NCERT-BIO-WM-SPEC-149"));
    assert.ok(ids.indexOf("NCERT-BIO-WM-SPEC-149") < ids.indexOf("NCERT-BIO-WM-SPEC-150"));
  }
});

test("SPEC-150 queue ledger records candidate-only status, not stock or operational approval", async () => {
  const rows = parseCsv(await read("data/catalogues/phase4_1_unlinked_item_followup_biology_root_apex_2026_12_26.csv"));
  assert.equal(rows.length, 1);
  const row = rows[0];
  assert.equal(row.item_id, "NCERT-BIO-WM-SPEC-150");
  assert.equal(row.queue_order, "125");
  assert.equal(row.relationship_type, "POSSIBLE_ROLE_OR_VARIANT");
  assert.equal(row.existing_canonical_reference_count, "12");
  assert.equal(row.existing_legacy_traceability_reference_count, "13");
  assert.equal(row.promotion_status, "NOT_PROMOTED");
  assert.equal(row.operational_task_link_changed, "FALSE");
  assert.equal(row.physical_stock_or_procurement_changed, "FALSE");
  assert.equal(row.source_detail_page_status, "NOT_VISUALLY_CHECKED_THIS_PASS");
  assert.equal(row.safety_review_status, "NEEDS_BIOLOGY_AND_LAB_SAFETY_REVIEW");
});

test("SPEC-150 audit report documents the detail-page boundary and exact next queue item", async () => {
  const report = await read("docs/PHASE_4_1_UNLINKED_ITEM_FOLLOWUP_BIOLOGY_ROOT_APEX_2026_12_26.md");
  assert.match(report, /detail page \*\*172 remains/);
  assert.match(report, /queue order \*\*126\*\*/);
  assert.match(report, /SPEC-151/);
  assert.match(report, /NOT_PROMOTED/);
  assert.match(report, /physical school stock are not established/);
});
