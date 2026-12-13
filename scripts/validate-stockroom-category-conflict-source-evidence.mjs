#!/usr/bin/env node
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { resolve } from "node:path";
import { pathToFileURL } from "node:url";

export const LEDGER_PATH = "data/catalogues/stockroom_category_conflict_source_evidence_2026_12_08.csv";
const EXPECTED = [
 ["physics","ALIGNMENT","NCERT-PHY-KIT-038;NCERT-PHY-KIT-086","Alignment & Levelling","Mechanics, Oscillations & Waves","Alignment & Levelling","PENDING_QUALIFIED_PHYSICS_SUBJECT_REVIEW"],
 ["physics","LIQUID_TRANSFER","NCERT-PHY-KIT-105","Liquid Handling & Transfer","Fluids & Materials","Liquid Handling & Transfer","PENDING_QUALIFIED_PHYSICS_SUBJECT_REVIEW"],
 ["biology","DATA_RECORDING","NCERT-BIO-WM-SPEC-040","Data & Recording","Visual Aids","Data & Recording","PENDING_QUALIFIED_BIOLOGY_SUBJECT_REVIEW"],
 ["biology","SAMPLE_CONTAINER","NCERT-BIO-WM-SPEC-059","Samples & Containers","Storage & Lab Support","Samples & Containers","PENDING_QUALIFIED_BIOLOGY_SUBJECT_REVIEW"],
];
export function parseCsv(source, name="<csv>"){
 const matrix=[];let row=[],value="",quoted=false;
 for(let i=0;i<source.length;i+=1){const ch=source[i];if(quoted){if(ch==='"'&&source[i+1]==='"'){value+='"';i+=1;}else if(ch==='"')quoted=false;else value+=ch;}else if(ch==='"')quoted=true;else if(ch===","){row.push(value);value="";}else if(ch==="\n"){row.push(value.replace(/\r$/,""));matrix.push(row);row=[];value="";}else if(ch!=="\r")value+=ch;}
 if(quoted)throw new Error(name+": unterminated quoted field");
 if(value.length||row.length){row.push(value);matrix.push(row);}
 assert.ok(matrix.length>0,name+": empty CSV");
 const headers=matrix.shift();assert.equal(new Set(headers).size,headers.length,name+": duplicate headers");
 return matrix.filter(r=>r.some(v=>v.length)).map((cells,i)=>{assert.equal(cells.length,headers.length,name+": row "+(i+2)+" field count mismatch");return Object.fromEntries(headers.map((h,j)=>[h,cells[j]]));});
}
export function validateEvidence(rows,physicsRows,biologyRows){
 assert.equal(rows.length,4,"exactly four source-backed category-conflict rows required");
 assert.deepEqual(rows.map(r=>[r.subject,r.source_category,r.source_item_ids,r.current_taxonomy_proposal,r.desk_review_alternative,r.source_supported_navigation_recommendation,r.qualified_expert_status]),EXPECTED,"category evidence/recommendation contract changed");
 const existing=new Map([...physicsRows.map(r=>["physics|"+r.source_category,r]),...biologyRows.map(r=>["biology|"+r.source_category,r])]);
 for(const row of rows){
  const current=existing.get(row.subject+"|"+row.source_category);
  assert.ok(current,"missing existing desk-review row: "+row.source_category);
  assert.equal(current.member_ids,row.source_item_ids,"source item IDs changed: "+row.source_category);
  assert.equal(current.taxonomy_proposed_cabinet,row.current_taxonomy_proposal,"current shelf mismatch: "+row.source_category);
  assert.equal(current.desk_review_recommendation,row.desk_review_alternative,"desk-review alternative mismatch: "+row.source_category);
  assert.equal(current.alignment_status,"CONFLICTING_PROPOSALS_REVIEW_REQUIRED","conflict must remain visible");
  assert.equal(current.desk_review_status,row.qualified_expert_status,"expert status must stay pending");
  assert.equal(row.review_date,"2026-12-08");
  assert.equal(row.recommendation_status,"SOURCE_SUPPORTED_NAVIGATION_RECOMMENDATION_ONLY","recommendation must remain provisional");
  assert.equal(row.no_taxonomy_mutation,"TRUE","no_taxonomy_mutation must remain TRUE");
  assert.equal(row.no_item_or_task_link_mutation,"TRUE","no_item_or_task_link_mutation must remain TRUE");
  assert.ok(/^https:\/\/ncert\.nic\.in\/division\/dek\/pdf\//.test(row.official_source_url),"must use official NCERT-hosted source");
  assert.ok(row.source_evidence_locator.length>0&&row.source_use_paraphrase.length>0&&row.rationale.length>0);
  assert.ok(row.rights_boundary.includes("permission review"));
  assert.ok(row.next_action.includes("Subject expert")&&row.next_action.includes("pending"));
 }
 assert.equal(rows.filter(r=>r.subject==="physics").length,2);
 assert.equal(rows.filter(r=>r.subject==="biology").length,2);
 return true;
}
async function main(){
 const root=new URL("../",import.meta.url);
 const [ledger,physics,biology]=await Promise.all([
  readFile(new URL(LEDGER_PATH,root),"utf8"),
  readFile(new URL("data/catalogues/physics_stockroom_cabinet_desk_review_2026_11_29.csv",root),"utf8"),
  readFile(new URL("data/catalogues/biology_stockroom_cabinet_desk_review_2026_11_29.csv",root),"utf8")
 ]);
 validateEvidence(parseCsv(ledger,LEDGER_PATH),parseCsv(physics,"Physics desk review"),parseCsv(biology,"Biology desk review"));
 console.log("PASS: four NCERT source-backed stockroom category recommendations");
 console.log("PASS: exact item sets, current shelves, alternatives and pending expert-review states match canonical desk-review ledgers");
 console.log("PASS: recommendations remain provisional; no taxonomy, inventory or task links were mutated");
}
if(process.argv[1]&&import.meta.url===pathToFileURL(resolve(process.argv[1])).href)main().catch(e=>{console.error(e instanceof Error?e.message:String(e));process.exitCode=1;});
