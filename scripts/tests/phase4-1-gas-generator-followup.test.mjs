import test from "node:test";
import assert from "node:assert/strict";
import {readFileSync} from "node:fs";
const root=new URL("../../",import.meta.url), read=p=>readFileSync(new URL(p,root),"utf8");
test("retains upload specification separately from the official manual’s broader item description",()=>{
 const s=read("data/catalogues/phase4_1_unlinked_item_followup_gas_generator_2026_12_14.csv");
 assert.match(s,/150 mm/);
 assert.match(s,/125 mm/);
 assert.match(s,/250 mm, diameter 6 mm/);
 assert.match(s,/official manual.*no dimensions provided/i);
 assert.match(s,/NOT_ESTABLISHED/);
});
test("records official manual item 53 as carrier-gas supply, not a W-tube",()=>{
 const idx=read("data/catalogues/ncert_mscl_manual_apparatus_index.csv");
 assert.match(idx,/"MSCL-MAN-APP-053","53","Glass gas generator"/);
 assert.match(idx,/carrier-gas supply role/);
 assert.match(idx,/separate W-tube/);
});
test("removes the unsupported Gas Generator candidate from PRA-02 and PRA-18 without dropping W-tube",()=>{
 for(const p of ["data/catalogues/rbse_xi_chemistry_practical_traceability.csv","data/catalogues/rbse_xi_chemistry_traceability.csv"]){
  const rows=read(p).split(/\r?\n/);
  for(const id of ["RBSE-XI-CHEM-PRA-02","RBSE-XI-CHEM-PRA-18"]){
   const row=rows.find(x=>x.startsWith('"'+id+'"'));
   assert.ok(row);
   assert.ok(!row.includes("NCERT-MSCL-SPEC-052"));
  }
  const pra18=rows.find(x=>x.startsWith('"RBSE-XI-CHEM-PRA-18"'));
  assert.ok(pra18.includes("NCERT-MSCL-SPEC-033"));
 }
});
test("keeps stock, procurement, safety, task execution and asset approval closed",()=>{
 const s=read("data/catalogues/phase4_1_unlinked_item_followup_gas_generator_2026_12_14.csv");
 for(const value of ["NOT_VERIFIED","NOT_AUTHENTICATED","NOT_GRANTED","NONE; SPEC-052 REMAINS CATALOGUE-ONLY","NOT_CREATED"]) assert.ok(s.includes(value));
 assert.match(s,/NOT_SPECIFIED; do not infer a named gas/);
});
