# Phase 3 — Development-mode CPU profile attribution

**Date:** 16 December 2026  
**Implementation:** [20f89ce](https://github.com/snchat78-svg/LabVerse/commit/20f89ceca682f136b3b22863b9516d4f3c9a7a55) added CDP CPU profile aggregation; [ce7305b](https://github.com/snchat78-svg/LabVerse/commit/ce7305b9826ba408b4053dec19e83eded52f0509) connected start/stop sampling to all seven scenarios.  
**Exact-head CI:** [Actions #539 — SUCCESS](https://github.com/snchat78-svg/LabVerse/actions/runs/49726042776), matching head `ce7305b9826ba408b4053dec19e83eded52f0509`.

## Method

The existing seven-scenario diagnostic captured Chrome DevTools Protocol CPU profiles around the interaction, using a 1,000 µs sample interval. Each scenario used three fresh Chromium contexts. The sampling interval starts at the tap/selection and stops after the same 250 ms post-ready settle window. The CPU profile aggregates sampled self-time by function name, script URL and source line.

This run uses the Vite development server with React Profiler and development JSX transform enabled. CPU sampling adds diagnostic overhead and the reported sampled duration includes browser idle/Program frames. These values are **not production latency** and must not be read as direct render durations.

## Observed common frames

The largest sampled self-time frames for the catalogue scenarios were development/runtime frames:
- `exports.jsxDEV` in `node_modules/.vite/deps/react_jsx-dev-runtime.js`: approximately **235.8 / 257.7 / 335.4 ms** (Physics/Chemistry/Biology).
- `ReactElement` in the same development JSX runtime: approximately **17.2–23.7 ms**.
- Browser `(idle)` and `(program)` frames account for substantial portions of the sampled interval and are not app functions.

A candidate app-owned frame was reported as an anonymous callback at `app/src/App.tsx:569`, approximately **17.8–17.9 ms** in the catalogue profiles, with an App function frame around **6.6–9.4 ms** at line 403. Source line 569 is in the filtered inventory predicate region. However, the separate `Inventory.FilteredRows` derived timer recorded only **0.2 / 0.2 / 0.6 ms** across the catalogue scenarios. This mismatch means the sample frame cannot yet be claimed as the cause of the long render or mapped to a proven hot operation.

The three Analysis scenarios and selected Vernier profile were dominated in the sampled top frames by `exports.jsxDEV`, `ReactElement`, `(idle)` and `(program)`; no repeatable app source function dominated their top frame list.

## Interpretation

1. This Vite development CPU profile is heavily affected by the development JSX runtime and browser idle/Program samples. It does not establish a production app bottleneck.
2. The anonymous `App.tsx:569` frame is a clue, not a verified culprit. It conflicts with the separately measured `Inventory.FilteredRows` duration and needs a production-mode sample/source mapping before any code change.
3. No optimization has been applied. No production feature, experiment method, science model, source data or performance budget changed.
4. Do not compare sampled milliseconds with React Profiler actualDuration or tap-to-ready latency. They measure different things and profiling overhead varies.

## CI verification

Actions #539 exact-head suite passed: TypeScript, canonical subject data, production build and bundle budget, PWA/offline, synthetic mobile startup and interaction, React Profiler + CDP CPU sampling diagnostic, service-worker, React smoke **85 groups**, parity **16 groups**, stockroom **515/515 IDs + 515/515 cabinet memberships**. CSS gzip remained **11,221 / 11,264 bytes**.

## Next exact Phase 3 task

Run the same seven-scenario CDP CPU sampling against the **production preview** (no Vite development JSX runtime, no React Profiler/derived timers required). Keep capture window and 1,000 µs sampling interval, but report only function/script/line self-time and explicitly label the sampling overhead. If production frames identify a stable function/chunk, map it to source before optimization. Retain the dev-mode report for comparison only, not as performance evidence.

## Limits and fixed phase gates

Synthetic Chromium profiling only; no physical Android/APK result. Phase state remains: Phase 1.1 IN PROGRESS; Phase 2 BLOCKED; Phase 3 PARTIAL; bounded Phase 4 navigation DONE; Phase 4.1 IN PROGRESS; Phases 5–6 NOT STARTED. Biology original source and qualified subject-category decisions remain open.
