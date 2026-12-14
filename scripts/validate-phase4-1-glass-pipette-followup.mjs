import {readFileSync} from "node:fs";
import assert from "node:assert/strict";
const root=new URL("../",import.meta.url),read=p=>readFileSync(new URL(p,root),"utf8");
function parseCsv(input){
 const rows=[];let row=[],field="",quoted=false;
 for(let i=0;i<input.length;i++){
  const ch=input[i];
  if(quoted){if(ch==='"'&&input[i+1]==='"'){field+='"';i++;}else if(ch==='"')quoted=false;else field+=ch;}
  else if(ch==='"')quoted=true;
  else if(ch===","){row.push(field);field="";}
  else if(ch==="\n"){row.push(field);rows.push(row);row=[];field="";}
  else if(ch!=="\r")field+=ch;
 }
 if(field.length||row.length){row.push(field);rows.push(row);}
 return rows;
}
const ledger=parseCsv(read("data/catalogues/phase4_1_unlinked_item_followup_glass_pipette_2026_12_14.csv"));
assert.equal(ledger.length,2,"one Glass Pipette evidence row plus header");
const item=ledger[1];
for(const v of ["NCERT-MSCL-SPEC-054","5 mL","NOT_STATED_IN_UPLOAD","MSCL-MAN-APP-042","MSCL-MAN-APP-055","0.05 mL accuracy/least count","4 vs 1","NOT_VERIFIED","NOT_AUTHENTICATED","NOT_ESTABLISHED","NOT_GRANTED","ALL_RIGHTS_RESERVED","NOT_CREATED"])assert.ok(ledger.flat().join("|").includes(v),v);
const uploaded=parseCsv(read("data/catalogues/ncert_mscl_spec_items.csv"));
const uploadRow=uploaded.find(r=>r[0]==="NCERT-MSCL-SPEC-054");
assert.ok(uploadRow&&uploadRow[7].includes("Capacity 5 mL") && uploadRow[6].includes("borosilicate")&&uploadRow[8]==="4"&&uploadRow[9].includes("VISUAL_CHECK")&&uploadRow[10]==="FRAGILE");
const apparatus=parseCsv(read("data/catalogues/ncert_mscl_manual_apparatus_index.csv"));
const current=apparatus.find(r=>r[0]==="MSCL-MAN-APP-055");
const older=apparatus.find(r=>r[0]==="MSCL-MAN-APP-042");
assert.ok(current&&current[1]==="55"&&current[3].includes("5 mL")&&current[3].includes("0.05 mL")&&current[4]==="1"&&current[5]==="14");
assert.match(read("data/catalogues/ncert_mscl_manual_apparatus_index.csv"),/"MSCL-MAN-APP-042","42","Graduated borosilicate glass pipette","5 mL; stated accuracy 0.05 mL","4","12"/,"preserve exact old manual item 42 row");
const reconciliation=parseCsv(read("data/catalogues/mscl_manual_to_2025_upload_item_reconciliation.csv"));
assert.ok(reconciliation.some(r=>r[0]==="MSCL-MAN-APP-042"&&r[3]==="NCERT-MSCL-SPEC-054"&&r[5]==="MATCH_WITH_MISSING_ACCURACY_DETAIL"),"preserve upload-to-2018 mapping unchanged");
const methods=read("data/catalogues/ncert_mscl_manual_experiment_index.csv");
for(const id of ["MSCL-EXP-2.1","MSCL-EXP-2.2","MSCL-EXP-2.3","MSCL-EXP-2.4","MSCL-EXP-2.5","MSCL-EXP-2.6","MSCL-EXP-10.2","MSCL-EXP-11.1"])assert.ok(methods.includes('"'+id+'"'),id);
function task(path,id){const rows=parseCsv(read(path));const r=rows.find(x=>x[0]===id);assert.ok(r,path+" "+id);return r;}
for(const path of ["data/catalogues/rbse_xi_chemistry_practical_traceability.csv","data/catalogues/rbse_xi_chemistry_traceability.csv"]){
 const pra03=task(path,"RBSE-XI-CHEM-PRA-03");
 assert.ok(pra03[6].includes("NCERT-MSCL-SPEC-054")&&pra03[pra03.length-1].includes("support-only"),path+" PRA-03 support-only retention");
 for(const id of ["RBSE-XI-CHEM-PRA-04","RBSE-XI-CHEM-PRA-14","RBSE-XI-CHEM-PRA-15","RBSE-XI-CHEM-PRA-16","RBSE-XI-CHEM-PRA-17"]){
  const r=task(path,id);
  assert.ok(!r[6].includes("NCERT-MSCL-SPEC-054"),path+" "+id+" must not retain pipette");
  assert.ok(!r[9].includes("LV-ASSET-CHEM-PIPETTE-001")&&!r[9].includes("LV-ASSET-CHEM-TRANSFER-PIPETTE-001"),path+" "+id+" must not keep unsupported pipette asset");
 }
}
const xiiThermo=task("data/catalogues/rbse_xii_chemistry_traceability.csv","RBSE-XII-CHEM-THERMO-02");
assert.ok(xiiThermo[7].includes("NCERT-MSCL-SPEC-054")&&xiiThermo[xiiThermo.length-1].includes("Experiment 10.2"),"THERMO-02 retains explicit method candidate");
for(const id of ["RBSE-XII-CHEM-REDOX-01","RBSE-XII-CHEM-REDOX-02","RBSE-XII-CHEM-ELECTRO-01"]){
 const r=task("data/catalogues/rbse_xii_chemistry_traceability.csv",id);
 assert.ok(!r[7].includes("NCERT-MSCL-SPEC-054"),id+" must not retain method-free pipette candidate");
 assert.ok(!r[10].includes("LV-ASSET-CHEM-PIPETTE-001"),id+" must not keep proposed pipette asset");
}
const matrix=parseCsv(read("data/catalogues/rbse_chemistry_task_reagent_evidence_matrix.csv"));
const mi=0,apparatusIndex=matrix[0].indexOf("mscl_candidate_apparatus_item_ids");
assert.ok(apparatusIndex>=0);
for(const id of ["RBSE-XI-CHEM-PRA-04","RBSE-XI-CHEM-PRA-14","RBSE-XI-CHEM-PRA-15","RBSE-XI-CHEM-PRA-16","RBSE-XI-CHEM-PRA-17","RBSE-XII-CHEM-REDOX-01","RBSE-XII-CHEM-REDOX-02","RBSE-XII-CHEM-ELECTRO-01"]){
 const r=matrix.find(x=>x[mi]===id);
 assert.ok(r&&!r[apparatusIndex].includes("NCERT-MSCL-SPEC-054"),"matrix "+id+" must remove pipette candidate");
}
for(const id of ["RBSE-XI-CHEM-PRA-03","RBSE-XII-CHEM-THERMO-02"]){
 const r=matrix.find(x=>x[mi]===id);
 assert.ok(r&&r[apparatusIndex].includes("NCERT-MSCL-SPEC-054"),"matrix "+id+" must retain supported candidate");
}
assert.ok(item[30].includes("ALL RIGHTS RESERVED"),"rights status must remain restricted");
console.log("Phase 4.1 Glass Pipette source, method and task-boundary validation: PASS");
