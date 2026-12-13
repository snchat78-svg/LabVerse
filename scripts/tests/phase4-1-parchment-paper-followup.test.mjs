import test from "node:test";
import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";

test("Parchment paper records dialysis use without promoting a historical-only match", () => {
  const result = spawnSync(process.execPath, ["scripts/validate-phase4-1-parchment-paper-followup.mjs"], {
    encoding: "utf8"
  });
  assert.equal(result.status, 0, result.stdout + result.stderr);
  assert.match(result.stdout, /KIT-041 Parchment Paper follow-up: PASS/);
});
