# Phase 3 — React render attribution baseline

**Date:** 16 December 2026  
**Implementation:** [f95e52b](https://github.com/snchat78-svg/LabVerse/commit/f95e52b057e9e0984cca334431fbf61a823d0ece), capture-window correction [a7613bb](https://github.com/snchat78-svg/LabVerse/commit/a7613bbb41734d68cffb50710d418cadd1a71af1), syntax correction [689d93b](https://github.com/snchat78-svg/LabVerse/commit/689d93b028eeb24ae6edf3cc526b3783ee1a7d12).  
**Exact-head validation:** [React app Actions #526 — SUCCESS](https://github.com/snchat78-svg/LabVerse/actions/runs/49718137274), matching head `689d93b028eeb24ae6edf3cc526b3783ee1a7d12`.

## Method

A development-only React `Profiler` wrapped the top-level LabVerse `App`. The diagnostic measured Physics/Chemistry/Biology catalogue navigation and first Scientific Analysis navigation, three fresh Chromium contexts per scenario. Synthetic mobile configuration: 360×800 CSS px, DPR 2.625, 4× CPU throttling, cache disabled. The Vite development build enables the React Profiler; production measurements and bundle size are not represented by these numbers.

React Profiler `actualDuration` is render work observed for the profiled subtree during a commit; `baseDuration` is the estimated cost to render the subtree without memoization optimisations. The total below sums App-level commit `actualDuration` values within the interaction window. It is not tap-to-ready latency and should not be compared directly to production timings.

## Results

| Scenario | App commits (median) | App actual-duration total (median) | Longest App commit (median) | App base-duration max (median) |
|---|---:|---:|---:|---:|
| Physics catalogue | 4 | 209.7 ms | 195.8 ms | 165.3 ms |
| Chemistry catalogue | 4 | 221.8 ms | 208.2 ms | 173.4 ms |
| Biology catalogue | 4 | 273.7 ms | 259.7 ms | 218.6 ms |
| Physics Scientific Analysis | 2 | 327.1 ms | 290.8 ms | 299.0 ms |
| Chemistry Scientific Analysis | 2 | 394.2 ms | 375.8 ms | 373.1 ms |
| Biology Scientific Analysis | 2 | 474.2 ms | 452.6 ms | 456.6 ms |

Every scenario produced the expected App-level commits in all three samples. The catalogue's highest single App render commit occurred around 293–381 ms after the capture began; Analysis commits occurred later in their transitions. Exact per-sample timings and commit offsets are retained in the Actions job log as `LABVERSE_REACT_RENDER_ATTRIBUTION`.

## Interpretation

- Repeated high App-level render costs are present in all three catalogues and all three Analysis workspaces. Biology has the largest median in both cases.
- The top-level Profiler cannot distinguish Inventory rows, practical task rows, Analysis panel, Observation Notebook or selected Physics worksheet contributions. It therefore does **not** justify choosing one component for optimisation.
- The prior LoAF run identified the same common minified entry callback during catalogue navigation. This React baseline confirms substantial React render work occurs in the same interaction path, but does not map that callback to a specific source component.
- No product behavior, science rule, source data, CSS, performance budget or production bundle changed in this step.

## Next exact task

Add development-only nested Profiler boundaries for:
- `Catalogue.InventoryRows`
- `Catalogue.PracticalRows`
- `Analysis.Workspace`
- `Analysis.ObservationNotebook`
- `Analysis.SelectedWorksheet`

Extend the three-sample diagnostic to report per-boundary commit count, `actualDuration` total/max and `baseDuration` max. Add a selected Physics Vernier worksheet scenario so the worksheet boundary is measured when it actually mounts. Validate exact-head CI and retain existing production/bundle and scientific no-results boundaries. Only make an optimisation after a named subtree is repeatedly evidenced as expensive.

## Limits and unchanged phase gates

All values are synthetic Chromium development diagnostics, not physical Android/APK measurements. Fixed phase state remains: Phase 1.1 IN PROGRESS; Phase 2 BLOCKED; Phase 3 PARTIAL; bounded Phase 4 navigation DONE; Phase 4.1 IN PROGRESS; Phases 5–6 NOT STARTED. Do not use this profiling task to bypass the exact Biology source-original gate or pending qualified category decisions.
