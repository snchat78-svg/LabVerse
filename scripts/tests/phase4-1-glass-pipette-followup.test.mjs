import test from "node:test";
import assert from "node:assert/strict";
import {readFileSync} from "node:fs";
const root=new URL("../../",import.meta.url),read=p=>readFileSync(new URL(p,root),"utf8");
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
test("keeps uploaded, 2018 manual and DEK-hosted pipette records separate",()=>{
 const s=read("data/catalogues/phase4_1_unlinked_item_followup_glass_pipette_2026_12_14.csv");
 const a=parseCsv(read("data/catalogues/ncert_mscl_manual_apparatus_index.csv"));
 const current=a.find(r=>r[0]==="MSCL-MAN-APP-055");
 const manualIndex=read("data/catalogues/ncert_mscl_manual_apparatus_index.csv");
 assert.match(s,/NCERT-MSCL-SPEC-054/);
 assert.match(s,/4 vs 1/);
 assert.ok(current&&current[1]==="55"&&current[4]==="1");
 assert.match(manualIndex,/"MSCL-MAN-APP-042","42","Graduated borosilicate glass pipette","5 mL; stated accuracy 0.05 mL","4","12"/);
});
test("preserves only method-supported pipette candidates",()=>{
 for(const p of ["data/catalogues/rbse_xi_chemistry_practical_traceability.csv","data/catalogues/rbse_xi_chemistry_traceability.csv"]){
  const rows=parseCsv(read(p));
  assert.ok(rows.find(r=>r[0]==="RBSE-XI-CHEM-PRA-03")[6].includes("NCERT-MSCL-SPEC-054"));
  for(const id of ["RBSE-XI-CHEM-PRA-04","RBSE-XI-CHEM-PRA-14","RBSE-XI-CHEM-PRA-15","RBSE-XI-CHEM-PRA-16","RBSE-XI-CHEM-PRA-17"])assert.ok(!rows.find(r=>r[0]===id)[6].includes("NCERT-MSCL-SPEC-054"));
 }
 const x=parseCsv(read("data/catalogues/rbse_xii_chemistry_traceability.csv"));
 assert.ok(x.find(r=>r[0]==="RBSE-XII-CHEM-THERMO-02")[7].includes("NCERT-MSCL-SPEC-054"));
 for(const id of ["RBSE-XII-CHEM-REDOX-01","RBSE-XII-CHEM-REDOX-02","RBSE-XII-CHEM-ELECTRO-01"])assert.ok(!x.find(r=>r[0]===id)[7].includes("NCERT-MSCL-SPEC-054"));
});
test("keeps pipette calibration, procurement, safety and asset gates closed",()=>{
 const s=read("data/catalogues/phase4_1_unlinked_item_followup_glass_pipette_2026_12_14.csv");
 for(const v of ["NOT_VERIFIED","NOT_AUTHENTICATED","NOT_ESTABLISHED","NOT_GRANTED","ALL_RIGHTS_RESERVED","NOT_CREATED"])assert.ok(s.includes(v));
 const uploaded=parseCsv(read("data/catalogues/ncert_mscl_spec_items.csv")).find(r=>r[0]==="NCERT-MSCL-SPEC-054");
 assert.ok(uploaded&&uploaded[10]==="FRAGILE","preserve source-recorded fragile-glass flag");
 assert.match(s,/calibration certificate/i);
 assert.match(s,/fragile glass and breakage\/cut hazard/i);
});
