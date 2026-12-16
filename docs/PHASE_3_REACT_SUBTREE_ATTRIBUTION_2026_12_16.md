# Phase 3 — Nested React subtree attribution

**Date:** 16 December 2026  
**Nested instrumentation:** [217f571](https://github.com/snchat78-svg/LabVerse/commit/217f571eea9d0ae49339451dd8a7d149e965d925)  
**Exact-head React app CI:** [Actions #527 — SUCCESS](https://github.com/snchat78-svg/LabVerse/actions/runs/49722578374), matching head `217f571eea9d0ae49339451dd8a7d149e965d925`.

## Method

Development-only nested React Profiler boundaries measure named subtrees in addition to the top-level `LabVerseApp` profiler. Each scenario uses three fresh Playwright/Chromium contexts with a 360×800 viewport, DPR 2.625, 4× CPU throttling and browser cache disabled. The Vite development build is used only for diagnostic attribution; these values are not production latency or bundle-size measurements.

Profiled boundaries:
- `Catalogue.InventoryRows` — source inventory result rows.
- `Catalogue.PracticalRows` — practical/task rows.
- `Analysis.Workspace` — Scientific Analysis panel.
- `Analysis.ObservationNotebook` — shared raw-observation notebook.
- `Analysis.SelectedWorksheet` — selected Physics worksheet branch.

The test covers three catalogues, three first Scientific Analysis views and the selected Physics Vernier worksheet (seven scenarios total). Every required boundary produced at least one Profiler commit in all three samples for its scenario. Exact per-sample metrics are retained in the Actions job log under `LABVERSE_REACT_RENDER_ATTRIBUTION`.

## Median actual render duration by boundary

All values are milliseconds. The App column is the top-level `LabVerseApp` profile. Nested values are from named subtrees and overlap with their parents; **do not add parent and child values together**.

| Scenario | LabVerseApp | Inventory rows | Practical rows | Analysis workspace | Observation Notebook | Selected worksheet |
|---|---:|---:|---:|---:|---:|---:|
| Physics catalogue | 171.8 | 16.4 | 11.3 | — | — | — |
| Chemistry catalogue | 192.0 | 30.2 | 10.9 | — | — | — |
| Biology catalogue | 232.3 | 32.5 | 7.0 | — | — | — |
| Physics Scientific Analysis | 259.1 | 6.0 | — | 45.6 | 35.5 | 0.0 (no worksheet) |
| Chemistry Scientific Analysis | 316.9 | 16.5 | — | 23.1 | 21.5 | 0.0 (not applicable) |
| Biology Scientific Analysis | 368.0 | 11.7 | — | 23.5 | 22.2 | 0.0 (not applicable) |
| Selected Physics Vernier worksheet | 266.0 | 5.7 | — | 40.0 | 12.1 | 24.5 |

`LabVerseApp` medians are the top-level Profiler's `actualDurationTotalMs`. Named subtree values are each Profiler boundary's `actualDurationTotalMs`. `Analysis.Workspace` includes its nested Notebook and worksheet boundaries, so the rows overlap.

## Interpretation

- Catalogue row rendering alone is not the dominant measured cost in these samples: inventory rows are **16.4–32.5 ms**, practical rows **7.0–11.3 ms**, while the top-level App profile is **171.8–232.3 ms**.
- The first Scientific Analysis screen's named Workspace is **23.1–45.6 ms** and Notebook **21.5–35.5 ms**, while the top-level App profile is **259.1–368.0 ms**.
- The selected Vernier subtree is **24.5 ms** median across its two commits. It is not a justification to rewrite calculator logic.
- Most of the root-level duration remains outside the currently instrumented row/panel boundaries. The next evidence target is the complete subject view and inventory/practical panel chrome, then any expensive synchronous derived-data computations in the App render. Do not assume the unexplained remainder belongs to a single component.
- No optimization or new performance budget has been applied. The diagnostic did not change product data, UI structure, experiment methods, scientific rules, hazards or approval gates.

## CI verification

Actions #527 exact-head suite passed: TypeScript; canonical generated subject data; Chromium; production build and bundle budget; PWA/offline; synthetic mobile startup and catalogue/Analysis interactions; nested React Profiler diagnostic; service-worker lifecycle; React smoke; static↔React parity; and item-level stockroom coverage. The run finished SUCCESS on the exact nested-instrumentation commit.

## Nested attribution result and next Phase 3 task

Nested boundaries `Catalogue.InventoryRows`, `Catalogue.PracticalRows`, `Analysis.Workspace`, `Analysis.ObservationNotebook` and `Analysis.SelectedWorksheet` passed exact-head [Actions #527 — SUCCESS](https://github.com/snchat78-svg/LabVerse/actions/runs/49722578374); measurements are reported above.

Panel-level boundaries `Subject.View`, `Catalogue.InventoryPanel` and `Catalogue.PracticalPanel` have now been added in [d9ca3e0](https://github.com/snchat78-svg/LabVerse/commit/d9ca3e06c86dd7daa7034b8d771ea02066557c24). Exact-head [Actions #532](https://github.com/snchat78-svg/LabVerse/actions/runs/49723364029) is queued. Once it validates, inspect root vs full-panel measurements. If the remainder remains large, measure App-owned synchronous derived-data calculations before choosing any optimization. Do not tune any row, panel or formula without repeatable evidence.

## Limitations and phase gates

Synthetic Chromium + Vite development instrumentation only; no physical Android/APK result is claimed. Fixed phase state remains: Phase 1.1 IN PROGRESS; Phase 2 BLOCKED; Phase 3 PARTIAL; bounded Phase 4 navigation DONE; Phase 4.1 IN PROGRESS; Phases 5–6 NOT STARTED. The original Biology kit-source gate and four qualified category decisions remain open.
