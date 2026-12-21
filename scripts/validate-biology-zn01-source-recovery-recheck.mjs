#!/usr/bin/env node
/**
 * Validate the 2026-12-06 Biology ZN-01 source-recovery route ledger.
 * This protects evidence provenance and non-promotion boundaries; it does not
 * authenticate a PDF or convert an index label into scientific approval.
 */
import { readFile } from "node:fs/promises";
import { resolve } from "node:path";
import { pathToFileURL } from "node:url";
import { parseCsv } from "./validate-biology-zn01-source-recovery-followup.mjs";

export const LEDGER_PATH = "data/catalogues/biology_zn01_source_recovery_recheck_2026_12_06.csv";
export const EXPECTED_HEADERS = [
  "route_check_id", "checked_at", "source_id", "route", "reference",
  "expected_byte_count", "observed_byte_count", "observed_file_count",
  "outcome", "evidence_boundary", "next_action",
];
const ROUTES = [
  ["ZN01-2026-12-06-01", "NCERT_OFFICIAL_SPECIFICATION_INDEX", "BIO-KIT-WITH-MICROSCOPE"],
  ["ZN01-2026-12-06-02", "NCERT_OFFICIAL_DIRECT_PDF_HOST_RETRY", "BIO-KIT-WITH-MICROSCOPE"],
  ["ZN01-2026-12-06-03", "LIBRARY_RECURSIVE_PDF_INVENTORY", "BIO-KIT-WITH-MICROSCOPE"],
  ["ZN01-2026-12-06-04", "CURRENT_CONVERSATION_FILE_INVENTORY", "BIO-KIT-WITH-MICROSCOPE"],
  ["ZN01-2026-12-06-05", "PUBLIC_GITHUB_REPOSITORY_BINARY_TREE", "BIO-KIT-WITH-MICROSCOPE"],
  ["ZN01-2026-12-06-06", "HISTORICAL_UPLOAD_FINGERPRINT_RECONCILIATION", "BIO-KIT-WITH-MICROSCOPE"],
  ["ZN01-2026-12-06-07", "PENDING_DETAIL_PAGE_QUEUE", "RBSE-XII-BIO-ZN-01"],
  ["ZN01-2026-12-06-08", "NCERT_OFFICIAL_INDEX_LINK_CLICK_RETRY", "BIO-KIT-WITH-MICROSCOPE"],
  ["ZN01-2026-12-07-09", "NCERT_OFFICIAL_KIT_MANUALS_INDEX_REVIEW", "BIO-KIT-WITH-MICROSCOPE"],
  ["ZN01-2026-12-07-10", "NCERT_OFFICIAL_DOWNLOAD_CLIENT_RETRY", "BIO-KIT-WITH-MICROSCOPE"],
  ["ZN01-2026-12-08-11", "NCERT_OFFICIAL_RELATED_BIOLOGY_KIT_MANUAL_CONTENT_REVIEW", "BIO-MANUAL-13163"],
  ["ZN01-2026-12-14-12", "NCERT_OFFICIAL_WWW_DOWNLOAD_QUERY_ALIAS_RETRY", "BIO-KIT-WITH-MICROSCOPE"],
  ["ZN01-2026-12-21-13", "NCERT_OFFICIAL_KIT_SUPPLY_RECORDS_CROSSCHECK", "BIO-KIT-WITH-MICROSCOPE"],
  ["ZN01-2026-12-21-14", "LIBRARY_REFRESHED_PDF_INVENTORY_AND_NEW_UPLOADS_REVIEW", "BIO-KIT-WITH-MICROSCOPE"],
];
const INDEX_URL = "https://www.ncert.nic.in/division/dek/specification_documents.php?ln=en";
const PDF_URLS = [
  "https://ncert.nic.in/division/dek/pdf/SSBK_with_Microscope.pdf",
  "https://www.ncert.nic.in/division/dek/pdf/SSBK_with_Microscope.pdf",
  "https://ncert.nic.in/division/dek/pdf/SSBK_with_Microscope.pdf?download=1",
];
const SHA_OLD = "c88112e9013d37028091214dc5473eb81af6bf6cc54e71b266aee779826517d2";
const SHA_CURRENT = "9df41c69800ae3e8da8cac3fae265b8a6c4a4035e4deec16325c32b225309dcb";
const blank = (value) => value === undefined || value === null || value === "";

export function validateRows(rows) {
  const errors = [];
  const check = (ok, message) => { if (!ok) errors.push(message); };
  check(Array.isArray(rows), "ledger must be an array");
  if (!Array.isArray(rows)) return errors;
  check(rows.length === ROUTES.length, "expected exactly " + ROUTES.length + " ordered route records");
  if (rows.length && rows[0] && typeof rows[0] === "object") {
    const headers = Object.keys(rows[0]);
    check(headers.length === EXPECTED_HEADERS.length && headers.every((h, i) => h === EXPECTED_HEADERS[i]),
      "CSV headers/order must match the 11-column ZN-01 recheck contract");
  }
  const ids = rows.map((r) => r?.route_check_id);
  check(new Set(ids).size === ids.length, "route_check_id values must be unique");
  for (let i = 0; i < ROUTES.length; i += 1) {
    const row = rows[i];
    if (!row) continue;
    check(row.route_check_id === ROUTES[i][0], ROUTES[i][0] + ": route order/ID changed");
    check(row.route === ROUTES[i][1], ROUTES[i][0] + ": route name changed");
    check(row.source_id === ROUTES[i][2], ROUTES[i][0] + ": registered source/task ID changed");
    const expectedDate = ROUTES[i][0].match(/^ZN01-(\d{4}-\d{2}-\d{2})-\d+$/)?.[1];
    check(row.checked_at === expectedDate, ROUTES[i][0] + ": audit date changed");
    check(typeof row.evidence_boundary === "string" && row.evidence_boundary.trim().length > 0,
      ROUTES[i][0] + ": missing evidence boundary");
    check(typeof row.next_action === "string" && row.next_action.trim().length > 0,
      ROUTES[i][0] + ": missing next action");
  }
  const byRoute = new Map(rows.map((r) => [r?.route, r]));
  const index = byRoute.get(ROUTES[0][1]);
  const direct = byRoute.get(ROUTES[1][1]);
  const library = byRoute.get(ROUTES[2][1]);
  const current = byRoute.get(ROUTES[3][1]);
  const github = byRoute.get(ROUTES[4][1]);
  const fingerprints = byRoute.get(ROUTES[5][1]);
  const pages = byRoute.get(ROUTES[6][1]);
  const webClick = byRoute.get(ROUTES[7][1]);
  const manualIndex = byRoute.get(ROUTES[8][1]);
  const downloadClient = byRoute.get(ROUTES[9][1]);
  const officialManual = byRoute.get(ROUTES[10][1]);
  const wwwQuery = byRoute.get(ROUTES[11][1]);
  const supplyRecords = byRoute.get(ROUTES[12][1]);
  const refreshedLibrary = byRoute.get(ROUTES[13][1]);

  if (index) {
    check(index.reference === INDEX_URL, "official NCERT index URL changed");
    check(index.outcome === "WITH_AND_WITHOUT_MICROSCOPE_VARIANTS_SEPARATELY_LISTED",
      "with/without-microscope specifications must remain separate");
    check(index.evidence_boundary.includes("not binary authentication"),
      "index evidence must not authenticate the PDF bytes");
    check(blank(index.expected_byte_count) && blank(index.observed_byte_count) && blank(index.observed_file_count),
      "index lookup must not claim file acquisition or measured bytes");
  }
  if (direct) {
    const attempted = direct.reference.split(" | ");
    check(attempted.length === PDF_URLS.length && attempted.every((url, i) => url === PDF_URLS[i]),
      "official PDF route list must preserve the three checked URL forms");
    check(direct.expected_byte_count === "59585913", "historical response-size metadata changed");
    check(blank(direct.observed_byte_count), "inaccessible official route must not claim observed bytes");
    check(direct.observed_file_count === "0", "official PDF attempts must retain zero acquired files");
    check(direct.outcome === "OFFICIAL_PDF_BYTES_NOT_ACQUIRED_ON_ANY_TRIED_ROUTE",
      "official PDF outcome must remain not acquired");
    check(direct.evidence_boundary.includes("historical response-content-length metadata") &&
      direct.evidence_boundary.includes("not a measured download"),
      "historical Content-Length must not be presented as a current measurement");
    check(direct.evidence_boundary.includes("No bytes, ETag, SHA-256 or page image were obtained"),
      "failed retrieval must not claim PDF evidence");
    check(direct.next_action.includes("compute SHA-256 before any page inspection"),
      "complete-file hashing must precede page inspection");
  }
  if (library) {
    check(library.observed_file_count === "8", "accessible Library PDF count changed");
    check(blank(library.expected_byte_count) && blank(library.observed_byte_count),
      "Library inventory must not claim acquisition of registered source bytes");
    check(library.outcome === "REGISTERED_CANDIDATE_NOT_PRESENT_IN_ACCESSIBLE_LIBRARY_PDF_LIST",
      "Library outcome must stay scoped to the accessible listing");
    check(library.evidence_boundary.includes("None matches either registered Biology-with-microscope filename"),
      "Library absence must not be generalized beyond the checked listing");
    check(library.evidence_boundary.includes("MSCL_copy.pdf") &&
      library.evidence_boundary.includes("11_2027_copy.pdf") &&
      library.evidence_boundary.includes("12_2027_copy.pdf"),
      "Library inventory must distinguish the Chemistry spec and RBSE syllabus PDFs");
    check(library.next_action.includes("Do not substitute") && library.next_action.includes("no-repeat-upload policy"),
      "no-substitution/no-repeat-upload boundary changed");
  }
  if (current) {
    check(current.observed_file_count === "0", "current conversation PDF count changed");
    check(blank(current.expected_byte_count) && blank(current.observed_byte_count),
      "empty conversation must not claim source byte counts");
    check(current.outcome === "NO_CURRENT_CONVERSATION_PDF_ATTACHMENT",
      "current conversation attachment outcome changed");
    check(current.evidence_boundary.includes("does not erase or contradict the two historical upload receipts"),
      "historical upload receipts must remain recognized");
    check(current.next_action.includes("do not request another upload"),
      "no-repeat-upload requirement missing");
  }
  if (github) {
    check(github.observed_file_count === "0", "public GitHub tree must not claim PDF binaries");
    check(blank(github.expected_byte_count) && blank(github.observed_byte_count),
      "repository tree enumeration must not claim a source download");
    check(github.outcome === "NO_PDF_BINARY_IN_REPOSITORY_TREE",
      "public-repository binary outcome changed");
    check(github.evidence_boundary.includes("no .pdf file") &&
      github.evidence_boundary.includes("public repository"),
      "repository binary/rights boundary missing");
    check(github.next_action.includes("Do not commit raw copyrighted PDF bytes"),
      "public repository PDF restriction missing");
  }
  if (fingerprints) {
    check(fingerprints.expected_byte_count === "59620970" &&
      fingerprints.observed_byte_count === "59620970",
      "historical upload byte counts changed");
    check(fingerprints.observed_file_count === "2", "two historical variants must remain separate");
    check(fingerprints.outcome === "TWO_DISTINCT_HISTORICAL_USER_UPLOAD_HASHES_RETAINED",
      "historical fingerprint outcome changed");
    const hashes = fingerprints.evidence_boundary.match(/\b[a-f0-9]{64}\b/g) ?? [];
    check(hashes.length === 2, "exactly two historical SHA-256 fingerprints must be present");
    check(hashes[0] === SHA_OLD && hashes[1] === SHA_CURRENT,
      "historical SHA-256 values/order changed");
    check(new Set(hashes).size === 2, "equal size/page count must not be treated as byte identity");
    check(fingerprints.evidence_boundary.includes("neither is authenticated against official NCERT bytes"),
      "historical user uploads must remain unauthenticated");
  }
  if (pages) {
    check(pages.reference === "SPEC-047: PDF p.54 / printed p.59; SPEC-125: PDF p.140 / printed p.145",
      "pending detail-page locations changed");
    check(pages.outcome === "BOTH_DETAIL_PAGES_REMAIN_UNINSPECTED",
      "pending page details must not be promoted to inspected");
    check(blank(pages.expected_byte_count) && blank(pages.observed_byte_count) && blank(pages.observed_file_count),
      "pending page queue must not claim source acquisition");
    check(pages.evidence_boundary.includes("NOT_VISUALLY_CHECKED_THIS_PASS") &&
      pages.evidence_boundary.includes("index-only detail"),
      "index labels must not be promoted to detail-page evidence");
    check(pages.next_action.includes("After full source authentication"),
      "page inspection must follow complete source authentication");
    check(pages.next_action.includes("only the five already-registered candidate IDs"),
      "page follow-up must not create new candidate IDs");
  }
  if (webClick) {
    check(webClick.reference === "https://www.ncert.nic.in/division/dek/specification_documents.php?ln=en link 21 -> https://www.ncert.nic.in/division/dek/pdf/SSBK_with_Microscope.pdf",
      "official index link target changed");
    check(webClick.outcome === "OFFICIAL_INDEX_LINK_RESOLVED_BUT_PDF_UNAVAILABLE_VIA_WEB_READER",
      "official index link-click outcome changed");
    check(blank(webClick.expected_byte_count) && blank(webClick.observed_byte_count) &&
      webClick.observed_file_count === "0",
      "web-reader failure must not claim acquired PDF bytes");
    check(webClick.evidence_boundary.includes("entry 21 resolved to the registered with-microscope PDF URL") &&
      webClick.evidence_boundary.includes("No PDF bytes, ETag, SHA-256 or page image were obtained"),
      "official link-click evidence boundary missing");
    check(webClick.next_action.includes("complete original payload") &&
      webClick.next_action.includes("SHA-256 before inspecting"),
      "official link-click next action must retain byte-authentication gate");
  }
  if (manualIndex) {
    check(manualIndex.reference === "https://www.ncert.nic.in/division/dek/kit-manuals.php?ln=en (indexed NCERT DEK page; Biology Laboratory Kit Manual Classes 11 & 12)", "related official manual-index reference changed");
    check(manualIndex.outcome === "RELATED_OFFICIAL_MANUAL_LISTED_BUT_NOT_THE_REGISTERED_SPECIFICATION", "related manual must not be substituted for the registered kit specification");
    check(blank(manualIndex.expected_byte_count) && blank(manualIndex.observed_byte_count) && manualIndex.observed_file_count === "0", "manual-index discovery must not claim any acquired PDF bytes");
    check(manualIndex.evidence_boundary.includes("not the registered Secondary Stage Biology Kit with Microscope specification PDF") && manualIndex.evidence_boundary.includes("no manual or specification bytes"), "related-manual evidence boundary missing");
    check(manualIndex.next_action.includes("Do not substitute the manual") && manualIndex.next_action.includes("exact registered original"), "related-manual next action must preserve exact-source boundary");
  }
  if (downloadClient) {
    check(downloadClient.reference === "https://www.ncert.nic.in/division/dek/pdf/SSBK_with_Microscope.pdf",
      "download-client route must use the exact registered official PDF URL");
    check(downloadClient.outcome === "NCERT_OFFICIAL_DOWNLOAD_CLIENT_FAILED_NO_BYTES",
      "download-client failure must not claim that the source does not exist");
    check(blank(downloadClient.expected_byte_count) && blank(downloadClient.observed_byte_count) &&
      downloadClient.observed_file_count === "0",
      "download-client failure must not claim downloaded PDF bytes");
    check(downloadClient.evidence_boundary.includes("ERROR: download failed") &&
      downloadClient.evidence_boundary.includes("no local file was created") &&
      downloadClient.evidence_boundary.includes("does not establish that the source does not exist"),
      "download-client evidence must distinguish tool failure from source absence");
    check(downloadClient.next_action.includes("Do not repeat the identical download-client attempt") &&
      downloadClient.next_action.includes("new authorized route"),
      "download-client next action must avoid a pointless retry and preserve authorized-source limits");
  }

  if (officialManual) {
    check(officialManual.reference === "https://ncert.nic.in/division/dek/pdf/Manual_Secondary_Stage_Biology_Laboratory_Kit-11%2612_EN.pdf",
      "supplementary official manual URL changed");
    check(officialManual.outcome === "OFFICIAL_RELATED_MANUAL_CONTENT_SURFACED_NOT_THE_REGISTERED_SPECIFICATION",
      "related Biology manual must remain supplementary, not the registered specification");
    check(blank(officialManual.expected_byte_count) && blank(officialManual.observed_byte_count) &&
      officialManual.observed_file_count === "0",
      "parsed web-reader text must not be claimed as complete local PDF acquisition");
    check(officialManual.evidence_boundary.includes("ISBN 978-93-5292-528-5") &&
      officialManual.evidence_boundary.includes("ALL RIGHTS RESERVED"),
      "supplementary manual identity evidence missing");
    check(officialManual.evidence_boundary.includes("can be distributed only with its kit") &&
      officialManual.evidence_boundary.includes("official byte equality unverified"),
      "manual distribution/byte-identity boundaries missing");
    check(officialManual.evidence_boundary.includes("not the registered Secondary Stage Biology Laboratory Kit (with microscope) specification") &&
      officialManual.evidence_boundary.includes("must not authenticate or substitute"),
      "supplementary manual must not be promoted to the specification source");
    check(officialManual.next_action.includes("Do not substitute") &&
      officialManual.next_action.includes("rights/kit-terms review") &&
      officialManual.next_action.includes("Continue exact with-microscope specification recovery"),
      "supplementary manual next action must preserve rights and primary-source gates");
  }
  if (wwwQuery) {
    check(wwwQuery.reference === "https://www.ncert.nic.in/division/dek/pdf/SSBK_with_Microscope.pdf?download=1",
      "new official www-host query route must retain its exact URL");
    check(wwwQuery.outcome === "OFFICIAL_WWW_DOWNLOAD_QUERY_ALIAS_INACCESSIBLE_NO_BYTES",
      "inaccessible www/query route must not claim acquisition or source absence");
    check(blank(wwwQuery.expected_byte_count) && blank(wwwQuery.observed_byte_count) &&
      wwwQuery.observed_file_count === "0",
      "www/query failure must not claim observed PDF bytes or files");
    check(wwwQuery.evidence_boundary.includes("Internal Error") &&
      wwwQuery.evidence_boundary.includes("no PDF payload") &&
      wwwQuery.evidence_boundary.includes("does not establish source absence"),
      "new route must distinguish reader failure from source absence");
    check(wwwQuery.next_action.includes("Do not repeat this URL form") &&
      wwwQuery.next_action.includes("materially new authorized access route") &&
      wwwQuery.next_action.includes("Do not use a mirror"),
      "new route must preserve no-repeat and exact-source boundaries");
  }
  if (supplyRecords) {
    check(supplyRecords.reference === "https://www.ncert.nic.in/division/dek/pdf/Summary_of_Kits.pdf; https://www.ncert.nic.in/division/dek/pdf/Details_of_Kits.pdf",
      "official supply-record references changed");
    check(supplyRecords.outcome === "SUPPLY_RECORDS_REVIEWED_NOT_REGISTERED_SPECIFICATION",
      "supply records must remain distinct from the registered Biology kit specification");
    check(blank(supplyRecords.expected_byte_count) && blank(supplyRecords.observed_byte_count) &&
      supplyRecords.observed_file_count === "0",
      "parsed supply-record text must not be claimed as complete local PDF acquisition");
    check(supplyRecords.evidence_boundary.includes("dated as on 09/12/2023") &&
      supplyRecords.evidence_boundary.includes("not the registered item specification") &&
      supplyRecords.evidence_boundary.includes("no complete local PDF bytes"),
      "supply-record evidence boundary missing");
    check(supplyRecords.next_action.includes("Do not substitute") &&
      supplyRecords.next_action.includes("complete exact original"),
      "supply records must not replace the registered source");
  }
  if (refreshedLibrary) {
    check(refreshedLibrary.observed_file_count === "11",
      "refreshed Library PDF inventory must retain eleven entries");
    check(blank(refreshedLibrary.expected_byte_count) && blank(refreshedLibrary.observed_byte_count),
      "refreshed Library inventory must not claim acquisition/authentication of source bytes");
    check(refreshedLibrary.outcome === "REGISTERED_CANDIDATE_NOT_PRESENT_IN_REFRESHED_ACCESSIBLE_LIBRARY_PDF_LIST",
      "refreshed Library outcome changed");
    check(refreshedLibrary.evidence_boundary.includes("20261207_174905.pdf") &&
      refreshedLibrary.evidence_boundary.includes("416020 bytes") &&
      refreshedLibrary.evidence_boundary.includes("Class XI Physics question paper") &&
      refreshedLibrary.evidence_boundary.includes("two historical SSBK upload fingerprints"),
      "new Library files must remain identified as unrelated; historical receipts preserved");
    check(refreshedLibrary.next_action.includes("Do not treat the three Physics-paper scans") &&
      refreshedLibrary.next_action.includes("do not request another upload"),
      "refreshed Library no-substitution/no-repeat-upload boundary missing");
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
  console.log("PASS: ZN-01 source-recovery route ledger (" + rows.length + " ordered records)");
  console.log("PASS: official bytes remain unacquired; two historical SHA-256 variants remain distinct");
  console.log("PASS: SPEC-047 p.54 and SPEC-125 p.140 remain uninspected; no candidate or asset promotion");
  console.log("PASS: official index link resolves to the registered PDF URL, but no web-reader payload was acquired");
  console.log("PASS: related Biology kit manual is not substituted for the registered with-microscope specification");
  console.log("PASS: failed download-client attempt is recorded without claiming source absence or acquired bytes");
  console.log("PASS: official 2018 Biology kit manual is recorded as supplementary only; specification, rights and binary-authentication gates remain open");
  console.log("PASS: new official www/query URL returned no bytes; no source-absence claim or pointless retry");
  console.log("PASS: NCERT supply/distribution PDFs remain distinct from the registered Biology specification");
  console.log("PASS: refreshed 11-entry Library inventory contains no authenticated Biology-with-microscope original");
}
if (process.argv[1] && import.meta.url === pathToFileURL(resolve(process.argv[1])).href) {
  main().catch((error) => {
    console.error(error instanceof Error ? error.message : String(error));
    process.exitCode = 1;
  });
}
