## 2026-12-24 — Verified Research Studio analysis and automatic PWA deployment

- Research Studio adds exploratory least-squares analysis on learner-entered data (slope/intercept, r, R², RMSE, observed-range graph and residuals). It retains complete observations and explicitly does not claim causal results, scientific-law verification, prediction or method approval. Details: [Phase 3 report](docs/PHASE_3_RESEARCH_STUDIO_EXPLORATORY_LINEAR_FIT_2026_12_24.md).
- React app [Actions run #746 — SUCCESS](https://github.com/snchat78-svg/LabVerse/actions/runs/51520558306) verified the deployment workflow gate and its tests; prior app run [#739 — SUCCESS](https://github.com/snchat78-svg/LabVerse/actions/runs/51519260546) verified the exploratory-fit implementation.
- GitHub Pages now auto-deploys after successful React app checks on `main`, using the exact tested commit. Successful Pages run [#51520935899](https://github.com/snchat78-svg/LabVerse/actions/runs/51520935899) published the PWA and static dashboard to https://snchat78-svg.github.io/LabVerse/. Manual deployment remains available.
- An already-installed offline PWA updates only after network access, service-worker update and reload/reopen.

---

## 2026-12-24 — Phase 3 Research Studio exploratory linear-fit analysis: implemented and verified

- Added pure `fitExploratoryLinearTrend()` analysis for learner-entered paired X–Y datasets. Research Studio now shows least-squares slope/intercept, Pearson r, R², RMSE, an observed-pairs scatter plot with a fit line restricted to the observed X interval, and row-level residuals.
- Minimum: 3 complete finite numeric pairs and usable X variation. Incomplete/non-finite rows are reported and excluded only from the fit; no raw entry is changed/deleted. Duplicates and IQR-flagged observations are retained in the analysis. Constant-Y data leaves r/R² undefined; unstable numeric cases produce no fit.
- Explicit scope: descriptive mathematics only—not a validated scientific model, scientific-law verification, causal proof, method approval, predictions/extrapolation, p-values or confidence intervals. The source-backed expected-range registry remains empty until source content, exact variable definition/unit, rights, method, hazard and qualified-review gates all pass.
- Detailed implementation/limits: [Phase 3 Research Studio exploratory linear-fit report](docs/PHASE_3_RESEARCH_STUDIO_EXPLORATORY_LINEAR_FIT_2026_12_24.md).
- Exact code/test SHA `1dc91a2f213ea799b65a17ac98bcd5bfcbb8e682`: React app [Actions run #51519260546 — run #739: SUCCESS](https://github.com/snchat78-svg/LabVerse/actions/runs/51519260546). TypeScript, research-data tests, production build/bundle, install/offline/PWA, synthetic mobile profiles, React Profiler attribution, service-worker lifecycle, browser smoke (new linear-fit flow), static↔React **16 groups**, and stockroom **515/515 unique IDs + 515/515 cabinet memberships** all passed; no failed steps.
- Exact build measurements: Research Studio lazy chunk **6,793 B gzip / 8 KiB cap**; Research Studio path **115,052 / 122,880 B**; worst one-subject/one-task path **122,810 / 122,880 B**; CSS **11,221 / 11,264 B**. General task-path and CSS limits were not raised; remaining margins are narrow, so protect the common learning path from extra shared code/global CSS.
- Phase states remain unchanged: Phase 1.1 IN PROGRESS; Phase 2 BLOCKED; Phase 3 PARTIAL; Phase 4 DONE; Phase 4.1 IN PROGRESS; Phases 5–6 NOT STARTED.
- **Next overall priority:** continue `RBSE-XII-BIO-BN-01` original Biology-with-microscope source authentication. Do not repeat the refused GeM runner request, use tender mirrors, merge the two historic 59,620,970-byte/199-page fingerprints or ask for a re-upload. Only after a materially new authorized official NCERT/GeM route yields full bytes: capture exact size/page count/SHA-256 as a separate variant, reconcile edition/cover/index, inspect SPEC-007 (PDF p.16) and SPEC-009 (PDF p.18), then resolve the 10 mg vs 10 g boric-acid conflict through authoritative source/corrigendum and qualified Botany review.

---

## 2026-12-24 — Phase 4.1 Biology Muslin Cloth candidate-only follow-up

- Evidence unit: `NCERT-BIO-WM-SPEC-075 — Muslin Cloth`. The frozen 8-Dec inventory reconciliation had zero candidate task references; the current stockroom audit still says `NOT_LINKED` and has no operational item page.
- Official NCERT's 2018 *Manual of Secondary Stage Biology Laboratory Kit*, Exercise 23 (printed p.38), lists muslin cloth and describes filtering ground leaf-pigment extract through it. The separate official Class XI Biology Laboratory Manual (2025–26), Exercise 23, independently corroborates that preparation step. This is preparation-step comparator evidence only for `RBSE-XI-BIO-BN-03`; it is not RBSE method approval or proof that this uploaded item was supplied in the kit.
- Appended SPEC-075 once after the six existing candidate IDs for BN-03 in `rbse_xi_biology_traceability.csv`, its byte-identical consolidated copy and the six-pack task index. No other task row was changed. The canonical practical-register crosswalk and dashboard `sourceItemIds` remain unchanged.
- Source catalogue details are OCR-only: material not specified; 150 × 150 mm; one piece; PDF p.89 / printed p.84. The historical upload hash remains a separate user-uploaded fingerprint, not authenticated NCERT bytes. The item-detail page remains `NOT_VISUALLY_CHECKED_THIS_PASS`; no size suitability, filter grade or physical stock is inferred.
- Added the one-row evidence ledger `data/catalogues/phase4_1_unlinked_item_followup_biology_muslin_cloth_2026_12_24.csv`, report `docs/PHASE_4_1_UNLINKED_ITEM_FOLLOWUP_BIOLOGY_MUSLIN_CLOTH_2026_12_24.md`, deterministic validator and five focused tests. Source-data CI now includes the validator/test and evidence paths on both push and pull_request.
- Rights/safety boundary: the 2018 manual states ALL RIGHTS RESERVED and kit-only distribution; no reuse permission is established. Official PDF screenshot requests failed, so only extracted text layers were reviewed. Solvent handling, physical stock, expert/teacher approval, an asset, simulator and scientific result are not established.
- **Exact next priority:** BN-01 source authentication remains open. NCERT's official DEK specification list names the registered Biology-with-microscope kit, but its actual attachment bytes could not be retrieved in this pass. Preserve the two historical 59,620,970-byte / 199-page fingerprints separately; do not repeat the refused GeM runner route, use tender mirrors, merge hashes or request another upload. Continue only by a materially different authorized official NCERT/GeM route that yields complete bytes; then record size/page count/SHA-256, reconcile edition/cover/index, inspect SPEC-007 (PDF p.16) and SPEC-009 (PDF p.18), and resolve the 10 mg vs 10 g boric-acid conflict with an authoritative source/corrigendum and qualified Botany review.
- **Verification:** Source-data Actions [run #51510582957 — run #529](https://github.com/snchat78-svg/LabVerse/actions/runs/51510582957) completed **SUCCESS** on corrected code/test SHA `dd373d428e35e78a44412f40dfb2179a95d12b29`. The Muslin validator passed; focused regression tests **5/5 PASS**; the complete source-data job has **zero failed steps**. The successful run verifies the implementation and candidate-only boundaries at that exact code/data SHA. Later main commits are documentation-only.
- Phase states remain: Phase 1.1 IN PROGRESS; Phase 2 BLOCKED; Phase 3 PARTIAL; Phase 4 DONE; Phase 4.1 IN PROGRESS; Phases 5–6 NOT STARTED.

---

## 2026-12-24 — Phase 4.1 Biology Toothpick candidate-only follow-up: verified

- Added `NCERT-BIO-WM-SPEC-077 — A Box of Toothpicks` once as a preparation-step comparator candidate for `RBSE-XI-BIO-SP-04` only. Official NCERT Biology Kit Manual (2018), Exercise 5, printed p.4, describes a toothpick in cheek-cell collection for a temporary squamous-epithelium slide. This does not make the toothpick a tissue slide/specimen or approve an RBSE method.
- Preserved all earlier SP-04 candidate IDs/order and synchronized the XI Biology traceability file, its consolidated copy and the six-pack task index. Added a one-row evidence ledger, report, CI validator and five focused regression tests.
- Source-data run [#51508937204 — SUCCESS](https://github.com/snchat78-svg/LabVerse/actions/runs/51508937204) on exact code/test HEAD `c507e01f946dbb6c1f5ae565d540696ff5821260`: **101/101 job steps**, focused tests **5/5 PASS**. See [evidence report](docs/PHASE_4_1_UNLINKED_ITEM_FOLLOWUP_BIOLOGY_TOOTHPICKS_2026_12_24.md).
- SPEC-077 remains NOT_PROMOTED and not byte-authenticated against NCERT; detail page is not visually checked. No runtime sourceItemIds, inventory, physical stock, safety/consent, expert or rights approval, 3D asset or simulator was changed.
- Next priority remains BN-01 source authentication; inspect SPEC-007 and SPEC-009 only after a materially new authorized official route yields the complete registered PDF. Do not repeat the refused GeM route or use tender mirrors. Phase states are unchanged.

---

## 2026-12-23 — Phase 4.1 Biology Test Tube Holder follow-up: verified

- New evidence unit: `NCERT-BIO-WM-SPEC-033 — Test Tube Holder`. Four partial NCERT comparator candidate references were added to the existing candidate-ID fields for RBSE-XI-BIO-ZM-01, ZM-02, ZN-01 and ZN-02. The support is substep-specific only (amylase heating/temperature, bile-salt branch, protein/fat heating substeps, and albumin-test heating).
- Evidence report: `docs/PHASE_4_1_UNLINKED_ITEM_FOLLOWUP_BIOLOGY_TEST_TUBE_HOLDER_2026_12_23.md`; row ledger: `data/catalogues/phase4_1_unlinked_item_followup_biology_test_tube_holder_2026_12_23.csv`; validator: `scripts/validate-phase4-1-biology-test-tube-holder-followup.mjs`; regression suite: `scripts/tests/phase4-1-biology-test-tube-holder-followup.test.mjs`.
- The only task-index candidate fields updated are in the XI Biology traceability file, its synchronized consolidated copy, and six-pack task index. Existing candidate IDs/order were preserved and SPEC-033 appended once per task.
- Exact final source-data HEAD `e584aab509b3fd01472e46fb2b3fcccb7798d9e7`: [Source-data integrity run #51314713282 — SUCCESS](https://github.com/snchat78-svg/LabVerse/actions/runs/51314713282), **97/97 workflow steps successful**. The new SPEC-033 validator passed; its focused Node tests passed **4/4, 0 failures**. Existing Biology, crosswalk, stockroom metadata, unlinked-inventory and all other source-data checks passed.
- Dashboard integrity [#51314462734 — SUCCESS](https://github.com/snchat78-svg/LabVerse/actions/runs/51314462734) on the data commit `348887c0a46f0ea9bc427fae1da610b7f1bb26f0`. This work did not modify app code, `dashboard/data/inventory.json`, sourceItemIds, physical stock records or simulator state. It is not a new React app build/acceptance claim.
- Historical 8-Dec unlinked-inventory row, stockroom item audit and canonical Phase 1.1 crosswalk exact-item fields remain unchanged. SPEC-033 remains candidate-only, not promoted; no operational task links, asset, stock, procurement, teacher/safety, subject-expert or NCERT reuse approval was created.
- **Phase states unchanged:** Phase 1.1 IN PROGRESS; Phase 2 BLOCKED; Phase 3 PARTIAL; Phase 4 DONE; Phase 4.1 IN PROGRESS; Phases 5–6 NOT STARTED.
- **Next exact action:** obtain the registered Biology-with-microscope specification bytes through a materially different authorized route (do not repeat the same GeM runner path that returned connection refused); record exact byte count/SHA-256 as a distinct source variant, reconcile edition/cover/index, then visually inspect SPEC-007 (PDF p.16) and SPEC-009 (PDF p.18). Keep BN-01 open until those source gates and the 10 mg/10 g method discrepancy are resolved by an authenticated source and qualified Botany review. No repeat upload request, no tender mirror and no guessed ID.

---

## 2026-12-23 — Route-10 validation closeout and current app-check state

- The final route-ledger/validator/tests head `de9dd2b2c4170309b78c7fc2185dee0c577467e9` passed complete Source-data integrity [#51311262036](https://github.com/snchat78-svg/LabVerse/actions/runs/51311262036): **29 Biology-with-microscope source-recovery checks** and **16/16 focused Node tests**, 0 failures.
- Official GeM probe [#51310367527](https://github.com/snchat78-svg/LabVerse/actions/runs/51310367527): **5/5 Python tests passed**, but the real first GET `/all-bids` was refused with `[Errno 111] Connection refused`; no CSRF or POST, no bid ID, no attachment/PDF. Artifact 17653251069 is only a JSON failure report. Do not call this source recovery.
- Route `SSBK-2026-12-23-10` records the no-POST/no-bytes boundary; SPEC-007 p.16 and SPEC-009 p.18 stay visually unaudited. No candidate, task mapping, stock, reagent approval, app UI, 3D asset or simulator result changed.
- React app checks [#51311261442](https://github.com/snchat78-svg/LabVerse/actions/runs/51311261442) on the same tested code/data SHA `de9dd2b` were **IN_PROGRESS at last check**. Latest live `main` is documentation-only commits after that tested SHA. Do not report app CI as passed unless a completed success is visible.
- Phase states unchanged: Phase 1.1 IN PROGRESS; Phase 2 BLOCKED; Phase 3 PARTIAL; Phase 4 DONE; Phase 4.1 IN PROGRESS; Phase 5–6 NOT STARTED.
- **Next exact action:** do not repeat the runner route while GeM refuses connections. Continue only if a materially different authorized official GeM/NCERT route returns the complete attachment. Verify bid number and returned ID, calculate exact bytes/SHA-256 as a separate source variant, reconcile cover/index/version, then inspect SPEC-007 and SPEC-009. No mirror, guessed ID, merged historic hashes or repeat upload.
---

## 2026-12-23 — BN-01 source-recovery attempt from GitHub Actions; GeM egress remains blocked

- Active task remains **RBSE-XII-BIO-BN-01 — Percentage pollen-germination**; SPEC-007 (PDF p.16 / printed p.11) and SPEC-009 (PDF p.18 / printed p.13) are still uninspected.
- Added probe `scripts/recover_official_gem_ssbk_attachment.py`, five Python tests `scripts/tests/test_recover_official_gem_ssbk_attachment.py`, and workflow `.github/workflows/labverse-gem-official-source-recovery.yml`. Updated the route ledger `data/catalogues/biology_with_microscope_source_recovery_recheck_2026_12_23.csv`, validator `scripts/validate-biology-with-microscope-source-recovery-recheck.mjs` and Node regression suite `scripts/tests/biology-with-microscope-source-recovery-recheck.test.mjs`.
- Exact-head probe workflow [#51310367527](https://github.com/snchat78-svg/LabVerse/actions/runs/51310367527), code head `8940439a4f1ba97df461bcde12096ff7de0f22a5`: **workflow SUCCESS; 5/5 Python tests passed**.
- Important: the actual network step returned `URLError: [Errno 111] Connection refused` on the initial GET `/all-bids`. No CSRF token, search POST, bid response, internal ID, official detail page, attachment URL, PDF bytes or SHA-256 was received. Artifact ID `17653251069` contains only a 611-byte JSON failure report. Green CI is not source recovery.
- Route `SSBK-2026-12-23-10` records `OFFICIAL_GEM_SESSION_CONNECTION_REFUSED_FROM_GITHUB_ACTIONS_RUNNER`, zero files/bytes and the explicit no-POST boundary. The strict validator and focused Node tests now guard this status against being relabelled as a successful bid lookup or PDF download.
- No app/catalogue/task/dashboard data, source identity, stock, reagent, simulator, asset or scientific result was changed or promoted.
- **Next exact action:** do not repeat the same runner/session request while GeM refuses the connection. Resume only on a materially different authorized official GeM/NCERT path that supplies complete bytes; verify the full bid number/internal ID, capture a separate exact size/SHA-256, reconcile version, then inspect SPEC-007/009. Do not use a tender mirror, guessed ID, merge historical hashes or ask for another upload.

---

## 2026-12-23 — Exact-HEAD source-data CI closeout for new GeM route ledger

- Corrected the nine-route count guard after the first test run identified that the reusable validator still returned early at eight rows. The correction is in `scripts/validate-biology-with-microscope-source-recovery-recheck.mjs`; no app source or scientific catalogue data was changed.
- Exact code/test HEAD `8f717c5703a1d3f7246b059ed76fb1a622fb0bbd`: [Source-data CI run #51279547635 — SUCCESS](https://github.com/snchat78-svg/LabVerse/actions/runs/51279547635). The Biology-with-microscope source-recovery validator passed **28 checks**; its focused regression suite passed **12/12, 0 failures**. All other source-data integrity workflow steps also passed.
- Route `SSBK-2026-12-23-09` remains an unverified lead only. No GeM response, internal bid ID, attachment URL or PDF bytes were obtained. SPEC-007 and SPEC-009 remain pending; no equipment, dashboard, stock, reagent, simulator, or result promotion was made.
- Any handoff-only edits after `8f717c5` change documentation only; the successful run above is attributed to its exact tested code/test SHA and is not represented as a CI result on a later docs-only SHA.
- **Next exact action:** use a request-capable session to obtain a fresh GeM CSRF token, POST exact full bid numbers to `/all-bids-data`, verify returned bid number and `b_id`, then retrieve the official `/showbidDocument/{b_id}` attachment. Only complete bytes can become a separate source variant after exact size/SHA-256 and cover/index/version reconciliation. No tender mirror or guessed internal ID.

---

## Current build handoff — 23 December 2026

- Active practical gate: RBSE-XII-BIO-BN-01 (pollen germination); SPEC-007 (PDF p.16) and SPEC-009 (PDF p.18) are still awaiting source-authenticated visual review.
- A possible GeM route is documented in [the route recheck report](docs/PHASE_1_1_BIOLOGY_WITH_MICROSCOPE_SOURCE_RECOVERY_RECHECK_2026_12_23.md): session/CSRF on `/all-bids`, POST search on `/all-bids-data`, then `/showbidDocument/{b_id}`. It has **not** been verified or used to acquire bytes in this session.
- Do not promote the tender-index file name to a source, merge historical PDF hashes, or start Phase 5/6 before Phase 1.1/4.1 source/method/safety gates clear.

## 2026-12-23 — current handoff: BN-01 source route and CI closeout

- Active source work remains **RBSE-XII-BIO-BN-01 — Percentage pollen-germination**, row 26. The registered Biology-with-microscope PDF has not been recovered; SPEC-007 (PDF p.16) and SPEC-009 (PDF p.18) remain uninspected.
- Official GeM bid-specific reader attempts for GEM/2026/B/8080797 and GEM/2026/B/7876775 returned Internal Error; the accessible official Global Tender Enquiry page did not expose domestic bid attachments. Route `SSBK-2026-12-23-08` records this access limitation without claiming the attachments are absent. No bytes/hash were obtained.
- Source-data CI for the complete route-ledger + validator + regression-test head `8ada005d204b7ea29b423eee7c10bb51045d0f98`: [run #51277538381 — SUCCESS](https://github.com/snchat78-svg/LabVerse/actions/runs/51277538381). Biology-with-microscope validator: **27 checks passed**; focused regression tests: **0 failures**.
- Validator correction, reusable `validateRows` contract and regression tests are committed. The existing two historical SSBK SHA-256 values remain separate. No BN-01 candidate, task mapping, physical stock, live reagent, specimen, 3D asset or simulator result was promoted.
- This session did **not** change application source. Latest tested app/code baseline remains `3c5228ac33cae6ba8978a27f080e381e6994fbdb`; React app checks #576 and source-data checks #315 are the previously recorded December 17 baseline, not a new React acceptance in this session.
- Phase states: Phase 1.1 IN PROGRESS; Phase 2 BLOCKED; Phase 3 PARTIAL; Phase 4 DONE; Phase 4.1 IN PROGRESS; Phases 5–6 NOT STARTED. Do not bypass the Phase 1.1/4.1 gates or start Phase 5/6.
- **Next exact action:** continue only when a materially new official GeM bid-detail/attachment route supplies the complete payload. Record its exact bytes and SHA-256 as a separate source variant; reconcile version/cover/index; then visually inspect SPEC-007 and SPEC-009. Do not repeat identical URLs, use tender mirrors, merge historical hashes or ask for another upload.

---

## 2026-12-17 — latest main verification

- Latest tested application/code baseline: [`3c5228a`](https://github.com/snchat78-svg/LabVerse/commit/3c5228ac33cae6ba8978a27f080e381e6994fbdb). The subsequent 17 December commits updated documentation/handoff files only; no application source, test code or workflow YAML changed. No separate CI run was returned for the latest documentation-only head.
- React app checks [#576 — SUCCESS](https://github.com/snchat78-svg/LabVerse/actions/runs/49811196772) and scientific source-data integrity [#315 — SUCCESS](https://github.com/snchat78-svg/LabVerse/actions/runs/49811196707) are associated with this commit.
- **Not a Pages deployment:** deployment and physical Android acceptance are still unverified. Resume from [Hindi handoff](docs/LABVERSE_HINDI_STATUS_AND_HANDOFF.md) and [phase state](docs/PHASE_STATE.md).

---

## English application language

The learner-facing browser/PWA interface and any future Android APK remain English. Hindi is used only for project documentation and handoff. See [the language contract and regression](docs/PHASE_3_ENGLISH_UI_LANGUAGE_CONTRACT_2026_12_16.md).

---

# हिन्दी में काम की स्थिति और अगला कदम

नई बातचीत में सबसे पहले [हिन्दी handoff](docs/LABVERSE_HINDI_STATUS_AND_HANDOFF.md) पढ़ें। वर्तमान निर्धारित कार्य के लिए [Android PWA हिन्दी field checklist](docs/ANDROID_PWA_FIELD_ACCEPTANCE_CHECKLIST_HI_2026_12_16.md) देखें। यह दस्तावेज़ completed work, blockers और no-repeat नियम दर्ज करता है।

---


## 2026-12-15 — Phase 3 cross-subject Analysis + Notebook isolation VERIFIED

- Latest exact code/test head: https://github.com/snchat78-svg/LabVerse/commit/0d86d69e4f3b0700259afe62fbd09252d8914595. React app [Actions #516 — SUCCESS](https://github.com/snchat78-svg/LabVerse/actions/runs/49559159320), matching `head_sha=0d86d69e4f3b0700259afe62fbd09252d8914595`.
- Detailed measurements and isolation evidence: [Cross-subject Analysis and Notebook isolation report](docs/PHASE_3_CROSS_SUBJECT_ANALYSIS_AND_NOTEBOOK_ISOLATION_2026_12_15.md).
- Physics, Chemistry and Biology Scientific Analysis all use the shared 13,177-byte ObservationNotebook lazy chunk. Chemistry/Biology Analysis fetch no Physics calculator chunks; the shared raw-observation tool remains available in all three subjects.
- Actions #514 and #516 measured seven mobile scenarios. #514 Analysis medians: Physics 428.1 ms, Chemistry 415.1 ms, Biology 405.3 ms; #516 repeat: 479.5 / 464.4 / 479.7 ms. The shared Notebook request stayed one 13,177-byte module. Selected Vernier: one additional 13,030-byte calculator module plus 168-byte shared transfer module. Timings varied between runs; no physical Android/APK claim.
- Notebook isolation is verified end-to-end: Physics → Chemistry → Biology → Physics restores only each subject's own saved raw record. Physics JSON import into Chemistry and Chemistry JSON import into Biology are rejected without overwriting existing notes. Regression suite now **85 groups**.
- Exact-head CI #516 also passed TypeScript, canonical subject data, production build/bundle, PWA/offline, startup/mobile profiling, service-worker lifecycle, static↔React parity **16 groups**, and stockroom **515/515 unique IDs + 515/515 cabinet memberships**.
- CSS gzip remains tight at **11,221 / 11,264 bytes**; avoid adding global CSS without rechecking. Long Tasks attribution arrays were empty; the >50 ms tasks seen in repeat samples cannot yet be tied to a script.
- Fixed phase state unchanged: Phase 1.1 IN PROGRESS; Phase 2 BLOCKED; Phase 3 PARTIAL; bounded Phase 4 navigation DONE; Phase 4.1 IN PROGRESS; Phases 5–6 NOT STARTED.
- **Next exact task:** add feature-detected Long Animation Frames (`long-animation-frame`) attribution to the existing mobile benchmark. Where supported, record frame `duration`/`blockingDuration` and script `sourceURL`, `sourceFunctionName`, `invoker`, `invokerType` and script duration; explicitly record unsupported browsers and keep the Long Tasks fallback. Use evidence to identify >50 ms catalogue/Analysis work before optimizing. Do not infer a source from empty Long Tasks attribution or set arbitrary thresholds.
- External gates remain open: exact complete `BIO-KIT-WITH-MICROSCOPE` recovery through a materially new authorized route for Phase 1.1; qualified Physics/Biology decisions for `ALIGNMENT`, `LIQUID_TRANSFER`, `DATA_RECORDING`, `SAMPLE_CONTAINER` for Phase 4.1. Do not repeat ZN-01 route 12 or enter blocked Phase 2, Phase 5 or Phase 6.

## 2026-12-15 — Phase 3 selective Physics worksheet loading VERIFIED

- Verified code/test head: https://github.com/snchat78-svg/LabVerse/commit/48ebe626220a2d6b04c15f525b7a0334efa7e8fb. Exact-head React app [Actions #508 — SUCCESS](https://github.com/snchat78-svg/LabVerse/actions/runs/49556002296); matching `head_sha=48ebe626220a2d6b04c15f525b7a0334efa7e8fb`.
- Implementation: EXP-01…EXP-16 now mount only when their matching task is selected. A Physics practical/activity chooser uses the existing task catalogue; clearing the choice mounts no Physics calculator. All prior task IDs and worksheet modules remain available.
- Mobile profile: 360×800, DPR 2.625, 4× CPU, Fast 3G (150 ms / 1.6 Mbps down / 750 Kbps up), cache disabled, 3 fresh contexts per scenario.
- Median tap-to-ready: Physics catalogue 245.2 ms; Chemistry 176.9 ms; Biology 204.4 ms; Physics Analysis with no worksheet 425.1 ms; Vernier selection 362.7 ms.
- Analysis without a worksheet loaded only ObservationNotebook (13,177 resource bytes); selecting Vernier loaded only Vernier (13,030) plus the shared transfer module (168). Both Analysis and selected-worksheet scenarios recorded zero Long Tasks API entries in this run.
- Exact-head CI: TypeScript/build/bundle/PWA/offline/startup/mobile baseline/service-worker lifecycle PASS; React smoke **84 groups**, static↔React parity **16 groups**, stockroom **515/515 unique IDs + 515/515 cabinet-route memberships**.
- Full method, limits and sample results: [Selective Physics worksheet-loading report](PHASE_3_SELECTIVE_PHYSICS_WORKSHEET_LOADING_2026_12_15.md). Synthetic Chromium evidence only, not a physical Android/APK benchmark. CSS gzip budget is tight (11,221 / 11,264 bytes); avoid global CSS growth without rechecking.
- Fixed phase state unchanged: Phase 1.1 IN PROGRESS; Phase 2 BLOCKED; Phase 3 PARTIAL; bounded Phase 4 navigation DONE; Phase 4.1 IN PROGRESS; Phases 5–6 NOT STARTED.
- **Next exact task:** Next permitted Phase 3 task: extend the same three-sample mobile interaction measurement to the first Chemistry and Biology Scientific Analysis views. Record the lazy JS chunks, resource bytes and long tasks; determine whether the shared Observation Notebook is needed on each route before making any further loading change. Preserve the NOT_MODELLED/no-results boundary.
- External gates remain open: recover the exact complete `BIO-KIT-WITH-MICROSCOPE` original through a materially new authorized route for Phase 1.1; obtain qualified Physics/Biology decisions for `ALIGNMENT`, `LIQUID_TRANSFER`, `DATA_RECORDING` and `SAMPLE_CONTAINER` for Phase 4.1. Do not repeat failed ZN-01 route 12 or enter blocked Phase 2, Phase 5 or Phase 6.

## 2026-12-13 — Phase 4.1 unlinked stockroom follow-ups: KIT-079 and KIT-094

- Two of the 41 records that had no task candidate in the 2026-12-08 reviewed scope have received new item/page/method follow-ups. The original 46-row Dec 8 reconciliation remains unchanged as a historical snapshot; both records remain operationally unlinked.
- **KIT-079 — Maganin wire:** NCERT Manual 13164 item-schedule serial 79 (printed p. xxi) describes use in galvanometer-to-ammeter/voltmeter conversion. Experiment 7 lists constantan or manganin wire, 26 or 30 SWG. Added candidate-only reference to `RBSE-XII-PHY-EXP-07`; exact material identity/gauge and physical equivalence remain open. [Report](docs/PHASE_4_1_UNLINKED_ITEM_FOLLOWUP_MAGANIN_WIRE_2026_12_13.md).
- **KIT-094 — Sand and emery paper:** NCERT Manual 13164 item-schedule serial 94 (printed p. xxiii) labels the item “Sand and emery paper”. NCERT Class XII Experiments 1, 2, 3, 4, 6 and 7 list sand paper in apparatus/material; Experiment 1 also describes its use for cleaning connecting-wire ends. Added candidate-only references to `RBSE-XII-PHY-EXP-01/02/03/04/06/07`. EXP-05 is intentionally excluded because the reviewed source did not explicitly list sand paper for that experiment. Exact paper grade/grit, sheet material/size and physical stock remain open. [Report](docs/PHASE_4_1_UNLINKED_ITEM_FOLLOWUP_SAND_EMERY_PAPER_2026_12_13.md).
- Both records remain `CANDIDATE_FOR_QUALIFIED_PHYSICS_REVIEW_ONLY; NOT_PROMOTED`. Candidate IDs were added only to the three Class XII candidate-index fields. Canonical inventory, `sourceItemIds`, operational task links, stock/procurement, raw categories, assets, models and safety states were not changed. NCERT is comparator evidence, not RBSE method approval; the NCERT manual carries ALL RIGHTS RESERVED, and no text, table or image is reproduced.
- PDF text layers were inspected, but PDF screenshot retrieval failed; source page images/diagrams remain NOT_VISUALLY_VERIFIED. Qualified Physics review and item-specific physical/procurement checks remain required.
- Exact source-data verification: [run #220](https://github.com/snchat78-svg/LabVerse/actions/runs/49075450602) SUCCESS for KIT-079; [run #226](https://github.com/snchat78-svg/LabVerse/actions/runs/49075805587) SUCCESS with both new follow-up validators and tests; [run #227](https://github.com/snchat78-svg/LabVerse/actions/runs/49075845516) SUCCESS for the report-sync head. Dashboard checks #302–305 and React app checks #427–430 also passed on their respective heads. No React application feature code changed.
- Fixed phase order/status unchanged: Phase 1.1 IN PROGRESS; Phase 2 BLOCKED; Phase 3 PARTIAL; bounded Phase 4 navigation DONE; Phase 4.1 IN PROGRESS; Phases 5–6 NOT STARTED. ACT-B01 remains blocked on its separate official RBSE/rights/Physics/equipment/lab-safety gates; do not restart A01–A07 or jump to B02/Phase 5.
- **Next Phase 4.1 item:** `NCERT-PHY-KIT-002 — Kit box with carton`. Verify its source/use and preserve a general-storage/no-task-link decision unless a specific task method supports a candidate.

---


## 2026-12-13 — Fresh ACT-B01 official-source route check and exact-head handoff

- Pre-update main head: `211f75f1e2ba19782648ffa01352189dba68de8a`. Exact-head React App Actions [run #423](https://github.com/snchat78-svg/LabVerse/actions/runs/49068566784) passed with matching `head_sha`; install, TypeScript, generated subject data, production build, bundle budget, preview, browser smoke, dashboard↔React parity and 515-item stockroom coverage passed.
- Freshly opened the live official RBSE syllabus index: its 2027 Class XI entry still links to `https://rajeduboard.rajasthan.gov.in/anudeshika-etc/11_2027.pdf`. Following that link remains inaccessible in the web reader; a separate container-side download attempt also failed.
- Search surfaced third-party 2026–27 syllabus copies, but none is an authorised RBSE host copy suitable for official revision/byte authentication. No official PDF bytes, revision metadata, size or SHA-256 were obtained; no comparison to `11_2027_copy.pdf` is claimed. Do not repeat the same direct URL through the already-failed routes.
- No gate closed, no candidate promoted, no validator rerun, and no B01 worksheet/model/assets/tests were added. ACT-B01 remains `EXTERNAL_EVIDENCE_REQUIRED; IMPLEMENTATION_BLOCKED`.
- Fixed phase state unchanged: Phase 1.1 IN PROGRESS; Phase 2 BLOCKED; Phase 3 PARTIAL; bounded Phase 4 navigation DONE; Phase 4.1 IN PROGRESS; Phases 5–6 NOT STARTED.
- Next work remains limited to genuinely new official RBSE file bytes or the already-required documented rights, qualified Physics/equipment and laboratory safety/supervision decisions. Keep B01 blocked until all mandatory gates are reviewed and closed; do not restart A01–A07, reuse EXP-14, jump to B02 or begin Phase 5 asset work.

---

## 2026-12-13 — NCERT English edition cross-check and exact-head CI #422

- Current verified `main` checkpoint: [`dc941b1844c19bfe983cd165d91d72439922dfdc`](https://github.com/snchat78-svg/LabVerse/commit/dc941b1844c19bfe983cd165d91d72439922dfdc).
- Exact-head React App [Actions run #422](https://github.com/snchat78-svg/LabVerse/actions/runs/49067449966) completed **SUCCESS** with a matching `head_sha`. All app-foundation steps passed: pinned npm install, TypeScript, canonical subject data, Chromium, production build, bundle budget, app/static previews, browser smoke, dashboard↔React parity and full item-level stockroom coverage.
- New cross-check source: official NCERT [Manual of Secondary Stage Physics Laboratory Kit, Grades XI–XII (English)](https://ncert.nic.in/division/dek/pdf/Manual_Secondary_Stage_Physics_Laboratory_Kit-11%2612_EN.pdf), document 13164, ISBN 978-93-5292-653-4; first edition October 2018, reprints January 2019, March 2020 and August 2024. Activity 8 (printed pp. 81–83) concerns wax phase change/cooling curve.
- Its equipment list includes a 500 mL metallic jug/mug, tripod, wire gauze, clamp stand, hard-glass boiling tube, 0.5 °C least-count Celsius thermometer, stopwatch, burner, paraffin wax and one-hole cork. This is independent English-edition corroboration of the Hindi NCERT comparator record, not RBSE approval, physical-stock confirmation or exact apparatus equivalence.
- The English manual repeats the source conflict: procedure says at least 20 °C above the approximate melting point, while precautions say not more than 20 °C above. No safe set point is inferred; qualified Physics and lab-safety review remain open. Its front matter states ALL RIGHTS RESERVED; no reproduction/adaptation permission is claimed. Continue with original LabVerse-authored content.
- PDF text extraction supports the activity and metadata; the web PDF screenshot endpoint failed in this pass, so the diagram has not been visually verified. No NCERT figure is copied.
- Official RBSE 2026–27 PDF bytes/revision/hash comparison remain NOT VERIFIED. This search did not identify a genuinely new authorised retrieval route; do not repeat the same inaccessible URL through the same failed route.
- **No acceptance gate closed and no phase advanced.** ACT-B01 stays `EXTERNAL_EVIDENCE_REQUIRED; IMPLEMENTATION_BLOCKED`. Do not rerun the prior B01 validator/CI #218 without a relevant change, restart A01–A07, reuse EXP-14, promote candidate IDs or jump to B02.
- **Next exact action:** continue only ACT-B01 external gate closure when new official RBSE file bytes or qualified written rights/Physics/equipment/lab-safety decisions become available.
- **Fixed phase state unchanged:** Phase 1.1 IN PROGRESS; Phase 2 BLOCKED; Phase 3 PARTIAL; bounded Phase 4 navigation DONE; Phase 4.1 IN PROGRESS; Phases 5–6 NOT STARTED.

---

## Verified handoff — 2026-12-12 (authoritative current checkpoint)

- Current task: ACT-B01 gate closure only; main branch only. Do not repeat A01–A07, reuse EXP-14, or jump to B02.
- A non-official third-party 2026–27 syllabus mirror shows the same B01 title on page 118: [page image](https://i0.wp.com/cdn.aglasem.com/aglasem-doc/c5725ae4-d84e-11f1-8a54-0aa932765c8b/118.jpg?ssl=1&w=760). It is title corroboration only, not RBSE authentication or method approval.
- Official [RBSE 11_2027.pdf](https://rajeduboard.rajasthan.gov.in/anudeshika-etc/11_2027.pdf) remains inaccessible through tested URL variants; official bytes, revision, SHA-256 and comparison to the supplied copy remain OPEN.
- Exact-head React CI for prior main head 114f669f5e82e19b3cb37162eeac09798c622b20: [run #48955945049 SUCCESS](https://github.com/snchat78-svg/LabVerse/actions/runs/48955945049). The documentation commit adding this handoff requires its own Actions verification.
- Qualified Physics/equipment and lab safety/supervision reviews remain OPEN. No B01 application code, scientific model, assets or tests have been added.
- **Next exact task:** authenticate official RBSE PDF and close the external review gates for B01 only. Full record: [gate recheck](docs/PHASE_3_ACT_B01_GATE_RECHECK_2026_12_12.md) and [Issue #3](https://github.com/snchat78-svg/LabVerse/issues/3).

---
## Current handoff — 2026-12-12

- **Latest B01 source cross-check:** official RBSE 2027 index points to [Class XI PDF 11_2027.pdf](https://rajeduboard.rajasthan.gov.in/anudeshika-etc/11_2027.pdf), but its bytes/hash/revision could not be retrieved. Official prior-session 2025–26 PDF page 123 confirms the same Section B Activity 1 title only; it does not authenticate the current 2026–27 file. Full record: [B01 gate recheck](docs/PHASE_3_ACT_B01_GATE_RECHECK_2026_12_12.md).
- Last completed exact-head React CI: [run #48954661066 SUCCESS](https://github.com/snchat78-svg/LabVerse/actions/runs/48954661066) at head `ed6755481ff9eefa4ede0c29ad4811d941ef6d8b`. Do not attribute this result to a later commit.
- Next exact task remains ACT-B01 gate closure only: official 2026–27 PDF authentication, qualified Physics/equipment review, and lab safety/supervision review. A01–A07 stay complete; do not reuse EXP-14 or jump to B02. Main branch only.

## Current handoff — 2026-12-12

- **Content boundary:** [B01 independent-content decision](docs/PHASE_3_ACT_B01_INDEPENDENT_CONTENT_BOUNDARY_2026_12_12.md). Any future B01 material must be independently authored; no NCERT Manual 13164 expression or figures will be reused. This is not legal clearance; official RBSE identity, Physics/equipment and laboratory-safety approvals remain open.


- **Latest gate recheck:** [ACT-B01 external gate recheck](docs/PHASE_3_ACT_B01_GATE_RECHECK_2026_12_12.md), commit `3f69c2b709191eb40aa778de40d778a56474a9a2`; tracking issue [#3](https://github.com/snchat78-svg/LabVerse/issues/3).
- Official RBSE 2027 syllabus index is visible, but official Class XI PDF bytes/revision were not retrieved/hash-compared; supplied-copy title evidence only.
- NCERT manual rights clarification, expert Physics method/equipment sign-off and lab safety/supervision sign-off remain open. No B01 implementation/tests are authorized yet; A01–A07 stay complete and must not be repeated.
- **Next exact task:** close B01 source, rights, Physics/equipment and safety gates; remain blocked and record evidence if unavailable. Main branch only.

- **Next task:** close source-authentication, rights, Physics method/equipment and hazard/supervision gates for `RBSE-XI-PHY-ACT-B01`; do not implement before these decisions are recorded.
- **Audit:** [B01 molten-wax cooling-curve source/method/equipment report](docs/PHASE_3_ACT_B01_MOLTEN_WAX_COOLING_CURVE_SOURCE_AUDIT_2026_12_12.md).
- **Audit commit:** [a2dab518](https://github.com/snchat78-svg/LabVerse/commit/a2dab51807e228100340713ccc7ad8cfcccad782).
- The user-supplied RBSE syllabus page 118 confirms Section B Activity 1's molten-wax cooling-curve title only. NCERT Manual 13164 Activity 8 is comparable method evidence, not RBSE approval.
- B01 candidates remain NOT_EXPERT_VERIFIED. Plastic beaker, spirit lamp and boiling-tube/cork variants are possible-only; physical stock, procurement, calibration, source rights, expert review and safety approval remain open.
- B01 is a phase-change activity; existing EXP-14 is a separate Newton's-law-of-cooling hot-body worksheet. No B01 implementation or tests were performed during this source audit.
- Main branch only; A01–A07 must not be repeated. Phase 1.1 IN PROGRESS; Phase 2 BLOCKED; Phase 3 PARTIAL; bounded Phase 4 navigation DONE; Phase 4.1 IN PROGRESS; Phases 5–6 NOT STARTED.

---

# LabVerse — Scientific Discovery & Virtual Research Platform

## Current build and next-session handoff — 2026-12-11

- Main branch only. Before continuing, read docs/PHASE_STATE.md, docs/ROADMAP.md, docs/WORK_LOG.md, docs/NEXT_WORK_REGISTER_2026_11_10.md and docs/PRODUCT_VISION_STOCKROOM_AND_3D_WORKBENCH.md.
- ACT-A01–A05 are complete. ACT-A05 exact-head CI passed in Actions run #381, 81 browser groups.
- ACT-A06 — rolling-ball endpoint-height comparison on a double-inclined plane — is implemented and exact-head CI verified in [Actions run #387](https://github.com/snchat78-svg/LabVerse/actions/runs/48776645708): 82 browser groups, 16 parity groups, and 515/515 stockroom IDs plus memberships.
- Report: docs/PHASE_3_DOUBLE_INCLINED_BALL_ENERGY_ACTIVITY_2026_12_11.md. This is a student-input worksheet only; no joule calculation, full kinetic-energy balance, measured friction loss, live motion or 3D apparatus simulation is claimed. NCERT is comparable guidance, not RBSE method approval; candidate equipment IDs remain NOT_PROMOTED.
- Next source-order task: ACT-A07 — energy dissipation of a simple pendulum over time. Start with source/method/equipment audit only. Do not repeat ACT-A01–A06 or skip the A07 audit.
- Phase state: Phase 1.1 IN PROGRESS, Phase 2 BLOCKED, Phase 3 PARTIAL, Phase 4 bounded navigation DONE, Phase 4.1 IN PROGRESS, Phases 5–6 NOT STARTED.

**Older dated status sections below are historical snapshots; this live handoff and docs/PHASE_STATE.md are authoritative.**

**Explore. Experiment. Analyse. Discover.**

LabVerse is an expandable, evidence-grounded science platform for Physics, Chemistry and Biology. School practicals for Rajasthan/RBSE and NCERT Classes 11–12 are the first learning pack—not the limit of the platform.

The long-term goal is to let learners and researchers explore scientific questions, construct models, run virtual experiments, import real datasets, analyse observations, compare hypotheses and discover promising questions for further investigation.

## Four connected workspaces

1. **Learning Lab** — Class 11–12 practicals first, then separately versioned school, college and advanced topic packs.
2. **Virtual Experiment Lab** — an empty 3D workbench where real 3D apparatus, samples, specimens and instruments are placed by tap or drag-and-drop, then moved, rotated, inspected, connected and used.
3. **Scientific Analysis** — rule-based and equation-based calculations, material/chemical properties, conditions, measurements, graphs, uncertainty and cross-domain interpretation.
4. **Research Studio** — research question, literature/source search, hypothesis, experimental design, variables, datasets, statistical analysis, comparison of results, reproducible reports and candidate next questions.

## Non-negotiable product rules

- The workbench begins empty. Tap-to-add and drag-and-drop both work; a placed item is a manipulable 3D asset, not a text card.
- Physics, Chemistry and Biology outcomes come from explicit scientific models, reviewed rules or cited data—not decorative animations.
- Live visuals, dashboard observations, calculations and explanations refer to the same experiment-state events.
- A result clearly identifies whether it is measured, imported from a source, simulated, calculated, approximated, predicted or not modelled.
- Each scientific claim carries provenance: source/data version, model or rule version, assumptions, units and uncertainty.
- New hypotheses may be suggested, but are not labelled discoveries or facts until independently tested and reviewed.
- Unknown, unsupported, conflicting or unsafe cases are surfaced honestly. The platform does not invent reaction products, readings, biological facts or citations.
- Curriculum items are mapped to board, class, academic year, exact source and content version.
- Hazardous operations remain virtual, bounded and safety-reviewed; the platform does not direct unsupervised real-world experiments.

## Project status

- Phase 0: DONE — planning/documentation baseline only.
- Main source-audit phase: Phase 1 — IN PROGRESS.
- User-authorized dashboard track: subject-wise category cabinet navigation, class/type/search filters, source-to-practical navigation, and the 515-row stockroom item audit baseline (Phase 4.1 IN PROGRESS).
- React/TypeScript/Vite UI foundation: reproducible npm dependency lock and clean `npm ci` are in place; Node/npm support is declared; Class XI Physics student-input calculators are implemented for RBSE practicals EXP-01 through EXP-06; latest React browser smoke **65/65 groups**, static ↔ React parity **16/16 groups**, and complete stockroom coverage **515/515 IDs + 515/515 cabinet memberships** pass. Phase 3 remains PARTIAL while broader architecture hardening continues.
- Candidate workbench items are 2D placeholders only. Real 3D assets, experiment runtime and scientific solvers are NOT IMPLEMENTED. Source candidates remain unverified for official byte authenticity, procurement equivalence, rights, physical use and scientific validity.
- Phase 1/1.1 source, safety, rights and expert-review gates remain open; Phase 2 scientific results remain blocked. The dashboard-only track proceeds in parallel without promoting candidate records.

## React app foundation

- [React/TypeScript/Vite application](app/)
- [React app architecture and current test boundary](app/README.md)
- [React app browser validation](https://github.com/snchat78-svg/LabVerse/actions/runs/42750813972)

Latest React CI: https://github.com/snchat78-svg/LabVerse/actions/runs/48322613019 — exact-head code commit `f63dc2df39e9e4746d0a8b56576444f1df8180e9`; strict TypeScript/generated-data/build/bundle-budget PASS, React browser smoke **65/65 groups PASS**, static ↔ React parity **16/16 groups PASS**, and complete stockroom coverage **515/515 IDs + 515/515 cabinet memberships PASS**. Latest dashboard/source-data checks: https://github.com/snchat78-svg/LabVerse/actions/runs/48323348423 (SUCCESS; current roadmap/traceability sync head). App dependencies install from the committed `app/package-lock.json` using `npm ci`. Static dashboard checks: https://github.com/snchat78-svg/LabVerse/actions/runs/44688375294 (PASS); static desktop/mobile browser smoke: https://github.com/snchat78-svg/LabVerse/actions/runs/44688375256 (**9/9 groups PASS**). Learning Lab has class and source-backed practical-group filters; mapped practical cards can open the candidate workbench directly. Research Studio supports schema-v2 planning, local draft persistence, validated JSON import/export and a non-approval text-presence checklist. Scientific Analysis remains NOT_MODELLED beyond these task-specific learner-input calculation helpers; candidate workbench items are placeholders, not real 3D or live experiments. EXP-05 is documented in [the Parallelogram Law implementation report](docs/PHASE_3_PARALLELOGRAM_LAW_CALCULATOR_2026_12_09.md); EXP-06 is documented in [the Simple Pendulum calculator report](docs/PHASE_3_SIMPLE_PENDULUM_CALCULATOR_2026_12_09.md).

## Dashboard preview

- [Open the LabVerse dashboard source](dashboard/index.html)
- [Dashboard build notes and limitations](dashboard/README.md)
- [Next work and remaining items](docs/NEXT_WORK_REGISTER_2026_11_10.md)
- [RBSE 2026–27 Chemistry source recheck](docs/PHASE_1_1_RBSE_2027_CHEMISTRY_CURRICULUM_RECHECK_2026_11_12.md)
- [Chemistry method-body audit](docs/PHASE_1_1_CHEMISTRY_METHOD_BODY_RECHECK_2026_11_12.md)
- [Official NCERT endpoint + CIET crosswalk report](docs/PHASE_1_1_CHEMISTRY_OFFICIAL_ENDPOINT_CIET_CROSSWALK_2026_11_12.md)
- [24-task NCERT endpoint register](data/catalogues/rbse_chemistry_official_unit_endpoint_register_2026_11_12.csv)
- [13-resource CIET crosswalk](data/catalogues/ciet_ncert_chemistry_supplementary_resource_crosswalk_2026_11_12.csv)
- [24-task Chemistry source register](data/catalogues/rbse_2027_chemistry_source_recheck_2026_11_12.csv)
- [19-task Chemistry method-body evidence](data/catalogues/rbse_chemistry_method_body_evidence_2026_11_12.csv)
- [Dashboard inventory audit](docs/DASHBOARD_INVENTORY_AUDIT_2026_11_09.md)
- [Biology manual 58-entry reagent list](data/catalogues/ncert_biology_manual_reagents_58.csv)
- [Free GitHub Pages publishing steps](docs/DASHBOARD_PUBLISHING.md)
- [Three-subject inventory read model](dashboard/data/inventory.json)
- [Stockroom item-level audit CSV — 515 records](data/catalogues/stockroom_item_level_audit_2026_11_23.csv)
- [Phase 4.1 stockroom audit report](docs/PHASE_4_1_STOCKROOM_ITEM_LEVEL_AUDIT_2026_11_23.md)
- [Persistent PDF source registry](data/catalogues/source_pdf_registry_2026_11_10.csv)
- [Completed and remaining work register](docs/NEXT_WORK_REGISTER_2026_11_10.md)
- [Three-subject item-to-asset/model/test traceability audit](docs/PHASE_1_1_THREE_SUBJECT_ASSET_MODEL_TRACEABILITY_2026_11_10.md)
- [515-row item-to-asset/model/test traceability CSV](data/catalogues/phase1_item_to_3d_asset_model_test_traceability_2026_11_10.csv)
- [Traceability/source integrity CI](https://github.com/snchat78-svg/LabVerse/actions/runs/42765487693)
- [Static dashboard browser smoke 9/9](https://github.com/snchat78-svg/LabVerse/actions/runs/42765487537)
- [PDF archive and no-repeat record](docs/SOURCE_PDF_ARCHIVE_REGISTER_2026_11_10.md)
- [Parallel dashboard track and evidence boundaries](docs/PHASE_2_DASHBOARD_PARALLEL_TRACK.md)

The dashboard currently has Physics, Chemistry and Biology directions, class filters, searchable equipment/reagent catalogues, a 2D placeholder workbench, source/evidence details and the 171-row RBSE task index. It is a starter prototype, not a finished 3D simulator.

## Main documentation

- [Master roadmap](docs/ROADMAP.md)
- [Phase state tracker](docs/PHASE_STATE.md)
- [Phase execution workflow](docs/PHASE_WORKFLOW.md)
- [Append-only work log](docs/WORK_LOG.md)
- [Product vision](docs/PRODUCT_VISION.md)
- [Requirements](docs/REQUIREMENTS.md)
- [System architecture](docs/SYSTEM_ARCHITECTURE.md)
- [3D workbench](docs/INTERACTION_3D_WORKBENCH.md)
- [Real-time simulation engine](docs/REALTIME_SIMULATION_ENGINE.md)
- [Live analysis and environment model](docs/ANALYSIS_AND_ENVIRONMENT_MODEL.md)
- [Research Studio](docs/RESEARCH_STUDIO.md)
- [Scientific source registry](docs/SCIENTIFIC_SOURCE_REGISTRY.md)
- [Research data pipeline](docs/RESEARCH_DATA_PIPELINE.md)
- [Scientific method and discovery integrity](docs/SCIENTIFIC_METHOD_AND_DISCOVERY.md)
- [Expandable domain model](docs/DOMAIN_EXPANSION_MODEL.md)
- [Phase 1 research discovery and nuclear-element capability map](docs/PHASE_1_RESEARCH_DISCOVERY_DOMAIN_SCOPE_2026_11_10.md)
- [Research discovery capability register (CSV)](data/catalogues/research_discovery_capability_register_2026_11_10.csv)
- [Phase 1 source audit](docs/PHASE_1_SOURCE_AUDIT.md)
- [Phase 1 initial catalogue](docs/PHASE_1_INITIAL_CATALOGUE.md)

## Proposed technology direction

React + TypeScript + Vite, Three.js, IndexedDB, a deterministic simulation core, validated data/content schemas, and later PWA/Capacitor packaging. Scientific analysis may use local calculation modules and, where practical, sandboxed WebAssembly/Web Workers. Technology is provisional until architecture/performance phases test it.

No paid AI API or mandatory cloud backend is required for core experiments. Optional AI-assisted literature summarisation or language explanations may be considered later, but cannot be the source of scientific truth or replace citations, calculations, evidence review or human experimental validation.

## Official and scientific starting sources

- [RBSE syllabus index](https://rajeduboard.rajasthan.gov.in/anudeshika-etc/anudeshika-syllabus.htm)
- [NCERT Grade 11–12 laboratory kit manuals](https://ncert.nic.in/division/dek/kit-manuals.php?ln=en)
- [NCERT kit specification documents](https://ncert.nic.in/division/dek/specification_documents.php?ln=en)
- [PubChem](https://pubchem.ncbi.nlm.nih.gov/docs/about)
- [NIST Chemistry WebBook](https://webbook.nist.gov/)
- [NIST CODATA physical constants](https://www.nist.gov/programs-projects/codata-values-fundamental-physical-constants)
- [NCBI data resources](https://www.ncbi.nlm.nih.gov/comparative-genomics-resource/data-resources/)
- [Europe PMC REST API](https://dev.europepmc.org/RestfulWebService)
- [Crossref REST API](https://www.crossref.org/documentation/retrieve-metadata/rest-api/)
- [GBIF occurrence API](https://techdocs.gbif.org/en/openapi/v1/occurrence)

The scientific source registry records each source's role, limitations, licence/usage checks and citation requirements. Discovery and ingestion are not the same as verification.

## Phase 1 tracking issue

The user-supplied RBSE 2026–2027 Class XI/XII PDFs have now been inspected for all six Physics/Chemistry/Biology practical sections. [Issue #1](https://github.com/snchat78-svg/LabVerse/issues/1) remains open for the remaining inventory, specification and expert-review work; it is no longer a PDF-retrieval blocker.


## Current Phase 1 working documents

- [NCERT-CIET practical crosswalk](docs/PHASE_1_NCERT_CROSSWALK.md)
- [Preliminary equipment and 3D asset inventory](docs/PHASE_1_EQUIPMENT_INVENTORY.md)
- [RBSE 2026–2027 official practical audit](docs/PHASE_1_RBSE_2027_OFFICIAL_AUDIT.md)
- [RBSE-to-asset mapping delta](docs/PHASE_1_RBSE_2027_ASSET_DELTA.md)
- [RBSE 2027 syllabus retrieval issue](https://github.com/snchat78-svg/LabVerse/issues/1)


- [Phase 1 practical-to-equipment-to-result coverage matrix](docs/PHASE_1_PRACTICAL_COVERAGE_MATRIX.md)


## Additional Phase 1 audit documents

- [NCERT-CIET full Grade 11/12 Science index audit](docs/PHASE_1_NCERT_CIET_INDEX_AUDIT.md)
- [Scientific source usage, licences and API limits](docs/PHASE_1_SOURCE_USAGE_COMPLIANCE.md)
- [RBSE 2027 secondary cross-check history and official-page verification](docs/PHASE_1_RBSE_2027_SECONDARY_CROSSCHECK.md)
- [RBSE 2026–2027 official Class XI/XII practical syllabus audit](docs/PHASE_1_RBSE_2027_OFFICIAL_AUDIT.md)
- [RBSE practical-to-3D asset inventory delta](docs/PHASE_1_RBSE_2027_ASSET_DELTA.md)
- [NCERT Higher Secondary Biology Kit review](docs/PHASE_1_NCERT_BIOLOGY_KIT_REVIEW.md)
- [NCERT Grade XI–XII kit specification access audit](docs/PHASE_1_NCERT_SPECIFICATION_ACCESS_AUDIT.md)
- [NCERT Class XI Biology Exercises 2–6 crosswalk](docs/PHASE_1_NCERT_XI_BIOLOGY_EXERCISES_2_6_CROSSWALK.md)
- [NCERT Class XI Biology Exercises 2–6 detailed audit](docs/PHASE_1_NCERT_XI_BIOLOGY_EXERCISES_2_6_DETAILED_AUDIT.md)
- [NCERT Class XI Biology Exercises 2–6 current-edition source audit](docs/PHASE_1_NCERT_XI_BIOLOGY_EXERCISES_2_6_DETAILED_AUDIT.md)
- [NCERT Class XII Biology Exercises 4–6 audit](docs/PHASE_1_NCERT_XII_BIOLOGY_EXERCISES_4_6_AUDIT.md)
- [NCERT Class XII Biology Exercises 8–25 audit and RBSE crosswalk](docs/PHASE_1_NCERT_XII_BIOLOGY_EXERCISES_8_25_AUDIT.md)
- [NCERT Class XII Biology Exercises 11, 17–20 and Project Work audit](docs/PHASE_1_NCERT_XII_BIOLOGY_EXERCISES_11_17_20_PROJECT_AUDIT.md)
- [Science claim review — Class XII pedigree traits](docs/PHASE_1_SCIENCE_CLAIM_REVIEW_XII_BIO_EX11.md)
- [Exercise 2 scientific claim review — mesosomes and taxonomy](docs/PHASE_1_SCIENCE_CLAIM_REVIEW_BIO_EX02.md)

- [RBSE 2026–2027 all-six-pack practical coverage register](docs/PHASE_1_RBSE_ALL_PRACTICAL_COVERAGE_REGISTER.md)
- [NCERT official School Kits brochure audit — Biology kit category evidence](docs/PHASE_1_NCERT_OFFICIAL_SCHOOL_KITS_BROCHURE_AUDIT.md)

- [NCERT Biology kit slide and visual-aid candidate register](docs/PHASE_1_NCERT_BIOLOGY_KIT_SLIDE_AND_VISUAL_AID_REGISTER.md)


## Phase 1.1 — NCERT kit specification recovery
- [Phase 1.1 NCERT kit specification audit](docs/PHASE_1_1_NCERT_KIT_SPECIFICATION_AUDIT.md)

Current gate: Phase 1 remains IN PROGRESS; Phase 2 remains BLOCKED. The Physics manual has been text-inspected, while official kit procurement attachments and the complete Higher Secondary Biology kit manual remain open.


## Phase 1.1 — item-level Physics kit register
- [NCERT Physics manual 106-row item register](docs/PHASE_1_1_PHYSICS_MANUAL_ITEM_REGISTER.md)

The register assigns LabVerse source-row IDs and provisional equipment families to the NCERT manual's 106 numbered item rows. Procurement quantities, tolerances and acceptance specifications remain open unless explicitly evidenced.


- [Machine-readable NCERT Physics kit item catalogue (CSV, 106 rows)](data/catalogues/ncert_physics_kit_manual_items.csv)


## Phase 1.1 — uploaded NCERT specification analysis
- [Uploaded PDF analysis and source boundaries](docs/PHASE_1_1_UPLOADED_PDF_ANALYSIS.md)
- [Micro Scale Chemistry kit specification register](docs/PHASE_1_1_MSCL_SPECIFICATION_ITEM_REGISTER.md)
- [MSCL detail-page audit — 53/53 physical items visually checked](docs/PHASE_1_1_MSCL_DETAIL_PAGE_AUDIT_2026_11_10.md)
- [MSCL item-level evidence and safety review queue — 53 records](docs/PHASE_1_1_MSCL_REVIEW_GAP_QUEUE_2026_11_10.md)
- [MSCL item-level review queue CSV — 53 records](data/catalogues/mscl_review_gap_queue_2026_11_10.csv)
- [RBSE/MSCL 41-task reagent crosswalk reconciliation report](docs/PHASE_1_1_RBSE_MSCL_REAGENT_CROSSWALK_RECONCILIATION_2026_11_10.md)
- [RBSE/MSCL task-level reconciliation CSV — 41 rows](data/catalogues/rbse_mscl_reagent_crosswalk_reconciliation_2026_11_10.csv)
- [RBSE/MSCL reagent crosswalk integrity CI — PASS](https://github.com/snchat78-svg/LabVerse/actions/runs/42800381733)
- [RBSE/MSCL desktop/mobile smoke — 9/9 PASS](https://github.com/snchat78-svg/LabVerse/actions/runs/42800382248)
- [RBSE/MSCL task-scoped correction report and source-page review](docs/PHASE_1_1_RBSE_MSCL_REAGENT_CROSSWALK_RECONCILIATION_2026_11_10.md)
- [MSCL review-queue integrity CI — PASS](https://github.com/snchat78-svg/LabVerse/actions/runs/42792680753)
- [Dashboard desktop/mobile smoke — 9/9 PASS](https://github.com/snchat78-svg/LabVerse/actions/runs/42792681348)
- [NCERT official attachment-size recheck](docs/PHASE_1_1_OFFICIAL_ATTACHMENT_SIZE_RECHECK_2026_11_10.md)
- [NCERT official attachment-size recheck CSV](data/catalogues/ncert_official_spec_attachment_size_recheck_2026_11_10.csv)
- [Physics measurement/metrology readiness audit (18 instruments)](docs/PHASE_1_1_PHYSICS_MEASUREMENT_METROLOGY_AUDIT_2026_11_10.md)
- [Physics metrology readiness register (CSV)](data/catalogues/physics_measurement_metrology_readiness_2026_11_10.csv)
- [MSCL item catalogue CSV — 55 index rows](data/catalogues/ncert_mscl_spec_items.csv)
- [MSCL detail-page audit register (CSV)](data/catalogues/mscl_detail_audit_2026_11_10.csv)
- [Biology with microscope specification register](docs/PHASE_1_1_BIOLOGY_WITH_MICROSCOPE_SPECIFICATION_REGISTER.md)
- [Biology with microscope item catalogue CSV — 177 index rows](data/catalogues/ncert_biology_with_microscope_spec_items.csv)

Uploaded copies were inspected as scanned NCERT-branded specification documents. Their SHA-256 hashes are recorded in the audit; a hash match to NCERT-hosted originals is still pending.


## Phase 1.1 — uploaded specification copies
- [Uploaded NCERT specification comparison and audit](docs/PHASE_1_1_UPLOADED_PDF_ANALYSIS.md)
- [MSCL specification item register](docs/PHASE_1_1_MSCL_SPECIFICATION_ITEM_REGISTER.md)
- [MSCL machine-readable item catalogue (55 index rows)](data/catalogues/ncert_mscl_spec_items.csv)
- [Biology-with-microscope specification register](docs/PHASE_1_1_BIOLOGY_WITH_MICROSCOPE_SPECIFICATION_REGISTER.md)
- [Biology-with-microscope machine-readable item catalogue (177 index rows)](data/catalogues/ncert_biology_with_microscope_spec_items.csv)

The two uploaded PDFs are scanned NCERT-branded copies. Their hashes and OCR limits are recorded; exact-byte identity against NCERT-hosted originals remains unverified.


## Phase 1.1 — latest verification and traceability work (2026-11-08)
- [Official NCERT attachment retrieval re-check](docs/PHASE_1_1_OFFICIAL_RETRIEVAL_RECHECK_2026_11_08.md)
- [Three-subject RBSE-to-NCERT-to-asset traceability pilot](docs/PHASE_1_1_RBSE_NCERT_ASSET_TRACEABILITY_PILOT.md)

The NCERT index links were confirmed, but all four direct attachment downloads returned HTTP 502 in the 2026-11-08 re-check. Previously uploaded copies remain unauthenticated. The traceability pilot is DESIGN_ONLY and does not indicate that 3D assets or scientific models are implemented.


## Roadmap execution and research-quality governance (2026-11-08)

Every completed and verified work unit is recorded in [WORK_LOG.md](docs/WORK_LOG.md), reflected in [PHASE_STATE.md](docs/PHASE_STATE.md), and aligned with the [master roadmap](docs/ROADMAP.md). The workflow forbids phase skipping and requires evidence, test counts, blockers and the next task to be committed and read back.

LabVerse is designed as a research-useful scientific platform: traceable sources, immutable raw data, reproducible analyses, explicit uncertainty, versioned scientific models, literature/evidence review, bounded simulations and independent human review. Current implementation status remains documentation/source-audit only; no app code, 3D assets or simulation engines are yet implemented.


## Phase 1.1 — RBSE Class XI Physics experiment traceability (2026-11-08)
- [Class XI Physics experiment traceability register — 17 tasks](docs/PHASE_1_1_RBSE_XI_PHYSICS_EXPERIMENT_TRACEABILITY.md)
- [Class XI Physics experiment traceability CSV — 17 rows](data/catalogues/rbse_xi_physics_experiment_traceability.csv)

The mapping is DESIGN_ONLY: source IDs exist in the current manual catalogue, but task equivalence, procurement specifications, scientific model implementation, test execution, safety and expert review remain open. Next: Class XI Physics activities A01–A07 and B01–B06.


## Phase 1.1 — RBSE Class XI Physics activity traceability (2026-11-08)
- [Activity traceability register — 13 tasks](docs/PHASE_1_1_RBSE_XI_PHYSICS_ACTIVITY_TRACEABILITY.md)
- [Activity traceability CSV — 13 rows](data/catalogues/rbse_xi_physics_activity_traceability.csv)

All rows are DESIGN_ONLY candidate mappings, not verified apparatus equivalence or implemented simulation. Next source-order task: Class XI Physics projects (11 rows).


## Phase 1.1 — RBSE Class XI Physics project traceability (2026-11-08)
- [Project traceability register — 11 tasks](docs/PHASE_1_1_RBSE_XI_PHYSICS_PROJECT_TRACEABILITY.md)
- [Project traceability CSV — 11 rows](data/catalogues/rbse_xi_physics_project_traceability.csv)

The Fortin barometer project has no matching item in the current NCERT Physics manual item catalogue. The crosswalk is DESIGN_ONLY and does not imply procurement verification or implementation. Next: reconcile all 41 Class XI Physics tasks.


## Phase 1.1 — RBSE Class XI Physics consolidated traceability (2026-11-08)
- [Consolidated Physics coverage summary — 41 tasks](docs/PHASE_1_1_RBSE_XI_PHYSICS_TRACEABILITY_SUMMARY.md)
- [Consolidated Physics traceability CSV — 41 rows](data/catalogues/rbse_xi_physics_traceability.csv)

Task coverage is reconciled at documentary level only; apparatus equivalence, procurement specifications, scientific models, executable tests and expert approval are still pending. Next roadmap item: Class XI Chemistry practical traceability.


## Phase 1.1 — RBSE Class XI Chemistry practical traceability (2026-11-08)
- [Chemistry practical traceability register — 19 task groups](docs/PHASE_1_1_RBSE_XI_CHEMISTRY_PRACTICAL_TRACEABILITY.md)
- [Chemistry practical traceability CSV — 19 rows](data/catalogues/rbse_xi_chemistry_practical_traceability.csv)

The mapping is candidate-only and uses OCR-derived rows from an unauthenticated MSCL upload. The apparatus catalogue does not establish reagent supply or validate reaction results. Next: Class XI Chemistry project tasks.


## Phase 1.1 — RBSE Class XI Chemistry project traceability (2026-11-08)
- [Chemistry project traceability register — 8 projects](docs/PHASE_1_1_RBSE_XI_CHEMISTRY_PROJECT_TRACEABILITY.md)
- [Chemistry project traceability CSV — 8 rows](data/catalogues/rbse_xi_chemistry_project_traceability.csv)

These are candidate apparatus links only. Source/reagent/sample/data and analytical-method verification remains open. Next: consolidate the Class XI Chemistry 27-task pack.


## Phase 1.1 — RBSE Class XI Chemistry consolidated traceability (2026-11-08)
- [Chemistry coverage summary — 27 tasks](docs/PHASE_1_1_RBSE_XI_CHEMISTRY_TRACEABILITY_SUMMARY.md)
- [Consolidated Chemistry traceability CSV — 27 rows](data/catalogues/rbse_xi_chemistry_traceability.csv)

The summary preserves the RBSE marks discrepancy and the unauthenticated MSCL source boundary. Reagent supply/method validation is not implied. Next: Class XI Biology source-to-task mapping.


## Phase 1.1 — RBSE Class XI Biology traceability (2026-11-08)
- [Biology task-level traceability register — 22 groups](docs/PHASE_1_1_RBSE_XI_BIOLOGY_TRACEABILITY.md)
- [Biology task-level CSV — 22 rows](data/catalogues/rbse_xi_biology_traceability.csv)
- [Biology consolidated traceability summary](docs/PHASE_1_1_RBSE_XI_BIOLOGY_TRACEABILITY_SUMMARY.md)
- [Biology consolidated CSV — 22 rows](data/catalogues/rbse_xi_biology_traceability_consolidated.csv)

The summary preserves OCR versus index-only evidence and the unauthenticated upload boundary. The RBSE XI Biology task register has no separate investigatory-project component. Next: Class XII Physics source-to-task mapping.


## Phase 1.1 — RBSE Class XII Physics experiment traceability (2026-11-08)
- [Experiment traceability register — 18 tasks](docs/PHASE_1_1_RBSE_XII_PHYSICS_EXPERIMENT_TRACEABILITY.md)
- [Experiment traceability CSV — 18 rows](data/catalogues/rbse_xii_physics_experiment_traceability.csv)

The travelling microscope required for RBSE-XII-PHY-EXP-14 is not listed in the currently available NCERT Physics manual item schedule. No source item was invented. All assets/models/tests remain proposed or planned only. Next: Class XII Physics activities.


## Phase 1.1 — RBSE Class XII Physics activity traceability (2026-11-08)
- [Activity traceability register — 14 tasks](docs/PHASE_1_1_RBSE_XII_PHYSICS_ACTIVITY_TRACEABILITY.md)
- [Activity traceability CSV — 14 rows](data/catalogues/rbse_xii_physics_activity_traceability.csv)

Activity mappings remain candidate-only; exact procurement specs, model implementation, scientific tests and expert review remain open. Household mains wiring and physical blade handling are not permitted app workflows. Next: Class XII Physics projects.


## Phase 1.1 — RBSE Class XII Physics consolidated traceability (2026-11-08)
- [XII Physics experiment register — 18 tasks](docs/PHASE_1_1_RBSE_XII_PHYSICS_EXPERIMENT_TRACEABILITY.md)
- [XII Physics activity register — 14 tasks](docs/PHASE_1_1_RBSE_XII_PHYSICS_ACTIVITY_TRACEABILITY.md)
- [XII Physics project register — 7 tasks](docs/PHASE_1_1_RBSE_XII_PHYSICS_PROJECT_TRACEABILITY.md)
- [XII Physics pack summary — 39 tasks](docs/PHASE_1_1_RBSE_XII_PHYSICS_TRACEABILITY_SUMMARY.md)
- [Consolidated XII Physics CSV — 39 rows](data/catalogues/rbse_xii_physics_traceability.csv)

Two known missing-instrument flags remain: travelling microscope (EXP-14) and phototransistor/IR source (PRJ-04). All mapped models/assets/tests remain design-only or planned.


## Phase 1.1 — RBSE Class XII Chemistry traceability (2026-11-08)
- [Class XII Chemistry traceability register](docs/PHASE_1_1_RBSE_XII_CHEMISTRY_TRACEABILITY.md)
- [Class XII Chemistry traceability CSV](data/catalogues/rbse_xii_chemistry_traceability.csv)
- [Class XII Chemistry option/choice summary](docs/PHASE_1_1_RBSE_XII_CHEMISTRY_TRACEABILITY_SUMMARY.md)

The register preserves redox alternatives, the four-mark OR choices and the content-based alternatives. The uploaded MSCL apparatus list is not treated as a reagent BOM. Next: Class XII Biology task mapping.


## Phase 1.1 — RBSE Class XII Biology traceability (2026-11-09)
- [Task-level Biology traceability register — 28 records](docs/PHASE_1_1_RBSE_XII_BIOLOGY_TRACEABILITY.md)
- [Task-level Biology CSV — 28 rows](data/catalogues/rbse_xii_biology_traceability.csv)
- [Consolidated Biology summary](docs/PHASE_1_1_RBSE_XII_BIOLOGY_TRACEABILITY_SUMMARY.md)
- [Consolidated Biology CSV — 28 rows](data/catalogues/rbse_xii_biology_traceability_consolidated.csv)

The register distinguishes OCR/visual/index evidence and keeps RBSE's investigatory-project topic teacher-assigned. Index-only cards/slides are not visually verified. Next: six-pack RBSE task-index reconciliation.


## Phase 1.1 — Six-pack RBSE task-index reconciliation (2026-11-09)
- [Six-pack reconciliation report — 171/171 task IDs](docs/PHASE_1_1_RBSE_SIX_PACK_TASK_INDEX_RECONCILIATION.md)
- [Normalized six-pack traceability CSV — 171 rows, 20 columns](data/catalogues/rbse_six_pack_task_index_traceability.csv)

All six packs match the RBSE master task index with zero missing, extra or duplicate task IDs. This is documentary task coverage only; source authentication, procurement equivalence, assets, scientific models, tests and expert/safety approvals remain Phase 1 gates. Next: source-authentication and procurement-gap register.


## Phase 1.1 — Source authentication and procurement gaps (2026-11-09)
- [Source authentication and procurement-gap register](docs/PHASE_1_1_SOURCE_AUTHENTICATION_AND_PROCUREMENT_GAP_REGISTER.md)
- [Machine-readable gap register — 12 rows](data/catalogues/phase1_source_authentication_procurement_gaps.csv)

Official RBSE 2027 and NCERT specification index listings are recorded separately from attachment retrieval. User-uploaded NCERT copies remain unauthenticated against the official bytes. The 171-task index is reconciled, but Phase 1 remains open and Phase 2 blocked.


## Phase 1.1 — Source authentication and GeM recovery lead (2026-11-09)
- [Source authentication/procurement gap register](docs/PHASE_1_1_SOURCE_AUTHENTICATION_AND_PROCUREMENT_GAP_REGISTER.md)
- [Gap register CSV — 13 records](data/catalogues/phase1_source_authentication_procurement_gaps.csv)

A third-party tender index reports GeM bid GEM/2026/B/8248336 with Physics, MSCL and Biology-without-microscope attachments. Attachment bytes and BOQ are not retrieved or authenticated; reported 105/54 item counts remain discovery-only. Phase 1 stays open, Phase 2 blocked.


## Phase 1.1 — Second source retrieval audit (2026-11-09)
- [GeM repeated attachment filename audit](docs/PHASE_1_1_GEM_MIRROR_RECURRENCE_AUDIT_2026_11_09.md)
- [GeM attachment recurrence CSV](data/catalogues/gem_kit_specification_mirror_recurrence.csv)
- [Updated source authentication and procurement gap register](docs/PHASE_1_1_SOURCE_AUTHENTICATION_AND_PROCUREMENT_GAP_REGISTER.md)
- [Updated machine-readable source gap register](data/catalogues/phase1_source_authentication_procurement_gaps.csv)

The exact uploaded RBSE 2027 PDF hashes and metadata are now recorded. Ten third-party GeM listings repeat the NCERT kit attachment filenames, but no attachment/BOQ bytes were retrieved or authenticated. Filename recurrence is not proof of official content or revision. Phase 1 remains IN PROGRESS and Phase 2 remains BLOCKED.


## Phase 1.1 — Physics manual edition clarification (2026-11-09)
- [NCERT Physics manual item register](docs/PHASE_1_1_PHYSICS_MANUAL_ITEM_REGISTER.md)
- [XII Physics task traceability summary](docs/PHASE_1_1_RBSE_XII_PHYSICS_TRACEABILITY_SUMMARY.md)

The NCERT Physics manual preface says the travelling microscope and Searle's apparatus were still being developed for inclusion in that kit edition. The RBSE XII EXP-14 crosswalk retains a distinct travelling microscope asset requirement; the current separate procurement attachment remains unverified. This is source interpretation only, not a completed procurement or scientific validation gate.


## Phase 1.1 — NCERT MSCL manual evidence (2026-11-09)
- [MSCL manual review and safety gate](docs/PHASE_1_1_MSCL_OFFICIAL_MANUAL_REVIEW.md)
- [34 experiment/topic entries](data/catalogues/ncert_mscl_manual_experiment_index.csv)
- [51 apparatus entries](data/catalogues/ncert_mscl_manual_apparatus_index.csv)
- [124 reagent/material labels — live use blocked](data/catalogues/ncert_mscl_manual_reagent_index.csv)
- [RBSE Chemistry topic crosswalk](data/catalogues/ncert_mscl_manual_to_rbse_chemistry_crosswalk.csv)

This is the NCERT-hosted 2018 educational manual, not the current procurement specification or delivered BOM. All reagent labels remain blocked from live use until identity-specific SDS and expert safety review. The full Chemistry crosswalk is topic-level evidence, not experimental validation. Phase 1.1 remains IN PROGRESS; Phase 2 remains BLOCKED.


## Phase 1.1 — MSCL manual and specification comparison
- [MSCL manual-to-upload item reconciliation report](docs/PHASE_1_1_MSCL_MANUAL_UPLOAD_ITEM_RECONCILIATION.md)
- [Machine-readable 51-item crosswalk](data/catalogues/mscl_manual_to_2025_upload_item_reconciliation.csv)

All 51 historical-manual apparatus entries have candidate mappings into the 54 numbered items from the uploaded MSCL specification index, with four upload-only rows identified. Differences are not promoted to official changes because the uploaded PDF is not authenticated against the current NCERT attachment. Phase 1 remains IN PROGRESS; Phase 2 remains BLOCKED.


## Phase 1.1 — MSCL reagent completeness and Biology manual source gate
- [MSCL internal reagent-list omissions](data/catalogues/ncert_mscl_manual_internal_reagent_omissions.csv)
- [Updated MSCL manual review](docs/PHASE_1_1_MSCL_OFFICIAL_MANUAL_REVIEW.md)
- [Updated source authentication and procurement gaps](docs/PHASE_1_1_SOURCE_AUTHENTICATION_AND_PROCUREMENT_GAP_REGISTER.md)

The 2018 MSCL manual's 124-row reagent label list is not exhaustive against its own experiment/appendix text. All reagent references remain blocked from live use pending identity-specific SDS and expert review. NCERT confirms a Biology kit manual (publication code 13163) and separate with-/without-microscope specifications, but the official manual PDF bytes remain unretrieved. Phase 1 remains IN PROGRESS; Phase 2 remains BLOCKED.


## Phase 1.1 — Biology task-gap audit
- [Task-level gap register report](docs/PHASE_1_1_BIOLOGY_TASK_LEVEL_GAP_REGISTER.md)
- [50-task machine-readable gap register](data/catalogues/biology_task_level_gap_register.csv)

All 22 Class XI and 28 Class XII Biology records are included. Their candidate source-item IDs resolve to the uploaded with-microscope catalogue (0 dangling references), but the source is not authenticated and many slide/card/specimen pages remain index-only. The Biology without-microscope specification and official manual 13163 are still unretrieved. Phase 1 remains IN PROGRESS; Phase 2 remains BLOCKED.

### Phase 1.1 — MSCL official attachment retrieval re-check (2026-11-09)
- [Official MSCL attachment retrieval audit](docs/PHASE_1_1_MSCL_OFFICIAL_ATTACHMENT_RETRIEVAL_RECHECK_2026_11_09.md)
- [Machine-readable MSCL attachment retrieval attempts](data/catalogues/mscl_attachment_retrieval_attempts_2026_11_09.csv)
Current result: official NCERT attachment remains listed but retrieval-blocked; no current MSCL reagent BOM is authenticated. Phase 1.1 remains IN PROGRESS; Phase 2 remains BLOCKED.

### Phase 1.1 — Biology kit-manual source discovery (2026-11-09)
- [Official Biology kit-manual and variant source discovery](docs/PHASE_1_1_BIOLOGY_MANUAL_SOURCE_DISCOVERY_2026_11_09.md)
- [Machine-readable Biology manual discovery attempts](data/catalogues/biology_manual_source_discovery_2026_11_09.csv)
Current result: NCERT catalogue identifies Biology kit manual codes 13163 (English) and 13193 (Hindi title), and lists two separate kit variants; actual manual/specification bytes remain unretrieved. Phase 1.1 remains IN PROGRESS; Phase 2 remains BLOCKED.

### Phase 1.1 — official NCERT primary PDF intake (2026-11-09)
- [Official direct PDF links and upload checklist](docs/PHASE_1_1_OFFICIAL_PRIMARY_PDF_INTAKE_LINKS_2026_11_09.md)
- [Machine-readable five-document intake manifest](data/catalogues/phase1_official_pdf_intake_manifest_2026_11_09.csv)
Exact official targets are available for Biology kit manual 13163, Biology with/without microscope, MSCL and Physics; original PDFs are requested for byte-level verification. Phase 1.1 remains IN PROGRESS; Phase 2 remains BLOCKED.



### Phase boundaries after React app starter

Phase 3 remains partial: the React/TypeScript/Vite foundation now has a reproducible dependency install, while broader architecture hardening remains open. Phase 4 dashboard/workspace navigation is DONE at its bounded prototype scope. Real 3D workbench and scientific engines are not implemented; Phase 5/6 remain NOT STARTED. Phase 1.1 remains the main source-audit track. See [Phase State](docs/PHASE_STATE.md) and [Next Work Register](docs/NEXT_WORK_REGISTER_2026_11_10.md).

## Persistent user-provided PDF source register

Previously supplied Physics, Chemistry and Biology PDFs are tracked in:
- data/catalogues/source_pdf_registry_2026_11_10.csv
- data/catalogues/source_pdf_upload_receipts_2026_11_10.csv
- docs/SOURCE_PDF_ARCHIVE_REGISTER_2026_11_10.md

These records preserve file fingerprints, variants, page counts, derived catalogues and no-repeat instructions. The public repository does not contain the original NCERT PDF binaries; upload receipts and source-derived records are retained instead. Do not ask for already registered PDFs again.


## Phase 1.1 — RBSE Class XII Chemistry method-source review (2026-11-11)

- [Task-to-method evidence register — 7 Chemistry tasks](data/catalogues/rbse_mscl_chemistry_method_source_review_2026_11_11.csv)
- [Method-source review report and unresolved technical/safety gaps](docs/PHASE_1_1_RBSE_MSCL_CHEMISTRY_METHOD_SOURCE_REVIEW_2026_11_11.md)
- [Scientific source registry](docs/SCIENTIFIC_SOURCE_REGISTRY.md)

Seven RBSE Class XII 2026 Chemistry task options have matching NCERT manual method references across Units 2–4. The current RBSE 2027 Class XII PDF link was identified but its content could not be retrieved; 2026 evidence remains historical/reference-only. Method references are not reagent supply evidence, approved procedures, or validated scientific models. Phase 1.1 remains IN PROGRESS; Phase 2 science models, 3D assets and experiment runtime remain gated/unimplemented.


## Phase 1.1 — Chemistry source-index gap review (2026-11-11)

- [24-task unlinked Chemistry NCERT index cross-check](data/catalogues/rbse_mscl_chemistry_unlinked_task_ncert_index_map_2026_11_11.csv)
- [Index review report and retrieval limitations](docs/PHASE_1_1_RBSE_MSCL_CHEMISTRY_UNLINKED_TASK_INDEX_REVIEW_2026_11_11.md)

This is an index-only traceability pass, not a procedure review. The NCERT Class XI manual's task-body pages could not be retrieved in the current pass; 24 tasks remain without reagent mappings. One task has no direct functional-group index match and one uses a cross-disciplinary Biology index reference. No reagents or live methods were approved.


## Phase 1.1 — Chemistry source-index gap review (2026-11-11)

- [24-task unlinked Chemistry NCERT index cross-check](data/catalogues/rbse_mscl_chemistry_unlinked_task_ncert_index_map_2026_11_11.csv)
- [Index review report and retrieval limitations](docs/PHASE_1_1_RBSE_MSCL_CHEMISTRY_UNLINKED_TASK_INDEX_REVIEW_2026_11_11.md)

This is an index-only traceability pass, not a procedure review. The NCERT Class XI manual's task-body pages could not be retrieved in the current pass; 24 tasks remain without reagent mappings. One task has no direct functional-group index match and one uses a cross-disciplinary Biology index reference. No reagents or live methods were approved.


## Phase 4 — React candidate workbench interaction

- [Work-unit report](docs/PHASE_4_REACT_CANDIDATE_WORKBENCH_DRAG_DROP_2026_11_12.md)
- Desktop inventory drag/drop, unique candidate placeholder tracking, per-item removal and the touch fallback are implemented. React CI and 24/24 browser groups passed: https://github.com/snchat78-svg/LabVerse/actions/runs/43224557685.
- This is a 2D placeholder interaction only; real 3D and experiment runtime remain future gated phases.


## Phase 4 — Touch-accessible candidate workbench

The React app now has an automated touch-enabled 390×844 browser check for selecting and adding an inventory item without drag gestures. Duplicate prevention and mobile overflow are verified. React CI: https://github.com/snchat78-svg/LabVerse/actions/runs/43226264684 (25/25 browser groups PASS). This uses browser device emulation; physical Android-device testing remains outstanding.


## Phase 4 — Keyboard-accessible workbench controls

Keyboard focus indicators and a Tab/Enter-only inventory-to-workbench add/remove path are implemented and tested. Latest React CI: https://github.com/snchat78-svg/LabVerse/actions/runs/43226979927 (26/26 browser groups PASS). This is targeted keyboard coverage, not WCAG certification.


## Phase 4 — Research Studio local drafts

Research Studio drafts now autosave to versioned browser local storage, restore after reload and can be explicitly cleared. Schema validation rejects unsupported draft versions. This is local device/browser storage only—not cloud sync. CI: https://github.com/snchat78-svg/LabVerse/actions/runs/43228437757 (28/28 browser groups PASS). Report: docs/PHASE_4_RESEARCH_STUDIO_LOCAL_DRAFT_PERSISTENCE_2026_11_12.md.


## Latest Phase 1.1 source checkpoint — 2026-11-22

The Biology-with-microscope Kit Box detail review is still awaiting page-9 source recovery. The official NCERT attachment path and conflicting historical upload hashes are documented in [the source recovery report](docs/PHASE_1_1_BIOLOGY_KIT_BOX_SOURCE_RECOVERY_2026_11_22.md). Existing catalogue values remain OCR-derived; no visual verification or asset promotion is claimed.


## Phase 4 mobile workspace update — 2026-11-22

The React mobile Virtual Experiment Lab keeps the workbench ahead of a fixed-bottom inventory/analysis dock. The dock opens one sheet at a time; selecting an item reveals its details, and adding it closes the dock so the workbench controls are reachable. Final CI on commit d5b95afaa22f8d8bc8a40ad03511232cbb97c02c passed: 37/37 React browser groups and 13/13 static↔React parity groups (https://github.com/snchat78-svg/LabVerse/actions/runs/44995645164). The separate static dashboard retains a distinct responsive layout.


## Phase 4 exit-gate decision — 2026-11-22

Phase 4 dashboard/workspace navigation is complete at its defined prototype scope. Its final review includes responsive collapsible mobile sheets, practical-to-workbench navigation, source/safety disclosures and the tested candidate-placeholder workflow. Read the exit-gate report: docs/PHASE_4_EXIT_GATE_REVIEW_2026_11_22.md.

This does not mean the scientific laboratory is complete: Phase 1/1.1 remains open, Phase 2 is blocked, Phase 3 is partial, and real 3D/experiment runtime/science engines have not started. The next active task remains Biology-with-microscope Kit Box PDF page 9 source recovery.


## Phase 1.1 source recovery status — 2026-11-22

The existing Biology-with-microscope PDF was not present in current conversation attachments or the accessible Library PDF listing. The official 59.6 MB source attachment could not be retrieved through the available reader/network path. Kit Box page 9 remains OCR-only and is not visually verified; no source value was promoted. See [the recovery report](docs/PHASE_1_1_BIOLOGY_KIT_BOX_SOURCE_RECOVERY_2026_11_22.md). No repeat upload is requested.

## Canonical stockroom and 3D workbench product brief

The full, permanent product requirements are maintained in [`docs/PRODUCT_VISION_STOCKROOM_AND_3D_WORKBENCH.md`](docs/PRODUCT_VISION_STOCKROOM_AND_3D_WORKBENCH.md). Future contributors and work sessions must read it before choosing the next task. The primary experience is three subject stockrooms with category cabinets/shelves and free-form assembly on an empty, dark 3D workbench; practical templates are optional, not the only allowed workflows. The stockroom is a catalogue view over one source-aware inventory, not three copied lists or duplicate records. Real object actions and scientific outputs must be driven by asset contracts and validated models.
