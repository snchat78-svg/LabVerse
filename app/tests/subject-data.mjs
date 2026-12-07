import assert from "node:assert/strict";
import {readFile} from "node:fs/promises";
import path from "node:path";

const appRoot = process.cwd();
const repositoryRoot = path.resolve(appRoot, "..");
const source = JSON.parse(await readFile(path.join(repositoryRoot, "dashboard", "data", "inventory.json"), "utf8"));
const generatedRoot = path.join(appRoot, "src", "generated");
const summary = JSON.parse(await readFile(path.join(generatedRoot, "inventory-summary.json"), "utf8"));
const subjectKeys = ["physics", "chemistry", "biology"];

assert.equal(summary.schemaVersion, 1);
assert.equal(summary.source, "dashboard/data/inventory.json");
assert.equal(summary.stats.rbseTaskIds, source.stats.rbseTaskIds);
assert.deepEqual(summary.traceabilityCoverage, source.traceabilityCoverage);

for (const key of subjectKeys) {
  const canonical = source.subjects[key];
  const generated = JSON.parse(await readFile(path.join(generatedRoot, "subjects", key + ".json"), "utf8"));
  assert.deepEqual(generated, {
    name: canonical.name,
    accent: canonical.accent,
    sourceNote: canonical.sourceNote,
    inventory: canonical.inventory,
    reagents: canonical.reagents,
    tasks: canonical.tasks
  }, key + " generated subject payload must preserve the canonical data exactly");

  assert.equal(summary.subjects[key].name, canonical.name);
  assert.equal(summary.subjects[key].accent, canonical.accent);
  assert.equal(summary.subjects[key].sourceNote, canonical.sourceNote);
  assert.equal(summary.subjects[key].inventoryCount, canonical.inventory.length);
  assert.equal(summary.subjects[key].reagentCount, canonical.reagents.length);
  assert.equal(summary.subjects[key].taskCount, canonical.tasks.length);
  assert.deepEqual(summary.subjects[key].tasks, canonical.tasks.map(({id, class: curriculumClass, title, sourcePages}) => ({
    id, class: curriculumClass, title, sourcePages
  })));
}

console.log("Generated subject-data integrity: PASS");
console.log("Canonical task IDs checked: " + source.stats.rbseTaskIds);
console.log("Inventory and reagent records checked: " +
  subjectKeys.reduce((sum, key) => sum + source.subjects[key].inventory.length + source.subjects[key].reagents.length, 0));
console.log("Full subject task/item payloads and dashboard summary match the canonical inventory.");
