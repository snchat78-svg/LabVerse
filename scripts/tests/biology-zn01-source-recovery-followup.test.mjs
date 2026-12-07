import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { LEDGER_PATH, parseCsv, validateRows } from "../validate-biology-zn01-source-recovery-followup.mjs";

async function readLedger() {
  return parseCsv(await readFile(LEDGER_PATH, "utf8"), LEDGER_PATH);
}
const cloneRows = (rows) => rows.map((row) => ({ ...row }));

test("CSV parser handles CRLF, quoted commas, escaped quotes and embedded newlines", () => {
  const rows = parseCsv('id,note\r\n1,"comma, then ""quoted"" text\r\nand another line"\r\n', "fixture.csv");
  assert.equal(rows.length, 1);
  assert.equal(rows[0].id, "1");
  assert.equal(rows[0].note, 'comma, then "quoted" text\r\nand another line');
});

test("CSV parser rejects duplicate headers", () => {
  assert.throws(() => parseCsv("id,id\n1,2\n", "duplicate.csv"), /duplicate CSV headers/i);
});

test("CSV parser rejects uneven row widths", () => {
  assert.throws(() => parseCsv("id,name\n1\n", "short-row.csv"), /expected 2/i);
});

test("CSV parser rejects unterminated quoted fields", () => {
  assert.throws(() => parseCsv('id,note\n1,"never closed', "unterminated.csv"), /unterminated quoted/i);
});

test("checked-in ZN-01 ledger passes the seven-route evidence contract", async () => {
  const rows = await readLedger();
  assert.equal(rows.length, 7);
  assert.deepEqual(validateRows(rows), []);
});

test("validator rejects an unauthenticated upload reported as acquired official bytes", async () => {
  const rows = cloneRows(await readLedger());
  rows.find((r) => r.route === "NCERT_OFFICIAL_DIRECT_PDF").observed_byte_count = "59620970";
  assert.ok(validateRows(rows).some((e) => /must not claim observed PDF bytes/i.test(e)));
});

test("validator rejects merging two historical SHA-256 fingerprints", async () => {
  const rows = cloneRows(await readLedger());
  const row = rows.find((r) => r.route === "GITHUB_SOURCE_FINGERPRINTS");
  row.evidence_boundary = row.evidence_boundary.replace(
    "9df41c69800ae3e8da8cac3fae265b8a6c4a4035e4deec16325c32b225309dcb",
    "c88112e9013d37028091214dc5473eb81af6bf6cc54e71b266aee779826517d2",
  );
  assert.ok(validateRows(rows).some((e) => /SHA-256|byte identity/i.test(e)));
});

test("validator rejects promoting index labels to inspected detail pages", async () => {
  const rows = cloneRows(await readLedger());
  rows.find((r) => r.route === "PENDING_DETAIL_PAGE_QUEUE").outcome = "BOTH_DETAIL_PAGES_INSPECTED";
  assert.ok(validateRows(rows).some((e) => /must remain uninspected/i.test(e)));
});

test("validator recalculates the recorded size mismatch", async () => {
  const rows = cloneRows(await readLedger());
  rows.find((r) => r.route === "OFFICIAL_METADATA_SIZE_COMPARISON").observed_byte_count = "59620969";
  assert.ok(validateRows(rows).some((e) => /metadata difference|metadata mismatch/i.test(e)));
});

test("validator rejects changing the registered source family", async () => {
  const rows = cloneRows(await readLedger());
  rows[0].source_id = "BIO-KIT-WITHOUT-MICROSCOPE";
  assert.ok(validateRows(rows).some((e) => /registered source\/task ID changed/i.test(e)));
});
