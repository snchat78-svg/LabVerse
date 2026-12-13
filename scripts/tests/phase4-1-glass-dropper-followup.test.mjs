import test from "node:test";
import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";

test("KIT-105 NCERT method evidence is not misrepresented as an RBSE task link", () => {
  const result = spawnSync(process.execPath, ["scripts/validate-phase4-1-glass-dropper-followup.mjs"], { encoding: "utf8" });
  assert.equal(result.status, 0, result.stdout + result.stderr);
  assert.match(result.stdout, /KIT-105 NCERT-only method evidence: PASS/);
});
