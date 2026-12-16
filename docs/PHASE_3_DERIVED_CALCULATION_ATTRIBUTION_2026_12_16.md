# Phase 3 — App-derived calculation attribution

**Date:** 16 December 2026  
**Implementation:** [e54864d](https://github.com/snchat78-svg/LabVerse/commit/e54864d3b5202e09ae4128c3eb67369c955de7f4)  
**Exact-head React CI:** [Actions #534 — SUCCESS](https://github.com/snchat78-svg/LabVerse/actions/runs/49724216097), matching head `e54864d3b5202e09ae4128c3eb67369c955de7f4`.

## Method

The existing seven-scenario, three-fresh-context React Profiler diagnostic now times selected synchronous derived-data calculations separately using development-only `performance.now()` instrumentation. Calculation measurements are recorded independently from React Profiler `actualDuration` / `baseDuration`. The profiler run uses Vite development mode with synthetic Chromium mobile settings (360×800, DPR 2.625, 4× CPU throttle, cache disabled). These are diagnostic-only values, not production latency or Android/APK results.

Measured calculations:
- `Inventory.FilteredRows`
- `Inventory.AvailableCategories`
- `Inventory.SubjectRows`
- `Stockroom.CabinetCounts`
- `Stockroom.ReviewEntries`
- `Learning.SelectedTaskItemLinks`
- `Biology.VisualAuditItems`
- `Biology.VisualAuditCounts`
- `Learning.TaskGroups`
- `Learning.FilteredTasks`
- `Dashboard.RecentPracticalCards`

The report interval is the interaction capture window through the 250 ms post-ready settle window. Individual values are rounded to 0.1 ms; a displayed 0.0 ms can therefore represent a non-zero duration below the rounding threshold. Counts distinguish “ran” from “not observed in this scenario window”.

## Scenario results

| Scenario | App render total median | Derived calculation total median | Largest derived calculation median |
|---|---:|---:|---:|
| Physics catalogue | 174.1 ms | 17.2 ms | 15.7 ms |
| Chemistry catalogue | 187.8 ms | 17.3 ms | 15.5 ms |
| Biology catalogue | 225.7 ms | 17.2 ms | 15.6 ms |
| Physics Scientific Analysis | 265.6 ms | 0.1 ms | 0.1 ms |
| Chemistry Scientific Analysis | 308.1 ms | 0.0 ms | 0.0 ms |
| Biology Scientific Analysis | 376.2 ms | 0.7 ms | 0.5 ms |
| Selected Physics Vernier worksheet | 270.1 ms | 0.2 ms | 0.1 ms |

The largest catalogue calculation was consistently `Stockroom.CabinetCounts`:
- Physics: **16.3 ms total**, **15.7 ms max**, 4 calls in the measured capture window.
- Chemistry: **15.8 ms total**, **15.5 ms max**, 4 calls.
- Biology: **16.1 ms total**, **15.6 ms max**, 4 calls.

Other measured catalogue calculations were small in this profile: `Inventory.AvailableCategories` max was 0.1 / 0.4 / 0.7 ms (Physics/Chemistry/Biology); filtering, subject-row concatenation, review entries, task groups, filtered task list and recent practical cards were rounded to 0.0–0.5 ms. Biology audit filtering max was 0.1 ms. The measured Analysis calculation set was 0.0–0.5 ms max per operation.

## Interpretation

1. `Stockroom.CabinetCounts` is the only repeatably non-trivial synchronous derived calculation found in these measured catalogue transitions, at around 16 ms total across four development renders. It is already wrapped in `useMemo`; the four observations are not four independent production requests and React development StrictMode may invoke memo calculations more than once.
2. This calculation does **not** explain the full root React render duration: catalogue App totals are 174–226 ms and the measured derived calculation total is ~17 ms. First Analysis App totals are 266–376 ms while the measured calculation total is below 1 ms.
3. Therefore, broad data filtering or task mapping is not the dominant source established by this measurement. Do not rewrite inventory filtering, notebook, calculator formulas or category logic based on these results alone.
4. No performance budget or optimization has been introduced. The development-only timing records are removed from production behavior by the `import.meta.env.DEV` branch. Production build and bundle budget passed in #534.

## CI verification

Actions #534 exact-head run passed: TypeScript; canonical generated subject data; production build and bundle budget; Vite development profiler server; PWA/offline; synthetic mobile startup and interaction baseline; React Profiler/derived-calculation diagnostic; service-worker lifecycle; React smoke **85 groups**; static↔React parity **16 groups**; stockroom **515/515 IDs and 515/515 cabinet memberships**.

## Next exact Phase 3 task

Profile the persistent application shell with development-only nested React Profiler boundaries:
- `App.Shell`
- `App.Sidebar`
- `App.Main`
- `App.Topbar`

Run the same seven scenarios × three fresh contexts. This will separate persistent navigation/header/main layout work from the subject-view subtree. If a shell subtree dominates, inspect its specific render work; do not make speculative memoization changes before the next evidence.

## Limits and unchanged phase gates

Synthetic Chromium + Vite development instrumentation only; not a physical Android/APK result. Fixed phase state remains: Phase 1.1 IN PROGRESS; Phase 2 BLOCKED; Phase 3 PARTIAL; bounded Phase 4 navigation DONE; Phase 4.1 IN PROGRESS; Phases 5–6 NOT STARTED. The exact Biology source-original and four qualified category decisions remain open.
