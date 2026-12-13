import test from "node:test";
import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";

test("Thread item is only a historical dialysis analogue and is not promoted to a current RBSE task", () => {
  const result = spawnSync(process.execPath, ["scripts/validate-phase4-1-thread-followup.mjs"], { encoding: "utf8" });
  assert.equal(result.status, 0, result.stdout + result.stderr);
  assert.match(result.stdout, /KIT-044 Thread follow-up: PASS/);
});
