import test from "node:test";
import assert from "node:assert/strict";
import {spawnSync} from "node:child_process";
import {readFile} from "node:fs/promises";
const root=new URL("../../",import.meta.url);
test("SPEC-148 cross-view Lotus petiole candidate audit validator passes",()=>{
 const r=spawnSync(process.execPath,["scripts/validate-phase4-1-biology-lotus-petiole-followup.mjs"],{cwd:new URL("../../",import.meta.url),encoding:"utf8"});
 assert.equal(r.status,0,r.stderr||r.stdout);assert.match(r.stdout,/SPEC-148 Lotus petiole slide-role audit: PASS/);
});
test("Lotus aerenchyma is a possible ground-tissue role candidate only, not promoted",async()=>{
 const [ledger,report]=await Promise.all([
  readFile(new URL("data/catalogues/phase4_1_unlinked_item_followup_biology_lotus_petiole_2026_12_25.csv",root),"utf8"),
  readFile(new URL("docs/PHASE_4_1_UNLINKED_ITEM_FOLLOWUP_BIOLOGY_LOTUS_PETIOLE_2026_12_25.md",root),"utf8")
 ]);
 assert.match(ledger,/POSSIBLE_ROLE_VARIANT_FOR_AERENCHYMA_PARENCHYMA_GROUND_TISSUE_ONLY/);
 assert.match(ledger,/NOT_PROMOTED/);assert.match(ledger,/NOT_VISUALLY_CHECKED_THIS_PASS/);
 assert.match(ledger,/,FALSE,FALSE,/);
 assert.match(report,/RBSE does not name Lotus or explicitly request aerenchyma/);assert.match(report,/alternative `stem` wording/);
 assert.match(report,/same specimen\/slide/);
});
test("existing SP-04 links and SPEC-077 legacy comparator are preserved",()=>{
 const r=spawnSync(process.execPath,["scripts/validate-phase4-1-biology-lotus-petiole-followup.mjs"],{cwd:new URL("../../",import.meta.url),encoding:"utf8"});
 assert.equal(r.status,0,r.stderr||r.stdout);assert.match(r.stdout,/canonical candidate count remains 11/);
 assert.match(r.stdout,/legacy SPEC-077 comparator remains separate/);
});
