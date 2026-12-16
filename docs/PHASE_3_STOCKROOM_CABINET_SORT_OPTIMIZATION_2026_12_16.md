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

## Post-optimization verification

- [Actions #548](https://github.com/snchat78-svg/LabVerse/actions/runs/49732798563) is running against the optimization commit. Do not call the optimization verified until its full CI and post-change profiler/mobile results are available.
- Compare the post-change cabinet-count parent duration, catalogue LoAF, tap-to-ready medians, mobile startup/offline checks, browser smoke, parity, and 515/515 stockroom coverage against the reference above.
- Keep the optimization only if the stage assertions and complete CI pass and the measurements do not show a material regression. Revisit or revert if the runtime profile does not improve.

## Fixed roadmap boundaries

Phase 1.1 remains **IN PROGRESS**; Phase 2 **BLOCKED**; Phase 3 **PARTIAL**; bounded Phase 4 navigation **DONE**; Phase 4.1 **IN PROGRESS**; Phases 5–6 **NOT STARTED**. Continue Phase 3 only. Do not bypass the exact Biology source-original gate or the qualified Physics/Biology category-decision gates for Phase 4.1.
