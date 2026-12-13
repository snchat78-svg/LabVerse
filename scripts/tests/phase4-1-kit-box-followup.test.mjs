import test from "node:test";
import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";

test("KIT-002 remains a source-backed general-storage item with no practical link", () => {
  const result = spawnSync(process.execPath, ["scripts/validate-phase4-1-kit-box-followup.mjs"], {
    encoding: "utf8"
  });
  assert.equal(result.status, 0, result.stdout + result.stderr);
  assert.match(result.stdout, /KIT-002 storage-only follow-up: PASS/);
});
