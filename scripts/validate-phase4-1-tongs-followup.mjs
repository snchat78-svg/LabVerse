import {readFileSync} from "node:fs";
import assert from "node:assert/strict";
const root=new URL("../",import.meta.url), read=p=>readFileSync(new URL(p,root),"utf8");
function parseCsv(input){
 const rows=[]; let row=[],field="",quoted=false;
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
const ledger=read("data/catalogues/phase4_1_unlinked_item_followup_tongs_2026_12_14.csv");
const ledgerRows=parseCsv(ledger);
assert.equal(ledgerRows.length,2,"one Tongs evidence row plus header");
const item=ledgerRows[1];
for(const value of ["NCERT-MSCL-SPEC-053","160 mm","5 mm","Chrome-plated steel","item 54","scissor-like","NOT_SPECIFIED","NOT_AUTHENTICATED","NOT_VERIFIED","NOT_GRANTED","NONE; no sourceItemIds","NOT_CREATED"]) assert.ok(ledger.includes(value),value);
const source=read("data/catalogues/ncert_mscl_spec_items.csv");
assert.match(source,/"NCERT-MSCL-SPEC-053","53","61","63","A Pair of Tongs","TOOLS","Chrome-plated steel","Overall length 160 mm; steel rod diameter 5 mm/);
const apparatus=parseCsv(read("data/catalogues/ncert_mscl_manual_apparatus_index.csv"));
assert.ok(apparatus.some(r=>r[0]==="MSCL-MAN-APP-054"&&r[1]==="54"&&r[3].includes("scissor-like tongs")&&r[4]==="1"&&r[5]==="14"),"record current official item 54");
assert.ok(apparatus.some(r=>r[0]==="MSCL-MAN-APP-049"&&r[1]==="49"&&r[2]==="Stainless-steel forceps"),"preserve older 2018 forceps item 49");
const methods=read("data/catalogues/ncert_mscl_manual_experiment_index.csv");
assert.ok(methods.includes('"MSCL-EXP-3.1"')&&methods.includes('"MSCL-EXP-4.1"'),"retain method index anchors");
function task(path,id){const rows=parseCsv(read(path));const row=rows.find(r=>r[0]===id);assert.ok(row,path+" "+id);return row;}
for(const path of ["data/catalogues/rbse_xi_chemistry_practical_traceability.csv","data/catalogues/rbse_xi_chemistry_traceability.csv"]){
 const p02=task(path,"RBSE-XI-CHEM-PRA-02"),p03=task(path,"RBSE-XI-CHEM-PRA-03"),p19=task(path,"RBSE-XI-CHEM-PRA-19");
 assert.ok(!p02[6].includes("NCERT-MSCL-SPEC-053"),path+" PRA-02 must not retain tongs");
 assert.ok(p03[6].includes("NCERT-MSCL-SPEC-053")&&p03[p03.length-1].includes("support-only"),path+" PRA-03 must remain support-only");
 assert.ok(p19[6].includes("NCERT-MSCL-SPEC-053")&&p19[p19.length-1].includes("Experiment 4.1"),path+" PRA-19 must retain explicit method evidence");
}
const xiiQual=task("data/catalogues/rbse_xii_chemistry_traceability.csv","RBSE-XII-CHEM-QUAL-01");
const opt02=task("data/catalogues/rbse_xii_chemistry_traceability.csv","RBSE-XII-CHEM-OPT-02");
const opt03=task("data/catalogues/rbse_xii_chemistry_traceability.csv","RBSE-XII-CHEM-OPT-03");
assert.ok(xiiQual[7].includes("NCERT-MSCL-SPEC-053"),"XII qualitative stays candidate-only");
for(const r of [opt02,opt03]){
 assert.ok(!r[7].includes("NCERT-MSCL-SPEC-053"),"remove unsupported XII preparation tongs candidate");
 assert.ok(!r[10].includes("LV-ASSET-CHEM-TONGS-001"),"remove unsupported proposed tongs asset");
}
assert.ok(item[26].includes("ALL_RIGHTS_RESERVED"));
assert.match(ledger,/hot-object and pinch hazards remain open/i);
console.log("Phase 4.1 Tongs source, task relevance and safety-boundary validation: PASS");
