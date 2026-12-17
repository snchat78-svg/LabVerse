# LabVerse — active handoff (2026-12-17)

## हिन्दी कार्य-स्थिति और अगला कदम

- [हिन्दी कार्य-स्थिति / स्थायी handoff](LABVERSE_HINDI_STATUS_AND_HANDOFF.md)
- [Android PWA की हिन्दी जाँच-सूची](ANDROID_PWA_FIELD_ACCEPTANCE_CHECKLIST_HI_2026_12_16.md)



## Current task — deploy the verified React PWA, then perform physical Android acceptance

- Latest tested application/code baseline: [`3c5228ac33cae6ba8978a27f080e381e6994fbdb`](https://github.com/snchat78-svg/LabVerse/commit/3c5228ac33cae6ba8978a27f080e381e6994fbdb). The subsequent 17 December commits updated documentation/handoff files only; no application source, test code or workflow YAML changed. No separate CI run was returned for the latest documentation-only head.
- Exact-commit React app validation: [Actions #576 — SUCCESS](https://github.com/snchat78-svg/LabVerse/actions/runs/49811196772). The `app-foundation` job completed successfully, including pinned install, TypeScript, canonical subject data, production build, bundle budget, PWA/offline acceptance, service-worker lifecycle, React smoke, static↔React parity and stockroom coverage.
- Exact-commit scientific source-data validation: [Actions #315 — SUCCESS](https://github.com/snchat78-svg/LabVerse/actions/runs/49811196707), including Physics/Chemistry/Biology source-data and Phase 4.1 validation steps.
- These runs validate the commit; they do **not** deploy GitHub Pages. The separate Pages workflow is manual `workflow_dispatch`. Pages Source and the live URL were not independently verified in this session; the connected GitHub actions available here do not expose a Pages-settings mutation or workflow-dispatch action.
- Physical Android field acceptance remains **NOT RUN**. Do not infer device results from CI. No native APK, cloud sync, native lifecycle pass, real 3D apparatus or validated scientific runtime is claimed.
- Phase gates remain unchanged: Phase 1.1 IN PROGRESS; Phase 2 BLOCKED; Phase 3 PARTIAL; bounded Phase 4 navigation DONE; Phase 4.1 IN PROGRESS; Phases 5–6 NOT STARTED.
- **Next exact action:** in repository Settings → Pages choose **GitHub Actions**; then Actions → **Deploy LabVerse PWA and static dashboard** → Run workflow on `main`. After SUCCESS and a verified HTTPS URL, execute [the existing Android PWA field checklist](ANDROID_PWA_FIELD_ACCEPTANCE_CHECKLIST_HI_2026_12_16.md). Keep Phase 3 PARTIAL until actual handset observations are reviewed.

## स्थायी App भाषा नियम

- Learner-facing app/PWA और भविष्य के APK की UI भाषा **English only** है। Hindi केवल GitHub project documentation/handoff के लिए है; device locale से auto-switch नहीं होना चाहिए.
- FR-20 / ADR-011 और PWA manifest/test update: [English UI language contract report](PHASE_3_ENGLISH_UI_LANGUAGE_CONTRACT_2026_12_16.md).
- PWA manifest now declares `lang: en`; browser acceptance test asserts both HTML and manifest language. Exact-head CI must pass before marking this regression verified.
- इस repo में वर्तमान installable target PWA है; native APK build अभी उपलब्ध नहीं है।

## Previous physical Android acceptance checkpoint — run after React PWA hosting is live

### Verified checkpoints

- Source-mapped CPU attribution: [Actions #559 — SUCCESS, 27/27](https://github.com/snchat78-svg/LabVerse/actions/runs/49736049585), exact head 024f8b997b342c01cacefe68912d04027e10aa0c. No repeatable large App-owned CPU hotspot was identified. Do not make speculative UI/runtime changes. Report: [PHASE_3_SOURCE_MAPPED_CPU_ATTRIBUTION_2026_12_16.md](PHASE_3_SOURCE_MAPPED_CPU_ATTRIBUTION_2026_12_16.md).
- Observation Notebook offline save → offline reload → restore, including online/offline banner transitions: [Actions #563 — SUCCESS, 27/27](https://github.com/snchat78-svg/LabVerse/actions/runs/49739440616), exact head b5d8afd0eded00d0572da919085bdfea002cda0f.
- Virtual Experiment Lab candidate draft offline save → reload → restore, exact source/instance IDs and Physics/Chemistry isolation: [Actions #565 — SUCCESS, 27/27](https://github.com/snchat78-svg/LabVerse/actions/runs/49739896935), exact head 49ec508d5490a74c5111f51cf4ddea93dd762ec6.
- Research Studio schema-v2 offline draft save → reload → restore, retaining the qualified external safety-review boundary: [Actions #566 — SUCCESS, 27/27](https://github.com/snchat78-svg/LabVerse/actions/runs/49740508530), exact head 480487ec55099a6d8a6679992c8a9ba25c4f4078.
- Full combined evidence: [PHASE_3_OFFLINE_LEARNER_DATA_CONTINUITY_2026_12_16.md](PHASE_3_OFFLINE_LEARNER_DATA_CONTINUITY_2026_12_16.md).

### Physical-device step

A field procedure is ready: [ANDROID_PWA_FIELD_ACCEPTANCE_CHECKLIST_2026_12_16.md](ANDROID_PWA_FIELD_ACCEPTANCE_CHECKLIST_2026_12_16.md).

It must be run on a real Android handset using the deployed HTTPS build. Record device model, Android/browser versions and deployed commit; install/open the PWA; warm the subject/workspace routes online; enable Airplane mode; verify Notebook, Workbench and Research Studio draft restore; test all three subject directions, online/offline banner transitions and normal background/screen-lock/relaunch; record five manual cold/warm/offline startup samples.

**No physical-device results are claimed.** Synthetic Chromium is not a substitute for Android WebView, a native APK, native background-process resume or low-memory process recreation. Keep the broad offline/low-end Android backlog open until actual device observations are recorded and reviewed. LocalStorage is not cloud sync or multi-device backup.

## Fixed roadmap boundaries

Phase 1.1 **IN PROGRESS**; Phase 2 **BLOCKED**; Phase 3 **PARTIAL**; bounded Phase 4 navigation **DONE**; Phase 4.1 **IN PROGRESS**; Phase 5 **NOT STARTED**; Phase 6 **NOT STARTED**.

## Previous continuation — superseded by the React PWA Pages deployment prerequisite

1. Run the [Android PWA field acceptance checklist](ANDROID_PWA_FIELD_ACCEPTANCE_CHECKLIST_2026_12_16.md) on the physical device and record observed values rather than estimates.
2. If a physical test exposes a repeatable defect, fix only that specific issue, add a regression test, and verify its exact main-branch head.
3. Reassess “Offline operation and low-end Android performance” only after physical install, airplane-mode, draft-recovery, connectivity and background lifecycle results are available.
4. Preserve external source and qualified-review gates; no blocked Phase 2, Phase 5 or Phase 6 work is authorised by these offline tests.

## Open external evidence gates

1. **Phase 1.1 / ZN-01:** recover the exact complete BIO-KIT-WITH-MICROSCOPE original through a materially new authorised route; record byte count and SHA-256 before inspecting SPEC-047 PDF p.54 / printed p.59 and SPEC-125 PDF p.140 / printed p.145. Do not repeat route 12 or substitute a mirror/related kit.
2. **Phase 4.1:** qualified Physics/Biology decisions remain pending for ALIGNMENT, LIQUID_TRANSFER, DATA_RECORDING and SAMPLE_CONTAINER. Keep provisional UI alternatives/disclosures.

Do not start blocked Phase 2 or Phases 5–6 while prerequisites remain open. No scientific source, curriculum, experiment method, hazard, rights, approval, physical-stock identity, quantity or 3D asset changed in this slice. No APK, cloud sync, real 3D environment or validated scientific runtime is claimed.

---


## 2026-12-16 — Phase 3 App-shell attribution VERIFIED; CDP CPU sampling next

- Exact-head React app [Actions #536 — SUCCESS](https://github.com/snchat78-svg/LabVerse/actions/runs/49725052992) matched commit `26f791862aa3b711f7eec85eac40f4c9f458144f`.
- Full suite passed: TypeScript, canonical subject data, production build/bundle, PWA/offline, startup + mobile interaction baseline, React App-shell profiler, service-worker, React smoke **85 groups**, parity **16 groups**, stockroom **515/515 IDs + 515/515 cabinet memberships**. CSS gzip remains **11,221 / 11,264 bytes**.
- Detailed measurements: [Phase 3 App shell attribution report](docs/PHASE_3_APP_SHELL_ATTRIBUTION_2026_12_16.md).
- Median development-mode App root / App.Shell (ms): Physics catalogue **223.4 / 49.4**; Chemistry catalogue **241.9 / 53.6**; Biology catalogue **300.6 / 63.5**; Physics Analysis **329.3 / 54.4**; Chemistry Analysis **408.1 / 35.7**; Biology Analysis **488.3 / 41.4**; selected Vernier **344.6 / 54.3**.
- Sidebar was about **0–1.7 ms**, Topbar **0–0.9 ms** in the catalogue transitions (and near-zero in Analysis). Main closely tracks Subject.View. Persistent App shell is not the main root-duration explanation.
- Prior derived-calculation measurements: catalogue calculation total **17.2–17.3 ms**, chiefly memoized CabinetCounts (~16 ms); Analysis **0.0–0.7 ms**. This also does not explain root App render. Do not optimize sidebar, header, inventory filters or calculator formulas without new evidence.
- **Next exact Phase 3 task:** run diagnostic-only Chrome DevTools Protocol CPU sampling around the same seven interactions, three fresh samples each. Aggregate sampled self-time by function name, script URL and source line. Separate CPU-sampling diagnostic overhead from React render duration/latency. Use repeatable call stacks to identify any expensive App-owned source function before changing code.
- Fixed phase gates unchanged: Phase 1.1 **IN PROGRESS**; Phase 2 **BLOCKED**; Phase 3 **PARTIAL**; bounded Phase 4 navigation **DONE**; Phase 4.1 **IN PROGRESS**; Phases 5–6 **NOT STARTED**.

---



## Superseded checkpoint — App shell Profiler validation

- Latest code commit: [26f7918](https://github.com/snchat78-svg/LabVerse/commit/26f791862aa3b711f7eec85eac40f4c9f458144f), adding development-only React Profiler boundaries `App.Shell`, `App.Sidebar`, `App.Main`, `App.Topbar` and requiring each in the existing seven-scenario × three-sample diagnostic.
- Exact-head React app validation: [Actions #536](https://github.com/snchat78-svg/LabVerse/actions/runs/49725052992), tested head `26f791862aa3b711f7eec85eac40f4c9f458144f`. At latest checkpoint dependency install, TypeScript, canonical subject-data check and other first setup checks passed; Chromium installation was active. Do not claim shell Profiler results or full CI success until #536 finishes.
- Predecessor evidence: [Actions #534 — SUCCESS](https://github.com/snchat78-svg/LabVerse/actions/runs/49724216097), exact head `e54864d3b5202e09ae4128c3eb67369c955de7f4`. Derived calculation results: catalogue total timings 17.2–17.3 ms; `Stockroom.CabinetCounts` largest at about 15.5–15.7 ms max per calculation; other measured derived data work was below 1 ms in the analysis routes. Report: [Phase 3 derived calculation attribution](docs/PHASE_3_DERIVED_CALCULATION_ATTRIBUTION_2026_12_16.md).
- **Next after #536:** inspect median shell/sidebar/main/topbar subtree durations; compare them with Subject.View and LabVerseApp totals. If shell values are modest too, instrument other source-level App branches or commit/update pathways before choosing any optimization. Preserve production bundle limit and all scientific source/safety/approval gates.

---


## 2026-12-16 — Phase 3 derived-calculation attribution VERIFIED; persistent app-shell profiling next

- Exact-head React app [Actions #534 — SUCCESS](https://github.com/snchat78-svg/LabVerse/actions/runs/49724216097) matched commit `e54864d3b5202e09ae4128c3eb67369c955de7f4`.
- Full suite passed: TypeScript, canonical data, production build and bundle budget, PWA/offline, synthetic startup and seven-scenario mobile interaction, React Profiler + derived-calculation diagnostics, service-worker, React smoke **85 groups**, parity **16 groups**, stockroom **515/515 IDs + 515/515 cabinet memberships**. CSS gzip remains **11,221 / 11,264 bytes**.
- Detailed results: [Phase 3 derived calculation attribution report](docs/PHASE_3_DERIVED_CALCULATION_ATTRIBUTION_2026_12_16.md).
- Catalogue transitions: total measured synchronous derived calculations **17.2 / 17.3 / 17.2 ms** (Physics/Chemistry/Biology). `Stockroom.CabinetCounts` dominates at **16.3 / 15.8 / 16.1 ms total**, max **15.7 / 15.5 / 15.6 ms**, across four development observations. `Inventory.AvailableCategories` max **0.1 / 0.4 / 0.7 ms**; other measured calculations were rounded to 0.0–0.5 ms.
- Scientific Analysis derived-calculation totals: Physics **0.1 ms**, Chemistry **0.0 ms**, Biology **0.7 ms**; selected Vernier **0.2 ms**. Root App render totals remain much larger (catalogue **174–226 ms**; first Analysis **266–376 ms**). Therefore these measured data derivations do not explain the remaining App render time.
- No product optimization was applied: cabinet counts are already memoized, and there is no evidence to rewrite inventory filtering/task links/Notebook or calculator formulas. The dev-only timers do not change production calculations.
- **Next exact Phase 3 task:** add dev-only React Profiler boundaries for `App.Shell`, `App.Sidebar`, `App.Main` and `App.Topbar`; run the same seven scenarios × three fresh contexts. This will separate persistent navigation/header/main-layout work from Subject.View/catalogue/Analysis subtrees. Only choose a targeted optimization after repeatable source-level evidence.
- Fixed phase states unchanged: Phase 1.1 **IN PROGRESS**; Phase 2 **BLOCKED**; Phase 3 **PARTIAL**; bounded Phase 4 navigation **DONE**; Phase 4.1 **IN PROGRESS**; Phases 5–6 **NOT STARTED**. Keep the exact Biology original-source gate and qualified category decisions open.

---



## 2026-12-16 — Phase 3 nested React subtree attribution VERIFIED; panel-level attribution implementation committed

- Exact-head React app [Actions #527 — SUCCESS](https://github.com/snchat78-svg/LabVerse/actions/runs/49722578374) matched nested-profiler commit `217f571eea9d0ae49339451dd8a7d149e965d925`.
- Full CI passed: TypeScript, canonical subject data, production build/bundle, PWA/offline, synthetic mobile startup and interaction benchmark, nested React Profiler, service-worker lifecycle, React browser smoke **85 groups**, static↔React parity **16 groups**, stockroom **515/515 unique IDs + 515/515 cabinet memberships**.
- Detailed measurements and limitations: [Phase 3 nested React subtree attribution report](docs/PHASE_3_REACT_SUBTREE_ATTRIBUTION_2026_12_16.md).
- Median development-mode subtree actual durations (ms):
  - Catalogue: `LabVerseApp` Physics/Chemistry/Biology **171.8 / 192.0 / 232.3**; `Catalogue.InventoryRows` **16.4 / 30.2 / 32.5**; `Catalogue.PracticalRows` **11.3 / 10.9 / 7.0**.
  - First Scientific Analysis: `LabVerseApp` Physics/Chemistry/Biology **259.1 / 316.9 / 368.0**; `Analysis.Workspace` **45.6 / 23.1 / 23.5**; `Analysis.ObservationNotebook` **35.5 / 21.5 / 22.2**.
  - Selected Physics Vernier worksheet: `Analysis.SelectedWorksheet` **24.5**; `Analysis.Workspace` **40.0**.
- Parent and nested Profiler values overlap; do not add them. Row/Notebook boundaries do not explain the root render remainder. No optimization has been chosen yet.
- Panel-level instrumentation commit: [d9ca3e0](https://github.com/snchat78-svg/LabVerse/commit/d9ca3e06c86dd7daa7034b8d771ea02066557c24) adds development-only `Subject.View`, `Catalogue.InventoryPanel` and `Catalogue.PracticalPanel` boundaries and expands the seven-scenario diagnostic to assert/report those IDs. No production UI or domain behavior changed.
- Exact-head [React app Actions #532](https://github.com/snchat78-svg/LabVerse/actions/runs/49723364029), SHA `d9ca3e06c86dd7daa7034b8d771ea02066557c24`, is queued at this checkpoint. Do not claim panel-level instrumentation is verified until this run passes.
- **Next after #532 passes:** compare whole-panel/view metrics against the root App profile. If a large remainder persists, measure App-owned synchronous derived-data calculations separately. Optimize only a repeatedly measured source; preserve current production bundle limits and all science/source gates.
- Fixed phase states unchanged: Phase 1.1 **IN PROGRESS**; Phase 2 **BLOCKED**; Phase 3 **PARTIAL**; bounded Phase 4 navigation **DONE**; Phase 4.1 **IN PROGRESS**; Phases 5–6 **NOT STARTED**.

---



## 2026-12-16 — Phase 3 nested React subtree attribution VERIFIED; panel-level profiling next

- Exact-head React app [Actions #527 — SUCCESS](https://github.com/snchat78-svg/LabVerse/actions/runs/49722578374) matched code commit `217f571eea9d0ae49339451dd8a7d149e965d925`.
- Full CI passed: TypeScript, canonical generated subject data, production build/bundle budget, PWA/offline, synthetic mobile startup + interaction benchmark, nested React Profiler, service-worker lifecycle, React browser smoke **85 groups**, static↔React parity **16 groups**, stockroom **515/515 unique IDs + 515/515 cabinet memberships**.
- Detailed measurements: [Phase 3 nested React subtree attribution report](docs/PHASE_3_REACT_SUBTREE_ATTRIBUTION_2026_12_16.md).
- Median development-mode subtree actual durations (ms):
  - Catalogue: `LabVerseApp` Physics/Chemistry/Biology **171.8 / 192.0 / 232.3**; `Catalogue.InventoryRows` **16.4 / 30.2 / 32.5**; `Catalogue.PracticalRows` **11.3 / 10.9 / 7.0**.
  - First Scientific Analysis: `LabVerseApp` Physics/Chemistry/Biology **259.1 / 316.9 / 368.0**; `Analysis.Workspace` **45.6 / 23.1 / 23.5**; `Analysis.ObservationNotebook` **35.5 / 21.5 / 22.2**.
  - Selected Physics Vernier worksheet: `Analysis.SelectedWorksheet` **24.5**; `Analysis.Workspace` **40.0**.
- Interpretation: named row and workspace subtrees are not the dominant portion of root App render in these samples. Nested Profiler totals overlap with parent totals and must not be added. Most root duration remains in unprofiled subject-view/panel chrome and other App-owned work; no single culprit is yet proven. Do not optimise the rows/Notebook merely because the top-level value is high.
- **Next exact Phase 3 task:** add development-only Profiler boundaries for the complete `Subject.View`, complete `Catalogue.InventoryPanel` (cabinet shelf, filters, evidence/detail panel and rows) and complete `Catalogue.PracticalPanel` (not just rows). Run the same seven scenarios × three fresh samples. If these named panels still fail to explain the root duration, measure App-owned synchronous derived-data calculations separately. Only then choose a targeted optimization.
- Nested-profiler code remains [217f571](https://github.com/snchat78-svg/LabVerse/commit/217f571eea9d0ae49339451dd8a7d149e965d925); report committed as [892bd65](https://github.com/snchat78-svg/LabVerse/commit/892bd656cdf19a3cba98a7db2f2e3c2f55b49930).
- Fixed phase states unchanged: Phase 1.1 **IN PROGRESS**; Phase 2 **BLOCKED**; Phase 3 **PARTIAL**; bounded Phase 4 navigation **DONE**; Phase 4.1 **IN PROGRESS**; Phases 5–6 **NOT STARTED**. Preserve the exact Biology source-original gate and four qualified category decisions. Do not enter blocked phases.

---


## Superseded checkpoint — root-level profiler baseline

## 2026-12-16 — Phase 3 React render baseline VERIFIED; subtree attribution IN PROGRESS

- The exact-head React app workflow [Actions #526 — SUCCESS](https://github.com/snchat78-svg/LabVerse/actions/runs/49718137274) matched commit `689d93b028eeb24ae6edf3cc526b3783ee1a7d12`.
- All existing checks passed at #526: TypeScript, generated subject data, production build and bundle budget, PWA/offline shell, synthetic startup and mobile interaction baseline, development Profiler diagnostic, service-worker lifecycle, React smoke, static↔React parity and complete stockroom coverage.
- Detailed root-level React Profiler data: [Phase 3 React render attribution report](docs/PHASE_3_REACT_RENDER_ATTRIBUTION_2026_12_16.md).
- Development-mode App actual-duration medians: Physics catalogue **209.7 ms** (max commit 195.8 ms); Chemistry catalogue **221.8 ms** (208.2 ms); Biology catalogue **273.7 ms** (259.7 ms); Physics Analysis **327.1 ms** (290.8 ms); Chemistry Analysis **394.2 ms** (375.8 ms); Biology Analysis **474.2 ms** (452.6 ms). Three samples per scenario. These are React development render measurements, not production latency.
- The top-level Profiler proves substantial App-level render work, but does not identify the responsible subtree. No production behavior or performance budget was changed.
- **Next exact Phase 3 task:** attribute costs to nested `Catalogue.InventoryRows`, `Catalogue.PracticalRows`, `Analysis.Workspace`, `Analysis.ObservationNotebook`, and `Analysis.SelectedWorksheet` boundaries. Add three samples for a selected Physics Vernier worksheet; report per-boundary commit count, actual-duration total/max and base-duration max. Only optimize after a named subtree is repeatedly evidenced as expensive.
- Nested instrumentation commit: [217f571](https://github.com/snchat78-svg/LabVerse/commit/217f571eea9d0ae49339451dd8a7d149e965d925). Exact-head React CI [Actions #527](https://github.com/snchat78-svg/LabVerse/actions/runs/49722578374) is in progress; at latest checkpoint dependency install, TypeScript and canonical inventory verification passed, Chromium install was active. Do not claim nested attribution passed until the Profiler and full suite complete.
- Fixed phase states unchanged: Phase 1.1 **IN PROGRESS**; Phase 2 **BLOCKED**; Phase 3 **PARTIAL**; bounded Phase 4 navigation **DONE**; Phase 4.1 **IN PROGRESS**; Phases 5–6 **NOT STARTED**. Keep the exact Biology source-original gate and four qualified category decisions open; do not enter blocked phases.

---


## Current session — React source-level render attribution added; CI in progress

- Repository/branch: `snchat78-svg/LabVerse`, `main` only.
- Last completed exact-head app suite: [Actions #523 — SUCCESS](https://github.com/snchat78-svg/LabVerse/actions/runs/49716855939), tested head `7cd1268305942de6bb1f186d656301dd8f13d7e2`.
- #523 full suite passed: TypeScript; generated canonical subject data; production build and bundle budget; PWA/offline shell; synthetic startup/offline and seven-scenario mobile interaction baseline; service-worker lifecycle; React browser smoke **85 groups**; static↔React parity **16 groups**; stockroom **515/515 unique IDs + 515/515 cabinet memberships**.
- Detailed measured results and limits: [Phase 3 LoAF attribution report](PHASE_3_LOAF_ATTRIBUTION_2026_12_16.md).
- #523 LoAF attribution: API support was present in **21/21 samples**. Median catalogue metrics:
  - Physics: **86.6 ms** frame duration / **36.6 ms** blocking duration.
  - Chemistry: **73.3 ms** / **23.2 ms**.
  - Biology: **87.4 ms** / **36.7 ms**.
  - All three catalogue scenarios attributed to the same minified Vite entry `index-DHYlUZ7P.js`, function `w`, invoker `MessagePort.onmessage`; script durations were 47–59 ms. This points to a common scheduled entry callback, but does not identify which App render work caused the cost. Physics/Chemistry/Biology Scientific Analysis did not show a recurring LoAF frame in these samples. Treat diagnostic data as synthetic Chromium only.
- Initial implementation commit: [f95e52b](https://github.com/snchat78-svg/LabVerse/commit/f95e52b057e9e0984cca334431fbf61a823d0ece) added the development-only `App` Profiler and diagnostic job. QA then found that catalogue capture started after navigation; fixed in [a7613bb](https://github.com/snchat78-svg/LabVerse/commit/a7613bbb41734d68cffb50710d418cadd1a71af1) so catalogue capture starts immediately before the subject tap, while Analysis capture starts after subject setup and immediately before the Analysis tap. The latest code head is `a7613bbb41734d68cffb50710d418cadd1a71af1`.
- Exact-head validation:
  - Earlier [React app Actions #524](https://github.com/snchat78-svg/LabVerse/actions/runs/49717689713) and [dependency-lock check #9](https://github.com/snchat78-svg/LabVerse/actions/runs/49717689707) target the pre-correction `f95e52b` commit; do not use them to approve the final capture-window change.
  - [React app Actions #524](https://github.com/snchat78-svg/LabVerse/actions/runs/49717689713) failed at the new test due to the capture-window implementation's extra brace. [Corrected exact-head run #525](https://github.com/snchat78-svg/LabVerse/actions/runs/49717844566) passed setup, typecheck, canonical data, build/bundle, Vite diagnostic server startup, PWA/offline, startup and seven-scenario interaction baseline, but its Profiler test then exposed a JavaScript parse error (`Missing catch or finally after try`, extra closing brace in `measureScenario`). This was a test-harness syntax error, not an app runtime failure.
- Syntax fix committed as [689d93b](https://github.com/snchat78-svg/LabVerse/commit/689d93b028eeb24ae6edf3cc526b3783ee1a7d12). Exact-head [React app Actions #526](https://github.com/snchat78-svg/LabVerse/actions/runs/49718137274), head `689d93b028eeb24ae6edf3cc526b3783ee1a7d12`, is in progress. At latest check, dependency install, TypeScript, canonical generated subject data, Chromium install, production build/bundle budget, preview servers, Vite development diagnostic server, PWA/offline acceptance and synthetic mobile startup/offline baseline had passed. Seven-scenario production mobile catalogue/Analysis interaction benchmark is active; the React Profiler diagnostic and final smoke/parity/stockroom checks are still pending. No result for the Profiler diagnostic or full suite is claimed. Dependency-lock check #9 completed SUCCESS with clean locked install and no dependency changes.
- TypeScript and canonical generated subject-data verification passed on pre-correction #524; the corrected code still requires exact-head validation. No pass/fail result for the new Profiler diagnostic is claimed yet.

### Exact continuation (do not repeat the LoAF or Profiler implementation)

1. Check Actions #524 and dependency-lock #9 to completion; confirm tested head remains `f95e52b057e9e0984cca334431fbf61a823d0ece`. Inspect logs for `LABVERSE_REACT_RENDER_ATTRIBUTION=` and the diagnostic Actions summary.
2. Confirm at least one React Profiler commit appears in all six scenarios. Compare median actual render totals/maxima and commit counts, and inspect individual commits. State explicitly that these are development-mode React render diagnostics, not production timings.
3. If CI fails, inspect the exact failed step and make a minimal fix on `main`; rerun exact-head checks. Do not introduce an optimization based only on the minified `MessagePort` LoAF callback.
4. Once verified, create `docs/PHASE_3_REACT_RENDER_ATTRIBUTION_2026_12_16.md` with actual measurements and limitations. Update `docs/PHASE_STATE.md`, `docs/WORK_LOG.md` and this handoff with exact CI head/result and the next evidence-led task. Only then decide whether any specific render path warrants code optimization; retain the current production bundle limits and all science/source approval gates.

---

## Current session checkpoint — LoAF attribution implementation committed; exact-head CI pending

- Repository/branch: `snchat78-svg/LabVerse`, `main` only.
- Implementation commit: [854dba1](https://github.com/snchat78-svg/LabVerse/commit/854dba180ad2d6fe77fa455bbb07acdedf4e6dcc) adds feature-detected Long Animation Frames observation to `app/tests/mobile-interaction-baseline.mjs`.
- Follow-up formatting commit: [7cd1268](https://github.com/snchat78-svg/LabVerse/commit/7cd1268305942de6bb1f186d656301dd8f13d7e2) aligns the GitHub step-summary table with the added metrics. A handoff-only documentation checkpoint was then committed as [fe81a27](https://github.com/snchat78-svg/LabVerse/commit/fe81a275c0361cbc212f59389d0d56ddad1f0bd2); app/test code remains at the tested 7cd1268 state.
- Exact-head CI: [React app Actions #523](https://github.com/snchat78-svg/LabVerse/actions/runs/49716855939), head `7cd1268305942de6bb1f186d656301dd8f13d7e2`. At this checkpoint it is in progress. Earlier [Actions #522](https://github.com/snchat78-svg/LabVerse/actions/runs/49716824349) is running the implementation commit before the summary-header-only follow-up.
- Checks completed on #522: dependency install, TypeScript typecheck, canonical generated subject-data verification, Chromium install, production build, bundle budget, preview startup, PWA/offline shell, synthetic mobile cold-start/offline-resume baseline, **mobile catalogue/Analysis interaction benchmark PASS**, and **service-worker lifecycle PASS**. React browser smoke was in progress at the latest check; #522 is the earlier implementation commit before the summary-header-only follow-up.
- Checks completed on #523 at the latest checkpoint: dependency install, TypeScript typecheck, canonical generated subject-data verification, Chromium install, production build, bundle budget, preview startup, PWA/offline shell, synthetic mobile cold-start/offline-resume baseline, **mobile catalogue/Analysis interaction benchmark PASS**, and **service-worker lifecycle PASS**. React browser smoke is in progress; static parity and stockroom coverage are still pending. Final full-suite result remains pending.
- New per-sample instrumentation records Long Tasks API support (required fallback), LoAF support availability, LoAF frame duration/blockingDuration, and script sourceURL/sourceFunctionName/invoker/invokerType/duration. It retains the existing seven mobile scenarios and the 500 ms post-ready observation window. Schema version is 4.
- No performance optimization has been selected yet. A missing LoAF entry or unsupported browser must not be interpreted as proof that there is no expensive work. Measurements remain synthetic Chromium, not physical Android/APK measurements.

### Exact continuation steps (do not repeat the implementation)

1. Inspect Actions #523 until completion and verify its head SHA exactly matches `7cd1268305942de6bb1f186d656301dd8f13d7e2`.
2. Read the job's synthetic mobile interaction baseline output (`LABVERSE_MOBILE_INTERACTION_BASELINE`) and Actions step summary. Verify LoAF support counts and inspect scenario-level `longAnimationFrameEntries`; confirm script attribution fields are present where supported. Do not infer attribution if the API is unsupported or no entries were observed.
3. Actions #523 has passed the new mobile interaction benchmark and service-worker lifecycle at the latest checkpoint. Continue checking the remaining React smoke, static parity and stockroom steps. If any fails, inspect the failed step/log, make the smallest targeted correction, commit to `main`, and rerun exact-head CI.
4. Once the remaining full-suite checks pass, update `docs/PHASE_STATE.md`, `docs/ACTIVE_HANDOFF.md` and `docs/WORK_LOG.md` with the actual LoAF support/result evidence, CI link/head, and next evidence-led Phase 3 task. Choose the next optimization only if attribution identifies a real source; otherwise record that the current benchmark did not establish a cause and select the next permitted measurement task.

---


## Latest verified checkpoint

- Repository: [snchat78-svg/LabVerse](https://github.com/snchat78-svg/LabVerse); branch `main` only.
- Latest exact code/test head: https://github.com/snchat78-svg/LabVerse/commit/0d86d69e4f3b0700259afe62fbd09252d8914595.
- Exact-head React CI [Actions #516 — SUCCESS](https://github.com/snchat78-svg/LabVerse/actions/runs/49559159320); matching head SHA `0d86d69e4f3b0700259afe62fbd09252d8914595`.
- Latest detailed report: [Cross-subject Analysis and Notebook isolation report](docs/PHASE_3_CROSS_SUBJECT_ANALYSIS_AND_NOTEBOOK_ISOLATION_2026_12_15.md).
- Physics Scientific Analysis now mounts only the calculator for the selected EXP-01…EXP-16 practical. No Physics calculator loads while no task is selected.
- The shared Observation Notebook loads intentionally in Physics, Chemistry and Biology Analysis. All three request the same 13,177-byte lazy Notebook chunk; Chemistry/Biology do not request Physics calculator chunks.
- Notebook persistence is subject-isolated and tested in one browser session: Physics → Chemistry → Biology → Physics; each subject restores only its own raw notes. Wrong-subject JSON imports (Physics→Chemistry and Chemistry→Biology) are rejected without overwriting data.

## Current verified evidence

- Actions #514 and #516: same seven-scenario synthetic mobile profile (360×800, DPR 2.625, 4× CPU, Fast 3G, cache disabled, 3 fresh contexts per scenario). Physics/Chemistry/Biology Analysis median timings varied between runs; see report for both samples and limits.
- Stable load pattern: each first Analysis view requests the shared ObservationNotebook only (13,177 Resource Timing bytes). Selecting Vernier adds its 13,030-byte calculator chunk and 168-byte transfer helper; no unselected Physics calculator chunk is requested.
- Actions #516: TypeScript, canonical generated data, production build/bundle budget, PWA/offline shell, startup and mobile baselines, service-worker lifecycle all PASS; React smoke **85 groups**, static↔React parity **16 groups**, stockroom **515/515 unique IDs + 515/515 cabinet memberships**.
- CSS gzip is **11,221 / 11,264 bytes**. Do not grow global CSS without a fresh bundle-budget check.
- All performance data is synthetic Chromium, not a physical Android device or APK benchmark. The repeat run showed timing variance and Long Tasks attribution was empty; no responsible script is inferred.

## Fixed phase state

- Phase 1.1 — **IN PROGRESS**
- Phase 2 — **BLOCKED**
- Phase 3 — **PARTIAL**
- Bounded Phase 4 navigation — **DONE**
- Phase 4.1 — **IN PROGRESS**
- Phase 5 — **NOT STARTED**
- Phase 6 — **NOT STARTED**

## Next exact task

After the offline Notebook test passes at exact head, extend the same PWA browser workflow to persist and restore a saved Virtual Experiment Lab workbench draft across offline reload. Verify subject isolation and retained source item IDs/instance IDs. Preserve all existing drag/drop and tap-to-add behavior; do not infer 3D simulation or physical apparatus validation.


## Open external evidence gates

1. **Phase 1.1 / ZN-01:** recover the exact complete `BIO-KIT-WITH-MICROSCOPE` original through a materially new authorized route; record full byte count and SHA-256 before inspecting SPEC-047 PDF p.54 / printed p.59 and SPEC-125 PDF p.140 / printed p.145. Do not repeat ZN-01 route 12, request another upload, or substitute a mirror/related manual/kit.
2. **Phase 4.1:** qualified Physics/Biology decisions remain pending for `ALIGNMENT`, `LIQUID_TRANSFER`, `DATA_RECORDING` and `SAMPLE_CONTAINER`. Keep provisional UI alternatives/disclosures.

Do not start blocked Phase 2 or Phases 5–6 while prerequisites remain open. No scientific source, curriculum, experiment method, hazard, rights, approval, physical-stock identity, quantity or 3D asset changed in this slice. No APK, cloud sync, real 3D environment or validated scientific runtime is claimed.