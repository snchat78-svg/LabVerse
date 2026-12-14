import {readFileSync} from "node:fs";
import assert from "node:assert/strict";
const root=new URL("../",import.meta.url), read=p=>readFileSync(new URL(p,root),"utf8");
const followup=read("data/catalogues/phase4_1_unlinked_item_followup_glazed_tile_2026_12_14.csv");
assert.equal(followup.trim().split(/\r?\n/).length,2,"one evidence row plus header");
for(const value of ["NCERT-MSCL-SPEC-051","100 x 100 x 8 mm","POSSIBLE_NOT_CONFIRMED","MSCL-EXP-2.2;MSCL-EXP-2.4","RBSE-XI-CHEM-PRA-15;RBSE-XI-CHEM-PRA-17","NOT_VERIFIED","NOT_AUTHENTICATED","NOT_GRANTED","NONE; CANDIDATE_ONLY","NOT_CREATED","ALL_RIGHTS_RESERVED"]) assert.ok(followup.includes(value),value);
const spec=read("data/catalogues/ncert_mscl_spec_items.csv");
assert.match(spec,/"NCERT-MSCL-SPEC-051","51","59","61","Glazed Tile","WORK_SURFACE","Ceramic","100 x 100 x 8 mm","2"/);
const experiments=read("data/catalogues/ncert_mscl_manual_experiment_index.csv");
assert.ok(experiments.includes('"MSCL-EXP-2.2"'));
assert.ok(experiments.includes('"MSCL-EXP-2.4"'));
const methodMap=read("data/catalogues/ncert_mscl_manual_to_rbse_chemistry_crosswalk.csv");
assert.match(methodMap,/"RBSE-XI-CHEM-PRA-15","MSCL-EXP-2.2"/);
assert.match(methodMap,/"RBSE-XI-CHEM-PRA-17","MSCL-EXP-2.4"/);
for(const path of ["data/catalogues/rbse_xi_chemistry_practical_traceability.csv","data/catalogues/rbse_xi_chemistry_traceability.csv"]){
 const taskMap=read(path);
 const task15=taskMap.split(/\r?\n/).find(line=>line.startsWith('"RBSE-XI-CHEM-PRA-15"'));
 const task17=taskMap.split(/\r?\n/).find(line=>line.startsWith('"RBSE-XI-CHEM-PRA-17"'));
 assert.ok(task15 && task17,path);
 assert.ok(task15.includes("NCERT-MSCL-SPEC-051"),path+" PRA-15 candidate");
 assert.ok(task17.includes("NCERT-MSCL-SPEC-051"),path+" PRA-17 candidate");
 assert.equal(taskMap.split(/\r?\n/).filter(line=>line.startsWith('"RBSE-XI-CHEM-PRA-') && line.includes("NCERT-MSCL-SPEC-051")).length,2,path+" only two task candidates");
}
assert.ok(!followup.includes("MSCL-MAN-APP-052"),"do not invent a manual apparatus ID");
console.log("Phase 4.1 Glazed Tile source/method boundary validation: PASS");
