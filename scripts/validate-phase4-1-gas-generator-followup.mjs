import {readFileSync} from "node:fs";
import assert from "node:assert/strict";
const root=new URL("../",import.meta.url), read=p=>readFileSync(new URL(p,root),"utf8");
const ledger=read("data/catalogues/phase4_1_unlinked_item_followup_gas_generator_2026_12_14.csv");
assert.equal(ledger.trim().split(/\r?\n/).length,2,"one Gas Generator evidence row plus header");
for(const value of ["NCERT-MSCL-SPEC-052","150 mm","250 mm, diameter 6 mm","item 53","constant flow of pure carrier gases","NOT_ESTABLISHED","NOT_VERIFIED","NOT_AUTHENTICATED","NOT_SPECIFIED","NOT_GRANTED","NONE; SPEC-052 REMAINS CATALOGUE-ONLY","NOT_CREATED","ALL_RIGHTS_RESERVED"]) assert.ok(ledger.includes(value),value);
const source=read("data/catalogues/ncert_mscl_spec_items.csv");
assert.match(source,/"NCERT-MSCL-SPEC-052","52","60","62","Gas Generator","GAS_GENERATION_ASSEMBLY"/);
const apparatus=read("data/catalogues/ncert_mscl_manual_apparatus_index.csv");
assert.match(apparatus,/"MSCL-MAN-APP-053","53","Glass gas generator"/);
assert.ok(apparatus.includes('"MSCL-MAN-APP-034","34","Borosilicate W-tube"'),"preserve older indexed W-tube row as-is");
for(const path of ["data/catalogues/rbse_xi_chemistry_practical_traceability.csv","data/catalogues/rbse_xi_chemistry_traceability.csv"]){
 const lines=read(path).split(/\r?\n/);
 for(const taskId of ["RBSE-XI-CHEM-PRA-02","RBSE-XI-CHEM-PRA-18"]){
  const row=lines.find(x=>x.startsWith('"'+taskId+'"'));
  assert.ok(row,path+" "+taskId);
  assert.ok(!row.includes("NCERT-MSCL-SPEC-052"),path+" "+taskId+" must not retain the false-positive candidate");
 }
 const pra18=lines.find(x=>x.startsWith('"RBSE-XI-CHEM-PRA-18"'));
 assert.ok(pra18.includes("NCERT-MSCL-SPEC-033"),path+" PRA-18 must retain its separate W-tube candidate");
}
const indexMap=read("data/catalogues/rbse_mscl_chemistry_unlinked_task_ncert_index_map_2026_11_11.csv");
assert.ok(indexMap.includes("SPEC_052_CARRIER_GAS_GENERATOR_DISTINCT_FROM_W_TUBE"));
assert.ok(indexMap.includes("do not map the carrier-gas generator as W-tube"));
console.log("Phase 4.1 Gas Generator source and task-boundary validation: PASS");
