import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
const root = new URL("../", import.meta.url);
async function readCsv(path) {
  const source = await readFile(new URL(path, root), "utf8");
  const rows = []; let row = [], value = "", quoted = false;
  for (let i = 0; i < source.length; i += 1) {
    const char = source[i];
    if (quoted) {
      if (char === '"' && source[i + 1] === '"') { value += '"'; i += 1; }
      else if (char === '"') quoted = false;
      else value += char;
    } else if (char === '"') quoted = true;
    else if (char === ",") { row.push(value); value = ""; }
    else if (char === "\n") { row.push(value.replace(/\r$/, "")); rows.push(row); row = []; value = ""; }
    else if (char !== "\r") value += char;
  }
  if (quoted) throw new Error(path + ": unterminated CSV quote");
  if (value.length || row.length) { row.push(value.replace(/\r$/, "")); rows.push(row); }
  const headers = rows.shift();
  assert.ok(headers?.length, path + ": missing headers");
  assert.equal(new Set(headers).size, headers.length, path + ": duplicate headers");
  for (const record of rows) assert.equal(record.length, headers.length, path + ": inconsistent column count");
  return rows.filter(record => record.some(cell => cell.length)).map(record => Object.fromEntries(headers.map((header, index) => [header, record[index] ?? ""])));
}
const split = value => (value || "").split(";").map(value => value.trim()).filter(Boolean);
const candidatePath = "data/catalogues/rbse_xi_biology_spotting_candidate_adjudication_2026_11_30.csv";
const [gaps, spec, audit, practicalCross, decisions] = await Promise.all([
  readCsv("data/catalogues/biology_task_level_gap_register.csv"),
  readCsv("data/catalogues/ncert_biology_with_microscope_spec_items.csv"),
  readCsv("data/catalogues/ncert_biology_with_microscope_index_audit_2026_11_10.csv"),
  readCsv("data/catalogues/rbse_biology_practical_register_task_crosswalk_2026_11_30.csv"),
  readCsv(candidatePath)
]);
const inventory = JSON.parse(await readFile(new URL("dashboard/data/inventory.json", root), "utf8"));
const tasks = new Map(inventory.subjects.biology.tasks.map(task => [task.id, task]));
const gapMap = new Map(gaps.map(row => [row.rbse_task_id, row]));
const specMap = new Map(spec.map(row => [row.source_row_id, row]));
const auditMap = new Map(audit.map(row => [row.source_id, row]));
const taskIds = ["RBSE-XI-BIO-SP-01","RBSE-XI-BIO-SP-02","RBSE-XI-BIO-SP-03","RBSE-XI-BIO-SP-04","RBSE-XI-BIO-SP-05","RBSE-XI-BIO-SP-06","RBSE-XI-BIO-SP-07","RBSE-XI-BIO-SP-08","RBSE-XI-BIO-SP-09"];
const expected = {
  "RBSE-XI-BIO-SP-01": { direct:1, possible:3, no:0, gaps:1 },
  "RBSE-XI-BIO-SP-02": { direct:15, possible:1, no:0, gaps:2 },
  "RBSE-XI-BIO-SP-03": { direct:14, possible:4, no:0, gaps:1 },
  "RBSE-XI-BIO-SP-04": { direct:5, possible:7, no:0, gaps:2 },
  "RBSE-XI-BIO-SP-05": { direct:4, possible:2, no:0, gaps:1 },
  "RBSE-XI-BIO-SP-06": { direct:8, possible:1, no:6, gaps:2 },
  "RBSE-XI-BIO-SP-07": { direct:0, possible:8, no:2, gaps:4 },
  "RBSE-XI-BIO-SP-08": { direct:1, possible:1, no:0, gaps:2 },
  "RBSE-XI-BIO-SP-09": { direct:1, possible:0, no:0, gaps:2 }
};
assert.equal(spec.length,177,"Biology-with-microscope source catalogue row count changed");
assert.equal(audit.length,177,"Biology index-audit row count changed");
assert.equal(decisions.length,101);
const candidateRows = decisions.filter(row => row.record_type === "CANDIDATE_DECISION");
const gapRows = decisions.filter(row => row.record_type === "REQUIREMENT_GAP");
assert.equal(candidateRows.length,84);
assert.equal(gapRows.length,17);
assert.equal(new Set(decisions.map(row => row.record_id)).size,decisions.length);
assert.deepEqual([...new Set(decisions.map(row=>row.rbse_task_id))].sort(),taskIds.slice().sort());
assert.equal(new Set(candidateRows.map(row=>row.catalogue_candidate_item_id)).size,72);
const sourceRowsByTask = id => practicalCross.filter(row=>row.canonical_task_id===id);
for(const taskId of taskIds){
  const task=tasks.get(taskId), taskGap=gapMap.get(taskId);
  assert.ok(task && taskGap,taskId+": task/gap register missing");
  const rows=candidateRows.filter(row=>row.rbse_task_id===taskId);
  const rowGaps=gapRows.filter(row=>row.rbse_task_id===taskId);
  const ids=rows.map(row=>row.catalogue_candidate_item_id).sort();
  assert.deepEqual(ids,split(taskGap.candidate_source_item_ids).sort(),taskId+": preserve every original candidate ID exactly once");
  assert.deepEqual(task.sourceItemIds.slice().sort(),split(taskGap.candidate_source_item_ids).sort(),taskId+": dashboard sourceItemIds must remain unchanged");
  const originalRefs=sourceRowsByTask(taskId);
  assert.ok(originalRefs.length>=1);
  const expectedOrdinals=originalRefs.map(row=>row.source_register_subject_row_ordinal).filter(Boolean).sort();
  for(const row of rows){
    const item=specMap.get(row.catalogue_candidate_item_id), auditRow=auditMap.get(row.catalogue_candidate_item_id);
    assert.ok(item && auditRow,row.record_id+": item/audit not found");
    assert.equal(row.catalogue_item_label,item.source_item_label);
    assert.equal(row.catalogue_index_no,item.index_no);
    assert.equal(row.printed_manual_page,item.printed_manual_page);
    assert.equal(row.specification_pdf_page,item.pdf_page);
    assert.equal(row.labverse_category,item.labverse_category);
    assert.equal(row.catalogue_evidence_status,item.evidence_status);
    assert.equal(row.index_pdf_page,auditRow.index_pdf_page);
    assert.equal(row.index_audit_status,auditRow.index_audit_status);
    assert.equal(row.index_audit_source_sha256,auditRow.index_audit_source_sha256);
    assert.equal(row.detail_pdf_page_checked,auditRow.detail_pdf_page_checked);
    assert.equal(row.detail_visual_audit_status,auditRow.detail_visual_audit_status);
    assert.equal(row.detail_audit_note,auditRow.detail_audit_note);
    assert.deepEqual(split(row.rbse_source_row_ordinals).sort(),expectedOrdinals);
    assert.equal(row.exact_catalogue_item_ids,"");
    assert.equal(row.promotion_status,"NOT_PROMOTED");
    assert.equal(row.approval_status,"NOT_APPROVED");
    assert.equal(row.physical_stock_status,"NOT_ESTABLISHED");
    assert.equal(row.source_upload_identity_status,"HISTORICAL_UPLOAD_VARIANT_HASH_RECORDED; OFFICIAL_BYTE_IDENTITY_NOT_VERIFIED");
    assert.equal(row.rights_status,"NCERT_UPLOADED_CONTENT_REUSE_RIGHTS_PENDING");
    assert.equal(row.expert_review_status,"NEEDS_BIOLOGY_SUBJECT_EXPERT_REVIEW");
    assert.equal(row.index_audit_status,"VISUALLY_CONFIRMED_IN_CURRENT_UPLOAD");
  }
  const count={
    direct:rows.filter(row=>row.decision_class==="DIRECT_SOURCE_LABEL_CANDIDATE").length,
    possible:rows.filter(row=>row.decision_class==="POSSIBLE_ROLE_OR_VARIANT").length,
    no:rows.filter(row=>row.decision_class==="NO_VERIFIED_CATALOGUE_EQUIVALENT").length,
    gaps:rowGaps.length
  };
  assert.deepEqual(count,expected[taskId],taskId+": decision summary");
  assert.equal(task.candidateAdjudicationCrosswalkPath,candidatePath);
  assert.equal(task.candidateAdjudicationStatus,"LABEL_LEVEL_ADJUDICATION_RECORDED; NOT_EXPERT_APPROVED; NOT_EXACT_PHYSICAL_MATCH");
  assert.deepEqual(task.candidateAdjudicationCounts,{directSourceLabelCandidates:count.direct,possibleRoleOrVariantCandidates:count.possible,noVerifiedCatalogueEquivalentCandidates:count.no,requirementGapRecords:count.gaps});
  for(const gap of rowGaps){
    assert.equal(gap.catalogue_candidate_item_id,"");
    assert.equal(gap.decision_class,"NO_VERIFIED_CATALOGUE_EQUIVALENT");
    assert.equal(gap.promotion_status,"NOT_PROMOTED");
    assert.equal(gap.exact_catalogue_item_ids,"");
    assert.equal(gap.approval_status,"NOT_APPROVED");
    assert.equal(gap.physical_stock_status,"NOT_ESTABLISHED");
    assert.ok(gap.requirement_component && gap.decision_notes);
  }
}
const sp06Rows=candidateRows.filter(row=>row.rbse_task_id==="RBSE-XI-BIO-SP-06");
for(const row of sp06Rows) assert.deepEqual(split(row.rbse_source_row_ordinals),["40","41","42"]);
const total={
 direct:candidateRows.filter(row=>row.decision_class==="DIRECT_SOURCE_LABEL_CANDIDATE").length,
 possible:candidateRows.filter(row=>row.decision_class==="POSSIBLE_ROLE_OR_VARIANT").length,
 no:candidateRows.filter(row=>row.decision_class==="NO_VERIFIED_CATALOGUE_EQUIVALENT").length
};
assert.deepEqual(total,{direct:49,possible:27,no:8});
console.log("LabVerse Class XI Biology spotting catalogue-candidate adjudication: PASS");
console.log("84/84 candidate relationships reconciled against the 177-row catalogue and 177-row index audit; 72 unique source IDs retained.");
console.log("49 direct-label candidates; 27 possible role/variant candidates; 8 non-matching candidate decisions; 17 explicit requirement gaps.");
console.log("SP-06 retains its three RBSE source rows; all candidates remain unpromoted and review-gated.");
