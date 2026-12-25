import test from "node:test";
import assert from "node:assert/strict";
import {spawnSync} from "node:child_process";
import {readFile} from "node:fs/promises";
const root=new URL("../../",import.meta.url);
test("SPEC-144 deterministic candidate audit validator passes",()=>{const r=spawnSync(process.execPath,["scripts/validate-phase4-1-biology-rhizopus-followup.mjs"],{cwd:new URL("../../",import.meta.url),encoding:"utf8"});assert.equal(r.status,0,r.stderr||r.stdout);assert.match(r.stdout,/SPEC-144 Rhizopus candidate audit: PASS/);});
test("SPEC-144 remains a candidate and is not promoted",async()=>{const s=await readFile(new URL("data/catalogues/phase4_1_unlinked_item_followup_biology_rhizopus_2026_12_25.csv",root),"utf8");assert.match(s,/CANDIDATE_MATCH_NOT_EXPERT_VERIFIED/);assert.match(s,/NOT_PROMOTED/);assert.match(s,/"FALSE","FALSE"/);});
test("RBSE and independent NCERT sources support task scope while detail-page verification stays open",async()=>{const s=await readFile(new URL("docs/PHASE_4_1_UNLINKED_ITEM_FOLLOWUP_BIOLOGY_RHIZOPUS_2026_12_25.md",root),"utf8");assert.match(s,/RBSE Class XI, session 2026–2027/);assert.match(s,/a1899f74bdf72303c0ada379c96b515f11ac3e61ba0d10c30f146b56e345a8c5/);assert.match(s,/Category \(F\).*W\.M\. Rhizopus/);assert.match(s,/Exercise 2.*Rhizopus/);assert.match(s,/2025–2026/);assert.match(s,/NOT_VISUALLY_CHECKED_THIS_PASS/);});
test("pre-existing one-to-many candidate links are preserved without duplication",async()=>{const s=await readFile(new URL("docs/PHASE_4_1_UNLINKED_ITEM_FOLLOWUP_BIOLOGY_RHIZOPUS_2026_12_25.md",root),"utf8");assert.match(s,/already present exactly once/);assert.match(s,/No duplicate was appended/);assert.match(s,/16 candidate references/);assert.match(s,/No operational runtime link/i);});
