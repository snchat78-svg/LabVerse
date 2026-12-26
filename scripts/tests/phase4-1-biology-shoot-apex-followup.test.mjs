import test from "node:test";
import assert from "node:assert/strict";
import {spawnSync} from "node:child_process";
import {readFile} from "node:fs/promises";
const root=new URL("../../",import.meta.url);
test("SPEC-149 cross-view shoot-apex meristem candidate validator passes",()=>{
 const r=spawnSync(process.execPath,["scripts/validate-phase4-1-biology-shoot-apex-followup.mjs"],{cwd:new URL("../../",import.meta.url),encoding:"utf8"});
 assert.equal(r.status,0,r.stderr||r.stdout);assert.match(r.stdout,/SPEC-149 shoot-apex meristem role audit: PASS/);
});
test("shoot-apex candidate remains meristem-role-only and unpromoted",async()=>{
 const [ledger,report]=await Promise.all([
  readFile(new URL("data/catalogues/phase4_1_unlinked_item_followup_biology_shoot_apex_2026_12_25.csv",root),"utf8"),
  readFile(new URL("docs/PHASE_4_1_UNLINKED_ITEM_FOLLOWUP_BIOLOGY_SHOOT_APEX_2026_12_25.md",root),"utf8")
 ]);
 assert.match(ledger,/POSSIBLE_ROLE_OR_VARIANT/);assert.match(ledger,/NOT_PROMOTED/);
 assert.match(ledger,/NOT_VISUALLY_CHECKED_THIS_PASS/);assert.ok(ledger.includes('"FALSE","FALSE"'));
 assert.match(report,/does not explicitly name meristem/i);assert.match(report,/not an onion-root-tip or grasshopper mitosis slide/);
 assert.match(report,/not an apical-bud-removal setup/);assert.ok(report.includes("specimen is dicot"));
});
test("canonical candidate count and source-view preservation are exact",()=>{
 const r=spawnSync(process.execPath,["scripts/validate-phase4-1-biology-shoot-apex-followup.mjs"],{cwd:new URL("../../",import.meta.url),encoding:"utf8"});
 assert.equal(r.status,0,r.stderr||r.stdout);assert.match(r.stdout,/SP-04 candidate count 12/);
 assert.match(r.stdout,/SPEC-077 preserved/);
});

test("SPEC-149 decision preserves candidate-only semantics and open approval gates",async()=>{
 const source=await readFile(new URL("data/catalogues/rbse_xi_biology_spotting_candidate_adjudication_2026_11_30.csv",root),"utf8");
 const rows=source.split(/\r?\n/).filter(line=>line.includes('"NCERT-BIO-WM-SPEC-149"'));
 assert.equal(rows.length,1,"SPEC-149 must have one SP-04 decision row");
 const row=rows[0];
 assert.match(row,/"POSSIBLE_ROLE_OR_VARIANT"/);
 assert.match(row,/"NOT_APPROVED","NOT_PROMOTED"/);\n assert.match(row,/,"","NOT_VISUALLY_CHECKED_THIS_PASS"/,"exact catalogue item ID must remain blank while detail page is uninspected");
 assert.match(row,/"NOT_VERIFIED","NOT_VERIFIED"/);
 assert.match(row,/not explicitly name meristem or shoot apex/i);
 assert.match(row,/not mapped to SP-05 .* or SP-07/);
 assert.match(row,/Detail page 171 remains uninspected/);
});
