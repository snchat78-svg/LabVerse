import test from "node:test";
import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";

test("Plastic boxes remain storage-only with the 75 mm / 80 mm source conflict preserved", () => {
  const result = spawnSync(process.execPath, ["scripts/validate-phase4-1-plastic-boxes-followup.mjs"], { encoding: "utf8" });
  assert.equal(result.status, 0, result.stdout + result.stderr);
  assert.match(result.stdout, /KIT-049 Plastic Boxes follow-up: PASS/);
});
