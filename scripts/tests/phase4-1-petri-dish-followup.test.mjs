import test from "node:test";
import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";

test("Petri Dish upload and official comparator remain distinct; no RBSE link is inferred", () => {
  const result = spawnSync(process.execPath, ["scripts/validate-phase4-1-petri-dish-followup.mjs"], {
    encoding: "utf8"
  });
  assert.equal(result.status, 0, result.stdout + result.stderr);
  assert.match(result.stdout, /KIT-019 Petri Dish follow-up: PASS/);
});
