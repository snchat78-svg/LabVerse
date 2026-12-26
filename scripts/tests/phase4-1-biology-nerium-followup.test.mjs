import test from "node:test";
import assert from "node:assert/strict";
import {spawnSync} from "node:child_process";
import {readFile} from "node:fs/promises";
const root=new URL("../../",import.meta.url);
test("SPEC-147 cross-view Nerium candidate audit validator passes",()=>{
 const r=spawnSync(process.execPath,["scripts/validate-phase4-1-biology-nerium-followup.mjs"],{cwd:new URL("../../",import.meta.url),encoding:"utf8"});
 assert.equal(r.status,0,r.stderr||r.stdout);assert.match(r.stdout,/SPEC-147 Nerium slide-role audit: PASS/);
});
test("Nerium is a possible tissue-role candidate only, not promoted",async()=>{
 const [ledger,report]=await Promise.all([
  readFile(new URL("data/catalogues/phase4_1_unlinked_item_followup_biology_nerium_2026_12_25.csv",root),"utf8"),
  readFile(new URL("docs/PHASE_4_1_UNLINKED_ITEM_FOLLOWUP_BIOLOGY_NERIUM_2026_12_25.md",root),"utf8")
 ]);
 assert.match(ledger,/POSSIBLE_ROLE_VARIANT_FOR_SPONGY_PALISADE_TISSUE_ONLY/);
 assert.match(ledger,/NOT_PROMOTED/);assert.match(ledger,/NOT_VISUALLY_CHECKED_THIS_PASS/);
 assert.match(ledger,/,FALSE,FALSE,/);
 assert.match(report,/The RBSE source does \*\*not\*\* name Nerium/);assert.match(report,/guard cells/);assert.match(report,/same design or physical slide/);
});
test("existing SP-04 links and SPEC-077 legacy comparator are preserved",()=>{
 const r=spawnSync(process.execPath,["scripts/validate-phase4-1-biology-nerium-followup.mjs"],{cwd:new URL("../../",import.meta.url),encoding:"utf8"});
 assert.equal(r.status,0,r.stderr||r.stdout);
 assert.match(r.stdout,/canonical candidate count remains 13/);
 assert.match(r.stdout,/legacy SPEC-077 comparator remains separate/);
});
