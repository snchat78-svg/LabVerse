import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { LEDGER_PATH, EXPECTED_HEADERS, validateRows } from "../validate-biology-zn01-source-recovery-recheck.mjs";
import { parseCsv } from "../validate-biology-zn01-source-recovery-followup.mjs";

async function readLedger() {
  return parseCsv(await readFile(LEDGER_PATH, "utf8"), LEDGER_PATH);
}
const cloneRows = (rows) => rows.map((row) => ({ ...row }));

test("2026-12-21 recheck ledger has the exact 11-column schema and fourteen ordered records", async () => {
  const rows = await readLedger();
  assert.equal(Object.keys(rows[0]).join("|"), EXPECTED_HEADERS.join("|"));
  assert.equal(rows.length, 14);
  assert.deepEqual(validateRows(rows), []);
});

test("validator rejects duplicate route IDs", async () => {
  const rows = cloneRows(await readLedger());
  rows[1].route_check_id = rows[0].route_check_id;
  assert.ok(validateRows(rows).some((error) => /must be unique/i.test(error)));
});

test("validator rejects changing the audit date or record order", async () => {
  const rows = cloneRows(await readLedger());
  rows[0].checked_at = "2026-12-05";
  assert.ok(validateRows(rows).some((error) => /audit date changed/i.test(error)));
  const reordered = cloneRows(await readLedger());
  [reordered[0], reordered[1]] = [reordered[1], reordered[0]];
  assert.ok(validateRows(reordered).some((error) => /route order\/ID changed/i.test(error)));
});

test("validator requires distinct official URL attempts including the www alias", async () => {
  const rows = cloneRows(await readLedger());
  assert.deepEqual(validateRows(rows), []);
  rows[1].reference = rows[1].reference.replace("https://www.ncert.nic.in/", "https://ncert.nic.in/");
  assert.ok(validateRows(rows).some((error) => /three checked URL forms/i.test(error)));
});

test("validator rejects an official PDF falsely marked as acquired", async () => {
  const rows = cloneRows(await readLedger());
  rows[1].observed_byte_count = "59620970";
  assert.ok(validateRows(rows).some((error) => /must not claim observed bytes/i.test(error)));
});

test("validator preserves both unequal historical hashes", async () => {
  const rows = cloneRows(await readLedger());
  rows[5].evidence_boundary = rows[5].evidence_boundary.replace(
    "9df41c69800ae3e8da8cac3fae265b8a6c4a4035e4deec16325c32b225309dcb",
    "c88112e9013d37028091214dc5473eb81af6bf6cc54e71b266aee779826517d2",
  );
  assert.ok(validateRows(rows).some((error) => /SHA-256 values\/order changed/i.test(error)));
});

test("validator rejects claiming either pending detail page is inspected", async () => {
  const rows = cloneRows(await readLedger());
  rows[6].outcome = "BOTH_DETAIL_PAGES_INSPECTED";
  assert.ok(validateRows(rows).some((error) => /must not be promoted to inspected/i.test(error)));
});

test("validator rejects widening an empty Library result beyond its eight-file scope", async () => {
  const rows = cloneRows(await readLedger());
  rows[2].observed_file_count = "9";
  assert.ok(validateRows(rows).some((error) => /Library PDF count changed/i.test(error)));
});

test("validator rejects source substitution and a broken no-repeat-upload boundary", async () => {
  const rows = cloneRows(await readLedger());
  rows[2].next_action = "Ask the user to upload a different Biology document.";
  assert.ok(validateRows(rows).some((error) => /no-substitution\/no-repeat-upload boundary/i.test(error)));
  const changed = cloneRows(await readLedger());
  changed[0].source_id = "BIO-KIT-WITHOUT-MICROSCOPE";
  assert.ok(validateRows(changed).some((error) => /registered source\/task ID changed/i.test(error)));
});

test("validator records the official index link target without claiming PDF acquisition", async () => {
  const rows = cloneRows(await readLedger());
  const linkClick = rows[7];
  assert.equal(linkClick.route, "NCERT_OFFICIAL_INDEX_LINK_CLICK_RETRY");
  assert.equal(linkClick.observed_file_count, "0");
  assert.ok(validateRows(rows).length === 0);
  linkClick.observed_byte_count = "59620970";
  assert.ok(validateRows(rows).some((error) => /must not claim acquired PDF bytes/i.test(error)));
});

test("validator keeps the related NCERT Biology kit manual separate from the registered specification", async () => {
  const rows = cloneRows(await readLedger());
  const relatedManual = rows[8];
  assert.equal(relatedManual.route, "NCERT_OFFICIAL_KIT_MANUALS_INDEX_REVIEW");
  assert.equal(relatedManual.observed_file_count, "0");
  assert.ok(validateRows(rows).length === 0);
  relatedManual.outcome = "REGISTERED_SPECIFICATION_ACQUIRED";
  assert.ok(validateRows(rows).some((error) => /related manual must not be substituted/i.test(error)));
  const acquired = cloneRows(await readLedger());
  acquired[8].observed_byte_count = "59620970";
  assert.ok(validateRows(acquired).some((error) => /must not claim any acquired PDF bytes/i.test(error)));
});

test("validator records the exact official download-client failure without claiming source absence", async () => {
  const rows = cloneRows(await readLedger());
  const download = rows[9];
  assert.equal(download.route, "NCERT_OFFICIAL_DOWNLOAD_CLIENT_RETRY");
  assert.equal(download.reference, "https://www.ncert.nic.in/division/dek/pdf/SSBK_with_Microscope.pdf");
  assert.equal(download.outcome, "NCERT_OFFICIAL_DOWNLOAD_CLIENT_FAILED_NO_BYTES");
  assert.equal(download.observed_file_count, "0");
  assert.deepEqual(validateRows(rows), []);
  download.observed_byte_count = "59620970";
  assert.ok(validateRows(rows).some((error) => /must not claim downloaded PDF bytes/i.test(error)));
  const absent = cloneRows(await readLedger());
  absent[9].outcome = "REGISTERED_SOURCE_DOES_NOT_EXIST";
  assert.ok(validateRows(absent).some((error) => /must not claim that the source does not exist/i.test(error)));
  const retry = cloneRows(await readLedger());
  retry[9].next_action = "Retry the identical download-client attempt immediately.";
  assert.ok(validateRows(retry).some((error) => /avoid a pointless retry/i.test(error)));
});

test("2026-12-08 official Biology kit manual is retained as supplementary, not the registered specification", async () => {
  const rows = cloneRows(await readLedger());
  const manual = rows[10];
  assert.equal(manual.route_check_id, "ZN01-2026-12-08-11");
  assert.equal(manual.source_id, "BIO-MANUAL-13163");
  assert.equal(manual.route, "NCERT_OFFICIAL_RELATED_BIOLOGY_KIT_MANUAL_CONTENT_REVIEW");
  assert.equal(manual.outcome, "OFFICIAL_RELATED_MANUAL_CONTENT_SURFACED_NOT_THE_REGISTERED_SPECIFICATION");
  assert.equal(manual.observed_file_count, "0");
  assert.equal(manual.observed_byte_count, "");
  assert.deepEqual(validateRows(rows), []);
});

test("validator rejects substituting the supplementary manual for the registered specification", async () => {
  const rows = cloneRows(await readLedger());
  rows[10].outcome = "REGISTERED_SPECIFICATION_ACQUIRED";
  assert.ok(validateRows(rows).some((error) => /must remain supplementary, not the registered specification/i.test(error)));
});

test("validator rejects treating indexed manual text as acquired or authenticated PDF bytes", async () => {
  const rows = cloneRows(await readLedger());
  rows[10].observed_byte_count = "20028910";
  assert.ok(validateRows(rows).some((error) => /must not be claimed as complete local PDF acquisition/i.test(error)));
});

test("validator requires the manual distribution and source-byte identity boundaries", async () => {
  const rows = cloneRows(await readLedger());
  rows[10].evidence_boundary = rows[10].evidence_boundary.replace("can be distributed only with its kit", "can be freely distributed");
  assert.ok(validateRows(rows).some((error) => /distribution\/byte-identity boundaries missing/i.test(error)));
});

test("new official www-host download-query route records inaccessible response without claiming source absence", async () => {
  const rows = cloneRows(await readLedger());
  const route = rows[11];
  assert.equal(route.route_check_id, "ZN01-2026-12-14-12");
  assert.equal(route.source_id, "BIO-KIT-WITH-MICROSCOPE");
  assert.equal(route.route, "NCERT_OFFICIAL_WWW_DOWNLOAD_QUERY_ALIAS_RETRY");
  assert.equal(route.reference, "https://www.ncert.nic.in/division/dek/pdf/SSBK_with_Microscope.pdf?download=1");
  assert.equal(route.outcome, "OFFICIAL_WWW_DOWNLOAD_QUERY_ALIAS_INACCESSIBLE_NO_BYTES");
  assert.equal(route.observed_file_count, "0");
  assert.equal(route.observed_byte_count, "");
  assert.deepEqual(validateRows(rows), []);
  const acquired = cloneRows(await readLedger());
  acquired[11].observed_byte_count = "59620970";
  assert.ok(validateRows(acquired).some((error) => /must not claim observed PDF bytes or files/i.test(error)));
  const absent = cloneRows(await readLedger());
  absent[11].outcome = "REGISTERED_SOURCE_DOES_NOT_EXIST";
  assert.ok(validateRows(absent).some((error) => /must not claim acquisition or source absence/i.test(error)));
  const retry = cloneRows(await readLedger());
  retry[11].next_action = "Do not repeat this URL form without a new route.";
  assert.ok(validateRows(retry).some((error) => /no-repeat and exact-source boundaries/i.test(error)));
});

test("2026-12-21 NCERT kit-supply PDFs are distribution evidence, not the Biology specification", async () => {
  const rows = cloneRows(await readLedger());
  const supply = rows[12];
  assert.equal(supply.route_check_id, "ZN01-2026-12-21-13");
  assert.equal(supply.source_id, "BIO-KIT-WITH-MICROSCOPE");
  assert.equal(supply.route, "NCERT_OFFICIAL_KIT_SUPPLY_RECORDS_CROSSCHECK");
  assert.equal(supply.outcome, "SUPPLY_RECORDS_REVIEWED_NOT_REGISTERED_SPECIFICATION");
  assert.equal(supply.observed_file_count, "0");
  assert.equal(supply.observed_byte_count, "");
  assert.deepEqual(validateRows(rows), []);
  const acquired = cloneRows(await readLedger());
  acquired[12].observed_byte_count = "1000000";
  assert.ok(validateRows(acquired).some(error => /parsed supply-record text must not be claimed/i.test(error)));
  const substituted = cloneRows(await readLedger());
  substituted[12].outcome = "REGISTERED_SPECIFICATION_ACQUIRED";
  assert.ok(validateRows(substituted).some(error => /supply records must remain distinct/i.test(error)));
});

test("2026-12-21 refreshed Library inventory preserves unrelated Physics scans and historical SSBK fingerprints", async () => {
  const rows = cloneRows(await readLedger());
  const library = rows[13];
  assert.equal(library.route_check_id, "ZN01-2026-12-21-14");
  assert.equal(library.source_id, "BIO-KIT-WITH-MICROSCOPE");
  assert.equal(library.route, "LIBRARY_REFRESHED_PDF_INVENTORY_AND_NEW_UPLOADS_REVIEW");
  assert.equal(library.observed_file_count, "11");
  assert.equal(library.outcome, "REGISTERED_CANDIDATE_NOT_PRESENT_IN_REFRESHED_ACCESSIBLE_LIBRARY_PDF_LIST");
  assert.deepEqual(validateRows(rows), []);
  const staleCount = cloneRows(await readLedger());
  staleCount[13].observed_file_count = "8";
  assert.ok(validateRows(staleCount).some(error => /eleven entries/i.test(error)));
  const promoted = cloneRows(await readLedger());
  promoted[13].outcome = "REGISTERED_SPECIFICATION_ACQUIRED";
  assert.ok(validateRows(promoted).some(error => /refreshed Library outcome changed/i.test(error)));
  const repeatUpload = cloneRows(await readLedger());
  repeatUpload[13].next_action = "Ask the user to upload the same SSBK PDF again.";
  assert.ok(validateRows(repeatUpload).some(error => /no-substitution\/no-repeat-upload boundary/i.test(error)));
});
