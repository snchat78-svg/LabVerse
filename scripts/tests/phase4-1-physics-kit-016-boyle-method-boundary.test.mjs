import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
const root=new URL("../../",import.meta.url),read=p=>readFile(new URL(p,root),"utf8");
function parseCsv(s){const a=[];let r=[],v="",q=false;for(let i=0;i<s.length;i++){const c=s[i];if(q){if(c==='"'&&s[i+1]==='"'){v+='"';i++;}else if(c==='"')q=false;else v+=c;}else if(c==='"')q=true;else if(c===","){r.push(v);v="";}else if(c==="\n"){r.push(v.replace(/\r$/,""));a.push(r);r=[];v="";}else if(c!=="\r")v+=c;}if(q)throw Error("unterminated CSV");if(v.length||r.length){r.push(v);a.push(r);}const h=a.shift();return a.filter(x=>x.some(y=>y.length)).map(x=>Object.fromEntries(h.map((k,i)=>[k,x[i]??""])));}
const B="ALTERNATE_NCERT_KIT_METHOD_ONLY_NOT_RBSE_METHOD_EQUIVALENT";
test("KIT-016 is the NCERT kit Experiment 10 syringe/block component",async()=>{const [l,c]=await Promise.all([read("data/catalogues/phase4_1_physics_kit_016_boyle_method_boundary_2026_12_18.csv"),read("data/curriculum/rbse_xi_physics_additional_item_relevance_adjudication_2026_11_26.csv")]);const item=parseCsv(l)[0],cand=parseCsv(c).find(x=>x.candidate_item_id==="NCERT-PHY-KIT-016");assert.ok(item&&cand);assert.equal(item.relationship_decision,B);assert.equal(cand.analogue_strength,B);assert.ok(cand.ncert_method_evidence.includes("wooden block with a hole"));assert.equal(cand.catalogue_link_promotion_status,"NOT_PROMOTED");});
test("current EXP-11 traceability keeps the syringe/block kit method alternate only",async()=>{const exp=parseCsv(await read("data/catalogues/rbse_xi_physics_experiment_traceability.csv")).find(x=>x.rbse_task_id==="RBSE-XI-PHY-EXP-11");assert.ok(exp);assert.ok(!exp.candidate_ncert_source_item_ids.split(";").includes("NCERT-PHY-KIT-016"));assert.ok(exp.source_evidence_status.includes("SECONDARY_NCERT_KIT_SYRINGE_METHOD_IS_ALTERNATE_ONLY"));assert.ok(exp.candidate_match_status.includes("NOT_MATCHED_TO_2025_26_BOYLE_UTUBE_METHOD"));});
test("KIT-016 gains no stock, procurement, rights, qualified review or asset approval",async()=>{const r=parseCsv(await read("data/catalogues/phase4_1_physics_kit_016_boyle_method_boundary_2026_12_18.csv"))[0];assert.equal(r.physical_stock_status,"NOT_VERIFIED");assert.equal(r.procurement_status,"NOT_AUTHENTICATED");assert.ok(r.rights_status.includes("ALL RIGHTS RESERVED"));assert.equal(r.qualified_review_status,"NEEDS_PHYSICS_SUBJECT_EXPERT_REVIEW");assert.equal(r.asset_status,"NOT_CREATED");assert.equal(r.operational_link_status,"NONE; NOT_PROMOTED; NO_SOURCEITEMS_OR_OPERATIONAL_TASK_LINK_ADDED");});


test("KIT-047 grease is specific to the alternate NCERT syringe method, not current EXP-11 method equivalence",async()=>{
 const [ledgerText,candidateText,traceText,unlinkedText,stockText]=await Promise.all([
  read("data/catalogues/phase4_1_physics_kit_047_boyle_grease_method_boundary_2026_12_18.csv"),
  read("data/curriculum/rbse_xi_physics_additional_item_relevance_adjudication_2026_11_26.csv"),
  read("data/catalogues/rbse_xi_physics_experiment_traceability.csv"),
  read("data/catalogues/unlinked_inventory_reconciliation_2026_12_08.csv"),
  read("data/catalogues/stockroom_unlinked_item_reconciliation_2026_12_08.csv")
 ]);
 const evidence=parseCsv(ledgerText)[0],candidate=parseCsv(candidateText).find(r=>r.candidate_item_id==="NCERT-PHY-KIT-047");
 const task=parseCsv(traceText).find(r=>r.rbse_task_id==="RBSE-XI-PHY-EXP-11");
 const unlinkedRow=parseCsv(unlinkedText).find(r=>r.item_id==="NCERT-PHY-KIT-047"),stockRow=parseCsv(stockText).find(r=>r.item_id==="NCERT-PHY-KIT-047");
 assert.ok(evidence&&candidate&&task&&unlinkedRow&&stockRow);
 const boundary="ALTERNATE_NCERT_KIT_METHOD_ONLY_NOT_RBSE_METHOD_EQUIVALENT";
 assert.equal(evidence.relationship_decision,boundary);
 assert.equal(candidate.analogue_strength,boundary);
 assert.equal(candidate.catalogue_link_promotion_status,"NOT_PROMOTED");
 assert.equal(candidate.decision,"SOURCE_SUPPORTED_CANDIDATE_FOR_EXPERT_REVIEW_ONLY");
 assert.ok(candidate.ncert_method_evidence.includes("greases the syringe piston"));
 assert.ok(candidate.rbse_method_scope_status.includes("CURRENT_TRACEABILITY_USES_NCERT_2025_26_EXP11_MERCURY_U_TUBE"));
 assert.ok(candidate.rbse_method_scope_status.includes("KIT_MANUAL_EXP10_GREASE_IS_FOR_ALTERNATE_SYRINGE_METHOD"));
 assert.ok(!task.candidate_ncert_source_item_ids.split(";").includes("NCERT-PHY-KIT-047"));
 assert.ok(task.candidate_match_status.includes("NOT_MATCHED_TO_2025_26_BOYLE_UTUBE_METHOD"));
 assert.equal(unlinkedRow.candidate_relationship_class,boundary);
 assert.equal(unlinkedRow.promotion_status,"NOT_PROMOTED");
 assert.equal(unlinkedRow.task_link_added,"FALSE");
 assert.equal(unlinkedRow.catalogue_mutated,"FALSE");
 assert.equal(stockRow.candidate_relationships,boundary);
 assert.equal(stockRow.current_task_link_count,"0");
 assert.equal(stockRow.catalogue_promotion_status,"NOT_PROMOTED");
 assert.equal(evidence.physical_stock_status,"NOT_VERIFIED");
 assert.ok(evidence.physical_variant_status.startsWith("NOT_VERIFIED"));
 assert.equal(evidence.procurement_status,"NOT_AUTHENTICATED");
 assert.ok(evidence.rights_status.includes("ALL RIGHTS RESERVED"));
 assert.equal(evidence.qualified_review_status,"NEEDS_PHYSICS_SUBJECT_EXPERT_REVIEW; NO_EXECUTION_APPROVAL");
 assert.equal(evidence.asset_status,"NOT_CREATED");
});

test("KIT-052 pinch clip is a partial functional candidate; exact clip/cock identity remains unverified",async()=>{
 const [candidateText,traceText,unlinkedText,stockText,ledgerText]=await Promise.all([
  read("data/curriculum/rbse_xi_physics_additional_item_relevance_adjudication_2026_11_26.csv"),
  read("data/catalogues/rbse_xi_physics_experiment_traceability.csv"),
  read("data/catalogues/unlinked_inventory_reconciliation_2026_12_08.csv"),
  read("data/catalogues/stockroom_unlinked_item_reconciliation_2026_12_08.csv"),
  read("data/catalogues/phase4_1_physics_kit_052_pinch_clip_resonance_tube_boundary_2026_12_18.csv")
 ]);
 const candidate=parseCsv(candidateText).find(r=>r.candidate_item_id==="NCERT-PHY-KIT-052");
 const task=parseCsv(traceText).find(r=>r.rbse_task_id==="RBSE-XI-PHY-EXP-16");
 const unlinked=parseCsv(unlinkedText).find(r=>r.item_id==="NCERT-PHY-KIT-052");
 const stock=parseCsv(stockText).find(r=>r.item_id==="NCERT-PHY-KIT-052");
 const evidence=parseCsv(ledgerText)[0];
 assert.ok(candidate&&task&&unlinked&&stock&&evidence);
 assert.equal(candidate.analogue_strength,"PARTIAL_ANALOGUE");
 assert.equal(candidate.adjudication_class,"POSSIBLE_SUPPORTING_ITEM_TERMINOLOGY_NOT_IDENTICAL");
 assert.equal(candidate.catalogue_link_promotion_status,"NOT_PROMOTED");
 assert.equal(candidate.decision,"SOURCE_SUPPORTED_CANDIDATE_FOR_EXPERT_REVIEW_ONLY");
 assert.ok(candidate.ncert_method_evidence.includes("2018 NCERT kit-manual Experiment 14"));
 assert.ok(candidate.ncert_method_evidence.includes("2025-26 NCERT Class XI Physics Experiment 16"));
 assert.ok(candidate.reviewer_notes.includes("interchangeability"));
 assert.equal(candidate.rbse_method_scope_status,"RBSE_SYLLABUS_TITLE_ONLY_NO_DETAILED_APPARATUS_LIST_IN_SOURCE_PAGE");
 assert.ok(!task.candidate_ncert_source_item_ids.split(";").includes("NCERT-PHY-KIT-052"));
 assert.equal(unlinked.candidate_relationship_class,"PARTIAL_ANALOGUE");
 assert.equal(unlinked.promotion_status,"NOT_PROMOTED");
 assert.equal(unlinked.task_link_added,"FALSE");
 assert.equal(unlinked.catalogue_mutated,"FALSE");
 assert.equal(stock.candidate_relationships,"PARTIAL_ANALOGUE");
 assert.equal(stock.current_task_link_count,"0");
 assert.equal(stock.catalogue_promotion_status,"NOT_PROMOTED");
 assert.equal(evidence.relationship_decision,"PARTIAL_ANALOGUE");
 assert.ok(evidence["2018_ncert_method_evidence"].includes("pinch cock"));
 assert.ok(evidence["2025_26_ncert_method_evidence"].includes("pinch cock"));
 assert.ok(evidence.physical_variant_status.startsWith("NOT_VERIFIED"));
 assert.equal(evidence.physical_stock_status,"NOT_VERIFIED");
 assert.equal(evidence.procurement_status,"NOT_AUTHENTICATED");
 assert.equal(evidence.qualified_review_status,"NEEDS_PHYSICS_SUBJECT_EXPERT_REVIEW; NO_EXECUTION_APPROVAL");
 assert.equal(evidence.asset_status,"NOT_CREATED");
});
