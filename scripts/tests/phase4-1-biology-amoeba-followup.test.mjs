import test from "node:test";
import assert from "node:assert/strict";
import {spawnSync} from "node:child_process";
import {readFile} from "node:fs/promises";
const root=new URL("../../",import.meta.url);
test("SPEC-146 deterministic candidate audit validator passes",()=>{const r=spawnSync(process.execPath,["scripts/validate-phase4-1-biology-amoeba-followup.mjs"],{cwd:new URL("../../",import.meta.url),encoding:"utf8"});assert.equal(r.status,0,r.stderr||r.stdout);assert.match(r.stdout,/SPEC-146 Amoeba candidate audit: PASS/);});
test("SPEC-146 is only a possible Amoeba slide-format candidate, not promoted",async()=>{const s=await readFile(new URL("data/catalogues/phase4_1_unlinked_item_followup_biology_amoeba_2026_12_25.csv",root),"utf8");assert.match(s,/POSSIBLE_ROLE_FORMAT_CANDIDATE_ONLY/);assert.match(s,/CANDIDATE_MATCH_NOT_EXPERT_VERIFIED/);assert.match(s,/NOT_PROMOTED/);assert.match(s,/"TRUE","FALSE","FALSE"/);});
test("SP-03 gets only the Amoeba subcomponent candidate while the complete specimen gap remains",async()=>{const s=await readFile(new URL("docs/PHASE_4_1_UNLINKED_ITEM_FOLLOWUP_BIOLOGY_AMOEBA_2026_12_25.md",root),"utf8");assert.match(s,/RBSE-XI-BIO-SP-03/);assert.match(s,/SP-02/);assert.match(s,/does not complete the requested live\/preserved animal specimen set/);assert.match(s,/individual item detail page remains NOT_VISUALLY_CHECKED_THIS_PASS/);});
test("candidate references and exact-item boundary are preserved across all five views",async()=>{const r=spawnSync(process.execPath,["scripts/validate-phase4-1-biology-amoeba-followup.mjs"],{cwd:new URL("../../",import.meta.url),encoding:"utf8"});assert.equal(r.status,0,r.stderr||r.stdout);assert.match(r.stdout,/SPEC-146 retained once across five SP-03 views; list count 18/);});
