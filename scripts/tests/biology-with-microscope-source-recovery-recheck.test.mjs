import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import { validateRows } from "../validate-biology-with-microscope-source-recovery-recheck.mjs";
function parseCsv(s){const lines=s.replace(/\r/g,"").trimEnd().split("\n");const p=line=>{const a=[];let v="",q=false;for(let i=0;i<line.length;i++){const c=line[i];if(c==='"'){if(q&&line[i+1]==='"'){v+='"';i++;}else q=!q;}else if(c===","&&!q){a.push(v);v="";}else v+=c;}a.push(v);return a;};const h=p(lines[0]);return lines.slice(1).filter(Boolean).map(l=>{const a=p(l);return Object.fromEntries(h.map((k,i)=>[k,a[i]??""]));});}
const path="data/catalogues/biology_with_microscope_source_recovery_recheck_2026_12_23.csv";
const load=()=>parseCsv(fs.readFileSync(path,"utf8"));
const clone=r=>r.map(x=>({...x}));
test("nine recovery routes retain order and source-boundary rules",()=>assert.deepEqual(validateRows(load()),[]));
test("validator treats capitalization-only changes in third-party metadata as equivalent",()=>{const r=clone(load());r[3].evidence_boundary=r[3].evidence_boundary.replace("Secondary index metadata only","SECONDARY INDEX METADATA ONLY");assert.deepEqual(validateRows(r),[]);});
test("validator rejects promoting tender-index metadata into downloaded bytes",()=>{const r=clone(load());r[3].observed_byte_count="17112760";assert.ok(validateRows(r).some(x=>/tender listing has no acquired or measured bytes/i.test(x)));});
test("validator rejects treating tender lead as NCERT-authenticated",()=>{const r=clone(load());r[3].outcome="OFFICIAL_NCERT_PDF_AUTHENTICATED";assert.ok(validateRows(r).some(x=>/tender lead retained/i.test(x)));});
test("validator rejects collapsing the two historic hashes",()=>{const r=clone(load());r[6].evidence_boundary=r[6].evidence_boundary.replace("9df41c69800ae3e8da8cac3fae265b8a6c4a4035e4deec16325c32b225309dcb","c88112e9013d37028091214dc5473eb81af6bf6cc54e71b266aee779826517d2");assert.ok(validateRows(r).some(x=>/both distinct historic SHA-256/i.test(x)));});
test("validator rejects marking SPEC-007 and SPEC-009 detail pages as inspected",()=>{const r=clone(load());r[5].outcome="BOTH_BN01_DETAIL_PAGES_INSPECTED";assert.ok(validateRows(r).some(x=>/both BN-01 page targets remain pending/i.test(x)));});
test("validator rejects erasing the no-promotion boundary from the queue evidence",()=>{const r=clone(load());r[5].evidence_boundary="Replacement item candidates have been approved";assert.ok(validateRows(r).some(x=>/OCR\/index is not promoted/i.test(x)));});
test("validator rejects claiming bytes from the official GeM public-reader attempt",()=>{const r=clone(load());r[7].observed_byte_count="17112760";assert.ok(validateRows(r).some(x=>/official GeM route exposes no file payload/i.test(x)));});
test("validator rejects treating the official Global Tender listing as the bid attachment page",()=>{const r=clone(load());r[7].evidence_boundary="The bid attachments are confirmed absent.";assert.ok(validateRows(r).some(x=>/official GeM access limitation/i.test(x)));});

test("validator records the independent GeM search route as unverified, not acquired",()=>{const r=clone(load());const s=r[8];assert.equal(s.route,"COMMUNITY_DOCUMENTED_GEM_PUBLIC_SEARCH_ENDPOINT_DISCOVERY");assert.equal(s.outcome,"COMMUNITY_DOCUMENTED_GEM_PUBLIC_SEARCH_PATH_NOT_VERIFIED");assert.equal(s.observed_file_count,"0");assert.equal(s.observed_byte_count,"");assert.deepEqual(validateRows(r),[]);});
test("validator rejects promoting the community-documented route to an acquired PDF",()=>{const r=clone(load());r[8].observed_byte_count="17112760";assert.ok(validateRows(r).some(x=>/new route records no acquired source bytes/i.test(x)));});
test("validator rejects claiming community endpoint documentation is official GeM verification",()=>{const r=clone(load());r[8].outcome="OFFICIAL_GEM_PUBLIC_API_VERIFIED";assert.ok(validateRows(r).some(x=>/new GeM public-search route is logged as an unverified lead/i.test(x)));});
