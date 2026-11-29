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
  readCsv("data/catalogues/physics_stockroom_cabinet_desk_review_2026_11_29.csv"),
  readCsv("data/catalogues/stockroom_category_taxonomy_2026_11_23.csv"),
  readCsv("data/catalogues/stockroom_category_membership_review_2026_11_23.csv")
]);
const inventory = JSON.parse(await readFile(new URL("dashboard/data/inventory.json", root), "utf8")).subjects.physics.inventory;
assert.equal(review.length, 60, "Expected all 60 Physics category rows");
assert.equal(new Set(review.map(x => x.source_category)).size, 60, "Physics category keys must be unique");
const taxonomyRows = taxonomy.filter(x => x.subject === "physics");
const membershipRows = membership.filter(x => x.subject === "physics");
assert.equal(taxonomyRows.length, 60);
assert.equal(membershipRows.length, 60);
const taxonomyMap = new Map(taxonomyRows.map(x => [x.source_category, x]));
const memberMap = new Map(membershipRows.map(x => [x.source_category, x]));
const itemMap = new Map(inventory.map(x => [x.id, x]));
assert.equal(inventory.length, 105, "Current Physics read-model record count changed; review must be refreshed");
let countSum = 0;
const allIds = [];
for (const row of review) {
  const category = row.source_category;
  const t = taxonomyMap.get(category);
  const m = memberMap.get(category);
  assert.ok(t && m, category + ": taxonomy/membership row missing");
  assert.equal(row.subject, "physics");
  assert.equal(Number(row.item_count), Number(m.item_count), category + ": count must match membership register");
  assert.equal(Number(row.item_count), Number(t.item_count), category + ": count must match taxonomy");
  assert.equal(row.taxonomy_proposed_cabinet, t.proposed_cabinet);
  assert.equal(row.membership_review_current_proposal, m.current_proposed_cabinet);
  assert.equal(row.desk_review_recommendation, m.desk_review_recommendation);
  assert.equal(row.member_ids, m.member_ids);
  assert.equal(row.member_names_and_types, m.member_names_and_types);
  assert.equal(row.member_evidence_states, m.member_evidence_states);
  assert.equal(row.membership_consistency_check, m.consistency_check);
  assert.equal(row.desk_review_status, "PENDING_QUALIFIED_PHYSICS_SUBJECT_REVIEW");
  assert.match(row.scope_boundary, /NAVIGATION_METADATA_ONLY/);
  assert.equal(row.scope_boundary, "NAVIGATION_METADATA_ONLY; NOT_EXPERT_APPROVED; NOT_PHYSICAL_STOCK; NOT_PROCUREMENT; NOT_SAFETY_OR_METHOD_APPROVAL; NOT_3D_ASSET_OR_RUNTIME");
  const ids = split(row.member_ids);
  assert.equal(ids.length, Number(row.item_count), category + ": member ID count mismatch");
  for (const id of ids) {
    const item = itemMap.get(id);
    assert.ok(item, category + ": unresolved Physics item " + id);
    assert.equal(item.category, category, id + ": raw inventory category changed");
    assert.equal(item.type, "apparatus", id + ": unexpected record type");
    assert.ok(row.member_names_and_types.includes(item.name + " [apparatus]"), id + ": member display name/type mismatch");
    allIds.push(id);
  }
  countSum += ids.length;
  const aligned = row.desk_review_recommendation === row.taxonomy_proposed_cabinet;
  assert.equal(row.alignment_status, aligned ? "DESK_REVIEW_RECOMMENDATION_MATCHES_TAXONOMY" : "CONFLICTING_PROPOSALS_REVIEW_REQUIRED");
}
assert.equal(countSum, 105);
assert.equal(allIds.length, 105);
assert.equal(new Set(allIds).size, 105, "Physics stockroom IDs must not duplicate across categories");
const conflicts = review.filter(x => x.alignment_status === "CONFLICTING_PROPOSALS_REVIEW_REQUIRED");
assert.deepEqual(conflicts.map(x => x.source_category).sort(), ["ALIGNMENT","LIQUID_TRANSFER"]);
const alignment = conflicts.find(x => x.source_category === "ALIGNMENT");
assert.equal(alignment.taxonomy_proposed_cabinet, "Alignment & Levelling");
assert.equal(alignment.desk_review_recommendation, "Mechanics, Oscillations & Waves");
assert.equal(alignment.membership_review_current_proposal, "REVIEW REQUIRED");
const liquid = conflicts.find(x => x.source_category === "LIQUID_TRANSFER");
assert.equal(liquid.taxonomy_proposed_cabinet, "Liquid Handling & Transfer");
assert.equal(liquid.desk_review_recommendation, "Fluids & Materials");
assert.equal(liquid.membership_review_current_proposal, "REVIEW REQUIRED");
assert.equal(review.filter(x => x.alignment_status === "DESK_RECOMMENDATION_MATCHES_TAXONOMY").length, 58);
console.log("LabVerse Physics stockroom cabinet desk review: PASS");
console.log("60 categories; 105/105 unique apparatus IDs resolve; names/types and raw categories match inventory; 58 aligned proposals; 2 conflicts retained for Physics expert review; zero approvals.");
