import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const root = new URL("../", import.meta.url);
async function readCsv(path) {
  const source = await readFile(new URL(path, root), "utf8");
  const records = []; let row = [], value = "", quoted = false;
  for (let i = 0; i < source.length; i += 1) {
    const char = source[i];
    if (quoted) {
      if (char === '"' && source[i + 1] === '"') { value += '"'; i += 1; }
      else if (char === '"') quoted = false;
      else value += char;
    } else if (char === '"') quoted = true;
    else if (char === ",") { row.push(value); value = ""; }
    else if (char === "\n") { row.push(value.replace(/\r$/, "")); records.push(row); row = []; value = ""; }
    else if (char !== "\r") value += char;
  }
  if (quoted) throw new Error(path + ": unterminated CSV quote");
  if (value.length || row.length) { row.push(value); records.push(row); }
  const headers = records.shift();
  assert.ok(headers?.length);
  assert.equal(new Set(headers).size, headers.length);
  for (const row of records) assert.equal(row.length, headers.length);
  return records.filter(row => row.some(value => value.length)).map(row => Object.fromEntries(headers.map((header, i) => [header, row[i] ?? ""])));
}
const [manifest, registry] = await Promise.all([
  readCsv("data/catalogues/asset_provenance_license_manifest_2026_11_29.csv"),
  readCsv("data/catalogues/source_pdf_registry_2026_11_10.csv")
]);
const inventory = JSON.parse(await readFile(new URL("dashboard/data/inventory.json", root), "utf8"));
const expected = [];
for (const [subject, data] of Object.entries(inventory.subjects)) {
  for (const collection of ["inventory", "reagents"]) {
    for (const item of data[collection] ?? []) expected.push({subject, collection, item});
  }
}
assert.equal(expected.length, 515, "Current catalogue record count changed; regenerate the manifest");
assert.equal(manifest.length, 515, "Manifest must cover every catalogue record");
const key = row => row.subject + "|" + row.collection + "|" + row.record_id;
assert.equal(new Set(manifest.map(key)).size, 515, "Manifest records must be unique by subject/collection/ID");
const manifestMap = new Map(manifest.map(row => [key(row), row]));
for (const {subject, collection, item} of expected) {
  const row = manifestMap.get(subject + "|" + collection + "|" + item.id);
  assert.ok(row, item.id + ": manifest row missing");
  assert.equal(row.record_name, item.name);
  assert.equal(row.record_type, item.type);
  assert.equal(row.raw_category, item.category);
  assert.equal(row.source_label, item.source ?? "");
  assert.equal(row.source_evidence_state, item.evidence ?? "NOT_RECORDED");
  assert.equal(row.item_safety_note, item.safety ?? "");
  assert.equal(row.asset_status, "NOT_CREATED");
  assert.equal(row.asset_id, "");
  assert.equal(row.asset_file_path, "");
  assert.equal(row.external_artwork_reuse_status, "NO_REUSE_PERMISSION_RECORDED");
  assert.equal(row.rights_review_status, "PENDING_RESOURCE_SPECIFIC_RIGHTS_REVIEW");
  assert.equal(row.asset_approval_status, "NOT_APPROVED");
  assert.equal(row.physical_stock_status, "NOT_ESTABLISHED");
  assert.match(row.limitation, /DOES_NOT_CREATE_3D_ASSET/);
  if (item.visualAudit) {
    assert.equal(row.visual_audit_status, item.visualAudit.status);
    assert.equal(row.visual_source_page, String(item.visualAudit.sourcePdfPage ?? ""));
    assert.equal(row.exact_hash_for_this_record, item.visualAudit.sourceSha256 ?? "");
  }
}
const registryIds = new Set(registry.map(row => row.source_id));
for (const row of manifest) assert.ok(registryIds.has(row.source_registry_id), row.record_id + ": source registry ID missing");
const physics = manifest.filter(row => row.subject === "physics");
const chemApp = manifest.filter(row => row.subject === "chemistry" && row.collection === "inventory");
const chemReg = manifest.filter(row => row.subject === "chemistry" && row.collection === "reagents");
const bioApp = manifest.filter(row => row.subject === "biology" && row.collection === "inventory");
const bioReg = manifest.filter(row => row.subject === "biology" && row.collection === "reagents");
assert.equal(physics.length, 105);
assert.ok(physics.every(row => row.source_registry_id === "PHYSICS-MANUAL-13164"));
assert.equal(chemApp.length, 53);
assert.ok(chemApp.every(row => row.source_registry_id === "CHEM-MSCL-UPLOADED-SPEC"));
assert.equal(chemReg.length, 124);
assert.ok(chemReg.every(row => row.source_registry_id === "CHEM-MSCL-MANUAL-13166"));
assert.equal(bioApp.length, 175);
assert.ok(bioApp.every(row => row.source_registry_id === "BIO-KIT-WITH-MICROSCOPE"));
assert.equal(bioReg.length, 58);
assert.ok(bioReg.every(row => row.source_registry_id === "BIO-MANUAL-13163"));
assert.ok(chemApp.every(row => row.source_hashes_on_file.includes("db08a381") && row.source_hashes_on_file.includes("b991bd40")));
assert.ok(bioApp.every(row => row.source_hashes_on_file.includes("c88112e9") && row.source_hashes_on_file.includes("9df41c69")));
const kitBox = manifest.find(row => row.record_id === "NCERT-BIO-WM-SPEC-002");
assert.equal(kitBox.visual_audit_status, "NOT_VISUALLY_CHECKED");
assert.equal(kitBox.visual_source_page, "");
assert.equal(kitBox.asset_status, "NOT_CREATED");
assert.ok(manifest.every(row => row.licence_identifier === "" && row.written_permission_evidence === ""));
console.log("LabVerse asset provenance/licence register: PASS");
console.log("515/515 stockroom records mapped to their distinct source families; OCR/index evidence retained; source variants not merged.");
console.log("No asset created, external artwork reuse approved, physical stock inferred or safety gate waived.");
