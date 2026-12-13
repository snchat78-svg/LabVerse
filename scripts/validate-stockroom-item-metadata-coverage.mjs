import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const root = new URL("../", import.meta.url);
const inventoryPath = "dashboard/data/inventory.json";
const auditPath = "data/catalogues/stockroom_item_metadata_coverage_2026_12_08.csv";
const inventory = JSON.parse(await readFile(new URL(inventoryPath, root), "utf8"));
const headers = [
  "subject", "collection", "item_id", "item_name", "source_category", "record_type",
  "source_reference", "evidence_state", "record_status", "safety_field_state", "safety_note",
  "procurement_field_state", "procurement_status", "quantity_field_state", "quantity_value",
  "linked_task_count", "linked_task_ids", "linked_class_values", "task_link_state"
];
const csvCell = value => `"${String(value ?? "").replace(/"/g, '""')}"`;
const fieldState = (record, key) => !Object.hasOwn(record, key)
  ? "FIELD_NOT_PRESENT"
  : record[key] === null || String(record[key]).trim() === ""
    ? "PRESENT_EMPTY"
    : "VALUE_RECORDED";

const expectedRows = [];
const subjectTotals = {};
const globalIds = new Set();
const classCoverage = { XI_ONLY: 0, XII_ONLY: 0, BOTH: 0 };
let taskReferenceOccurrences = 0;
let uniqueLinkedIds = 0;
let danglingReferences = 0;

for (const [subject, data] of Object.entries(inventory.subjects)) {
  const records = [
    ...(data.inventory ?? []).map(record => ({ collection: "inventory", record })),
    ...(data.reagents ?? []).map(record => ({ collection: "reagents", record }))
  ];
  const ownIds = new Set(records.map(({ record }) => record.id));
  assert.equal(ownIds.size, records.length, subject + ": duplicate IDs inside subject catalogue");

  const taskMap = new Map();
  for (const task of data.tasks ?? []) {
    for (const itemId of task.sourceItemIds ?? []) {
      taskReferenceOccurrences += 1;
      if (!ownIds.has(itemId)) danglingReferences += 1;
      if (!taskMap.has(itemId)) taskMap.set(itemId, new Map());
      taskMap.get(itemId).set(task.id, task);
    }
  }
  uniqueLinkedIds += taskMap.size;
  for (const [itemId, taskMapForItem] of taskMap) {
    assert.ok(ownIds.has(itemId), subject + ": unresolved task item reference " + itemId);
    const classes = new Set([...taskMapForItem.values()].map(task => task.class));
    if (classes.has("XI") && classes.has("XII")) classCoverage.BOTH += 1;
    else if (classes.has("XI")) classCoverage.XI_ONLY += 1;
    else if (classes.has("XII")) classCoverage.XII_ONLY += 1;
  }

  subjectTotals[subject] = {
    inventory: (data.inventory ?? []).length,
    reagents: (data.reagents ?? []).length,
    tasks: (data.tasks ?? []).length,
    linkedInventory: (data.inventory ?? []).filter(record => taskMap.has(record.id)).length,
    unlinkedInventory: (data.inventory ?? []).filter(record => !taskMap.has(record.id)).length,
    taskReferenceOccurrences: (data.tasks ?? []).reduce((n, task) => n + (task.sourceItemIds ?? []).length, 0)
  };

  for (const { collection, record } of records) {
    assert.ok(record.id && record.name && record.category && record.source && record.evidence && record.type,
      subject + ": missing stable identity or provenance/evidence label");
    assert.ok(!globalIds.has(record.id), "duplicate ID across subjects: " + record.id);
    globalIds.add(record.id);
    const links = [...(taskMap.get(record.id)?.values() ?? [])].sort((a, b) => a.id.localeCompare(b.id));
    const classes = [...new Set(links.map(task => task.class).filter(Boolean))].sort();
    expectedRows.push({
      subject, collection, item_id: record.id, item_name: record.name, source_category: record.category,
      record_type: record.type, source_reference: record.source, evidence_state: record.evidence, record_status: record.status,
      safety_field_state: fieldState(record, "safety"), safety_note: record.safety,
      procurement_field_state: fieldState(record, "procurement"), procurement_status: record.procurement,
      quantity_field_state: fieldState(record, "quantity"), quantity_value: record.quantity,
      linked_task_count: links.length, linked_task_ids: links.map(task => task.id).join(";"),
      linked_class_values: classes.join(";"),
      task_link_state: links.length ? "LINKED_IN_CURRENT_TASK_READ_MODEL" : "NO_TASK_LINK_IN_CURRENT_TASK_READ_MODEL"
    });
  }
}

const expectedCsv = [
  headers.join(","),
  ...expectedRows.map(row => headers.map(key => csvCell(row[key])).join(","))
].join("\n") + "\n";
const committedCsv = await readFile(new URL(auditPath, root), "utf8");
assert.equal(committedCsv, expectedCsv, "Item metadata audit is stale; regenerate from the canonical inventory");

assert.equal(expectedRows.length, 515);
assert.equal(globalIds.size, 515);
assert.equal(taskReferenceOccurrences, 1283);
assert.equal(uniqueLinkedIds, 287);
assert.equal(danglingReferences, 0);
assert.deepEqual(subjectTotals, {
  physics: { inventory: 105, reagents: 0, tasks: 80, linkedInventory: 95, unlinkedInventory: 10, taskReferenceOccurrences: 550 },
  chemistry: { inventory: 53, reagents: 124, tasks: 41, linkedInventory: 45, unlinkedInventory: 8, taskReferenceOccurrences: 351 },
  biology: { inventory: 175, reagents: 58, tasks: 50, linkedInventory: 147, unlinkedInventory: 28, taskReferenceOccurrences: 382 }
});
assert.deepEqual(classCoverage, { XI_ONLY: 111, XII_ONLY: 101, BOTH: 75 });
assert.equal(expectedRows.filter(row => row.safety_field_state === "VALUE_RECORDED").length, 331);
assert.equal(expectedRows.filter(row => row.procurement_field_state === "VALUE_RECORDED").length, 105);
assert.equal(expectedRows.filter(row => row.quantity_field_state === "VALUE_RECORDED").length, 228);
assert.equal(expectedRows.filter(row => row.task_link_state === "NO_TASK_LINK_IN_CURRENT_TASK_READ_MODEL").length, 228);
assert.equal(expectedRows.filter(row => row.collection === "reagents").length, 182);

console.log("LabVerse stockroom item metadata coverage audit: PASS");
console.log("515 unique records; 1,283 task-reference occurrences; 287 unique linked IDs; 0 dangling references.");
console.log("Inventory items without task links: 46; reagent-reference rows without task links: 182.");
console.log("Class coverage: XI-only 111; XII-only 101; both XI/XII 75.");
console.log("Safety notes recorded: 331/515; procurement fields recorded: 105/515 (all explicitly NOT_ESTABLISHED_BY_ITEM_SCHEDULE); quantity recorded: 228/515.");
