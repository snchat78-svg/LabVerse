import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import {
  LEDGER_PATH, GAP_PATH, TRACE_PATH, PAGE_PATH, INVENTORY_PATH,
  parseCsv, validateExp17Provenance
} from "../validate-rbse-xi-physics-exp17-formula-provenance.mjs";

const root = new URL("../../", import.meta.url);
async function fixtures() {
  const [ledger, gaps, traceability, pageAdjudication, inventory] = await Promise.all([
    readFile(new URL(LEDGER_PATH, root), "utf8"),
    readFile(new URL(GAP_PATH, root), "utf8"),
    readFile(new URL(TRACE_PATH, root), "utf8"),
    readFile(new URL(PAGE_PATH, root), "utf8"),
    readFile(new URL(INVENTORY_PATH, root), "utf8")
  ]);
  return {
    ledger: parseCsv(ledger, LEDGER_PATH),
    gaps: parseCsv(gaps, GAP_PATH),
    traceability: parseCsv(traceability, TRACE_PATH),
    pageAdjudication: parseCsv(pageAdjudication, PAGE_PATH),
    inventory: JSON.parse(inventory)
  };
}
const clone = value => structuredClone(value);

test("CSV parser preserves quoted commas and escaped quotation marks", () => {
  const rows = parseCsv('a,b\n1,"two, ""quoted"""\n');
  assert.equal(rows[0].b, 'two, "quoted"');
});

test("EXP-17 provenance audit passes against canonical RBSE and inventory ledgers", async () => {
  assert.equal(validateExp17Provenance(await fixtures()), true);
});

test("validator rejects silent implementation of the unresolved 2025-26 liquid branch", async () => {
  const data = await fixtures();
  const altered = clone(data);
  altered.ledger.find(row => row.record_id === "EXP17-2025-LIQUID").implementation_gate = "PART_B_IMPLEMENTED";
  assert.throws(() => validateExp17Provenance(altered), /DO_NOT_IMPLEMENT_LIQUID_BRANCH/);
});

test("validator rejects treating the 2018 kit manual as a corrigendum", async () => {
  const data = await fixtures();
  const altered = clone(data);
  altered.ledger.find(row => row.record_id === "EXP17-2018-LIQUID").consistency_status = "CORRECTED_BY_2018_MANUAL";
  assert.throws(() => validateExp17Provenance(altered), /CROSS_EDITION_DISCREPANCY_REPEATS/);
});

test("validator preserves the existing one-to-many inventory and traceability links", async () => {
  const data = await fixtures();
  const altered = clone(data);
  altered.traceability.find(row => row.rbse_task_id === "RBSE-XI-PHY-EXP-17")
    .candidate_ncert_source_item_ids += ";NCERT-PHY-KIT-025";
  assert.throws(() => validateExp17Provenance(altered), /traceability candidate IDs changed/);
});

test("validator keeps the weight-box candidate review-only and unpromoted", async () => {
  const data = await fixtures();
  const altered = clone(data);
  altered.gaps.find(row => row.rbse_task_id === "RBSE-XI-PHY-EXP-17")
    .additional_kit_item_ids_to_consider_not_auto_link = "";
  assert.throws(() => validateExp17Provenance(altered), /NCERT-PHY-KIT-025/);
});

test("validator rejects any claim that the RBSE title page approves the NCERT method", async () => {
  const data = await fixtures();
  const altered = clone(data);
  altered.ledger.find(row => row.record_id === "EXP17-RBSE-BOUNDARY").consistency_status = "RBSE_METHOD_APPROVED";
  assert.throws(() => validateExp17Provenance(altered), /source audit must not convert candidate evidence into an approval/);
});


test("EXP-17 canonical state is browser-tested but remains student-input and expert-review pending", async () => {
  const data = await fixtures();
  const inventoryTask = data.inventory.subjects.physics.tasks.find(row => row.id === "RBSE-XI-PHY-EXP-17");
  const trace = data.traceability.find(row => row.rbse_task_id === "RBSE-XI-PHY-EXP-17");
  assert.equal(inventoryTask.status, "CALCULATOR_IMPLEMENTED; STUDENT_INPUT_ONLY; DOMAIN_REVIEW_PENDING; CI_BROWSER_TESTED");
  assert.equal(trace.implementation_status, "CALCULATOR_IMPLEMENTED; STUDENT_INPUT_ONLY; DOMAIN_REVIEW_PENDING; CI_BROWSER_TESTED");
  assert.equal(trace.expert_review_status, "NEEDS_PHYSICS_SUBJECT_EXPERT_REVIEW");
  assert.deepEqual(inventoryTask.sourceItemIds, [
    "NCERT-PHY-KIT-032", "NCERT-PHY-KIT-031", "NCERT-PHY-KIT-006",
    "NCERT-PHY-KIT-029", "NCERT-PHY-KIT-034", "NCERT-PHY-KIT-035",
    "NCERT-PHY-KIT-049", "NCERT-PHY-KIT-014", "NCERT-PHY-KIT-015"
  ]);
});
