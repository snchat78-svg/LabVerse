# Phase 3 — Persistent App shell attribution

**Date:** 16 December 2026  
**Implementation:** [26f7918](https://github.com/snchat78-svg/LabVerse/commit/26f791862aa3b711f7eec85eac40f4c9f458144f)  
**Exact-head React app CI:** [Actions #536 — SUCCESS](https://github.com/snchat78-svg/LabVerse/actions/runs/49725052992), matching head `26f791862aa3b711f7eec85eac40f4c9f458144f`.

## Method

Development-only nested React Profiler boundaries were added for:
- `App.Shell`
- `App.Sidebar`
- `App.Main`
- `App.Topbar`

They were measured with the existing seven-scenario diagnostic: Physics/Chemistry/Biology catalogues; first Scientific Analysis in all three subjects; and the selected Physics Vernier worksheet. Each scenario used three fresh Chromium sessions, 360×800 CSS px, DPR 2.625, 4× CPU throttle and disabled cache. These are Vite development-mode diagnostic render durations, not production latency or APK results.

## Median actualDuration results

All values are milliseconds. Parent and child Profiler values overlap; do not sum nested profiles.

| Scenario | LabVerseApp | App.Shell | App.Sidebar | App.Main | App.Topbar | Subject.View |
|---|---:|---:|---:|---:|---:|---:|
| Physics catalogue | 223.4 | 49.4 | 1.3 | 47.3 | 0.5 | 45.8 |
| Chemistry catalogue | 241.9 | 53.6 | 1.7 | 51.2 | 0.7 | 49.9 |
| Biology catalogue | 300.6 | 63.5 | 1.5 | 61.5 | 0.9 | 59.2 |
| Physics Scientific Analysis | 329.3 | 54.4 | 0.1 | 53.6 | 0.5 | 53.0 |
| Chemistry Scientific Analysis | 408.1 | 35.7 | 0.7 | 35.0 | 0.1 | 34.9 |
| Biology Scientific Analysis | 488.3 | 41.4 | 0.7 | 41.1 | 0.0 | 40.2 |
| Selected Physics Vernier worksheet | 344.6 | 54.3 | 0.0 | 54.0 | 0.1 | 53.4 |

Additional measured panels:
- Catalogue InventoryPanel: Physics/Chemistry/Biology **31.2 / 40.5 / 45.4 ms**.
- Analysis Workspace: Physics/Chemistry/Biology **43.8 / 25.1 / 26.9 ms**.
- Observation Notebook: **34.0 / 23.4 / 26.2 ms**.
- Selected Vernier worksheet subtree: **29.2 ms**.

## Interpretation

1. Sidebar and Topbar are consistently tiny in this profile (about 0–2 ms each); do not optimize navigation/header based on this evidence.
2. Main closely tracks Subject.View, indicating the subject content is the bulk of Main in these scenarios.
3. The App.Shell median is about 35.7–63.5 ms, still far below the LabVerseApp root profile of 223–488 ms. The persistent shell is not the explanation for the larger root duration.
4. Previous derived-calculation profiling found catalogue computations total about **17.2–17.3 ms** (dominated by memoized Stockroom.CabinetCounts at about 16 ms); Analysis derived work was **0.0–0.7 ms**. That also does not explain the full root duration.
5. Thus no targeted UI shell or calculation optimization is justified. The remaining unexplained root render work needs source-function attribution rather than more broad component wrappers.

## CI verification

Actions #536 exact-head suite passed: TypeScript; canonical data; production build and bundle budget; PWA/offline; synthetic startup and interaction baseline; App shell React Profiler diagnostic; service-worker; React smoke **85 groups**; static↔React parity **16 groups**; stockroom **515/515 IDs + 515/515 memberships**. CSS gzip remained **11,221 / 11,264 bytes**.

## Next exact Phase 3 task

Add diagnostic-only Chrome DevTools Protocol CPU sampling around the same seven interaction scenarios (three fresh samples each). For each capture, report sampled self-time grouped by function name, script URL and source line, plus the top sampled frames. Keep CPU sampling results distinct from render/latency measurements because sampling itself adds diagnostic overhead. Use those call stacks to locate any repeatedly expensive App-owned source function before changing code. Do not add arbitrary performance budgets.

## Limits and unchanged phase gates

Synthetic Chromium + Vite development instrumentation only; no physical Android/APK result. Fixed phase state remains: Phase 1.1 IN PROGRESS; Phase 2 BLOCKED; Phase 3 PARTIAL; bounded Phase 4 navigation DONE; Phase 4.1 IN PROGRESS; Phases 5–6 NOT STARTED. Exact Biology source-original and qualified category decisions remain open.
