#!/usr/bin/env node
/**
 * Validate the 2026-12-05 Biology ZN-01 source-recovery route ledger.
 * This is an evidence-integrity guard, not source authentication.
 */
import { readFile } from "node:fs/promises";
import { resolve } from "node:path";
import { pathToFileURL } from "node:url";

export const LEDGER_PATH = "data/catalogues/biology_zn01_source_recovery_followup_2026_12_05.csv";
const ROUTES = [
  ["ZN01-2026-12-05-01", "NCERT_OFFICIAL_SPECIFICATION_INDEX", "BIO-KIT-WITH-MICROSCOPE"],
  ["ZN01-2026-12-05-02", "NCERT_OFFICIAL_DIRECT_PDF", "BIO-KIT-WITH-MICROSCOPE"],
  ["ZN01-2026-12-05-03", "LIBRARY_RECURSIVE_PDF_INVENTORY", "BIO-KIT-WITH-MICROSCOPE"],
  ["ZN01-2026-12-05-04", "CURRENT_CONVERSATION_FILE_INVENTORY", "BIO-KIT-WITH-MICROSCOPE"],
  ["ZN01-2026-12-05-05", "GITHUB_SOURCE_FINGERPRINTS", "BIO-KIT-WITH-MICROSCOPE"],
  ["ZN01-2026-12-05-06", "OFFICIAL_METADATA_SIZE_COMPARISON", "BIO-KIT-WITH-MICROSCOPE"],
  ["ZN01-2026-12-05-07", "PENDING_DETAIL_PAGE_QUEUE", "RBSE-XII-BIO-ZN-01"],
];
const INDEX_URL = "https://www.ncert.nic.in/division/dek/specification_documents.php?ln=en";
const PDF_URL = "https://ncert.nic.in/division/dek/pdf/SSBK_with_Microscope.pdf";
const SHA_OLD = "c88112e9013d37028091214dc5473eb81af6bf6cc54e71b266aee779826517d2";
const SHA_CURRENT = "9df41c69800ae3e8da8cac3fae265b8a6c4a4035e4deec16325c32b225309dcb";

function fail(message) { throw new Error(message); }

/** Strict CSV parser: quoted commas, escaped quotes, CRLF and multiline fields. */
export function parseCsv(source, sourceName = "<csv>") {
  if (typeof source !== "string") fail(sourceName + ": CSV input must be text");
  const matrix = [];
  let row = [], field = "", inQuotes = false, afterQuote = false, line = 1;
  const pushField = () => { row.push(field); field = ""; afterQuote = false; };
  const pushRow = () => { pushField(); matrix.push(row); row = []; };

  for (let i = 0; i < source.length; i += 1) {
    const ch = source[i];
    if (inQuotes) {
      if (ch === '"' && source[i + 1] === '"') { field += '"'; i += 1; }
      else if (ch === '"') { inQuotes = false; afterQuote = true; }
      else { field += ch; if (ch === "\n") line += 1; }
      continue;
    }
    if (afterQuote) {
      if (ch === ",") pushField();
      else if (ch === "\n") { pushRow(); line += 1; }
      else if (ch === "\r" && source[i + 1] === "\n") { pushRow(); i += 1; line += 1; }
      else if (ch === "\r") { pushRow(); line += 1; }
      else fail(sourceName + ":" + line + ": unexpected character after closing quote");
      continue;
    }
    if (ch === '"') {
      if (field.length !== 0) fail(sourceName + ":" + line + ": quote inside unquoted field");
      inQuotes = true;
    } else if (ch === ",") pushField();
    else if (ch === "\n") { pushRow(); line += 1; }
    else if (ch === "\r" && source[i + 1] === "\n") { pushRow(); i += 1; line += 1; }
    else if (ch === "\r") { pushRow(); line += 1; }
    else field += ch;
  }
  if (inQuotes) fail(sourceName + ":" + line + ": unterminated quoted CSV field");
  if (afterQuote || field.length > 0 || row.length > 0) pushRow();

  const records = matrix.filter((cells) => cells.some((cell) => cell.trim() !== ""));
  if (records.length === 0) fail(sourceName + ": CSV is empty");
  const headers = records[0].map((value) => value.trim());
  if (headers.some((value) => value === "")) fail(sourceName + ": empty CSV header");
  if (new Set(headers).size !== headers.length) fail(sourceName + ": duplicate CSV headers");
  return records.slice(1).map((cells, i) => {
    if (cells.length !== headers.length) {
      fail(sourceName + ": data row " + (i + 2) + " has " + cells.length + " fields; expected " + headers.length);
    }
    return Object.fromEntries(headers.map((key, j) => [key, cells[j]]));
  });
}

/** Validate source-route evidence and explicit non-promotion boundaries. */
export function validateRows(rows) {
  const errors = [];
  const check = (ok, message) => { if (!ok) errors.push(message); };
  const blank = (value) => value === undefined || value === null || value === "";
  check(Array.isArray(rows), "ledger must be an array");
  if (!Array.isArray(rows)) return errors;
  check(rows.length === 7, "expected exactly seven route records");
  const ids = rows.map((r) => r.route_check_id);
  check(new Set(ids).size === ids.length, "route_check_id values must be unique");
  for (let i = 0; i < ROUTES.length; i += 1) {
    const r = rows[i];
    if (!r) continue;
    check(r.route_check_id === ROUTES[i][0], ROUTES[i][0] + ": route order/ID changed");
    check(r.route === ROUTES[i][1], ROUTES[i][0] + ": route name changed");
    check(r.source_id === ROUTES[i][2], ROUTES[i][0] + ": registered source/task ID changed");
    check(r.checked_at === "2026-12-05", ROUTES[i][0] + ": unexpected audit date");
    check(typeof r.evidence_boundary === "string" && r.evidence_boundary.length > 0, ROUTES[i][0] + ": missing evidence boundary");
    check(typeof r.next_action === "string" && r.next_action.length > 0, ROUTES[i][0] + ": missing next action");
  }
  const byId = new Map(rows.map((r) => [r.route_check_id, r]));
  const index = byId.get(ROUTES[0][0]);
  const direct = byId.get(ROUTES[1][0]);
  const library = byId.get(ROUTES[2][0]);
  const turn = byId.get(ROUTES[3][0]);
  const uploads = byId.get(ROUTES[4][0]);
  const sizes = byId.get(ROUTES[5][0]);
  const pages = byId.get(ROUTES[6][0]);

  if (index) {
    check(index.reference === INDEX_URL, "official index URL changed");
    check(index.outcome === "WITH_AND_WITHOUT_MICROSCOPE_VARIANTS_SEPARATELY_LISTED", "source variants must stay separate");
    check(index.evidence_boundary.includes("does not expose the PDF payload"), "index evidence must not authenticate PDF bytes");
    check(blank(index.expected_byte_count) && blank(index.observed_byte_count) && blank(index.observed_file_count), "index lookup must not claim size or acquired files");
  }
  if (direct) {
    check(direct.reference === PDF_URL, "official direct PDF URL changed");
    check(direct.expected_byte_count === "59585913", "historical official size metadata changed");
    check(blank(direct.observed_byte_count), "inaccessible official route must not claim observed PDF bytes");
    check(direct.observed_file_count === "0", "official PDF attempt must retain zero acquired files");
    check(direct.outcome === "PDF_BYTES_NOT_ACQUIRED", "official PDF outcome must remain not acquired");
    check(direct.evidence_boundary.includes("not a current download measurement"), "historical size metadata must not be presented as a current download");
    check(direct.next_action.includes("hash the complete binary"), "binary hashing must precede page inspection");
  }
  if (library) {
    check(library.expected_byte_count === "59620970", "registered source size changed");
    check(blank(library.observed_byte_count), "Library inventory must not invent a source byte count");
    check(library.observed_file_count === "8", "accessible Library inventory count changed");
    check(library.outcome === "REGISTERED_CANDIDATE_NOT_PRESENT_IN_ACCESSIBLE_PDF_LIST", "Library outcome must remain scoped");
    check(library.evidence_boundary.includes("limited to the accessible Library inventory"), "Library absence must not be generalized");
    check(library.next_action.includes("no-repeat-upload policy"), "duplicate upload request is prohibited");
  }
  if (turn) {
    check(turn.expected_byte_count === "59620970", "current-turn registered source size changed");
    check(blank(turn.observed_byte_count), "empty current attachment list must not imply observed bytes");
    check(turn.observed_file_count === "0", "current conversation attachment count changed");
    check(turn.outcome === "NO_CURRENT_CONVERSATION_ATTACHMENT", "current-turn outcome changed");
    check(turn.evidence_boundary.includes("does not erase or contradict the historical upload receipts"), "historical receipt evidence must be preserved");
  }
  if (uploads) {
    check(uploads.expected_byte_count === "59620970" && uploads.observed_byte_count === "59620970", "historical upload byte counts changed");
    check(uploads.observed_file_count === "2", "two historical upload variants must remain separate");
    check(uploads.outcome === "TWO_DISTINCT_HISTORICAL_UPLOAD_HASHES_PRESERVED", "historical variants must not be merged");
    const hashes = uploads.evidence_boundary.match(/\b[a-f0-9]{64}\b/g) ?? [];
    check(hashes.length === 2, "exactly two historical SHA-256 fingerprints must be present");
    check(hashes[0] === SHA_OLD && hashes[1] === SHA_CURRENT, "historical SHA-256 values/order changed");
    check(new Set(hashes).size === 2, "equal file size is not byte identity");
    check(uploads.evidence_boundary.includes("Neither is authenticated against NCERT bytes"), "historical uploads must remain unauthenticated");
  }
  if (sizes) {
    check(sizes.expected_byte_count === "59585913", "official metadata size changed");
    check(sizes.observed_byte_count === "59620970", "historical upload size changed");
    check(Number(sizes.observed_byte_count) - Number(sizes.expected_byte_count) === 35057, "metadata difference must calculate to 35,057 bytes");
    check(sizes.outcome === "SIZE_MISMATCH_35057_BYTES", "metadata mismatch outcome must match arithmetic");
    check(sizes.evidence_boundary.includes("not byte authentication"), "size comparison must not authenticate content");
  }
  if (pages) {
    check(pages.reference === "SPEC-047: PDF p.54 / printed p.59; SPEC-125: PDF p.140 / printed p.145", "pending detail-page locations changed");
    check(pages.outcome === "BOTH_DETAIL_PAGES_REMAIN_UNINSPECTED", "pending detail pages must remain uninspected");
    check(blank(pages.expected_byte_count) && blank(pages.observed_byte_count) && blank(pages.observed_file_count), "pending page queue must not claim source acquisition");
    check(pages.evidence_boundary.includes("not visually verified on these pages"), "index labels must not be promoted to visual verification");
    check(pages.next_action.includes("After complete source recovery and SHA-256"), "page inspection must follow source recovery and hashing");
  }
  return errors;
}

async function main() {
  const path = process.argv[2] ?? LEDGER_PATH;
  const rows = parseCsv(await readFile(path, "utf8"), path);
  const errors = validateRows(rows);
  if (errors.length) {
    for (const error of errors) console.error("FAIL: " + error);
    process.exitCode = 1;
    return;
  }
  console.log("PASS: ZN-01 source-recovery ledger (" + rows.length + " ordered records)");
  console.log("PASS: official bytes remain unacquired; two historical SHA-256 variants remain distinct");
  console.log("PASS: SPEC-047 p.54 and SPEC-125 p.140 remain uninspected; no candidate or asset promotion");
}
if (process.argv[1] && import.meta.url === pathToFileURL(resolve(process.argv[1])).href) {
  main().catch((error) => {
    console.error(error instanceof Error ? error.message : String(error));
    process.exitCode = 1;
  });
}
