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
  assert.ok(headers?.length, path + ": missing header");
  assert.equal(new Set(headers).size, headers.length, path + ": duplicate header");
  for (const record of records) assert.equal(record.length, headers.length, path + ": inconsistent column count");
  return records.filter(record => record.some(cell => cell.length)).map(record => Object.fromEntries(headers.map((header, i) => [header, record[i] ?? ""])));
}
const [taxonomy, physics, chemistry, biology] = await Promise.all([
  readCsv("data/catalogues/stockroom_category_taxonomy_2026_11_23.csv"),
  readCsv("data/catalogues/physics_stockroom_cabinet_desk_review_2026_11_29.csv"),
  readCsv("data/catalogues/chemistry_stockroom_cabinet_desk_review_2026_11_29.csv"),
  readCsv("data/catalogues/biology_stockroom_cabinet_desk_review_2026_11_29.csv")
]);
const status = JSON.parse(await readFile(new URL("dashboard/data/stockroom-review-status.json", root), "utf8"));
assert.equal(status.schema_version, 1);
assert.equal(status.review_snapshot, "2026-11-29");
const ledgers = { physics: physics, chemistry: chemistry, biology: biology };
for (const subject of ["physics", "chemistry", "biology"]) {
  const taxonomyRows = taxonomy.filter(row => row.subject === subject);
  assert.equal(status.subjects[subject].category_review_count, taxonomyRows.length, subject + ": category count drift");
  const ledger = ledgers[subject];
  const expectedConflicts = ledger.filter(row => row.alignment_status === "CONFLICTING_PROPOSALS_REVIEW_REQUIRED");
  const statusCategories = status.subjects[subject].categories;
  assert.deepEqual(Object.keys(statusCategories).sort(), expectedConflicts.map(row => row.source_category).sort(), subject + ": UI conflict categories must match the desk-review ledger exactly");
  for (const row of expectedConflicts) {
    const entry = statusCategories[row.source_category];
    const sourceTaxonomy = taxonomyRows.find(item => item.source_category === row.source_category);
    assert.ok(sourceTaxonomy, row.source_category + ": taxonomy category missing");
    assert.equal(entry.status, "CONFLICTING_PROPOSALS_REVIEW_REQUIRED");
    assert.equal(entry.taxonomy_cabinet, row.taxonomy_proposed_cabinet);
    assert.equal(entry.taxonomy_cabinet, sourceTaxonomy.proposed_cabinet);
    assert.equal(entry.desk_review_candidate, row.desk_review_recommendation);
    assert.deepEqual(entry.member_ids, row.member_ids.split(";").filter(Boolean));
    assert.equal(entry.desk_review_status, row.desk_review_status);
    assert.equal(entry.desk_review_status, "PENDING_QUALIFIED_" + subject.toUpperCase() + "_SUBJECT_REVIEW");
  }
}
assert.equal(Object.keys(status.subjects).length, 3);
assert.deepEqual(status.sources, [
  "data/catalogues/physics_stockroom_cabinet_desk_review_2026_11_29.csv",
  "data/catalogues/biology_stockroom_cabinet_desk_review_2026_11_29.csv",
  "data/catalogues/stockroom_category_taxonomy_2026_11_23.csv"
]);
assert.match(status.boundary, /NOT_EXPERT_APPROVED/);
assert.match(status.boundary, /NOT_PHYSICAL_STOCK/);
assert.match(status.boundary, /NOT_SAFETY_OR_METHOD_APPROVAL/);
const conflictCount = Object.values(status.subjects).reduce((count, subject) => count + Object.keys(subject.categories).length, 0);
assert.equal(conflictCount, 4);
console.log("LabVerse stockroom review-status data contract: PASS");
console.log("4 conflict categories resolve to the exact current desk-review ledgers; Chemistry has none; all four remain pending qualified expert review.");
console.log("The UI status is navigation disclosure only and does not alter taxonomy, item identity, physical stock, safety or 3D/runtime readiness.");
