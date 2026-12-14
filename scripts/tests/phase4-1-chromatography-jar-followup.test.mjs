import test from "node:test"; import assert from "node:assert/strict"; import {readFileSync} from "node:fs";
const root=new URL("../../",import.meta.url), read=p=>readFileSync(new URL(p,root),"utf8");
test("preserves three non-equivalent specification variants",()=>{const s=read("data/catalogues/phase4_1_unlinked_item_followup_chromatography_jar_2026_12_14.csv"); for(const x of ["225x52mm","200x50mm","215x50mm"]) assert.ok(s.includes(x));});
test("records NCERT 5.1 only and no RBSE mapping",()=>{const s=read("data/catalogues/phase4_1_unlinked_item_followup_chromatography_jar_2026_12_14.csv"); assert.match(s,/CONFIRMED_NCERT_ASSOCIATION_ONLY,EXCLUDED_JAR_NOT_LISTED,NOT_ESTABLISHED/);});
test("does not claim compatibility, stock, procurement, safety or asset approval",()=>{const s=read("data/catalogues/phase4_1_unlinked_item_followup_chromatography_jar_2026_12_14.csv"); assert.match(s,/NOT_VERIFIED,NOT_VERIFIED,NOT_AUTHENTICATED,NOT_GRANTED,NONE,NOT_CREATED/);});
