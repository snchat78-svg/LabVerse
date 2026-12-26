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
  return rows.filter(values => values.some(value => value.length))
    .map(values => Object.fromEntries(headers.map((header, index) => [header, values[index] ?? ""])));
}
test("SPEC-151 source-corroboration validator passes", () => {
  const result = spawnSync(process.execPath, ["scripts/validate-phase4-1-biology-bougainvillea-followup.mjs"], {
    cwd: new URL("../../", import.meta.url), encoding: "utf8"
  });
  assert.equal(result.status, 0, result.stderr || result.stdout);
  assert.match(result.stdout, /SPEC-151 Bougainvillea xylem\/phloem evidence follow-up: PASS/);
});
test("SPEC-151 remains one direct candidate; detail, exact identity, stock and approvals stay open", async () => {
  const rows = parseCsv(await read("data/catalogues/rbse_xi_biology_spotting_candidate_adjudication_2026_11_30.csv"));
  const matches = rows.filter(row => row.catalogue_candidate_item_id === "NCERT-BIO-WM-SPEC-151" && row.rbse_task_id === "RBSE-XI-BIO-SP-04");
  assert.equal(matches.length, 1);
  const decision = matches[0];
  assert.equal(decision.decision_class, "DIRECT_SOURCE_LABEL_CANDIDATE");
  assert.equal(decision.promotion_status, "NOT_PROMOTED");
  assert.equal(decision.approval_status, "NOT_APPROVED");
  assert.equal(decision.exact_catalogue_item_ids, "");
  assert.equal(decision.physical_stock_status, "NOT_ESTABLISHED");
  assert.equal(decision.detail_visual_audit_status, "NOT_VISUALLY_CHECKED_THIS_PASS");
  assert.match(decision.decision_notes, /Category F/);
  assert.match(decision.decision_notes, /Exercise 4/);
});
test("SP-04 keeps one candidate reference and byte-identical traceability mirrors", async () => {
  const [crosswalk, dashboard, primary, consolidated] = await Promise.all([
    read("data/catalogues/rbse_biology_practical_register_task_crosswalk_2026_11_30.csv"),
    read("dashboard/data/inventory.json"),
    read("data/catalogues/rbse_xi_biology_traceability.csv"),
    read("data/catalogues/rbse_xi_biology_traceability_consolidated.csv")
  ]);
  const row = parseCsv(crosswalk).find(value => value.canonical_task_id === "RBSE-XI-BIO-SP-04");
  assert.equal(row.candidate_item_count, "13");
  assert.equal(row.candidate_source_item_ids.split(";").filter(value => value === "NCERT-BIO-WM-SPEC-151").length, 1);
  const task = JSON.parse(dashboard).subjects.biology.tasks.find(value => value.id === "RBSE-XI-BIO-SP-04");
  assert.equal(task.sourceItemIds.length, 13);
  assert.equal(task.sourceItemIds.filter(value => value === "NCERT-BIO-WM-SPEC-151").length, 1);
  assert.equal(primary, consolidated);
});
test("Queue126 evidence report leaves uploaded detail page 173 open", async () => {
  const report = await read("docs/PHASE_4_1_UNLINKED_ITEM_FOLLOWUP_BIOLOGY_BOUGAINVILLEA_2026_12_26.md");
  assert.match(report, /detail PDF page \*\*173 remains/);
  assert.match(report, /do not start Queue127/i);
});
