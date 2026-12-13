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
  assert.ok(headers?.length, path + ": missing headers");
  assert.equal(new Set(headers).size, headers.length, path + ": duplicate headers");
  for (const item of records) assert.equal(item.length, headers.length, path + ": inconsistent column count");
  return records.filter(item => item.some(cell => cell.length)).map(item => Object.fromEntries(headers.map((key, i) => [key, item[i] ?? ""])));
}
const split = value => (value || "").split(";").map(x => x.trim()).filter(Boolean);
const [review, taxonomy, membership] = await Promise.all([
  readCsv("data/catalogues/biology_stockroom_cabinet_desk_review_2026_11_29.csv"),
  readCsv("data/catalogues/stockroom_category_taxonomy_2026_11_23.csv"),
  readCsv("data/catalogues/stockroom_category_membership_review_2026_11_23.csv")
]);
const biology = JSON.parse(await readFile(new URL("dashboard/data/inventory.json", root), "utf8")).subjects.biology;
const inventory = [...biology.inventory, ...biology.reagents];
assert.equal(biology.inventory.length, 175, "Biology inventory record count changed; refresh review");
assert.equal(biology.reagents.length, 58, "Biology reagent-reference count changed; refresh review");
assert.equal(inventory.length, 233);
assert.equal(review.length, 45, "Expected all 45 Biology categories");
assert.equal(new Set(review.map(x => x.source_category)).size, 45);
const taxRows = taxonomy.filter(x => x.subject === "biology");
const memberRows = membership.filter(x => x.subject === "biology");
assert.equal(taxRows.length, 45);
assert.equal(memberRows.length, 45);
const taxMap = new Map(taxRows.map(x => [x.source_category, x]));
const memberMap = new Map(memberRows.map(x => [x.source_category, x]));
const itemMap = new Map(inventory.map(x => [x.id, x]));
assert.equal(itemMap.size, 233, "Biology inventory/reagent IDs must be unique");
let countSum = 0; const allIds = [];
for (const row of review) {
  const category = row.source_category;
  const t = taxMap.get(category), m = memberMap.get(category);
  assert.ok(t && m, category + ": taxonomy or membership row missing");
  assert.equal(row.subject, "biology");
  assert.equal(Number(row.item_count), Number(t.item_count));
  assert.equal(Number(row.item_count), Number(m.item_count));
  assert.equal(row.taxonomy_proposed_cabinet, t.proposed_cabinet);
  assert.equal(row.membership_review_current_proposal, m.current_proposed_cabinet);
  assert.equal(row.desk_review_recommendation, m.desk_review_recommendation);
  assert.equal(row.member_ids, m.member_ids);
  assert.equal(row.member_names_and_types, m.member_names_and_types);
  assert.equal(row.member_evidence_states, m.member_evidence_states);
  assert.equal(row.membership_consistency_check, m.consistency_check);
  assert.equal(row.desk_review_status, "PENDING_QUALIFIED_BIOLOGY_SUBJECT_REVIEW");
  assert.equal(row.scope_boundary, "NAVIGATION_METADATA_ONLY; NOT_EXPERT_APPROVED; NOT_PHYSICAL_STOCK; NOT_PROCUREMENT; NOT_SAFETY_OR_METHOD_APPROVAL; NOT_3D_ASSET_OR_RUNTIME");
  const ids = split(row.member_ids);
  assert.equal(ids.length, Number(row.item_count), category + ": item count and ID count differ");
  for (const id of ids) {
    const item = itemMap.get(id);
    assert.ok(item, category + ": unresolved item or reagent " + id);
    assert.equal(item.category, category, id + ": raw category mismatch");
    assert.ok(row.member_names_and_types.includes(item.name + " [" + item.type + "]"), id + ": member name/type mismatch");
    allIds.push(id);
  }
  countSum += ids.length;
  const aligned = row.desk_review_recommendation === row.taxonomy_proposed_cabinet;
  assert.equal(row.alignment_status, aligned ? "DESK_RECOMMENDATION_MATCHES_TAXONOMY" : "CONFLICTING_PROPOSALS_REVIEW_REQUIRED");
}
assert.equal(countSum, 233);
assert.equal(allIds.length, 233);
assert.equal(new Set(allIds).size, 233, "Biology IDs must not duplicate across categories");
const conflicts = review.filter(x => x.alignment_status === "CONFLICTING_PROPOSALS_REVIEW_REQUIRED");
assert.deepEqual(conflicts.map(x => x.source_category).sort(), ["DATA_RECORDING","SAMPLE_CONTAINER"]);
const data = conflicts.find(x => x.source_category === "DATA_RECORDING");
assert.equal(data.taxonomy_proposed_cabinet, "Data & Recording");
assert.equal(data.desk_review_recommendation, "Visual Aids");
assert.equal(data.membership_review_current_proposal, "REVIEW REQUIRED");
const sample = conflicts.find(x => x.source_category === "SAMPLE_CONTAINER");
assert.equal(sample.taxonomy_proposed_cabinet, "Samples & Containers");
assert.equal(sample.desk_review_recommendation, "Storage & Lab Support");
assert.equal(sample.membership_review_current_proposal, "REVIEW REQUIRED");
assert.equal(review.filter(x => x.alignment_status === "DESK_RECOMMENDATION_MATCHES_TAXONOMY").length, 43);
console.log("LabVerse Biology stockroom cabinet desk review: PASS");
console.log("45 categories; 233/233 unique apparatus/specimen/slide/visual-aid/reagent references resolve; names/types and raw categories match.");
console.log("43 aligned proposals; 2 conflicts retained for Biology expert review; zero approvals.");
