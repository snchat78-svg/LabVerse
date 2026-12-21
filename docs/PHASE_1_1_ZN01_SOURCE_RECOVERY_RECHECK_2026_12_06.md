# Phase 1.1 — ZN-01 official-source and internal-route recheck (2026-12-06)

## Decision

The live primary task remains `RBSE-XII-BIO-ZN-01`, Biology practical-register row ordinal 31, “Blastula stage of mammalian embryonic development”, source pages 144–147, choice group `ZOOLOGY_MINOR_ANY_ONE`.

This bounded work unit retried the official NCERT route and re-enumerated currently accessible internal source locations. The registered Biology-with-microscope PDF was not recovered. No candidate was promoted, no PDF detail page was visually inspected, and no alternate manual/specification was substituted.

## Live official NCERT route

- Current official index: https://www.ncert.nic.in/division/dek/specification_documents.php?ln=en
- The index explicitly lists **Secondary Stage Biology Kit with Microscope (Grade 11 & 12)** and **Secondary Stage Biology Kit without Microscope (Grade 11 & 12)** as separate links.
- Registered with-microscope attachment: https://ncert.nic.in/division/dek/pdf/SSBK_with_Microscope.pdf
- Retried the bare `ncert.nic.in` URL, the official `www.ncert.nic.in` host alias, and a `?download=1` variant. All returned inaccessible/internal-error responses through the available reader.
- No response body containing PDF bytes, full download, ETag, SHA-256 or page image was obtained. The previously recorded 59,585,913-byte Content-Length is historical endpoint metadata only; it is not a new measurement in this run.

## Current internal source-location inventory

The current conversation file list contains **0 PDF attachments**.

The complete recursive ChatGPT Library PDF listing returned **8 entries** and no pagination cursor:

| Library PDF | Bytes |
|---|---:|
| `MSCL_copy.pdf` | 19,798,501 |
| `12_2027_copy.pdf` | 18,279,805 |
| `11_2027_copy.pdf` | 23,343,499 |
| `Document from S_L_K_1998.pdf` | 8,213,743 |
| `20260924_194053.pdf` | 459,717 |
| `5_6334453055039216442.pdf` (entry 1) | 301,414 |
| `5_6334453055039216442.pdf` (entry 2) | 301,414 |
| `मानदेय सूचना.pdf` | 13,764 |

No Library entry has either registered Biology-with-microscope filename or the registered 59,620,970-byte size. In particular:
- `11_2027_copy.pdf` is already registered as the RBSE Class XI syllabus (155 pages; 23,343,499 bytes).
- `12_2027_copy.pdf` is already registered as the RBSE Class XII syllabus (169 pages; 18,279,805 bytes).
- `MSCL_copy.pdf` is a separate Chemistry microscale-lab specification candidate (65 pages; 19,798,501 bytes).
- The Biology manual 13163 is a distinct 141-page teaching manual, not the with-microscope kit specification.

The live recursive GitHub `main` tree contained 392 entries and no `.pdf` files. This is expected under the repository's existing public-repository rights boundary: source receipts, hashes, provenance and extracted catalogues are retained; raw rights-restricted NCERT binaries are not committed to the public repo. Do not change repository visibility or commit a raw PDF as a retrieval workaround.

## Historical upload identity — preserve both variants

The append-only registry and receipt preserve two prior user-upload fingerprints:

| Variant | Bytes | Pages | SHA-256 |
|---|---:|---:|---|
| Earlier `SSBK_with_Microscope_copy.pdf` | 59,620,970 | 199 | `c88112e9013d37028091214dc5473eb81af6bf6cc54e71b266aee779826517d2` |
| Current indexed `SSBK_with_Microscope_222.pdf` | 59,620,970 | 199 | `9df41c69800ae3e8da8cac3fae265b8a6c4a4035e4deec16325c32b225309dcb` |

The size/page counts match but the SHA-256 values differ. Neither historical upload is authenticated as byte-identical to the official NCERT attachment. They remain separate source variants; do not merge, replace or choose between them based only on size.

## ZN-01 candidate and page boundary

Preserve the existing candidate order and IDs only:
1. `NCERT-BIO-WM-SPEC-047` — Slide Box
2. `NCERT-BIO-WM-SPEC-073` — Glass Slide
3. `NCERT-BIO-WM-SPEC-060` — Cover Slips
4. `NCERT-BIO-WM-SPEC-125` — Visual Card - T.S. of Mammalian Blastocyst (Blastula stage)
5. `NCERT-BIO-WM-SPEC-176` — Student Laboratory Microscope

Pending page-level inspection:
- SPEC-047: PDF page 54 / printed page 59. Current evidence confirms the index label/page locator only; detail is still `NOT_VISUALLY_CHECKED_THIS_PASS`.
- SPEC-125: PDF page 140 / printed page 145. Current evidence is index-only; artwork/specification content and reuse rights remain unverified.

SPEC-073 and SPEC-060 retain their prior detail-page visual checks; SPEC-176 remains a microscope, not a slide. These facts do not close the two pending checks or verify an embryo specimen. Do not infer a species, specimen, slide preparation, stain, procedure, dimensions, quantities, hazard permission, results or licence from a catalogue label.

## Machine-readable ledger

Added `data/catalogues/biology_zn01_source_recovery_recheck_2026_12_06.csv` with eight route/fingerprint/page-queue checks. The earlier 2026-12-05 follow-up ledger remains append-only and unchanged. The new ledger separates:
- today's official index observation;
- three failed official PDF URL attempts;
- today's complete Library PDF inventory and empty current-conversation file list;
- today's GitHub tree binary check;
- the two historical upload fingerprints;
- the unchanged SPEC-047/SPEC-125 detail-page queue.

## Verification

- Re-read live `main`, the four execution pointers and canonical stockroom/3D workbench brief before acting.
- Re-read source registry, upload receipts, 177-row Biology source index audit, 150-row detail-page queue, prior recovery reports and existing task crosswalk.
- Library PDF listing: complete, 8 entries, no next cursor.
- Current conversation PDF attachments: 0.
- GitHub main recursive tree: 392 entries, 0 PDF files.
- NCERT official index: both specification variants separately listed.
- Official PDF retrieval: inaccessible on bare host, `www` alias and query-parameter retry; no PDF bytes/hash/page image acquired.
- Additional official navigation check: NCERT index link 21 resolves to the registered `SSBK_with_Microscope.pdf` URL; direct open and index-link click both return inaccessible/internal-error through the web reader. No PDF payload, ETag, hash or page image obtained.
- No source hash recomputation, PDF screenshot/page inspection, candidate adjudication or method/rights/safety approval is claimed. At the initial audit commit, no dedicated new-ledger validator existed; the following separately committed unit added and ran it, as recorded below.

## Dedicated ledger validation added after the route audit

- Validator: `scripts/validate-biology-zn01-source-recovery-recheck.mjs` (reuses the already-tested strict CSV parser from the 2026-12-05 validator).
- Tests: `scripts/tests/biology-zn01-source-recovery-recheck.test.mjs` — **10/10 PASS** after the official index link-click check.
- CI wiring: `.github/workflows/labverse-source-data-check.yml` now path-filters this ledger, validator, test and report, then runs the validator and tests on push and pull request.
- [Implementation commit](https://github.com/snchat78-svg/LabVerse/commit/629caa89002fdafc51611fb2cf5e34cc7a8c1ba7).
- Exact-head [GitHub Actions #47641001426](https://github.com/snchat78-svg/LabVerse/actions/runs/47641001426): **SUCCESS** for the original seven-row ledger; 9/9 initial regression tests PASS. The follow-on eight-row update is pending its own CI run.
- Mutation coverage rejects duplicate route IDs, changed audit date/order, altered official URL forms, false official byte acquisition, merged historical hashes, pending-page promotion, changed Library count, source substitution and no-repeat-upload boundary changes.
- This validates ledger data integrity only. It does not acquire/authenticate the PDF, inspect either detail page or approve any candidate/method/rights/hazard.


## Follow-on official-index navigation check (2026-12-06)

The official NCERT index page was opened and its link 21 (“Secondary Stage Biology Kit with Microscope (Grade 11 & 12)”) was followed. The link resolves to the already-registered `https://www.ncert.nic.in/division/dek/pdf/SSBK_with_Microscope.pdf` URL. Both direct PDF open and index-link click returned inaccessible/internal-error responses through the available web reader. No payload, ETag, SHA-256 or page image was received. This is a new access-channel observation, not successful retrieval and not a reason to use a mirror.

- Appended route `ZN01-2026-12-06-08` to the CSV ledger.
- Extended the dedicated validator to require the exact official index target and zero acquired bytes.
- Added a regression test that rejects any false byte-acquisition claim for the web-reader attempt.
- Eight-row ledger and 10-test suite are pending the exact-head CI run for this follow-on commit.

## Phase status

- Phase 1.1: **IN PROGRESS** — ZN-01 source recovery and two item-detail pages remain open.
- Phase 2: **BLOCKED** — authoritative method provenance, rights, specimen/source identity, hazards and qualified Biology review remain open.
- Phase 4/4.1: **IN PROGRESS** — today's work did not change learner workflow or cabinet expert-review status.
- Phase 5 real 3D assets: **NOT STARTED**.
- Phase 6 deterministic scientific runtime: **NOT STARTED**.

## Next exact action

Recover the already-registered `BIO-KIT-WITH-MICROSCOPE` original through an existing authorized source route (not a repeat upload request and not a different source). Once bytes are accessible, record the filename, complete byte count and SHA-256; preserve both historical hashes; inspect SPEC-047 PDF p.54 / printed p.59 and SPEC-125 PDF p.140 / printed p.145; only then adjudicate the same five existing ZN-01 candidate relationships. If no authorized route exposes the binary, keep the gate blocked and record the specific route outcome rather than substituting an unauthenticated mirror.

## Additional official NCERT route check (2026-12-07)

The NCERT Department of Educational Kits' indexed [kit-manuals page](https://www.ncert.nic.in/division/dek/kit-manuals.php?ln=en) lists a **Manual of Secondary Stage Biology Laboratory Kit for Classes 11 and 12**. This is related official material, but it is not the separately registered **Secondary Stage Biology Kit with Microscope specification** PDF. The page itself could not be opened through the available reader in this check; the discovery is limited to the indexed NCERT page result. No manual or specification PDF bytes, ETag, SHA-256 or page image were obtained.

This route therefore does not satisfy ZN-01's exact-source acquisition gate and is not used as a substitute. Added route `ZN01-2026-12-07-09` to the append-only ledger, plus validator/test coverage to ensure the manual remains distinct and no acquired bytes are claimed. The existing five candidate IDs and two pending detail pages are unchanged.

## Ledger contract correction and verification (2026-12-07)

- Corrected the route-02 URL sequence to the three variants documented by the audit: bare `ncert.nic.in`, `www.ncert.nic.in`, and the bare-host `?download=1` variant. The previous CSV accidentally repeated the bare-host URL twice.
- Corrected the validator's row-count diagnostic to derive the expected count from its nine-entry route registry. The previous hard-coded “seven” message was stale after route 08.
- Strengthened the URL-alias regression test to assert the baseline ledger is valid before mutating the `www` alias; added a separate test protecting the related-manual/non-substitution boundary.
- Commits: [route-09 audit + docs](https://github.com/snchat78-svg/LabVerse/commit/5a50a353a68a89b179124115807d3d8efc46525b) · [URL alias and regression correction](https://github.com/snchat78-svg/LabVerse/commit/1b318e5950252f152aeb08b72f771c7674485dfc).
- Exact-head CI has not yet reported for the Git-data ref updates; no green status is claimed for these two commits. The previously observed #47641939651 success predates these corrections and does not validate them.

- Follow-up correction: route dates are now validated per record (the eight 2026-12-06 observations remain dated 2026-12-06; route 09 is dated 2026-12-07). The first nine-row CI attempt correctly caught this mismatch; it was fixed without changing the source evidence.
- Date-contract fix commit: https://github.com/snchat78-svg/LabVerse/commit/76f1320a3d752b19fc8080dde5aa4fccd4da7c79.


## Additional authorized download-client attempt (2026-12-07)

A separate download-client attempt was made against the exact official attachment target already resolved from NCERT's Grade 11–12 Biology Kit with Microscope index:

`https://www.ncert.nic.in/division/dek/pdf/SSBK_with_Microscope.pdf`

The available download client returned `ERROR: download failed`. No local file was created; no byte count, ETag, SHA-256 or page image was obtained. This is a failed client-path observation only. It does **not** show that the official source does not exist, and it does not prove that every possible authorized retrieval path is unavailable.

- Appended route `ZN01-2026-12-07-10` to the existing append-only ledger; no previous route or historical fingerprint was changed.
- Extended the route validator to ten ordered records and derive each expected date from its route ID; added a regression test for false byte-acquisition claims, false source-absence claims and needless identical retries.
- The route is specific to the download-client invocation; it is not a duplicate of the existing web-reader link-click record.
- No mirror, manual substitution, repeat-upload request, item-ID edit, candidate promotion, method, rights, hazard or experiment-result claim was made.
- No fresh download or page inspection resulted. The complete-source SHA-256 and both SPEC-047/SPEC-125 detail-page inspections remain prerequisites.

Verification and exact-head CI are recorded in the control documents after the run completes.

 
## Additional official www-host download-query route check (2026-12-14)

A distinct official URL form was tried once:

`https://www.ncert.nic.in/division/dek/pdf/SSBK_with_Microscope.pdf?download=1`

The route uses the official `www.ncert.nic.in` host alias and the `download=1` query parameter. The web reader returned **Internal Error** and exposed no PDF payload, ETag, byte count, SHA-256 or page image. The local download path could not proceed because the URL payload had not been exposed by the reader; no local file or byte stream was created. This is an inaccessible retrieval-channel result only. It does not establish that the official source does not exist or that all possible authorized routes are unavailable.

- Appended `ZN01-2026-12-14-12` to the existing route ledger; no prior route record or historical fingerprint was changed.
- The route remains `BIO-KIT-WITH-MICROSCOPE`; it is not the without-microscope variant and does not use a related Biology manual as a substitute.
- No source hash, byte identity, SPEC-047 detail page, SPEC-125 artwork, reuse right, task candidate, asset, scientific method or safety gate was promoted.
- Do not repeat this URL form or the same download-client path unless a materially new authorized retrieval channel becomes available. Keep the ZN-01 gate blocked and continue only after receiving the complete exact original, then record filename, full byte count and SHA-256 before inspecting SPEC-047 PDF p.54 / printed p.59 and SPEC-125 PDF p.140 / printed p.145.

## Verification (2026-12-14)

- Exact-head source-data Actions [#49249613267](https://github.com/snchat78-svg/LabVerse/actions/runs/49249613267) completed **SUCCESS** at `02f12bd5a5633f094368e4eb8d9b9fa4567354bf`. ZN-01 source-recovery validator/test steps 48/49 passed with twelve ordered route records; all previous source-data validators also passed. The new route records only a reader/download access failure and zero acquired bytes.
- Dashboard Actions [#49249613243](https://github.com/snchat78-svg/LabVerse/actions/runs/49249613243) completed **SUCCESS** at the same exact head.
- React app Actions [#49249613253](https://github.com/snchat78-svg/LabVerse/actions/runs/49249613253) completed **SUCCESS** at the same exact head: TypeScript, generated-data check, production build, bundle budget, previews, browser smoke, dashboard parity and full 515/515 item-level stockroom coverage all passed.
- This CI success validates the route ledger and app; it does not authenticate the missing Biology PDF or close any ZN-01 page/rights/method/safety gate.


## 2026-12-21 — Fresh NCERT supply-record route and refreshed Library inventory

A new official NCERT navigation route was opened from the DEK “Details of Educational Kits Supplied to different States/UTs” page:

- [Summary of Kits.pdf](https://www.ncert.nic.in/division/dek/pdf/Summary_of_Kits.pdf) is a one-page state-wise supply summary dated as on 09/12/2023. Its categories include secondary science kits with and without microscope, but it is not the separately registered Secondary Stage Biology Kit with Microscope (Grades 11–12) specification.
- [Details_of_Kits.pdf](https://www.ncert.nic.in/division/dek/pdf/Details_of_Kits.pdf) is a 385-page supply/distribution report. Its extracted PDF text search did not return “Biology” or “microscope”. It is not an item-level source for ZN-01. The PDF screenshot endpoint returned an access error, so no page image is claimed as visually inspected.
- Both are official-hosted supply/distribution documents, not the registered kit specification. Parsed text is not complete binary acquisition: no current byte count, ETag, SHA-256 or full local PDF was obtained. No current school stock is established.

The accessible Library PDF inventory was refreshed and now contains 11 entries. The three additional files 20261207_174905.pdf, 20261207_174905(1).pdf and 20261207_174905(2).pdf are each 416,020 bytes. PDF pages 1 and 3 were visually checked in each; the sampled pages show a Class XI Physics question paper, not the Biology microscope-kit specification. The other named LabVerse PDFs remain the RBSE syllabus (11_2027_copy.pdf) and Chemistry microscale specification (MSCL_copy.pdf). The two historical SSBK upload hashes are unchanged and neither is treated as currently available/authenticated.

- Appended routes ZN01-2026-12-21-13 and ZN01-2026-12-21-14 to the existing append-only CSV ledger.
- Extended the existing source-recovery validator and regression tests to preserve the distinction between supply records, unrelated Library PDFs and the exact registered specification.
- No item IDs or candidate relationships were changed. SPEC-047 PDF page 54 / printed 59 and SPEC-125 PDF page 140 / printed 145 remain uninspected. No candidate is promoted, no rights/method/safety approval is inferred, and no worksheet/model/asset is implemented.

**Disposition unchanged:** ZN-01 remains blocked at complete exact-original acquisition. Keep both historical hashes and all five existing candidate IDs separate. Do not retry the same official PDF aliases, do not use supply records or the related Biology manual as a substitute, and do not request a repeat upload. Resume only when a materially new authorized route returns the complete exact original bytes; record byte count/SHA-256 before inspecting the two queued pages.

## Exact-head validation after the 2026-12-21 route refresh

- Source-data CI [#423](https://github.com/snchat78-svg/LabVerse/actions/runs/50765359069): `head_sha=e24d2a551dcbf6599dfff7ca4157a1442abc5f79`, SUCCESS, 92/92 steps. The refreshed 14-record route ledger, ZN-01 validator and dedicated regression suite passed.
- Dashboard CI [#343](https://github.com/snchat78-svg/LabVerse/actions/runs/50765359127): same exact `head_sha`, SUCCESS, 9/9 steps. No failures or artifacts.
- Initial CI #422 on parent `4b9b901` caught one exact-filename wording mismatch in the refreshed Library evidence row. The row now names `20261207_174905.pdf`, `(1).pdf` and `(2).pdf` explicitly; the validator contract was not weakened. Exact-head #423 passed after this correction.
- These checks validate evidence-ledger structure and dashboard integrity only. They do not recover/authenticate the registered NCERT specification, inspect SPEC-047 p.54 or SPEC-125 p.140, establish physical stock, grant rights, or approve a method/hazard.
