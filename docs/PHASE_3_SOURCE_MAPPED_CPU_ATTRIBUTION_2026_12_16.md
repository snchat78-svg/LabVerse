# Phase 3 — Source-mapped production CPU attribution

**Date:** 16 December 2026  
**Diagnostic code head:** [024f8b9](https://github.com/snchat78-svg/LabVerse/commit/024f8b997b342c01cacefe68912d04027e10aa0c)  
**Exact-head app workflow:** [Actions #559 — SUCCESS](https://github.com/snchat78-svg/LabVerse/actions/runs/49736049585), matching head `024f8b997b342c01cacefe68912d04027e10aa0c`.

## Question

The previous React Profiler and derived-calculation reports showed that measured panels and synchronous calculations did not explain the complete App render duration. This diagnostic asks whether a repeatable App-owned JavaScript function is responsible before any further runtime optimization is selected.

## Method and limitations

- Seven routes: Physics, Chemistry and Biology catalogues; first Scientific Analysis view in each subject; and the selected Physics Vernier worksheet.
- Three fresh Chromium mobile-emulated contexts per route: 360×800 CSS px, DPR 2.625, 4× CPU throttle, cache disabled.
- A production-preview CDP CPU profile was sampled at a 1 ms interval. A separate diagnostic build exposed source maps so sampled script frames could be mapped back to source locations.
- A second Vite-development capture retained React Profiler and derived-calculation records. These development-only durations are reported separately from production-preview tap-to-view-ready measurements.
- CPU sampling itself adds overhead. Sampled self-time is stack evidence, not the same quantity as tap-to-view-ready time, React actualDuration, or real Android performance. The profile includes idle/program samples; those must not be mistaken for application JavaScript work.
- Synthetic Chromium only; no physical Android device or APK was measured.

## Production-preview route results

Medians across three fresh contexts:

| Scenario | Tap-to-view-ready | Sampled CPU profile duration |
|---|---:|---:|
| Physics catalogue | 302.2 ms | 556.50 ms |
| Chemistry catalogue | 284.0 ms | 538.13 ms |
| Biology catalogue | 277.1 ms | 532.56 ms |
| Physics Scientific Analysis | 549.5 ms | 803.16 ms |
| Chemistry Scientific Analysis | 507.1 ms | 761.09 ms |
| Biology Scientific Analysis | 568.7 ms | 822.16 ms |
| Selected Physics Vernier worksheet | 500.8 ms | 755.80 ms |

Tap-to-view-ready is the interaction benchmark stopwatch. Sampled CPU duration is a separate diagnostic profile window and must not be compared as if it were page latency.

## Source attribution

- Source maps were enabled for the production-preview diagnostic; **21 sampled frames** were mapped to original source locations across the diagnostic result.
- Physics catalogue's largest App-owned mapped frame in its top sample was `App` at `app/src/App.tsx:457`, median self-time **5.10 ms**.
- Biology catalogue showed `App` at the same source line with median self-time **2.85 ms**.
- Chemistry catalogue's largest mapped JavaScript frame was React DOM `completeWork` at **7.38 ms**; the top sample was not an App-owned calculation.
- The three Scientific Analysis routes and selected Vernier route did not expose a repeatedly dominant App-owned source function in their top sampled frames. Their leading samples were predominantly browser/native query/DOM work, React DOM commit/render functions, and idle/program time.
- No single App-owned function recurs as a large source-mapped hotspot across the seven routes. Small one-off frames are not enough evidence to justify a production code rewrite.

## Development React Profiler cross-check

Development-only root actualDuration totals (median across three contexts) were **439 / 478 / 577 ms** for Physics/Chemistry/Biology catalogue, **547.2 / 585.2 / 631.0 ms** for first Physics/Chemistry/Biology Analysis, and **531.4 ms** for selected Vernier. These values are instrumented development renders, not production latency.

App.Shell totals were **56.7 / 61.4 / 71.7 ms** for the catalogues, **58.7 / 52.4 / 48.4 ms** for Analysis, and **52.0 ms** for Vernier. Sidebar totals remained approximately **0.4–2.2 ms** and Topbar **0.0–0.7 ms** in these captures. Main closely tracked Subject.View. The earlier conclusion remains: do not target Sidebar/Topbar or memoize unrelated panels without new evidence. Parent and nested Profiler durations overlap and must not be added.

Measured derived-calculation totals in this run were **1.7–3.5 ms** on catalogue transitions and **0.0–0.5 ms** on Analysis/Vernier transitions; none indicated a new expensive synchronous data calculation.

## Startup/module timing confirmation in Actions #559

The corrected direct-mark diagnostic produced five cold-start samples:

- App.tsx module-body evaluation: **16.2, 17.3, 17.0, 17.3, 16.6 ms** (median **17.0 ms**).
- Cabinet display-order initialization: **16.0, 16.8, 16.8, 16.3, 16.4 ms** (median **16.4 ms**).
- Median cold-start UI-ready: **1,269 ms**; FCP/LCP: **1,060 ms**.
- Offline browser navigation/reopen UI-ready: **316 ms**, FCP/LCP **108 ms**, HTTP 200; 36 cache entries / 31 JS entries. This is not a native Android background-process resume.

The earlier invalid User Timing numeric-options output from Actions #555 remains rejected; only #559's explicit start/end-mark deltas are accepted.

## Decision

**No production optimization is selected from this diagnostic.** The measured App-owned CPU frames are small and not repeatably dominant. The App shell, already-measured derived calculations, and browser/React DOM work do not establish a concrete App function to rewrite. Keep existing bundle limits, scientific boundaries and current UI.

## Next permitted Phase 3 work

Strengthen the offline learner workflow by testing a real Observation Notebook record written while offline and recovered after an offline reload, plus the connection banner's online/offline transitions. This validates local-first learning continuity without changing science models, source authority, inventory identity or data sync.

Implementation test commits:
- [8c16cc5](https://github.com/snchat78-svg/LabVerse/commit/8c16cc566e69d64d385625adacbc6f9cea4f1e44) adds offline notebook save/recovery and connection-state assertions.
- [b5d8afd](https://github.com/snchat78-svg/LabVerse/commit/b5d8afd0eded00d0572da919085bdfea002cda0f) makes the restored-record assertion robust.

At report creation, exact-head React app Actions **#563** for `b5d8afd0eded00d0572da919085bdfea002cda0f` is in progress; do not mark the new offline assertions verified until its result is SUCCESS.

## Unchanged roadmap gates

Phase 1.1 **IN PROGRESS**; Phase 2 **BLOCKED**; Phase 3 **PARTIAL**; bounded Phase 4 navigation **DONE**; Phase 4.1 **IN PROGRESS**; Phases 5–6 **NOT STARTED**. Exact Biology source-original recovery and qualified Physics/Biology decisions for `ALIGNMENT`, `LIQUID_TRANSFER`, `DATA_RECORDING` and `SAMPLE_CONTAINER` remain open. Do not enter blocked Phase 2, Phase 5 or Phase 6. No new scientific source approval, method, hazard, procurement, physical-stock or 3D-asset status is claimed.
