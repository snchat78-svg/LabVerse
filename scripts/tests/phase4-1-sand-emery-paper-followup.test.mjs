import test from "node:test";
import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { readFile } from "node:fs/promises";

const root = new URL("../../", import.meta.url);
const parseCsv = (source) => {
  const rows = []; let row = [], value = "", quoted = false;
  for (let i = 0; i < source.length; i += 1) {
    const ch = source[i];
    if (quoted) {
      if (ch === '"' && source[i + 1] === '"') { value += '"'; i += 1; }
      else if (ch === '"') quoted = false;
      else value += ch;
    } else if (ch === '"') quoted = true;
    else if (ch === ",") { row.push(value); value = ""; }
    else if (ch === "\n") { row.push(value.replace(/\r$/, "")); rows.push(row); row = []; value = ""; }
    else if (ch !== "\r") value += ch;
  }
  if (value.length || row.length) { row.push(value); rows.push(row); }
  const headers = rows.shift();
  return rows.filter(r => r.some(v => v.length)).map(r => Object.fromEntries(headers.map((h, i) => [h, r[i] ?? ""])));
};

test("Phase 4.1 sand and emery paper evidence validator passes", () => {
  const result = spawnSync(process.execPath, ["scripts/validate-phase4-1-sand-emery-paper-followup.mjs"], {
    cwd: new URL("../../", import.meta.url),
    encoding: "utf8"
  });
  assert.equal(result.status, 0, result.stderr || result.stdout);
  assert.match(result.stdout, /Sand and emery paper follow-up: PASS/);
  assert.match(result.stdout, /EXP-05 remains excluded/);
});

test("item 94 follow-up is candidate-only and preserves physical/visual gaps", async () => {
  const text = await readFile(new URL("data/catalogues/phase4_1_unlinked_item_followup_sand_emery_paper_2026_12_13.csv", root), "utf8");
  const [row] = parseCsv(text);
  assert.equal(row.item_id, "NCERT-PHY-KIT-094");
  assert.equal(row.decision_status, "CANDIDATE_FOR_QUALIFIED_PHYSICS_REVIEW_ONLY");
  assert.equal(row.promotion_status, "NOT_PROMOTED");
  assert.match(row.material_identity_gap, /grit\/grade/i);
  assert.match(row.visual_review_status, /NOT_VISUALLY_VERIFIED/);
  assert.equal(row.operational_task_link_added, "FALSE");
});

test("six matching Class XII task candidates are present while EXP-05 remains excluded", async () => {
  const source = await readFile(new URL("data/catalogues/rbse_six_pack_task_index_traceability.csv", root), "utf8");
  const rows = parseCsv(source);
  const targets = rows.filter(row => /^RBSE-XII-PHY-EXP-(01|02|03|04|06|07)$/.test(row.rbse_task_id));
  assert.equal(targets.length, 6);
  for (const task of targets) assert.ok(task.candidate_source_item_ids.split(";").includes("NCERT-PHY-KIT-094"), task.rbse_task_id);
  const exp05 = rows.find(row => row.rbse_task_id === "RBSE-XII-PHY-EXP-05");
  assert.ok(exp05);
  assert.ok(!exp05.candidate_source_item_ids.split(";").includes("NCERT-PHY-KIT-094"));
});
