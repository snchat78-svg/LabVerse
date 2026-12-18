import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
const root=new URL("../../",import.meta.url);
const read=p=>readFile(new URL(p,root),"utf8");
function parseCsv(s){
 const rows=[];let row=[],value="",quoted=false;
 for(let i=0;i<s.length;i++){
  const ch=s[i];
  if(quoted){if(ch==='"'&&s[i+1]==='"'){value+='"';i++;}else if(ch==='"')quoted=false;else value+=ch;}
  else if(ch==='"')quoted=true;else if(ch===","){row.push(value);value="";}
  else if(ch==="\n"){row.push(value.replace(/\r$/,""));rows.push(row);row=[];value="";}
  else if(ch!=="\r")value+=ch;
 }
 if(quoted)throw new Error("unterminated CSV");if(value.length||row.length){row.push(value);rows.push(row);}
 const headers=rows.shift();
 return rows.filter(r=>r.some(x=>x.length)).map(r=>Object.fromEntries(headers.map((h,i)=>[h,r[i]??""])));
}
test("KIT-022 is a source-backed partial supporting scale candidate, not a promoted exact link",async()=>{
 const [candidateText,ledgerText,unlinkedText,stockroomText,taskText]=await Promise.all([
  read("data/curriculum/rbse_xi_physics_additional_item_relevance_adjudication_2026_11_26.csv"),
  read("data/catalogues/phase4_1_physics_kit_022_helical_spring_scale_evidence_2026_12_18.csv"),
  read("data/catalogues/unlinked_inventory_reconciliation_2026_12_08.csv"),
  read("data/catalogues/stockroom_unlinked_item_reconciliation_2026_12_08.csv"),
  read("data/catalogues/rbse_xi_physics_experiment_traceability.csv")
 ]);
 const candidate=parseCsv(candidateText).find(r=>r.candidate_item_id==="NCERT-PHY-KIT-022");
 const evidence=parseCsv(ledgerText)[0];
 const unlinked=parseCsv(unlinkedText).find(r=>r.item_id==="NCERT-PHY-KIT-022");
 const stockroom=parseCsv(stockroomText).find(r=>r.item_id==="NCERT-PHY-KIT-022");
 const task=parseCsv(taskText).find(r=>r.rbse_task_id==="RBSE-XI-PHY-EXP-10");
 assert.ok(candidate&&evidence&&unlinked&&stockroom&&task);
 assert.equal(candidate.analogue_strength,"PARTIAL_ANALOGUE");
 assert.equal(candidate.catalogue_link_promotion_status,"NOT_PROMOTED");
 assert.equal(candidate.decision,"SOURCE_SUPPORTED_CANDIDATE_FOR_EXPERT_REVIEW_ONLY");
 assert.ok(candidate.ncert_method_evidence.includes("15–30 cm measuring scale"));
 assert.ok(candidate.ncert_item_evidence.includes("helical spring"));
 assert.ok(candidate.reviewer_notes.includes("PARTIAL_ANALOGUE"));
 assert.equal(evidence.relationship_decision,"PARTIAL_ANALOGUE; SOURCE_SUPPORTED_CANDIDATE_FOR_EXPERT_REVIEW_ONLY; NOT_PROMOTED");
 assert.ok(evidence.procurement_specification.includes("0-240 mm"));
 assert.ok(evidence.procurement_specification.includes("two rings and screws"));
 assert.equal(unlinked.candidate_relationship_class,"PARTIAL_ANALOGUE");
 assert.equal(unlinked.promotion_status,"NOT_PROMOTED");
 assert.equal(unlinked.catalogue_mutated,"FALSE");
 assert.equal(unlinked.task_link_added,"FALSE");
 assert.equal(stockroom.candidate_relationships,"PARTIAL_ANALOGUE");
 assert.equal(stockroom.catalogue_promotion_status,"NOT_PROMOTED");
 assert.equal(stockroom.current_task_link_count,"0");
 assert.equal(stockroom.reconciliation_status,"SOURCE_SUPPORTED_CANDIDATE_ONLY_NOT_PROMOTED");
 assert.ok(!task.candidate_ncert_source_item_ids.split(";").includes("NCERT-PHY-KIT-022"));
 assert.equal(evidence.physical_stock_status,"NOT_VERIFIED");
 assert.equal(evidence.procurement_authentication_status,"NOT_AUTHENTICATED");
 assert.ok(evidence.rights_status.includes("ALL RIGHTS RESERVED"));
 assert.equal(evidence.qualified_review_status,"NEEDS_PHYSICS_SUBJECT_EXPERT_REVIEW; NO EXECUTION APPROVAL");
});
test("KIT-022 method role requires pointer and scale but does not prescribe the mirror-backed assembly",async()=>{
 const evidence=parseCsv(await read("data/catalogues/phase4_1_physics_kit_022_helical_spring_scale_evidence_2026_12_18.csv"))[0];
 assert.ok(evidence.method_required_measurement.includes("vertical measuring scale"));
 assert.ok(evidence.method_scale_setup.includes("pointer must move freely"));
 assert.ok(evidence.method_scale_setup.includes("equilibrium position"));
 assert.ok(evidence.relationship_decision.includes("PARTIAL_ANALOGUE"));
});
test("KIT-022 report preserves source, rights and visual-verification boundaries",async()=>{
 const md=await read("docs/PHASE_4_1_KIT_022_HELICAL_SPRING_SCALE_EVIDENCE_2026_12_18.md");
 for(const phrase of ["Experiment 9","PARTIAL_ANALOGUE","NOT_PROMOTED","ALL RIGHTS RESERVED","NOT AUTHENTICATED","screenshot endpoint was unavailable"])
  assert.ok(md.includes(phrase),"missing report boundary: "+phrase);
});
