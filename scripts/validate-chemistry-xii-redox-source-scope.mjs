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
const [readback, taskRegister, matrix, practical] = await Promise.all([
  readCsv("data/catalogues/rbse_xii_chemistry_redox_method_source_readback_2026_11_29.csv"),
  readCsv("data/catalogues/rbse_xii_chemistry_traceability.csv"),
  readCsv("data/catalogues/rbse_chemistry_task_reagent_evidence_matrix.csv"),
  readCsv("data/curriculum/rbse_2026_27_practical_register_xi_xii.csv")
]);
const ids = ["RBSE-XII-CHEM-REDOX-01", "RBSE-XII-CHEM-REDOX-02"];
assert.equal(readback.length, 2);
assert.deepEqual(readback.map(x => x.rbse_task_id).sort(), ids);
assert.ok(readback.every(x => x.rbse_selection_rule === "NOT_SPECIFIED_BY_RBSE_SOURCE"));
assert.ok(readback.every(x => x.rbse_source_sha256 === "2249c6233817ba625460a97b1fab829d57d5ce6842a19bb12be80794c40e7e34"));
assert.ok(readback.every(x => x.method_support_boundary.includes("SUPPORTING_SOURCE_ONLY_NOT_RBSE_AUTHORIZATION")));
assert.ok(readback.every(x => x.rights_boundary.includes("NO_LABVERSE_REUSE_PERMISSION_RECORDED")));
assert.ok(readback.every(x => x.safety_boundary.startsWith("NOT_CLEARED")));
assert.ok(readback.every(x => x.review_status.startsWith("PENDING_")));
for (const id of ids) {
  const task = taskRegister.find(x => x.rbse_task_id === id);
  const reagent = matrix.find(x => x.rbse_task_id === id);
  assert.ok(task && reagent, id + ": missing master record");
  assert.equal(task.task_group, "REDOX_SUBTASK");
  assert.equal(task.choice_group, "REDOX_10_MARK_BLOCK");
  assert.equal(reagent.task_group, "REDOX_SUBTASK");
  assert.equal(reagent.choice_group, "REDOX_10_MARK_BLOCK");
}
const row = practical.find(x => x.class === "XII" && x.subject === "Chemistry" && x.practical_kind === "REDOX_TITRATION");
assert.ok(row, "RBSE XII Chemistry redox practical row is missing");
assert.equal(row.source_alternatives, "", "RBSE did not print OR between the redox sub-items");
assert.match(row.source_title, /oxalic[- ]acid/i);
assert.match(row.source_title, /ferrous ammonium sulphate/i);
assert.match(row.notes, /NOT_SPECIFIED_BY_RBSE_SOURCE/);
const options = taskRegister.filter(x => ["RBSE-XII-CHEM-OPT-01","RBSE-XII-CHEM-OPT-02","RBSE-XII-CHEM-OPT-03","RBSE-XII-CHEM-OPT-04"].includes(x.rbse_task_id));
assert.equal(options.length, 4, "The separate four-mark OR block must remain intact");
assert.ok(options.every(x => x.task_group === "OR_OPTION" && x.choice_group === "FOUR_MARK_OR_BLOCK"));
assert.ok(taskRegister.filter(x => x.task_group === "REDOX_SUBTASK").every(x => x.choice_group === "REDOX_10_MARK_BLOCK"));
console.log("LabVerse Class XII Chemistry redox source-scope audit: PASS");
console.log("Two task IDs are retained as listed sub-items; selection rule stays unspecified; four-mark OR block unchanged.");
console.log("NCERT method support remains documentary only; rights, safety, expert approval and implementation remain gated.");
