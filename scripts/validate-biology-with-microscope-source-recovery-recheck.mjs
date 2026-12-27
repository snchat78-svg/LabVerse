#!/usr/bin/env node
/** 2026-12-23 source-recovery recheck: documentary provenance boundary only. */
import fs from "node:fs";
import path from "node:path";
const read=p=>fs.readFileSync(path.join(process.cwd(),p),"utf8");
function parseLine(s){const a=[];let v="",q=false;for(let i=0;i<s.length;i++){const c=s[i];if(c==='"'){if(q&&s[i+1]==='"'){v+='"';i++;}else q=!q;}else if(c===","&&!q){a.push(v);v="";}else v+=c;}a.push(v);return a;}
function csv(s){const lines=s.replace(/\r/g,"").trimEnd().split("\n"),h=parseLine(lines[0]);return lines.slice(1).filter(Boolean).map(l=>{const v=parseLine(l);return Object.fromEntries(h.map((k,i)=>[k,v[i]??""]));});}

/**
 * Reusable route-ledger contract. Case-insensitive evidence wording prevents
 * harmless capitalization changes in external index descriptions breaking CI.
 */
export function validateRows(rows){
 const errors=[];
 const check=(ok,message)=>{if(!ok)errors.push(message);};
 const expected=[
  ["SSBK-2026-12-23-01","LIBRARY_REFRESHED_RECURSIVE_PDF_INVENTORY"],
  ["SSBK-2026-12-23-02","CURRENT_CONVERSATION_AND_MOUNTED_FILE_INVENTORY"],
  ["SSBK-2026-12-23-03","NCERT_OFFICIAL_SPECIFICATION_INDEX_CURRENT_SEARCH"],
  ["SSBK-2026-12-23-04","PUBLIC_PROCUREMENT_TENDER_INDEX_ATTACHMENT_LEAD"],
  ["SSBK-2026-12-23-05","TENDER_INDEX_PAGE_RETRIEVAL_ATTEMPTS"],
  ["SSBK-2026-12-23-06","BN01_PENDING_DETAIL_PAGE_QUEUE_CROSSCHECK"],
  ["SSBK-2026-12-23-07","HISTORICAL_UPLOAD_FINGERPRINT_RECONCILIATION"],
  ["SSBK-2026-12-23-08","OFFICIAL_GEM_BID_SPECIFIC_PUBLIC_READER_LOOKUP"],
  ["SSBK-2026-12-23-09","COMMUNITY_DOCUMENTED_GEM_PUBLIC_SEARCH_ENDPOINT_DISCOVERY"],
  ["SSBK-2026-12-23-10","OFFICIAL_GEM_REQUEST_CAPABLE_GITHUB_ACTIONS_PROBE"],
  ["SSBK-2026-12-26-01","CHATGPT_LIBRARY_PDF_RECHECK_AND_MATERIALIZED_MSCL_CLASSIFICATION"],
  ["SSBK-2026-12-27-01","CURRENT_LIBRARY_SCAN_TRIAGE_FOR_DUPLICATE_20261207_PDFS"],
  ["SSBK-2026-12-27-02","OFFICIAL_NCERT_DEK_CONTACT_CHANNEL_IDENTIFIED"]
 ];
 check(Array.isArray(rows)&&rows.length===13,"thirteen ordered route records exist");
 if(!Array.isArray(rows)||rows.length!==13)return errors;
 check(rows.every((r,i)=>r.route_check_id===expected[i][0]&&r.route===expected[i][1]&&r.checked_at===(i===10?"2026-12-26":i>=11?"2026-12-27":"2026-12-23")),"route IDs/order/names/dates stable");
 check(new Set(rows.map(r=>r.route_check_id)).size===rows.length,"route IDs unique");
 check(rows.every(r=>["BIO-KIT-WITH-MICROSCOPE","RBSE-XII-BIO-BN-01"].includes(r.source_id)),"records reference only registered source and BN-01 task");
 const [lib,mounted,index,tender,fetch,queue,hist,official,search,requestProbe,libraryRecheck,scanTriage,contact]=rows;
 check(lib.observed_file_count==="11"&&lib.outcome==="REGISTERED_CANDIDATE_NOT_PRESENT_IN_CURRENT_ACCESSIBLE_LIBRARY_PDF_LIST","eleven-file Library inventory did not surface SSBK");
 check(lib.evidence_boundary.includes("MSCL_copy.pdf")&&lib.evidence_boundary.includes("20261207_174905.pdf")&&lib.evidence_boundary.includes("Neither historical SSBK filename"),"unrelated files distinguished from SSBK");
 check(lib.expected_byte_count===""&&lib.observed_byte_count==="","Library listing does not claim PDF bytes");
 check(mounted.observed_file_count==="0"&&mounted.outcome==="NO_SOURCE_BINARY_MOUNTED_IN_CURRENT_SESSION"&&mounted.evidence_boundary.includes("does not erase"),"current-session absence scoped; historic receipts preserved");
 check(index.outcome==="OFFICIAL_INDEX_STILL_LISTS_BOTH_BIOLOGY_KIT_VARIANTS_SEPARATELY"&&index.observed_byte_count===""&&index.observed_file_count==="0","official index listing is not treated as binary acquisition");
 check(tender.outcome==="THIRD_PARTY_TENDER_INDEX_REVEALS_A_NEW_ATTACHMENT_LEAD_ONLY"&&tender.reference.includes("GEM/2026/B/8080797")&&tender.reference.includes("ssbk_with_microscope_2025-08-05"),"tender lead retained by exact tender ID and filename");
 const evidence=String(tender.evidence_boundary??"").toLowerCase();
 check(evidence.includes("16.32 mb")&&evidence.includes("secondary index metadata only")&&evidence.includes("does not authenticate ncert authorship/version"),"display size and third-party provenance are not overstated");
 check(tender.expected_byte_count===""&&tender.observed_byte_count===""&&tender.observed_file_count==="0","tender listing has no acquired or measured bytes");
 check(tender.next_action.includes("official GeM bid attachment route")&&tender.next_action.includes("separate source-variant record"),"next step requires official attachment and separate hash");
 check(fetch.observed_file_count==="0"&&fetch.outcome==="SECONDARY_TENDER_INDEX_PAGES_UNAVAILABLE_TO_DIRECT_RETRIEVER"&&fetch.observed_byte_count==="","failed tender page retrieval does not claim payload");
 check(fetch.evidence_boundary.includes("No HTML attachment target")&&fetch.next_action.includes("Do not repeat"),"failed path is not source absence and identical retry is avoided");
 check(queue.outcome==="BOTH_BN01_DETAIL_PAGES_REMAIN_UNINSPECTED"&&queue.reference.includes("SPEC-007")&&queue.reference.includes("SPEC-009"),"both BN-01 page targets remain pending");
 check(queue.evidence_boundary.includes("NOT_VISUALLY_CHECKED_THIS_PASS")&&queue.next_action.includes("complete source identity"),"OCR/index is not promoted to visual verification");
 check(hist.observed_file_count==="2"&&hist.expected_byte_count==="59620970"&&hist.observed_byte_count==="59620970","two historic uploads retain recorded size");
 const hashes=String(hist.evidence_boundary??"").match(/\b[a-f0-9]{64}\b/g)||[];
 check(hashes.length===2&&hashes[0]==="c88112e9013d37028091214dc5473eb81af6bf6cc54e71b266aee779826517d2"&&hashes[1]==="9df41c69800ae3e8da8cac3fae265b8a6c4a4035e4deec16325c32b225309dcb","both distinct historic SHA-256 fingerprints preserved in order");
check(official.route_check_id==="SSBK-2026-12-23-08"&&official.route==="OFFICIAL_GEM_BID_SPECIFIC_PUBLIC_READER_LOOKUP"&&official.outcome==="OFFICIAL_BID_SPECIFIC_ATTACHMENT_ROUTE_NOT_EXPOSED_TO_CURRENT_PUBLIC_READER","official GeM bid-specific lookup is separately recorded");
check(String(official.evidence_boundary??"").toLowerCase().includes("internal error")&&String(official.evidence_boundary??"").toLowerCase().includes("global tender enquiry listing")&&String(official.evidence_boundary??"").toLowerCase().includes("not evidence that the bids or attachments are absent"),"official GeM access limitation is scoped without claiming attachment absence");
check(blank(official.expected_byte_count)&&blank(official.observed_byte_count)&&official.observed_file_count==="0","official GeM route exposes no file payload");
check(official.next_action.includes("Do not repeat")&&official.next_action.includes("materially new official GeM")&&official.next_action.includes("secondary tender mirrors"),"official GeM next action avoids identical retries and mirror substitution");
check(search.route_check_id==="SSBK-2026-12-23-09"&&search.route==="COMMUNITY_DOCUMENTED_GEM_PUBLIC_SEARCH_ENDPOINT_DISCOVERY"&&search.outcome==="COMMUNITY_DOCUMENTED_GEM_PUBLIC_SEARCH_PATH_NOT_VERIFIED","new GeM public-search route is logged as an unverified lead");
check(String(search.reference??"").includes("https://bidplus.gem.gov.in/all-bids-data")&&String(search.reference??"").includes("/showbidDocument/{internal_bid_id}"),"new route records the GeM search POST and internal-ID document path");
const searchEvidence=String(search.evidence_boundary??"").toLowerCase();
check(searchEvidence.includes("community-maintained")&&searchEvidence.includes("csrf_bd_gem_nk")&&searchEvidence.includes("not gem documentation"),"independent endpoint documentation is distinguished from GeM verification");
check(blank(search.expected_byte_count)&&blank(search.observed_byte_count)&&search.observed_file_count==="0","new route records no acquired source bytes");
check(search.next_action.includes("Do not infer the internal ID")&&search.next_action.includes("exact byte count and SHA-256"),"next step requires official response and separate source fingerprint");
 const probeEvidence=String(requestProbe.evidence_boundary??"").toLowerCase();
 check(requestProbe.route_check_id==="SSBK-2026-12-23-10"&&requestProbe.route==="OFFICIAL_GEM_REQUEST_CAPABLE_GITHUB_ACTIONS_PROBE"&&requestProbe.outcome==="OFFICIAL_GEM_SESSION_CONNECTION_REFUSED_FROM_GITHUB_ACTIONS_RUNNER","GitHub Actions route is recorded as a connection refusal");
 check(String(requestProbe.reference??"").includes("51310367527")&&String(requestProbe.reference??"").includes("https://bidplus.gem.gov.in/all-bids"),"GitHub probe run and exact official session endpoint are traceable");
 check(probeEvidence.includes("connection refused")&&probeEvidence.includes("no post")&&probeEvidence.includes("5/5")&&probeEvidence.includes("not evidence that the bids/attachments are absent"),"runner failure, no-POST boundary and passing test count are not overstated");
 check(blank(requestProbe.expected_byte_count)&&blank(requestProbe.observed_byte_count)&&requestProbe.observed_file_count==="0","runner refusal records no acquired bytes or files");
 check(requestProbe.next_action.includes("Do not repeat the same GitHub Actions runner probe")&&requestProbe.next_action.includes("separate source variant"),"next action does not repeat blocked route and retains exact provenance gate");
 const recheckEvidence=String(libraryRecheck.evidence_boundary??"").toLowerCase();
 check(libraryRecheck.route_check_id==="SSBK-2026-12-26-01"&&libraryRecheck.route==="CHATGPT_LIBRARY_PDF_RECHECK_AND_MATERIALIZED_MSCL_CLASSIFICATION"&&libraryRecheck.outcome==="REGISTERED_BIOLOGY_SOURCE_BYTES_NOT_RETRIEVED_IN_THIS_PASS","26-Dec Library recheck is recorded as a failed source retrieval, not Biology source authentication");
 check(libraryRecheck.checked_at==="2026-12-26"&&libraryRecheck.observed_file_count==="11"&&blank(libraryRecheck.expected_byte_count)&&blank(libraryRecheck.observed_byte_count),"Library recheck records only 11 listed files, not a measured Biology PDF payload");
 check(recheckEvidence.includes("mscl_copy.pdf")&&recheckEvidence.includes("micro scale chemistry laboratory kit")&&recheckEvidence.includes("several other unnamed/opaque pdfs were not content-authenticated")&&recheckEvidence.includes("no complete biology ssbk bytes"),"MSCL and RBSE Hindi syllabi are rejected without claiming every opaque PDF was inspected");
 check(libraryRecheck.next_action.includes("Do not substitute MSCL or a syllabus")&&libraryRecheck.next_action.includes("materially different authorized route"),"Library recheck retains official-source-only next action");
 const scanEvidence=String(scanTriage.evidence_boundary??"").toLowerCase();
 check(scanTriage.route_check_id==="SSBK-2026-12-27-01"&&scanTriage.route==="CURRENT_LIBRARY_SCAN_TRIAGE_FOR_DUPLICATE_20261207_PDFS"&&scanTriage.outcome==="THREE_OPAQUE_SCAN_COPIES_VISUALLY_IDENTIFIED_AS_PHYSICS_EXAM_PAGE","27-Dec visual triage identifies the three scanned PDFs as Physics exam pages only");
 check(scanTriage.checked_at==="2026-12-27"&&scanTriage.observed_file_count==="3"&&blank(scanTriage.expected_byte_count)&&blank(scanTriage.observed_byte_count),"visual triage does not claim Biology source bytes or measured new payload");
 check(scanEvidence.includes("class 11th half yearly examination 2026-27")&&scanEvidence.includes("physics")&&scanEvidence.includes("paper code [1125]")&&scanEvidence.includes("do not prove full-file byte identity")&&scanEvidence.includes("only one page per file"),"visual triage records exact visible page evidence and its limits");
 check(scanTriage.next_action.includes("Queue126")&&scanTriage.next_action.includes("page 173")&&scanTriage.next_action.includes("Do not request a repeat upload"),"Queue126 page-173 gate and no-repeat-upload rule remain authoritative");
 const contactEvidence=String(contact.evidence_boundary??"").toLowerCase();
 check(contact.route_check_id==="SSBK-2026-12-27-02"&&contact.route==="OFFICIAL_NCERT_DEK_CONTACT_CHANNEL_IDENTIFIED"&&contact.outcome==="OFFICIAL_NCERT_DEK_CONTACT_FOUND_NO_SOURCE_REQUEST_SENT","official DEK contact is recorded as a contact lead only");
 check(contact.reference.includes("https://www.ncert.nic.in/division/dek/contact-us.php")&&contact.reference.includes("https://www.ncert.nic.in/public-information-officers.php?ln=hi")&&contactEvidence.includes("dek2022@ncert.nic.in")&&contactEvidence.includes("011-26966257"),"official DEK contact page and independently listed public contact are traceable");
 check(contactEvidence.includes("dr. sunita farkya")&&contactEvidence.includes("no request was sent")&&contactEvidence.includes("no reply or attachment was received")&&contactEvidence.includes("contact information is not the source document"),"contact record does not claim an email response or PDF acquisition");
 check(blank(contact.expected_byte_count)&&blank(contact.observed_byte_count)&&contact.observed_file_count==="0","official DEK contact route records no source payload");
 check(contact.next_action.includes("Ask the NCERT Department of Educational Kits directly")&&contact.next_action.includes("exact byte count and SHA-256")&&contact.next_action.includes("Do not request another upload from")&&contact.next_action.includes("from the user"),"official DEK request is the next exact step without a repeat-upload request");
 return errors;
}

let pass=0,fail=0;const check=(ok,m)=>{if(ok){console.log("PASS: "+m);pass++;}else{console.error("FAIL: "+m);fail++;}};
const blank=v=>v===undefined||v===null||v==="";
const rows=csv(read("data/catalogues/biology_with_microscope_source_recovery_recheck_2026_12_23.csv"));
const expectedRouteId=i=>i===10?"SSBK-2026-12-26-01":i===11?"SSBK-2026-12-27-01":i===12?"SSBK-2026-12-27-02":`SSBK-2026-12-23-${String(i+1).padStart(2,"0")}`;
const contractErrors=validateRows(rows);
check(contractErrors.length===0,"reusable source-recovery route-ledger contract");
for(const message of contractErrors)console.error("CONTRACT: "+message);
check(rows.length===13,"thirteen ordered route records exist");
check(rows.every((r,i)=>r.checked_at===(i===10?"2026-12-26":i>=11?"2026-12-27":"2026-12-23")&&r.route_check_id===expectedRouteId(i)),"route IDs/order/names/dates stable");
check(new Set(rows.map(r=>r.route_check_id)).size===rows.length,"route IDs unique");
check(rows.every(r=>["BIO-KIT-WITH-MICROSCOPE","RBSE-XII-BIO-BN-01"].includes(r.source_id)),"records reference only registered source and BN-01 task");
const [lib,mounted,index,tender,fetch,queue,hist,official,search,requestProbe,libraryRecheck]=rows;
check(lib.observed_file_count==="11"&&lib.outcome==="REGISTERED_CANDIDATE_NOT_PRESENT_IN_CURRENT_ACCESSIBLE_LIBRARY_PDF_LIST","eleven-file Library inventory did not surface SSBK");
check(lib.evidence_boundary.includes("MSCL_copy.pdf")&&lib.evidence_boundary.includes("20261207_174905.pdf")&&lib.evidence_boundary.includes("Neither historical SSBK filename"),"unrelated files distinguished from SSBK");
check(blank(lib.expected_byte_count)&&blank(lib.observed_byte_count),"Library listing does not claim PDF bytes");
check(mounted.observed_file_count==="0"&&mounted.outcome==="NO_SOURCE_BINARY_MOUNTED_IN_CURRENT_SESSION"&&mounted.evidence_boundary.includes("does not erase"),"current-session absence scoped; historic receipts preserved");
check(index.outcome==="OFFICIAL_INDEX_STILL_LISTS_BOTH_BIOLOGY_KIT_VARIANTS_SEPARATELY"&&blank(index.observed_byte_count)&&index.observed_file_count==="0","official index listing is not treated as binary acquisition");
check(tender.outcome==="THIRD_PARTY_TENDER_INDEX_REVEALS_A_NEW_ATTACHMENT_LEAD_ONLY"&&tender.reference.includes("GEM/2026/B/8080797")&&tender.reference.includes("ssbk_with_microscope_2025-08-05"),"tender lead retained by exact tender ID and filename");
check(String(tender.evidence_boundary??"").toLowerCase().includes("16.32 mb")&&String(tender.evidence_boundary??"").toLowerCase().includes("secondary index metadata only")&&String(tender.evidence_boundary??"").toLowerCase().includes("does not authenticate ncert authorship/version"),"display size and third-party provenance are not overstated");
check(blank(tender.expected_byte_count)&&blank(tender.observed_byte_count)&&tender.observed_file_count==="0","tender listing has no acquired or measured bytes");
check(tender.next_action.includes("official GeM bid attachment route")&&tender.next_action.includes("separate source-variant record"),"next step requires official attachment and separate hash");
check(fetch.observed_file_count==="0"&&fetch.outcome==="SECONDARY_TENDER_INDEX_PAGES_UNAVAILABLE_TO_DIRECT_RETRIEVER"&&blank(fetch.observed_byte_count),"failed tender page retrieval does not claim payload");
check(fetch.evidence_boundary.includes("No HTML attachment target")&&fetch.next_action.includes("Do not repeat"),"failed path is not source absence and identical retry is avoided");
check(queue.outcome==="BOTH_BN01_DETAIL_PAGES_REMAIN_UNINSPECTED"&&queue.reference.includes("SPEC-007")&&queue.reference.includes("SPEC-009"),"both BN-01 detail pages remain pending");
check(queue.evidence_boundary.includes("NOT_VISUALLY_CHECKED_THIS_PASS")&&queue.next_action.includes("complete source identity"),"OCR/index is not promoted to visual verification");
check(hist.observed_file_count==="2"&&hist.expected_byte_count==="59620970"&&hist.observed_byte_count==="59620970","two historic uploads retain recorded size");
check(search.outcome==="COMMUNITY_DOCUMENTED_GEM_PUBLIC_SEARCH_PATH_NOT_VERIFIED"&&search.observed_file_count==="0"&&blank(search.observed_byte_count),"new GeM search route is not reported as a successful retrieval");
check(requestProbe.route_check_id==="SSBK-2026-12-23-10"&&requestProbe.outcome==="OFFICIAL_GEM_SESSION_CONNECTION_REFUSED_FROM_GITHUB_ACTIONS_RUNNER"&&requestProbe.observed_file_count==="0"&&blank(requestProbe.observed_byte_count),"GitHub runner probe records a real connection refusal with zero file acquisition");
const hashes=hist.evidence_boundary.match(/\b[a-f0-9]{64}\b/g)||[];
check(hashes.length===2&&hashes[0]==="c88112e9013d37028091214dc5473eb81af6bf6cc54e71b266aee779826517d2"&&hashes[1]==="9df41c69800ae3e8da8cac3fae265b8a6c4a4035e4deec16325c32b225309dcb","both distinct historic SHA-256 fingerprints preserved in order");
const detail=csv(read("data/catalogues/biology_with_microscope_detail_audit_queue_2026_11_10.csv"));
for(const id of ["NCERT-BIO-WM-SPEC-007","NCERT-BIO-WM-SPEC-009"]){const r=detail.find(x=>x.source_id===id);check(!!r&&r.detail_visual_audit_status==="NOT_VISUALLY_CHECKED_THIS_PASS"&&r.indexed_detail_pdf_page===(id.endsWith("007")?"16":"18"),id+" remains uninspected in canonical detail queue");}
const candidate=csv(read("data/catalogues/rbse_xii_biology_botany_minor_bn01_candidate_adjudication_2026_12_03.csv"));
check(candidate.length===10&&candidate.every(x=>x.candidate_decision==="ROLE_SUPPORT_ONLY_NOT_TASK_EQUIVALENT"),"BN-01 ten original candidates remain support-only");
check(candidate.filter(x=>x.detail_visual_audit_status==="NOT_VISUALLY_CHECKED_THIS_PASS").map(x=>x.source_item_id).join(";")==="NCERT-BIO-WM-SPEC-007;NCERT-BIO-WM-SPEC-009","BN-01 retains precisely two pending item detail checks");
const report=read("docs/PHASE_1_1_BIOLOGY_WITH_MICROSCOPE_SOURCE_RECOVERY_RECHECK_2026_12_23.md");
const phase=read("docs/PHASE_STATE.md"),roadmap=read("docs/ROADMAP.md"),workflow=read(".github/workflows/labverse-source-data-check.yml");
check(report.includes("16.32 MB")&&report.includes("Do not treat this as an accepted source")&&report.includes("SPEC-007")&&report.includes("SPEC-009")&&report.includes("OFFICIAL_GEM_BID_SPECIFIC_PUBLIC_READER_LOOKUP")&&report.includes("COMMUNITY_DOCUMENTED_GEM_PUBLIC_SEARCH_ENDPOINT_DISCOVERY")&&report.includes("OFFICIAL_GEM_REQUEST_CAPABLE_GITHUB_ACTIONS_PROBE")&&report.includes("OFFICIAL_GEM_SESSION_CONNECTION_REFUSED_FROM_GITHUB_ACTIONS_RUNNER")&&report.includes("51310367527")&&report.includes("/all-bids-data"),"report clearly distinguishes retrieval lead and official GeM access boundary");
const ptr=["data/catalogues/biology_with_microscope_source_recovery_recheck_2026_12_23.csv","scripts/validate-biology-with-microscope-source-recovery-recheck.mjs","scripts/recover_official_gem_ssbk_attachment.py","scripts/tests/test_recover_official_gem_ssbk_attachment.py",".github/workflows/labverse-gem-official-source-recovery.yml"];
check(ptr.every(p=>phase.includes(p)&&roadmap.includes(p)),"Phase State and Roadmap include recovery artefacts");
check(workflow.includes("node scripts/validate-biology-with-microscope-source-recovery-recheck.mjs")&&workflow.includes("node --test scripts/tests/biology-with-microscope-source-recovery-recheck.test.mjs"),"source-data CI invokes validator and test suite");
if(fail){console.error("Biology source-recovery validation failed: "+fail+" failed / "+pass+" passed");process.exit(1);}
console.log("Biology-with-microscope source-recovery recheck passed: "+pass+" checks; no PDF or item detail promoted.");
