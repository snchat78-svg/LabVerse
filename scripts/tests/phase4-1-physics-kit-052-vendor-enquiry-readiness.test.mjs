import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const root = new URL("../../", import.meta.url);
const read = path => readFile(new URL(path, root), "utf8");

function parseCsv(source) {
  const records = [];
  let row = [], value = "", quoted = false;
  for (let i = 0; i < source.length; i += 1) {
    const ch = source[i];
    if (quoted) {
      if (ch === '"' && source[i + 1] === '"') { value += '"'; i += 1; }
      else if (ch === '"') quoted = false;
      else value += ch;
    } else if (ch === '"') quoted = true;
    else if (ch === ",") { row.push(value); value = ""; }
    else if (ch === "\n") { row.push(value.replace(/\r$/, "")); records.push(row); row = []; value = ""; }
    else if (ch !== "\r") value += ch;
  }
  if (quoted) throw new Error("unterminated CSV");
  if (value.length || row.length) { row.push(value); records.push(row); }
  const headers = records.shift();
  assert.ok(headers?.length, "CSV headers are required");
  assert.equal(new Set(headers).size, headers.length, "CSV headers must be unique");
  for (const record of records) assert.equal(record.length, headers.length, "CSV row width must match headers");
  return records.filter(record => record.some(cell => cell.length)).map(record =>
    Object.fromEntries(headers.map((header, index) => [header, record[index] ?? ""]))
  );
}

test("KIT-052 supplier route register contains one official DEK route and two supplier routes", async () => {
  const rows = parseCsv(await read("data/catalogues/phase4_1_physics_kit_052_vendor_enquiry_routes_2026_12_19.csv"));
  assert.equal(rows.length, 3);
  assert.deepEqual(rows.map(row => row.route_id), [
    "NCERT-DEK",
    "SCIENCELAB-SLE-CH-67",
    "JAINCOLAB-JL-GLE-10916-JC-SL-5661"
  ]);
  assert.equal(rows.filter(row => row.route_type === "OFFICIAL_REFERENCE_QUERY").length, 1);
  assert.equal(rows.filter(row => row.route_type === "SUPPLIER_TECHNICAL_ENQUIRY").length, 2);
  assert.ok(rows.every(row => row.enquiry_status === "NOT_SENT"));
  assert.ok(rows.every(row => row.response_status === "NO_RESPONSE_NOT_REQUESTED"));
  assert.ok(rows.every(row => row.sample_status === "NOT_REQUESTED"));
  assert.ok(rows.every(row => row.ncert_item_52_identity_status === "UNCONFIRMED"));
});

test("public supplier product dimensions remain bounded and are not converted into tube-fit claims", async () => {
  const rows = parseCsv(await read("data/catalogues/phase4_1_physics_kit_052_vendor_enquiry_routes_2026_12_19.csv"));
  const scienceLab = rows.find(row => row.route_id === "SCIENCELAB-SLE-CH-67");
  const jainco = rows.find(row => row.route_id === "JAINCOLAB-JL-GLE-10916-JC-SL-5661");
  assert.match(scienceLab.publicly_stated_spec_summary, /quick open\/shut/i);
  assert.match(scienceLab.unknowns_that_must_not_be_inferred, /tube OD and wall thickness/i);
  assert.match(jainco.publicly_stated_spec_summary, /16 mm maximum opening/i);
  assert.match(jainco.unknowns_that_must_not_be_inferred, /distinguish the 16 mm jaw opening from tubing OD/i);
  assert.match(jainco.unknowns_that_must_not_be_inferred, /(compatible|tube) OD and wall thickness/i);
});

test("RFI packet asks for model identity, scaled visuals, tube dimensions and flow mechanism", async () => {
  const packet = await read("docs/PHASE_4_1_KIT_052_VENDOR_ENQUIRY_PACKET_2026_12_19.md");
  for (const phrase of [
    /READY TO SEND; NOT SENT/i,
    /OEM name/i,
    /front, back, side and top photographs/i,
    /minimum closed gap and maximum jaw opening/i,
    /tube outside diameter \(OD\)/i,
    /wall thickness range as separate measurements/i,
    /binary open\/shut/i,
    /progressive adjustment/i,
    /not an order or commitment to purchase/i,
    /qualified Physics and laboratory-safety review/i
  ]) assert.match(packet, phrase);
});

test("the packet cannot promote KIT-052 or imply a vendor has been contacted", async () => {
  const [packet, sourceLedger] = await Promise.all([
    read("docs/PHASE_4_1_KIT_052_VENDOR_ENQUIRY_PACKET_2026_12_19.md"),
    read("data/catalogues/phase4_1_physics_kit_052_pinch_cock_boundary_2026_12_19.csv")
  ]);
  assert.match(packet, /NOT_PROMOTED \/ 0/i);
  assert.match(packet, /Enquiry state: \*\*NOT SENT\*\*/i);
  assert.match(sourceLedger, /NOT_SENT/);
});
