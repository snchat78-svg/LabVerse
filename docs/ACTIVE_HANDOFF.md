# LabVerse — Active Handoff (2026-12-20)

## Current repository state
- Repository: https://github.com/snchat78-svg/LabVerse; continue on main.
- Current code commit: https://github.com/snchat78-svg/LabVerse/commit/0c4fe1fd529a0305709b5907d5bfd583b932c610.
- Research Studio schema v3 stores raw paired X–Y readings, variable names, exact units, user-declared origin and unverified source/method reference.
- Data Quality Review Engine is implemented as a separate pure module and lazy-loaded panel, with dedicated unit tests and browser smoke coverage.
- Exact-head React App CI #646: https://github.com/snchat78-svg/LabVerse/actions/runs/50584102839 targets the current code commit. At this handoff, TypeScript, canonical subject-data verification and Research Data Quality unit tests have passed; Chromium installation is still running. Bundle budget, PWA/offline, browser smoke, parity and item-level stockroom coverage have not yet been accepted on this exact HEAD.
- Previous app CI failures and corrections are recorded in docs/PHASE_STATE.md; do not treat any earlier failing run as final acceptance.
- Live PWA: https://snchat78-svg.github.io/LabVerse/ (Pages deployment remains a separate manual workflow).

## Data quality behaviour
- Blank, half-filled and invalid/non-finite rows are counted separately.
- Exact numeric X–Y pairs are flagged even when formatted differently, such as 1.0 and 1.
- Repeated X values with different Y values are shown as possible repeated trials, not duplicate records.
- A generic 1.5×IQR prompt runs on each axis only with at least four complete pairs and a non-zero IQR. An outlier prompt is not a diagnosis or proof of error.
- Raw values are not deleted or altered. No unit conversion or physical/domain-allowable range is inferred. No result, curve fit, method validation or experiment approval is produced.

## Fixed roadmap gates
| Phase | State |
|---|---|
| Phase 1.1 — source/equipment evidence | IN PROGRESS |
| Phase 2 — scientific source/data pipeline | BLOCKED |
| Phase 3 — app engineering, offline and performance | PARTIAL |
| Bounded Phase 4 — workspace navigation | DONE |
| Phase 4.1 — stockroom/equipment review | IN PROGRESS |
| Phase 5 — real 3D workbench | NOT STARTED |
| Phase 6 — advanced simulation/research | NOT STARTED |

## Separate owner-run tasks
- Phase 3 Android PWA acceptance remains incomplete. Use docs/ANDROID_PWA_FIELD_ACCEPTANCE_CHECKLIST_HI_2026_12_16.md; preserve local drafts and record actual phone/browser results.
- Phase 4.1 KIT-052 physical construction/tube-fit, qualified Physics decision and independent laboratory-safety review remain open.

## Next exact software task
After exact-head app CI passes, build a source-backed expected-range registry only for qualified ranges with exact variable/unit matches. Do not invent physical limits, convert units silently or auto-reject learner data. Inspect live main, docs/PHASE_STATE.md, docs/ROADMAP.md and docs/WORK_LOG.md at the start of the next session.
