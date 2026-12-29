## 2026-12-28 — Research Studio repeatability confirmation gate

- Same-X grouping statistics remain descriptive candidates until the learner explicitly confirms that every displayed group contains independent repeat readings collected under the same method and conditions.
- The confirmation is stored in Research Studio schema v6 and appears as `USER_CONFIRMED_REPEAT_GROUPS_NOT_VERIFIED`; it is a user assertion, not an independent method or data audit.
- Any edit to measurement pairs, variable/unit labels, instrument declarations, source/method reference, or relevant protocol conditions resets the confirmation. Schema-v1 through v5 drafts migrate with confirmation `false`; raw observations and existing instrument metadata are preserved.
- Instrument-declared uncertainty remains separate from observed sample scatter. No least-count assumption, uncertainty propagation, source authentication, physical result, method approval or scientific validation is introduced.
- Exact-head React app and source-data CI results are recorded in the active handoff after the workflow completes.

---

## 2026-12-24 — Research Studio exploratory linear-fit analysis VERIFIED

- Added `fitExploratoryLinearTrend()` to the paired-dataset analysis path. Research Studio now displays OLS slope/intercept, Pearson r, R², RMSE, an observed-pairs scatter plot with a fit line limited to the observed X interval, and an expandable residual table.
- All complete finite numeric pairs are retained, including duplicates and IQR-flagged observations. Incomplete/non-finite rows are reported and excluded only from the fit; raw entries remain unchanged. Minimum 3 complete pairs and X variation are required.
- Explicit limits: descriptive statistics only, no causal claim, no law verification, no extrapolation/predictions, no p-values or confidence intervals, and no source-backed expected range without all evidence/review gates. This does not turn the workspace into a validated scientific model.
- Exact code/test SHA `1dc91a2f213ea799b65a17ac98bcd5bfcbb8e682`: React app Actions [#51519260546 — SUCCESS](https://github.com/snchat78-svg/LabVerse/actions/runs/51519260546). TypeScript, pure tests, production build/budget, offline/PWA, mobile diagnostics, React smoke, 16 parity groups and stockroom 515/515 IDs + 515/515 memberships all passed.
- Bundle measurement: Research Studio lazy chunk **6,793 B gzip / 8 KiB cap**; Research Studio path **115,052 / 122,880 B**; worst one-subject/one-task path **122,810 / 122,880 B**; CSS **11,221 / 11,264 B**. Keep common-path additions and global CSS very small.
- Detailed report: `docs/PHASE_3_RESEARCH_STUDIO_EXPLORATORY_LINEAR_FIT_2026_12_24.md`.
- **Next app work:** improve repeatability and measurement-uncertainty review only after instrument precision and data provenance are captured explicitly. Keep source-backed expected ranges empty until their content, exact unit/definition, rights, method, hazard and qualified-review gates pass. Overall repository next priority remains BN-01 original source authentication.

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

## 2026-12-15 — Active verified handoff

- [Active handoff and next exact task](../docs/ACTIVE_HANDOFF.md)
- [Phase 3 startup performance and offline fallback report](../docs/PHASE_3_STARTUP_PERFORMANCE_2026_12_15.md)
- Latest verified main head: https://github.com/snchat78-svg/LabVerse/commit/946fa8311a272fc70d00d3d85dff9894cc9cdd84
- Exact-head React app CI #480: https://github.com/snchat78-svg/LabVerse/actions/runs/49463519628 (**SUCCESS**)
- Exact-head source-data CI #279: https://github.com/snchat78-svg/LabVerse/actions/runs/49463519660 (**SUCCESS**)
- Initial JS entry: **90,951 gzip bytes** (baseline 94,583); Notebook chunk: **4,599 gzip bytes**; React smoke 83, parity 16, stockroom 515/515 IDs + 515/515 memberships.

---

## 2026-12-15 — Offline-capable application shell (Phase 3)

The production React build now publishes a web-app manifest and a versioned service worker. The first successful online visit precaches the app shell, manifest, icon, and every built same-origin JavaScript/CSS chunk—including deferred Physics, Chemistry and Biology subject modules and lazy experiment tools. Navigation is network-first with a cached app-shell fallback; built static assets are cache-first. The development server does not register the worker, so HMR remains unaffected.

When the browser is offline, the app shows an accessible connection-status banner. Learner-created work continues to use the existing local-device storage; this milestone adds no cloud sync and does not upload user data. Offline access requires one successful online visit after a deployment/update. Browser storage can be cleared by the user or operating system, so it is not a substitute for an exported backup. This is an offline web shell, not an Android APK, full content-pack manager, real 3D workbench, or scientific-runtime approval.

Build runs `scripts/generate-pwa-precache.mjs` after Vite. The generator derives the cache list from actual output files and hashes their content into the cache version, so newly generated hashed chunks are included automatically without a hand-maintained asset list. CI exercises worker installation, cache contents, offline reload and opening all three deferred subject catalogues.

---

# LabVerse React application foundation

This directory begins Phase 3 of the master roadmap. It is a separate React + TypeScript + Vite application and does not delete or replace the tested static prototype in `../dashboard/`.

## 2026-12-12 — ACT-A07 pendulum worksheet

`RBSE-XI-PHY-ACT-A07` now has a task-scoped lazy-loaded learner worksheet. It accepts actual elapsed seconds, completed oscillation counts and measured amplitudes as distinct fields; shows A² against elapsed time and a separately labelled optional A²-versus-cycle-count graph; and conditionally exposes a small-angle energy estimate only after its measurement/source inputs are supplied. Positive loss is labelled E₀−Eₙ and signed values are retained. Three provenance-bearing records transfer to the existing local Observation Notebook.

Implementation commit: https://github.com/snchat78-svg/LabVerse/commit/1741738249d358b0970e2ff8ce5abe31aafd45a4. Final exact-head test commit: https://github.com/snchat78-svg/LabVerse/commit/bafe00b736b24d276c5ed02baaccbc2da4774b34. React app Actions run #401 passed at the exact `main` SHA: https://github.com/snchat78-svg/LabVerse/actions/runs/48932005214. The A07 worksheet is student-input-only, not a real pendulum sensor, physical apparatus or 3D/runtime simulation. Source provenance, rights, qualified Physics review, apparatus/stock, calibration and hazard/safety gates remain open. The next roadmap task is the independent source/method/equipment audit for `RBSE-XI-PHY-ACT-B01`.

## Stack

- React 19.3.1 + React DOM 19.3.1
- Vite 8.3.7 + `@vitejs/plugin-react` 6.3.0
- TypeScript 7.0.2
- Strict TypeScript settings and a production build target at repository `dist/`

Direct dependencies are pinned exactly and the full transitive dependency tree is committed in `package-lock.json`. The supported runtime is Node.js `>=22.12.0 <25` with npm `>=10 <12`; CI uses Node 24. `npm ci` fails rather than silently changing dependencies when the manifest and lockfile disagree. See the official [React versions](https://react.dev/versions), [Vite release notes](https://vite.dev/releases), [Vite getting started](https://vite.dev/guide/) and npm package version records.

## Commands

Run from this directory:

- `npm ci` (installs the exact committed dependency tree from `package-lock.json`)
- `npm run typecheck`
- `npm run build`
- `npm run dev`

GitHub Actions runs install, typecheck and build. No local Python, Node or Android SDK is required for the current repository-managed checks.

## First foundation scope

- React app entry, strict TypeScript config, Vite configuration and reusable subject overview.
- Subject selection for Physics, Chemistry and Biology.
- Class XI/XII filter.
- Searchable apparatus/material inventory sourced from the existing single dashboard inventory JSON.
- Practical-to-candidate-source-item navigation and candidate placeholder workbench setup.
- Subject-wise Virtual Experiment Lab draft autosave and reload restore, with versioned ID-only local storage, subject isolation, invalid-draft rejection and clear semantics.
- Functional workspace switching across Learning Lab, Virtual Experiment Lab, Scientific Analysis and Research Studio.
- Research Studio structured local draft autosave, reload restore, explicit clear, versioned JSON export/import and non-executable protocol-planning metadata for question, hypothesis, provenance, candidate materials/equipment, sample plan, repeats, measurements, conditions, analysis and safety-review tracking.
- Scientific Analysis readiness panel that explicitly shows NOT_MODELLED until a validated engine exists.
- Visible Chemistry reference-only/no-live-use and Biology school-managed/not-supplied-with-kit labels.
- Task catalogue and selected-item source/evidence/safety information.

## Current implementation and remaining boundaries

The React app now includes the four workspace destinations, class XI/XII filtering, inventory type/category filters, subject-specific source coverage, practical-to-candidate-item navigation, explicit unmatched-task explanations and a candidate-only workbench. The selected practical's mapped candidate items can be added together; duplicate item IDs are not added twice. Candidate workbench setups are saved locally per subject and restored after reload; only source-item and instance IDs are persisted, while item details are rehydrated from the current inventory JSON.

The Biology with-microscope catalogue now shows its item-level visual audit state. The current GitHub evidence records 25 of 175 physical item detail pages as visually checked against a user-uploaded candidate PDF; the other 150 remain OCR/index-only. This is not official NCERT byte authentication, procurement confirmation or scientific approval.

Research Studio drafts persist in browser local storage and can be exported/imported as validated version-2 JSON backup files. Virtual Experiment Lab candidate setups also use a separate version-1 local envelope per subject; current catalogue IDs and unique instance counters are checked on restore, and Clear Workbench removes that subject's saved draft. Neither workflow is cloud-synced. Schema-version-1 drafts are migrated without losing the original six fields. Protocol metadata records user planning notes only; safety status is not an approval, methods are not executed and files are not uploaded or cloud-synced. The Virtual Experiment Lab is still a placeholder workbench, not a real 3D environment. Scientific Analysis displays NOT_MODELLED where no validated solver exists. The static dashboard is preserved for parity review.

Still not implemented: original/licensed 3D assets and manipulation, deterministic experiment runtime, validated Chemistry/Physics/Biology solvers, reproducible notebook and data pipeline, offline content-pack persistence, full expert/safety/source-rights sign-off, production-signed Android release and Play Store publishing. A Capacitor Android debug APK was successfully built and uploaded on 29-Dec-2026 (run #4; SHA-256 7778d378eaa2784a40f8318d53167baea8962045571a9f5b1a2925041d254ad7). It remains a test-signed package pending physical-device acceptance; production signing and Play Store publishing are still unimplemented.


## Phase 4 work-unit — candidate workbench drag/drop (2026-11-12)

- Desktop inventory items can be dragged into the candidate workbench.
- Duplicate source IDs are ignored; individual placeholders can be removed or the whole workbench cleared.
- Touch/mobile fallback remains the select-item plus “Add selected item” action.
- This is a 2D catalogue-placeholder interaction only, not 3D, apparatus connectivity, an executable procedure or a scientific result.


## Current browser acceptance — 2026-11-20

- React checks: https://github.com/snchat78-svg/LabVerse/actions/runs/44688375282 — strict TypeScript, production build and preview PASS; React browser smoke **36/36 groups PASS**.
- Cross-UI parity: **13/13 groups PASS**. The same job covers shared catalogue records, subject/class/group filtering, task-to-source mapping, direct practical-to-workbench navigation, safety disclosures, multi-instance candidate behavior, keyboard operation and responsive layout.
- Static dashboard: https://github.com/snchat78-svg/LabVerse/actions/runs/44688375294 — integrity PASS; https://github.com/snchat78-svg/LabVerse/actions/runs/44688375256 — desktop/mobile browser smoke **9/9 groups PASS**.

Practical-group options derive only from the actual `group` field in `dashboard/data/inventory.json` (for example Physics EXPERIMENT / ACTIVITY / PROJECT). No new topic taxonomy is inferred. Class and group filters operate together. Practical cards provide a direct route to the Virtual Experiment Lab with mapped source records inserted as candidate placeholders.

React's ordinary Add action is idempotent; the explicit Add another instance action creates a separate candidate with a distinct instance ID. The static prototype creates a separate instance on each Add. Both preserve the original source ID and support per-instance removal.

The 390×844 touch-enabled Chromium test is mobile emulation, not certification on a physical Android phone. Keyboard tests cover selected inventory/workbench flows, not a complete WCAG or assistive-technology audit. Static Research Studio remains a roadmap placeholder; React Research Studio contains the structured schema-v2 local workflow. No cloud synchronization is claimed.

The workbench still displays 2D catalogue placeholders, not actual 3D apparatus. Scientific Analysis stays NOT_MODELLED until a validated domain model exists. The React mobile inventory tray and selected-item analysis panel already use mutually exclusive collapsible bottom sheets; the 390×844 touch-emulated smoke suite verifies open, close, switching, item selection, add/copy actions and viewport changes. This is browser emulation, not physical Android-device certification. The bottom-sheet UI subtask is implemented; Phase 4.1 overall remains IN PROGRESS because qualified subject-level taxonomy decisions and broader acceptance gates remain open. Phase 1/1.1 remains the main active phase and Phase 2 science remains blocked.


## Phase 3 — on-demand subject catalogue loading and bundle budgets (2026-12-07)

- The React dashboard loads a small generated summary and recent-practical index at startup. Full Physics, Chemistry and Biology item/task data is generated from the single canonical `dashboard/data/inventory.json` source and loaded as a separate dynamic chunk only when that subject is opened.
- Run `npm run generate:subject-data` to regenerate the ignored development chunks. `npm run dev`, `npm run typecheck` and `npm run build` run the generator automatically before starting/checking/building. Generated files are not committed; the canonical dashboard inventory remains the only maintained source.
- `npm run test:bundle-budget` checks the production output after build: total JavaScript gzip <= 135 KiB, largest JavaScript chunk gzip <= 96 KiB, and total CSS gzip <= 10 KiB. CI runs this check before browser smoke.
- Exact-head CI: [Actions #151](https://github.com/snchat78-svg/LabVerse/actions/runs/47792852721) — **SUCCESS**, commit `98c618fd5f74bd7f480ea34f3049846b2fdbd1d9`; 44/44 React browser groups, 16/16 parity groups and all 515/515 stockroom IDs/memberships passed.
- Bundle measurement: initial app entry **89.72 kB gzip**, down from **117.65 kB gzip** before subject splitting (about 23.7% less initial JavaScript). Physics, Chemistry and Biology are separate deferred JS chunks; opening Physics is directly covered by the browser smoke test.

This is web-app JavaScript data code-splitting, not an installable PWA or Android APK. PWA/Capacitor packaging remains its own later roadmap phase.
