# Phase 3 — Long Animation Frames attribution checkpoint

**Date:** 16 December 2026  
**Exact tested code head:** [7cd1268](https://github.com/snchat78-svg/LabVerse/commit/7cd1268305942de6bb1f186d656301dd8f13d7e2)  
**Exact-head React CI:** [Actions #523 — SUCCESS](https://github.com/snchat78-svg/LabVerse/actions/runs/49716855939)  
**Implementation:** [854dba1](https://github.com/snchat78-svg/LabVerse/commit/854dba180ad2d6fe77fa455bbb07acdedf4e6dcc)

## Method

The existing seven-scenario Playwright mobile interaction baseline was extended with feature-detected `long-animation-frame` observation. Each scenario used three fresh Chromium contexts (21 samples total), 360×800 CSS px viewport, DPR 2.625, 4× CPU throttling, Fast 3G (150 ms latency, 1.6 Mbps down / 750 Kbps up), and disabled browser cache. Observation starts at the interaction tap and continues for 500 ms after the view-ready marker.

Long Tasks API remains the fallback. Both APIs were available in all **21/21 samples**. The report captures LoAF frame `duration` and `blockingDuration`, and contributing script `sourceURL`, `sourceFunctionName`, `invoker`, `invokerType` and script duration. Resource byte figures are Resource Timing encoded-body sizes, not compressed transfer sizes.

## Scenario results

| Scenario | Tap-to-ready median | LoAF count (median) | Frame duration (median) | Blocking duration (median) | JS encoded bytes (median) |
|---|---:|---:|---:|---:|---:|
| Physics catalogue | 224.4 ms | 1 | 86.6 ms | 36.6 ms | 75,131 |
| Chemistry catalogue | 189.9 ms | 1 | 73.3 ms | 23.2 ms | 94,175 |
| Biology catalogue | 246.0 ms | 1 | 87.4 ms | 36.7 ms | 170,133 |
| Physics Analysis, no worksheet | 448.4 ms | 1 | 50.1 ms | 0 ms | 13,177 |
| Chemistry Analysis | 415.8 ms | 0 | 0 ms | 0 ms | 13,177 |
| Biology Analysis | 414.4 ms | 0 | 0 ms | 0 ms | 13,177 |
| First selected Physics worksheet (Vernier) | 376.2 ms | 0 | 0 ms | 0 ms | 13,198 |

The Physics Analysis median includes two LoAF entries over three samples (56.2 ms / 6.1 ms blocking and 50.1 ms / 0 ms); the third sample had no LoAF entry. All three Chemistry and Biology Analysis samples and all three selected-Vernier samples had no LoAF entry.

## Attribution observed

All three catalogue scenarios produced the same minified production entry URL:

`/assets/index-DHYlUZ7P.js`

The LoAF script attribution named minified function `w`, invoked by `MessagePort.onmessage` with type `event-listener`. Observed script durations were:

- Physics catalogue: 47–49 ms across its three samples (median 48 ms).
- Chemistry catalogue: 46–49 ms (median 46 ms).
- Biology catalogue: 53–59 ms (median 59 ms).

This is an evidence-backed common entry-point and invoker observation, not a source-component diagnosis. The minified function name and MessagePort invoker do not identify which React component, data mapping, or render branch consumed the time. No source map line/column is present in the LoAF script record. Do not label the function as a specific component or assume the whole frame duration is JavaScript execution.

## Interpretation and next task

1. The repeatable catalogue LoAF frames (73.3–87.4 ms median) and 23.2–36.7 ms median blocking duration justify deeper source-level React render attribution.
2. The shared 13,177-byte Observation Notebook chunk is still fetched on all three Analysis routes; Chemistry/Biology do not fetch Physics calculator chunks. This matches the previous cross-subject isolation result.
3. No performance optimization or new budget is justified by this report alone. Keep production bundle limits unchanged and preserve all existing catalogue/workspace behavior.
4. Next diagnostic: use a development-only React Profiler on the same subject catalogue and Scientific Analysis transitions, reporting per-commit `actualDuration` and `baseDuration`. Development render timings are diagnostic only and must not be compared as production latency.
5. Synthetic Chromium emulation is not a physical Android handset or APK benchmark. Device validation remains outstanding.

## Scope and boundaries

No subject catalogue, experiment method, scientific result/rule, hazard, procurement identity, asset licence, approval, physical-stock claim or production UI behavior was changed. Phase gates remain: Phase 1.1 IN PROGRESS; Phase 2 BLOCKED; Phase 3 PARTIAL; bounded Phase 4 navigation DONE; Phase 4.1 IN PROGRESS; Phases 5–6 NOT STARTED.
