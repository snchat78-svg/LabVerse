# Phase 1.1 — Biology-with-microscope source recovery recheck (23 December 2026)

**Active practical:** RBSE-XII-BIO-BN-01 — Percentage pollen-germination, register row 26.  
**Pending detail targets:** SPEC-007 Dropping Bottle (PDF p.16 / printed p.11) and SPEC-009 Pasteur Pipette (PDF p.18 / printed p.13).  
**Decision:** the registered source binary was not recovered in this session. Both detail pages remain NOT_VISUALLY_CHECKED.

## Current source routes

A refreshed recursive Library PDF listing returned eleven PDFs: 11_2027_copy.pdf, 12_2027_copy.pdf, 20260924_194053.pdf, three 416,020-byte 7-Dec scans, two entries named 5_6334453055039216442.pdf, Document from S_L_K_1998.pdf, MSCL_copy.pdf and मानदेय सूचना.pdf. Neither historical SSBK filename nor a 59,620,970-byte file is present. No current conversation PDF attachment was surfaced and /mnt/data contained no mounted files. This is limited to currently accessible routes; it does not erase old receipts or allow substitution of the Chemistry specification, RBSE syllabus or unrelated files.

The current NCERT specification-index search result still lists separate Grade 11–12 entries for Biology Kit with Microscope and Biology Kit without Microscope: [NCERT Specification Documents](https://ncert.nic.in/division/dek/specification_documents.php?ln=en). This is index evidence, not binary authentication.

## New tender attachment lead — not yet a source

Tender indexes surfaced a new possible retrieval lead. For GeM bid **GEM/2026/B/8080797**, TenderKart lists the attachment:

`ssbk_with_microscope_2025-08-05-14-25-51_86314dd2325c4ac232b0ee8c2b920d97.pdf`

The listing displays **16.32 MB** and describes a 2026 Chhattisgarh procurement for 592 Secondary Stage Biology Kits with microscope; publication 25-Sep-2026 and closure 16-Oct-2026. Another tender index lists the same filename for **GEM/2026/B/7876775** (Uttar Pradesh). References: [TenderKart bid result](https://tenderkart.in/tender/25ef55a0-0150-4d00-b98b-9844498f6e6d), [TenderShark Chhattisgarh listing](https://www.tendershark.com/details/chhattisgarh-tender/school-education-department/c74a5370-fbce-4fb2-bb27-644ed451ab2d), [TenderShark Uttar Pradesh listing](https://www.tendershark.com/details/uttar-pradesh-tender/basic-education-department/c6abf519-8488-4c68-809f-c72721c4a4a5).

**Do not treat this as an accepted source.** The displayed 16.32 MB is not an exact byte measurement. The attachment itself, page count, ETag, SHA-256 and official GeM download target were not obtained. These tender sites are secondary indexes; no proof of NCERT authorship, exact version or byte identity was established. Direct page opens and container-side page download failed. The lead must be retrieved from the official GeM bid attachment, if available.

If official GeM supplies complete bytes, retain them as a separate source variant; record exact filename, byte count and SHA-256; reconcile cover/index/edition before looking at item pages. Never overwrite or merge either historic fingerprint.

## Existing evidence preserved

The two historical user uploads remain distinct at 59,620,970 bytes / 199 pages:

| Filename | SHA-256 |
|---|---|
| `SSBK_with_Microscope_copy.pdf` | `c88112e9013d37028091214dc5473eb81af6bf6cc54e71b266aee779826517d2` |
| `SSBK_with_Microscope_222.pdf` | `9df41c69800ae3e8da8cac3fae265b8a6c4a4035e4deec16325c32b225309dcb` |

The canonical queue and BN-01 candidate ledger still mark SPEC-007 and SPEC-009 as NOT_VISUALLY_CHECKED_THIS_PASS. Their OCR-derived catalogue details remain unverified. The original ten BN-01 candidate IDs remain support-only; no new tender item was linked to the task and the dashboard read-model was not changed.

## Phase state and next exact action

Phase 1.1 **IN PROGRESS**; Phase 2 **BLOCKED**; Phase 3 **PARTIAL**; Phase 4 **DONE**; Phase 4.1 **IN PROGRESS**; Phases 5–6 **NOT STARTED**.

**Next exact action:** retrieve the named 2025-08-05 SSBK attachment using the official GeM bid document route for GEM/2026/B/8080797 or GEM/2026/B/7876775. Only after the complete payload is available: record exact bytes and SHA-256 as a separate source record, verify its cover/index/version, then inspect SPEC-007 p.16 and SPEC-009 p.18. Do not use the tender mirror as the PDF source, do not merge historical hashes, and do not request a repeat upload.

## Follow-up — official GeM bid-specific route and validator CI repair (23 December 2026)

- The official bid-specific reader URLs attempted in this pass were `https://bidplus.gem.gov.in/bidlists?bid_no=GEM/2026/B/8080797` and `https://bidplus.gem.gov.in/bidlists?bid_no=GEM/2026/B/7876775`. Both returned an Internal Error through the public reader. The accessible official `https://bidplus-global.gem.gov.in/` page identifies itself as a Global Tender Enquiry listing; it did not expose either domestic bid or its attachment list.
- This is recorded as route `SSBK-2026-12-23-08` in the machine-readable source-recovery ledger. No bid-specific document list, official attachment URL, file bytes, exact size, page count, ETag or SHA-256 was obtained. This access limitation is **not** evidence that the bid or attachment is absent.
- The Source-data CI failure on commit `5a52d013` was one case-sensitive validator assertion: the ledger says “Secondary index metadata only” while the validator expected lower-case text. The validator now normalizes that wording, exports a reusable row-contract function, and has a regression test for capitalization-only changes. CI passed on exact commit `11d04a20bee38c99cd33fe66317f2eba3ad122d9`, run [#51277135579](https://github.com/snchat78-svg/LabVerse/actions/runs/51277135579).
- The route-ledger extension added explicit negative evidence for the official public-reader attempt, plus regression tests against false byte acquisition and incorrect Global Tender-page classification. Exact-HEAD Source-data CI passed on final report/ledger head `8ada005d204b7ea29b423eee7c10bb51045d0f98`, run [#51277538381](https://github.com/snchat78-svg/LabVerse/actions/runs/51277538381). The Biology-with-microscope validator passed **27 checks**; the focused source-recovery regression tests passed with **0 failures**.
- **Superseding next action:** keep BN-01 open. Continue only if a materially new official GeM bid-detail/attachment route exposes the complete source payload. Do not repeat the same reader URLs or substitute a tender mirror. After a complete authenticated payload is obtained, record a separate byte count/hash, reconcile its cover/index/version, and only then inspect SPEC-007 and SPEC-009.

- Canonical ledger route identifier: `OFFICIAL_GEM_BID_SPECIFIC_PUBLIC_READER_LOOKUP` (`SSBK-2026-12-23-08`).
## Follow-up — newly discovered GeM public search/document route (23 December 2026)

A materially new route shape was identified without repeating the prior bid-specific reader URLs. The community-maintained [GeM Tender Search implementation](https://github.com/arush15june/gem-search/blob/main/gem.py) documents this public portal flow: load `https://bidplus.gem.gov.in/all-bids` for the current session/CSRF token, POST a full bid-number search to `https://bidplus.gem.gov.in/all-bids-data`, read the returned internal `b_id`, then open `https://bidplus.gem.gov.in/showbidDocument/{b_id}`. See its endpoint constants, session/CSRF handling, search payload and returned document URL in the linked source. This is third-party implementation evidence about GeM’s host, not a GeM-published API specification; the implementation itself says portal behaviour may change and important data must be independently verified.

**Attempt result / access limit:** the available web reader supports GET-style page opening but cannot submit the required POST request. Direct GET access to `/all-bids` and `/all-bids-data` was not accessible through the reader. A container-side request failed at DNS resolution before any HTTP request reached GeM. Therefore this pass obtained no GeM response body, internal bid ID, bid document, attachment URL, file bytes, exact size, page count, ETag or SHA-256. The new route is logged as `SSBK-2026-12-23-09` / `COMMUNITY_DOCUMENTED_GEM_PUBLIC_SEARCH_ENDPOINT_DISCOVERY`, with zero acquired files. It is a new route lead, **not** proof the endpoint works in this session and **not** evidence that the bid attachment is absent.

**Next exact action:** from a request-capable session, establish a fresh session from `/all-bids`, extract the current CSRF token, POST exact searches for both complete bid numbers to `/all-bids-data`, verify the returned `b_bid_number` exactly, then use the returned `b_id` to open the official `/showbidDocument/{b_id}` page and retrieve the complete attachment. Do not guess an internal ID from a tender index. When full bytes are obtained, record filename, exact byte count and SHA-256 as a separate variant before cover/index/version reconciliation. SPEC-007 (PDF p.16) and SPEC-009 (PDF p.18) remain uninspected; BN-01 remains open and no equipment, stock, reagent, dashboard mapping, simulator or result is promoted.

## 2026-12-23 — Exact-HEAD source-data CI closeout for new GeM route ledger

- Corrected the nine-route count guard after the first test run identified that the reusable validator still returned early at eight rows. The correction is in `scripts/validate-biology-with-microscope-source-recovery-recheck.mjs`; no app source or scientific catalogue data was changed.
- Exact code/test HEAD `8f717c5703a1d3f7246b059ed76fb1a622fb0bbd`: [Source-data CI run #51279547635 — SUCCESS](https://github.com/snchat78-svg/LabVerse/actions/runs/51279547635). The Biology-with-microscope source-recovery validator passed **28 checks**; its focused regression suite passed **12/12, 0 failures**. All other source-data integrity workflow steps also passed.
- Route `SSBK-2026-12-23-09` remains an unverified lead only. No GeM response, internal bid ID, attachment URL or PDF bytes were obtained. SPEC-007 and SPEC-009 remain pending; no equipment, dashboard, stock, reagent, simulator, or result promotion was made.
- Any handoff-only edits after `8f717c5` change documentation only; the successful run above is attributed to its exact tested code/test SHA and is not represented as a CI result on a later docs-only SHA.
- **Next exact action:** use a request-capable session to obtain a fresh GeM CSRF token, POST exact full bid numbers to `/all-bids-data`, verify returned bid number and `b_id`, then retrieve the official `/showbidDocument/{b_id}` attachment. Only complete bytes can become a separate source variant after exact size/SHA-256 and cover/index/version reconciliation. No tender mirror or guessed internal ID.

---


## Follow-up — request-capable GeM route attempted from GitHub Actions (23 December 2026)

- Added a read-only standard-library client, focused Python regression tests and a restricted GitHub Actions workflow: `scripts/recover_official_gem_ssbk_attachment.py`, `scripts/tests/test_recover_official_gem_ssbk_attachment.py` and `.github/workflows/labverse-gem-official-source-recovery.yml`.
- Exact-head workflow [#51310367527](https://github.com/snchat78-svg/LabVerse/actions/runs/51310367527), head `8940439a4f1ba97df461bcde12096ff7de0f22a5`, completed **SUCCESS**. Its five Python provenance/regression tests passed **5/5**.
- The real retrieval step did **not** reach the GeM search process. The initial GET to `https://bidplus.gem.gov.in/all-bids` failed with `URLError: [Errno 111] Connection refused` at 2026-12-23T10:32:57Z. No CSRF token was received; therefore no POST to `/all-bids-data` occurred. No exact `b_bid_number`, internal `b_id`, official `/showbidDocument/{b_id}` page, attachment URL, PDF bytes, exact byte count or SHA-256 was obtained.
- Artifact `labverse-official-gem-source-recovery` (ID `17653251069`) contains only the 611-byte JSON failure report, not a PDF. The workflow is green because the regression tests passed and the network block was captured as a report; it is **not** a successful source recovery.
- New ledger row: `SSBK-2026-12-23-10`, route `OFFICIAL_GEM_REQUEST_CAPABLE_GITHUB_ACTIONS_PROBE`, outcome `OFFICIAL_GEM_SESSION_CONNECTION_REFUSED_FROM_GITHUB_ACTIONS_RUNNER`. It records zero files and no measured bytes. The route client accepts only exact full bid-number matches and official `*.gem.gov.in` attachment hosts; source bytes are never auto-committed.
- Current source truth is unchanged: registered Biology-with-microscope binary not recovered; SPEC-007 (PDF p.16 / printed p.11) and SPEC-009 (PDF p.18 / printed p.13) remain `NOT_VISUALLY_CHECKED_THIS_PASS`; historic upload hashes remain distinct. No candidate, stock, reagent approval, dashboard mapping, 3D asset, simulator or scientific result was promoted.
- The official NCERT DEK index still lists the Grade 11–12 Biology Kit with Microscope and without Microscope as separate entries, but the index search did not provide the full registered attachment bytes. It is not a replacement file.
- **Next exact action:** do not repeat this same runner/session attempt while GeM refuses the connection. Continue only when a materially different authorized official GeM/NCERT route can provide the complete attachment. Verify exact full bid number and returned internal ID; retrieve bytes from an official host; record a separate byte count/SHA-256; reconcile cover/index/version; then inspect SPEC-007 and SPEC-009. Do not use a tender mirror, guess a bid ID, merge historic hashes or request a repeat upload.


## Exact route-ledger validator CI closeout (23 December 2026)

- Final combined code/test/ledger head `de9dd2b2c4170309b78c7fc2185dee0c577467e9`: Source-data integrity [#51311262036 — SUCCESS](https://github.com/snchat78-svg/LabVerse/actions/runs/51311262036). The Biology-with-microscope route validator passed **29 checks** and the focused Node regression suite passed **16/16 (0 failures)**; the full source-data integrity job completed successfully.
- The tested ledger has ten ordered routes. Route 10 is explicitly recorded as an official GeM session connection refusal; it does not claim a no-results response or acquired file. Existing two historical PDF fingerprints remain distinct. SPEC-007 and SPEC-009 remain pending visual inspection.
- The later main-branch commits after `de9dd2b` in this handoff sequence are documentation-only; no app source, task mapping, catalogue row, method, stock, reagent, 3D asset or result changed after the exact tested code/data head.
- React app checks [#51311261442](https://github.com/snchat78-svg/LabVerse/actions/runs/51311261442) were still **IN_PROGRESS** at last check on `de9dd2b`. Do not report that run as passed until its completed conclusion is visible.
- CI proves the route-ledger/code consistency only. It does not authenticate an NCERT PDF, approve a practical method, validate safety/stock/rights, or close BN-01.



## 2026-12-26 — Library PDF inventory and wrong-document rejection

- Rechecked the recursive Library PDF inventory (11 file entries) and materialized `MSCL_copy.pdf` only to identify its source. Its cover/title and 65-page metadata identify it as a Micro Scale Chemistry Laboratory Kit specification, not the Biology kit. The first pages of `11_2027_copy.pdf` and `12_2027_copy.pdf` identify RBSE Hindi syllabi; they are not the SSBK item schedule.
- Neither historic SSBK filename appeared in this listing. This is a filename/listing boundary only: the remaining opaque files were not all content-authenticated, and no claim is made that every file was inspected or that the old uploads were deleted. No exact new Biology file bytes, byte count, page count or SHA-256 were recovered. Both historical hashes remain distinct and untouched.
- Added route `SSBK-2026-12-26-01` to the source-recovery ledger. **Next:** continue only with authorized official-source recovery when a materially new route is available; never substitute the Chemistry specification or syllabus.


## 2026-12-27 — Current Library scan triage (Queue126 source gate remains open)

A fresh recursive Library PDF listing still contains no registered 59,620,970-byte Biology-with-microscope original. To resolve three previously opaque entries, the rendered image of PDF page 4/4 was inspected in each of:
- `20261207_174905.pdf`
- `20261207_174905(1).pdf`
- `20261207_174905(2).pdf`

Each file is 416,020 bytes and reports four pages. The inspected image in all three shows the same visible first printed page headed **Class 11th Half Yearly Examination 2026–27 — Physics**, paper code **[1125]**, printed Page 1 of 4. These are not the Biology-with-microscope kit source. Matching file sizes and one matching page image do not prove full-file byte identity; no SHA-256 was computed, and only one page per file was inspected.

The machine-readable ledger now records route `SSBK-2026-12-27-01`. This narrows the accessible Library candidates but does not recover the registered Biology binary. Both historical 59,620,970-byte / 199-page fingerprints remain unchanged and distinct. **Queue126 / SPEC-151 detail PDF page 173 remains NOT_VISUALLY_CHECKED_THIS_PASS.** Do not use these Physics scans, the RBSE syllabus, or the Chemistry MSCL PDF as substitutes; do not request a repeat upload.

**Next exact action:** recover the already-registered Biology-with-microscope source bytes through an authorized existing route; verify exact size and SHA-256 as a separate identity check; then visually inspect page 173 and update only visible/source-backed fields. Queue127 must not start before Queue126's required detail review.


## 2026-12-27 — Official NCERT DEK specification-index recheck

The current NCERT Department of Educational Kits specification-index page was re-searched on 27-Dec-2026. Its indexed content still lists **Secondary Stage Biology Kit with Microscope (Grade 11 & 12)** and **Secondary Stage Biology Kit without Microscope (Grade 11 & 12)** as separate entries ([official NCERT DEK specification list](https://www.ncert.nic.in/division/dek/specification_documents.php?ln=en)). This confirms the correct product-family index entry and preserves the with/without-microscope distinction.

The public search-index result did not expose the Biology-with-microscope specification's direct PDF attachment URL. Opening the specification-index page through the available public reader returned an access error. A separately indexed official **Manual of Secondary Stage Biology Laboratory Kit** is available at [NCERT's manual PDF](https://ncert.nic.in/division/dek/pdf/Manual_Secondary_Stage_Biology_Laboratory_Kit-11%2612_EN.pdf), but it is a manual, not the registered item-specification PDF; it must not be substituted for the source binary or used to visually verify SPEC-151 detail page 173. Search-result/index evidence only.

**Acquisition outcome:** no direct specification attachment target, complete PDF bytes, exact byte count, page count, ETag or SHA-256 was obtained. No existing source fingerprint was changed. This is a recheck of the already-known official index, not a new authenticated payload route and not evidence that the registered PDF is absent.

**Next:** retain Queue126 / SPEC-151 as active. Continue only when the actual official Biology-with-microscope specification attachment is exposed through an authorized route; verify its complete bytes and separate SHA-256 before inspecting PDF p.173. Do not substitute the official manual, the separate kit-without-microscope variant, tender-index files, Chemistry specifications, Physics scans or syllabi. Do not ask for another upload or start Queue127.


## 2026-12-27 — Official NCERT DEK contact route identified (no request sent)

A current official NCERT Department of Educational Kits contact page lists **Dr. Sunita Farkya**, Head of DEK, and publishes **dek2022@ncert.nic.in** and **011-26966257** ([NCERT DEK contact page](https://www.ncert.nic.in/division/dek/contact-us.php)). NCERT's separate Public Information Officers listing also identifies DEK and repeats the same email and telephone ([NCERT Public Information Officers](https://www.ncert.nic.in/public-information-officers.php?ln=hi)). The second listing independently corroborates the contact details.

This is a materially different **authorized contact channel**, not a retrieved source document. No email or telephone request was sent in this session; no response, official specification attachment URL, file, byte count, page count, ETag or SHA-256 was received. The contact entry is logged as `SSBK-2026-12-27-02` with zero acquired files and blank byte counts. Do not describe the Biology PDF as recovered.

**Next exact route:** request the exact official *Secondary Stage Biology Kit with Microscope (Grade 11 & 12)* item-specification PDF or its NCERT-hosted attachment URL/version from DEK. If a full payload is supplied, preserve it as a distinct source variant and measure its full filename, byte count and SHA-256 before checking cover/index and inspecting SPEC-151 detail PDF page 173. Do not use the separate kit-without-microscope item, the laboratory manual, tender mirrors or ask the user for another upload.


## 2026-12-27 — Contact-route validator and regression-test verification

The official DEK contact route `SSBK-2026-12-27-02` is now protected by the source-recovery validator and focused regression tests. The contact page and PIO listing are source references only; the public email and phone are held in the evidence-boundary field, and the route still records zero acquired files, blank byte counts, no request sent and no attachment received.

Two CI retries identified validator-only mismatches: (1) email/phone details were asserted against the URL-reference column rather than the evidence-boundary column; (2) the no-repeat-upload phrase was checked case-sensitively even though the CSV sentence follows a semicolon and begins lowercase. The assertions and focused test were corrected. No CSV evidence, source identity, historic SHA-256, specimen classification or app/runtime code changed as part of those fixes.

**Exact verification:** [Source-data Actions run #816](https://github.com/snchat78-svg/LabVerse/actions/runs/52071603274), HEAD `771c865827ae5f9f7841e4ae2a009e9bb459fb31`, SUCCESS; 149/149 workflow steps, zero failed. The source validator passed 29 checks and the focused suite passed 22/22 tests. SPEC-151 validator/test and final reagent-reference audit also passed. No Biology specification PDF bytes were retrieved by the contact lookup; the DEK request has not been sent and Queue126 remains active.


## 2026-12-27 — Tender attachment metadata cross-check (third-party only; no PDF acquired)

A fresh public-reader pass opened the TenderKart record for [GeM bid GEM/2026/B/8080797](https://tenderkart.in/tender/25ef55a0-0150-4d00-b98b-9844498f6e6d). The record labels the item “Secondary Stage Biology Laboratory Kit (With Microscope)” and lists 592 sets. Its technical-specification section says each kit/set contains 176 items “as listed / indicated in the attached list”. Its documents section lists:
- `ssbk_with_microscope_2025-08-05-14-25-51_86314dd2325c4ac232b0ee8c2b920d97.pdf` — displayed as 16.32 MB;
- `NCRTBIOKIT_c8c68a41-536e-4413-b0471790257749416_spossa3.pdf` — displayed as 8.20 MB;
- `gtc.pdf` — displayed as 0.71 MB.

A separate third-party [TenderShark entry for GEM/2026/B/8080797](https://www.tendershark.com/details/chhattisgarh-tender/school-education-department/c74a5370-fbce-4fb2-bb27-644ed451ab2d) also lists the same `ssbk_with_microscope_2025-08-05-14-25-51_86314dd2325c4ac232b0ee8c2b920d97.pdf` filename. The previously identified U.P. tender GEM/2026/B/7876775 also lists that filename in its document set. These pages are secondary tender indexes, not NCERT-hosted files. TenderKart's page explicitly says it is best-effort and the official record prevails.

**Evidence boundary:** the public reader exposed attachment names and rounded display sizes only; it did not expose a usable PDF download target. No complete bytes, exact byte count, PDF page count, PDF metadata, ETag, SHA-256, file-version identity, or cover/index was obtained. The 176-item number is a tender-page statement, not a verified NCERT source schedule and not a count to import into the catalogue. The 16.32 MB and 8.20 MB labels are not exact byte counts. No item or source was authenticated or promoted. Existing route `SSBK-2026-12-23-04` remains a lead only; this is a recheck of that lead, not a new route row.

**Next exact step:** use an authorized official attachment route or, with the user's explicit approval, ask NCERT DEK for the exact official with-microscope item-specification PDF / NCERT-hosted attachment URL and version. Any complete received file must be logged as a separate source variant with exact byte count and SHA-256 before visual inspection of Queue126 / SPEC-151 page 173. No tender mirror substitution, no repeat-upload request, and no Queue127.

