import test from "node:test";
import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";

test("Micro test-tube brush official comparator does not create an RBSE task link", () => {
  const result = spawnSync(process.execPath, ["scripts/validate-phase4-1-micro-test-tube-brush-followup.mjs"], { encoding: "utf8" });
  assert.equal(result.status, 0, result.stdout + result.stderr);
  assert.match(result.stdout, /micro test-tube brush follow-up: PASS/);
});
