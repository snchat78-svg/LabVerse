import test from "node:test";
import assert from "node:assert/strict";
import {spawnSync} from "node:child_process";
import {readFile} from "node:fs/promises";
const root=new URL("../../",import.meta.url);
test("SPEC-142 deterministic candidate audit validator passes",()=>{const r=spawnSync(process.execPath,["scripts/validate-phase4-1-biology-oscillatoria-followup.mjs"],{cwd:new URL("../../",import.meta.url),encoding:"utf8"});assert.equal(r.status,0,r.stderr||r.stdout);assert.match(r.stdout,/SPEC-142 Oscillatoria candidate audit: PASS/);});
test("SPEC-142 remains a candidate and is not promoted",async()=>{const s=await readFile(new URL("data/catalogues/phase4_1_unlinked_item_followup_biology_oscillatoria_2026_12_25.csv",root),"utf8");assert.match(s,/CANDIDATE_MATCH_NOT_EXPERT_VERIFIED/);assert.match(s,/NOT_PROMOTED/);assert.match(s,/"FALSE","FALSE"/);});
test("official NCERT and RBSE sources are distinct and detail verification stays open",async()=>{const s=await readFile(new URL("docs/PHASE_4_1_UNLINKED_ITEM_FOLLOWUP_BIOLOGY_OSCILLATORIA_2026_12_25.md",root),"utf8");assert.match(s,/NCERT.*Category \(F\).*W\.M\. Oscillatoria/);assert.match(s,/Official Board of Secondary Education Rajasthan.*2025–2026/);assert.match(s,/NOT_VISUALLY_CHECKED_THIS_PASS/);assert.match(s,/SHA-256.*fingerprints the uploaded variant only; it does not authenticate/);});
test("SPEC-104 visual card is not conflated with SPEC-142 permanent slide",async()=>{const s=await readFile(new URL("docs/PHASE_4_1_UNLINKED_ITEM_FOLLOWUP_BIOLOGY_OSCILLATORIA_2026_12_25.md",root),"utf8");assert.match(s,/SPEC-104.*separate.*Visual Card/);assert.match(s,/neither record is used as a substitute/);});
