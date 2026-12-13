import {mkdir, readFile, rm, writeFile} from "node:fs/promises";
import path from "node:path";
import {fileURLToPath} from "node:url";

const appRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const repositoryRoot = path.resolve(appRoot, "..");
const sourcePath = path.join(repositoryRoot, "dashboard", "data", "inventory.json");
const generatedRoot = path.join(appRoot, "src", "generated");
const subjectsRoot = path.join(generatedRoot, "subjects");
const subjectKeys = ["physics", "chemistry", "biology"];

async function main() {
  const source = JSON.parse(await readFile(sourcePath, "utf8"));
  if (!source || typeof source !== "object" || !source.subjects || !source.stats || !source.traceabilityCoverage) {
    throw new Error("Canonical dashboard inventory is missing required catalogue sections.");
  }
  const summary = {
    schemaVersion: 1,
    source: "dashboard/data/inventory.json",
    stats: {rbseTaskIds: source.stats.rbseTaskIds},
    traceabilityCoverage: source.traceabilityCoverage,
    subjects: {}
  };
  for (const key of subjectKeys) {
    const subject = source.subjects[key];
    if (!subject || !Array.isArray(subject.inventory) || !Array.isArray(subject.reagents) || !Array.isArray(subject.tasks)) {
      throw new Error("Canonical inventory is missing required arrays for subject: " + key);
    }
    summary.subjects[key] = {
      name: subject.name,
      accent: subject.accent,
      sourceNote: subject.sourceNote,
      inventoryCount: subject.inventory.length,
      reagentCount: subject.reagents.length,
      taskCount: subject.tasks.length,
      tasks: subject.tasks.map(({id, class: curriculumClass, title, sourcePages}) => ({
        id, class: curriculumClass, title, sourcePages
      }))
    };
  }
  await rm(generatedRoot, {recursive: true, force: true});
  await mkdir(subjectsRoot, {recursive: true});
  await writeFile(path.join(generatedRoot, "inventory-summary.json"), JSON.stringify(summary), "utf8");
  for (const key of subjectKeys) {
    const {name, accent, sourceNote, inventory, reagents, tasks} = source.subjects[key];
    await writeFile(path.join(subjectsRoot, key + ".json"),
      JSON.stringify({name, accent, sourceNote, inventory, reagents, tasks}), "utf8");
  }
  console.log("Generated 1 lightweight summary and 3 subject catalogue chunks from the canonical inventory.");
  console.log("Summary task count: " + source.stats.rbseTaskIds + "; full item rows: " +
    subjectKeys.reduce((sum, key) => sum + source.subjects[key].inventory.length + source.subjects[key].reagents.length, 0));
}
main().catch(error => {
  console.error(error);
  process.exitCode = 1;
});
