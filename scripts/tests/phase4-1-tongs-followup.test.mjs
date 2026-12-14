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
test("separates uploaded Tongs specification, current official item 54 and older Forceps item 49",()=>{
 const s=read("data/catalogues/phase4_1_unlinked_item_followup_tongs_2026_12_14.csv");
 const a=read("data/catalogues/ncert_mscl_manual_apparatus_index.csv");
 assert.match(s,/Chrome-plated steel/);
 assert.match(s,/160 mm/);
 assert.match(s,/5 mm/);
 assert.match(s,/item 54/);
 assert.match(s,/scissor-like/);
 assert.match(a,/"MSCL-MAN-APP-054","54","Metallic scissor-like tongs"/);
 assert.match(a,/"MSCL-MAN-APP-049","49","Stainless-steel forceps"/);
});
test("keeps only method-backed or explicitly support-only task candidates",()=>{
 for(const p of ["data/catalogues/rbse_xi_chemistry_practical_traceability.csv","data/catalogues/rbse_xi_chemistry_traceability.csv"]){
  const rows=parseCsv(read(p));
  const p02=rows.find(r=>r[0]==="RBSE-XI-CHEM-PRA-02");
  const p03=rows.find(r=>r[0]==="RBSE-XI-CHEM-PRA-03");
  const p19=rows.find(r=>r[0]==="RBSE-XI-CHEM-PRA-19");
  assert.ok(p02&&!p02[6].includes("NCERT-MSCL-SPEC-053"));
  assert.ok(p03&&p03[6].includes("NCERT-MSCL-SPEC-053")&&p03[p03.length-1].includes("support-only"));
  assert.ok(p19&&p19[6].includes("NCERT-MSCL-SPEC-053")&&p19[p19.length-1].includes("Experiment 4.1"));
 }
 const x=parseCsv(read("data/catalogues/rbse_xii_chemistry_traceability.csv"));
 const qualitative=x.find(r=>r[0]==="RBSE-XII-CHEM-QUAL-01");
 assert.ok(qualitative[7].includes("NCERT-MSCL-SPEC-053"));
 for(const id of ["RBSE-XII-CHEM-OPT-02","RBSE-XII-CHEM-OPT-03"]){
  const r=x.find(row=>row[0]===id);
  assert.ok(r&&!r[7].includes("NCERT-MSCL-SPEC-053"));
  assert.ok(!r[10].includes("LV-ASSET-CHEM-TONGS-001"),"proposed asset field must not contain tongs; explanatory note may mention the removed ID");
 }
});
test("keeps stock, procurement, load, temperature, safety and rights unapproved",()=>{
 const s=read("data/catalogues/phase4_1_unlinked_item_followup_tongs_2026_12_14.csv");
 for(const v of ["NOT_VERIFIED","NOT_AUTHENTICATED","NOT_SPECIFIED","NOT_GRANTED","NOT_CREATED","ALL_RIGHTS_RESERVED"]) assert.ok(s.includes(v));
 assert.match(s,/hot-object/i);
 assert.match(s,/pinch/i);
});
