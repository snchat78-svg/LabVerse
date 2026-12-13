import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { LEDGER_PATH, parseCsv, validateEvidence } from "../validate-stockroom-category-conflict-source-evidence.mjs";
async function inputs(){
 const root=new URL("../../",import.meta.url);
 const [l,p,b]=await Promise.all([
  readFile(new URL(LEDGER_PATH,root),"utf8"),
  readFile(new URL("data/catalogues/physics_stockroom_cabinet_desk_review_2026_11_29.csv",root),"utf8"),
  readFile(new URL("data/catalogues/biology_stockroom_cabinet_desk_review_2026_11_29.csv",root),"utf8")
 ]);
 return [parseCsv(l,LEDGER_PATH),parseCsv(p,"physics"),parseCsv(b,"biology")];
}
const clone=x=>x.map(r=>({...r}));
test("parser handles quoted commas and escaped quotes",()=>{const r=parseCsv('a,b\n1,"two, ""quoted"""\n');assert.equal(r[0].b,'two, "quoted"');});
test("parser rejects duplicate headers",()=>assert.throws(()=>parseCsv("a,a\n1,2\n"),/duplicate headers/));
test("four official NCERT evidence rows match desk-review conflicts",async()=>{const [l,p,b]=await inputs();assert.equal(validateEvidence(l,p,b),true);});
test("validator rejects category item-set drift",async()=>{const [l,p,b]=await inputs();l[0].source_item_ids="NCERT-PHY-KIT-038";assert.throws(()=>validateEvidence(l,p,b),/contract changed/);});
test("validator rejects treating recommendation as expert approval",async()=>{const [l,p,b]=await inputs();l[2].qualified_expert_status="APPROVED";assert.throws(()=>validateEvidence(l,p,b),/contract changed/);});
test("validator rejects non-NCERT source host",async()=>{const [l,p,b]=await inputs();l[1].official_source_url="https://example.org/manual.pdf";assert.throws(()=>validateEvidence(l,p,b),/official NCERT-hosted/);});
test("validator rejects taxonomy mutation",async()=>{const [l,p,b]=await inputs();l[3].no_taxonomy_mutation="FALSE";assert.throws(()=>validateEvidence(l,p,b),/no_taxonomy_mutation/);});
test("validator rejects recommendation promotion",async()=>{const [l,p,b]=await inputs();l[0].recommendation_status="EXPERT_APPROVED";assert.throws(()=>validateEvidence(l,p,b),/provisional/);});
