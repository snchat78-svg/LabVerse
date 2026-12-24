import test from "node:test";
import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { readFile } from "node:fs/promises";
const root = new URL("../../", import.meta.url);
const read = async path => readFile(new URL(path, root), "utf8");
function parseCsv(source) {
  const lines = source.replace(/\r/g, "").trimEnd().split("\n");
  const parse = line => {
    const cells = []; let value = "", quoted = false;
    for (let i = 0; i < line.length; i += 1) {
      const ch = line[i];
      if (quoted) {
        if (ch === '"' && line[i + 1] === '"') { value += '"'; i += 1; }
        else if (ch === '"') quoted = false;
        else value += ch;
      } else if (ch === '"') quoted = true;
      else if (ch === ",") { cells.push(value); value = ""; }
      else value += ch;
    }
    cells.push(value); return cells;
  };
  const headers = parse(lines[0]);
  return lines.slice(1).filter(Boolean).map(line => {
    const values = parse(line);
    return Object.fromEntries(headers.map((header, index) => [header, values[index] ?? ""]));
  });
}
test("Phase 4.1 Biology Muslin Cloth validator passes", () => {
  const result = spawnSync(process.execPath, ["scripts/validate-phase4-1-biology-muslin-cloth-followup.mjs"], {
    cwd: new URL("../../", import.meta.url), encoding: "utf8"
  });
  assert.equal(result.status, 0, result.stderr || result.stdout);
  assert.match(result.stdout, /Biology Muslin Cloth follow-up: PASS/);
});
test("SPEC-075 is appended once after BN-03's original six candidate IDs", async () => {
  const expected = [
    "NCERT-BIO-WM-SPEC-008", "NCERT-BIO-WM-SPEC-020", "NCERT-BIO-WM-SPEC-039",
    "NCERT-BIO-WM-SPEC-045", "NCERT-BIO-WM-SPEC-053", "NCERT-BIO-WM-SPEC-061",
    "NCERT-BIO-WM-SPEC-075"
  ];
  for (const [path, field] of [
    ["data/catalogues/rbse_xi_biology_traceability.csv", "candidate_ncert_biology_source_item_ids"],
    ["data/catalogues/rbse_six_pack_task_index_traceability.csv", "candidate_source_item_ids"]
  ]) {
    const row = parseCsv(await read(path)).find(item => item.rbse_task_id === "RBSE-XI-BIO-BN-03");
    assert.ok(row);
    assert.deepEqual(row[field].split(";"), expected);
    assert.equal(row.candidate_match_status, "CANDIDATE_MATCH_NOT_EXPERT_VERIFIED");
  }
});
test("only pigment-extract filtration is supported; no RBSE method or runtime link is inferred", async () => {
  const rows = parseCsv(await read("data/catalogues/phase4_1_unlinked_item_followup_biology_muslin_cloth_2026_12_24.csv"));
  assert.equal(rows.length, 1);
  assert.equal(rows[0].relationship_type, "NCERT_PREPARATION_STEP_COMPARATOR_CANDIDATE_ONLY");
  assert.match(rows[0].supported_substep_scope, /filtering the ground leaf pigment extract through muslin cloth/i);
  assert.match(rows[0].excluded_scope, /RBSE method equivalence/i);
  assert.equal(rows[0].promotion_status, "NOT_PROMOTED");
  const inventory = JSON.parse(await read("dashboard/data/inventory.json"));
  const task = inventory.subjects.biology.tasks.find(item => item.id === "RBSE-XI-BIO-BN-03");
  assert.ok(!(task.sourceItemIds ?? []).includes("NCERT-BIO-WM-SPEC-075"));
});
test("uploaded source limitations and separate NCERT rights boundary remain explicit", async () => {
  const source = parseCsv(await read("data/catalogues/ncert_biology_with_microscope_spec_items.csv"))
    .find(item => item.source_row_id === "NCERT-BIO-WM-SPEC-075");
  assert.equal(source.source_material, "Not specified");
  assert.equal(source.source_dimensions_technical_details, "150 x 150 mm");
  assert.equal(source.detail_visual_audit_status, "NOT_VISUALLY_CHECKED_THIS_PASS");
  assert.equal(source.index_audit_source_sha256, "9df41c69800ae3e8da8cac3fae265b8a6c4a4035e4deec16325c32b225309dcb");
  const report = await read("docs/PHASE_4_1_UNLINKED_ITEM_FOLLOWUP_BIOLOGY_MUSLIN_CLOTH_2026_12_24.md");
  assert.match(report, /ALL RIGHTS RESERVED/);
  assert.match(report, /kit-only/);
  assert.match(report, /No reuse permission/);
  assert.match(report, /screenshots.*could not be retrieved/i);
});
test("stockroom, canonical crosswalk and frozen 8-Dec snapshots remain unchanged", async () => {
  const cross = parseCsv(await read("data/catalogues/rbse_biology_practical_register_task_crosswalk_2026_11_30.csv"))
    .find(row => row.canonical_task_id === "RBSE-XI-BIO-BN-03");
  assert.equal(cross.candidate_item_count, "6");
  assert.equal(cross.exact_catalogue_item_ids, "");
  const stock = parseCsv(await read("data/catalogues/stockroom_item_level_audit_2026_11_23.csv"))
    .find(row => row.record_id === "NCERT-BIO-WM-SPEC-075");
  assert.equal(stock.class_links_from_tasks, "NOT_LINKED");
  assert.equal(stock.item_page_evidence, "ITEM_PAGE_NOT_PRESENT_IN_READ_MODEL");
  const frozen = parseCsv(await read("data/catalogues/unlinked_inventory_reconciliation_2026_12_08.csv"))
    .find(row => row.item_id === "NCERT-BIO-WM-SPEC-075");
  assert.equal(frozen.catalogue_mutated, "FALSE");
  assert.equal(frozen.task_link_added, "FALSE");
});
