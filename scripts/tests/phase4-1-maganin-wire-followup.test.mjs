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

test("Phase 4.1 Maganin wire evidence validator passes", () => {
  const result = spawnSync(process.execPath, ["scripts/validate-phase4-1-maganin-wire-followup.mjs"], {
    cwd: new URL("../../", import.meta.url),
    encoding: "utf8"
  });
  assert.equal(result.status, 0, result.stderr || result.stdout);
  assert.match(result.stdout, /Phase 4\.1 Maganin wire follow-up: PASS/);
  assert.match(result.stdout, /operational task link absent/);
});

test("the supplement records candidate-only material and review gaps", async () => {
  const text = await readFile(new URL("data/catalogues/phase4_1_unlinked_item_followup_maganin_wire_2026_12_13.csv", root), "utf8");
  const [row] = parseCsv(text);
  assert.equal(row.item_id, "NCERT-PHY-KIT-079");
  assert.equal(row.decision_status, "CANDIDATE_FOR_QUALIFIED_PHYSICS_REVIEW_ONLY");
  assert.equal(row.promotion_status, "NOT_PROMOTED");
  assert.match(row.material_identity_gap, /constantan or manganin/i);
  assert.match(row.visual_review_status, /NOT_VISUALLY_VERIFIED/);
  assert.equal(row.operational_task_link_added, "FALSE");
});

test("the target task receives a candidate reference, not a promoted or operational mapping", async () => {
  const source = await readFile(new URL("data/catalogues/rbse_six_pack_task_index_traceability.csv", root), "utf8");
  const [task] = parseCsv(source).filter(row => row.rbse_task_id === "RBSE-XII-PHY-EXP-07");
  assert.ok(task.candidate_source_item_ids.split(";").includes("NCERT-PHY-KIT-079"));
  assert.match(task.expert_review_status, /NEEDS_PHYSICS_SUBJECT_EXPERT_REVIEW/);
  assert.match(task.implementation_status, /DESIGN_ONLY/);
  assert.equal(task.candidate_match_status, "CANDIDATE_MATCH_NOT_EXPERT_VERIFIED");
});
