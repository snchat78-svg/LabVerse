import test from "node:test";
import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";

test("Plastic vials keep HDPE upload distinct from official PVC comparator", () => {
  const result = spawnSync(process.execPath, ["scripts/validate-phase4-1-plastic-vials-followup.mjs"], {
    encoding: "utf8"
  });
  assert.equal(result.status, 0, result.stdout + result.stderr);
  assert.match(result.stdout, /KIT-030 Plastic Vials follow-up: PASS/);
});
