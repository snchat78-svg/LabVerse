import test from "node:test";
import assert from "node:assert/strict";
import {readFileSync} from "node:fs";
const root=new URL("../../",import.meta.url), read=p=>readFileSync(new URL(p,root),"utf8");
test("keeps uploaded tile dimensions/material distinct from official manual description",()=>{
 const s=read("data/catalogues/phase4_1_unlinked_item_followup_glazed_tile_2026_12_14.csv");
 assert.match(s,/100 x 100 x 8 mm/);
 assert.match(s,/uploaded .* variant is not independently specified by the manual/i);
 assert.match(s,/POSSIBLE_NOT_CONFIRMED/);
});
test("preserves one item to the two source-backed task candidates only",()=>{
 for(const p of ["data/catalogues/rbse_xi_chemistry_practical_traceability.csv","data/catalogues/rbse_xi_chemistry_traceability.csv"]){
  const lines=read(p).split(/\r?\n/);
  const matched=lines.filter(x=>x.startsWith('"RBSE-XI-CHEM-PRA-')&&x.includes("NCERT-MSCL-SPEC-051"));
  assert.equal(matched.length,2);
  assert.ok(matched.some(x=>x.startsWith('"RBSE-XI-CHEM-PRA-15"')));
  assert.ok(matched.some(x=>x.startsWith('"RBSE-XI-CHEM-PRA-17"')));
 }
});
test("keeps candidate links non-operational and approval/stock/asset gates open",()=>{
 const s=read("data/catalogues/phase4_1_unlinked_item_followup_glazed_tile_2026_12_14.csv");
 for(const value of ["NOT_VERIFIED","NOT_AUTHENTICATED","NOT_GRANTED","NONE; CANDIDATE_ONLY","NOT_CREATED"]) assert.ok(s.includes(value));
 assert.match(s,/NO_HEAT_RESISTANCE_OR_CHEMICAL_COMPATIBILITY_CLAIM/);
});
test("manual-method crosswalk remains topic-level, not method validation",()=>{
 const s=read("data/catalogues/ncert_mscl_manual_to_rbse_chemistry_crosswalk.csv");
 assert.match(s,/"RBSE-XI-CHEM-PRA-15","MSCL-EXP-2.2","DIRECT_TOPIC_MATCH","[^"]*","TOPIC_MATCH_NOT_METHOD_VALIDATION"/);
 assert.match(s,/"RBSE-XI-CHEM-PRA-17","MSCL-EXP-2.4","DIRECT_TOPIC_MATCH","[^"]*","TOPIC_MATCH_NOT_METHOD_VALIDATION"/);
});
