# Phase 3 — Stockroom cabinet sort attribution and optimization

**Date:** 16 December 2026

## Verified pre-optimization evidence

- Exact-head full CI: [Actions #547 — SUCCESS](https://github.com/snchat78-svg/LabVerse/actions/runs/49731906700), testing commit [9f279ce](https://github.com/snchat78-svg/LabVerse/commit/9f279ce7c4d52708f1c4b72ea3791986cf4e3f57).
- The workflow completed all 27 job steps: TypeScript, canonical subject data, production build and bundle budget, production CPU profile, source-mapped CPU profile, PWA/offline, startup and seven-scenario mobile interaction baseline, React Profiler attribution, service-worker lifecycle, browser smoke, static-dashboard parity, and complete stockroom coverage.
- Source-map summary correctly reported **29 mapped frames** after fixing the aggregation of source-map counts in the CPU profile summary.
- Long Tasks and Long Animation Frames were both supported in **21/21** synthetic mobile samples.

### Cabinet-count stage measurements

Development-only React Profiler timings; three fresh samples per scenario. Stage medians are milliseconds.

| Catalogue | CabinetCounts parent total | Aggregation total / max | Runtime sort total / max | Projection total / max |
|---|---:|---:|---:|---:|
| Physics | 15.2 | 0.5 / 0.5 | **15.2 / 15.1** | 0.0 / 0.0 |
| Chemistry | 15.8 | 0.2 / 0.1 | **15.5 / 15.5** | 0.1 / 0.1 |
| Biology | 16.1 | 1.4 / 0.7 | **14.6 / 14.6** | 0.1 / 0.1 |

The measured runtime sort accounts for nearly all of the non-trivial cabinet-count calculation in all three catalogues. Aggregation and projection are comparatively small. The parent measurement and nested stage measurements overlap; they must not be added together. The parent count includes early empty-state calculations, while the two nested stage invocations occur once populated subject data is available.

### Synthetic mobile reference

Profile: 360×800 CSS px, DPR 2.625, 4× CPU throttling, Fast 3G emulation, cache disabled, three fresh browser contexts per scenario. This is synthetic Chromium evidence, not a physical Android-device/APK measurement.

| Scenario | Median tap-to-ready | Median LoAF duration | LoAF blocking duration |
|---|---:|---:|---:|
| Physics catalogue | 206.2 ms | 74.4 ms | 24.5 ms |
| Chemistry catalogue | 199.5 ms | 58.4 ms | 8.4 ms |
| Biology catalogue | 189.2 ms | 65.8 ms | 15.8 ms |
| Physics Analysis, no worksheet | 413.3 ms | 0 | 0 |
| Chemistry Analysis | 390.3 ms | 0 | 0 |
| Biology Analysis | 387.4 ms | 0 | 0 |
| Selected Physics Vernier worksheet | 368.2 ms | 0 | 0 |

The catalogue LoAF attribution repeatedly pointed to the app's bundled event-listener path. This is supporting context, not proof that cabinet sorting alone explains each delayed frame.

## Optimization committed

Commit [9d77087](https://github.com/snchat78-svg/LabVerse/commit/9d77087db1756aaf29708d2140e9e295c7e99d3c) precomputes each subject's sorted cabinet-label order once at module load using the same `localeCompare` ordering and the same `Other / Needs review` fallback. Subject activation now aggregates counts and filters/maps them in the precomputed order; it no longer sorts the populated cabinet entries.

The visible shelf order and data shape are intended to remain unchanged. No inventory record, taxonomy mapping, experiment method, safety state, subject dashboard layout, or scientific result was changed. The development diagnostic now asserts that Aggregation and Projection run and that the runtime Sort stage stays absent.

## Post-optimization verification — VERIFIED

- Exact-head code commit: [9d77087](https://github.com/snchat78-svg/LabVerse/commit/9d77087db1756aaf29708d2140e9e295c7e99d3c).
- Full exact-head CI: [Actions #548 — SUCCESS](https://github.com/snchat78-svg/LabVerse/actions/runs/49732798563), all **27/27** steps passed: TypeScript, canonical generated subject data, production build and bundle budget, production CPU/source-map profiling, PWA/offline shell, startup and seven-scenario mobile interaction, React Profiler, service-worker lifecycle, browser smoke, static-dashboard parity, and full stockroom coverage.
- Post-change development Profiler results (three fresh samples per scenario):

| Catalogue | CabinetCounts parent total | Aggregation total / max | Runtime sort | Projection total / max |
|---|---:|---:|---:|---:|
| Physics | 1.2 ms | 0.7 / 0.7 ms | **absent** | 0.3 / 0.3 ms |
| Chemistry | 0.7 ms | 0.2 / 0.1 ms | **absent** | 0.6 / 0.6 ms |
| Biology | 1.0 ms | 0.9 / 0.6 ms | **absent** | 0.1 / 0.1 ms |

  Parent CabinetCounts reduced from **15.2–16.1 ms** to **0.7–1.2 ms**. The dev test also asserts Aggregation and Projection run and that a runtime Sort diagnostic entry is absent.
- Production source-map CPU sampling mapped **25 frames**. Before optimization, the same catalogue profiles repeatedly attributed about **14.6–15.2 ms** to an anonymous app function at `App.tsx:604` (the previous combined sort/project path). After optimization that frame is no longer a top frame; the leading app-owned catalogue frame is the App component entry at `App.tsx:443`, about **2.9–4.7 ms** in these samples. Browser idle/program and React DOM frames were excluded from app-owned bottleneck claims.
- Post-change synthetic mobile measurements (same 360×800, DPR 2.625, 4× CPU, Fast 3G, cache-disabled methodology; 3 fresh contexts per interaction scenario):

| Scenario | Pre tap-to-ready | Post tap-to-ready | Pre LoAF duration | Post LoAF duration | Post LoAF blocking |
|---|---:|---:|---:|---:|---:|
| Physics catalogue | 206.2 ms | 189.8 ms | 74.4 ms | 66.4 ms | 10.9 ms |
| Chemistry catalogue | 199.5 ms | 182.6 ms | 58.4 ms | 62.4 ms | 0 ms |
| Biology catalogue | 189.2 ms | 211.0 ms | 65.8 ms | 59.1 ms | 9.1 ms |
| Physics Analysis | 413.3 ms | 409.0 ms | 0 | 0 | 0 |
| Chemistry Analysis | 390.3 ms | 416.0 ms | 0 | 0 | 0 |
| Biology Analysis | 387.4 ms | 410.5 ms | 0 | 0 | 0 |
| Selected Physics Vernier worksheet | 368.2 ms | 362.1 ms | 0 | 0 | 0 |

  Long Tasks and Long Animation Frames were supported in **21/21** post-change samples. No Long Task entries were recorded in those post-change interaction samples. Catalogue tap-to-ready is mixed (Physics/Chemistry improved; Biology was 21.8 ms slower); do not describe every interaction as faster. LoAF blocking duration fell in all three catalogue medians, while Chemistry's total LoAF duration increased slightly.
- Synthetic cold-start comparison (three fresh contexts in #547 and #548): median app UI-ready **1,203 → 1,250 ms** (+47 ms); FCP/LCP **1,000 → 1,044 ms** (+44 ms). Offline browser navigation/reopen **293 → 301 ms** (+8 ms; not a native Android background-process resume). Encoded JS bytes differed by only 37 bytes and CSS bytes were unchanged. These are observations from separate hosted CI runs, not proof the module-level precomputation caused the timing shift.
- Decision: **keep the measured cabinet-sort optimization**. It removes the repeatedly expensive 14–15 ms sort from every catalogue activation, reduces the measured cabinet-count calculation by about 92–96%, and passes the complete regression suite. Continue watching cold-start medians rather than claiming a global speed-up.
- Five-sample follow-up: [Actions #549 — SUCCESS](https://github.com/snchat78-svg/LabVerse/actions/runs/49733778527). Cold UI-ready samples **1412 / 1375 / 1392 / 1347 / 1376 ms** (median **1376 ms**); FCP/LCP samples **1192 / 1160 / 1180 / 1132 / 1164 ms** (median **1164 ms**); offline browser reopen **363 ms** UI-ready. The five samples are consistently slower than the three-sample #547/#548 runs, but separate hosted CI runs do not establish code causation. The #548/#549 encoded JS/CSS bytes match (**92,003 / 11,347**).
- The initial module timing implementation passed [Actions #555 — SUCCESS](https://github.com/snchat78-svg/LabVerse/actions/runs/49735299951), all 27/27 steps, but its numeric-options measurements returned nearly identical App-module and cabinet values (~18 ms); those values are rejected as invalid.
- Corrected timing implementation: [1d8e161](https://github.com/snchat78-svg/LabVerse/commit/1d8e161c6eebe57ca8abd67b5c010958ea8afa83) uses explicit named marks and [024f8b9](https://github.com/snchat78-svg/LabVerse/commit/024f8b997b342c01cacefe68912d04027e10aa0c) measures direct mark timestamp deltas with an assertion that cabinet initialization is a subset of App.tsx module-body evaluation. Exact-head [Actions #559](https://github.com/snchat78-svg/LabVerse/actions/runs/49736049585) is still in progress; no valid corrected timing result is claimed yet.

## Fixed roadmap boundaries

Phase 1.1 remains **IN PROGRESS**; Phase 2 **BLOCKED**; Phase 3 **PARTIAL**; bounded Phase 4 navigation **DONE**; Phase 4.1 **IN PROGRESS**; Phases 5–6 **NOT STARTED**. Continue Phase 3 only. Do not bypass the exact Biology source-original gate or the qualified Physics/Biology category-decision gates for Phase 4.1.
