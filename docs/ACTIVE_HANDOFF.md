# LabVerse — Active Handoff (2026-12-20)

## Latest repository state
- Repository: https://github.com/snchat78-svg/LabVerse
- Branch: main
- Current HEAD: 7a4f1854ce11ce986f75d96bb3874c703c731ab9
- Latest React app check: [#650](https://github.com/snchat78-svg/LabVerse/actions/runs/50584937174), exact HEAD 7a4f185. At last inspection: TypeScript, canonical subject-data validation, Research Studio data-quality unit tests, Chromium install, production build and bundle budget passed; profiler step was still running. Do not mark final app acceptance until service-worker, browser smoke, static parity and complete stockroom coverage all finish successfully.
- Previous exact run [#649](https://github.com/snchat78-svg/LabVerse/actions/runs/50584478568) on 44d5990 passed PWA/offline app shell, Pages contract, synthetic mobile baselines, service-worker lifecycle and all 88 React browser smoke groups. It failed only at the static-to-React parity assertion in app/tests/parity.mjs because the old test counted both Research Studio planning and DQR sections as one. Commit 7a4f185 scopes the planning assertion and explicitly checks that the DQR panel exists only in React, not in the static roadmap placeholder.
- Latest exact source-data CI [#414](https://github.com/snchat78-svg/LabVerse/actions/runs/50584248239) passed source/equipment integrity checks at documentation commit e79180e; later changes are app tests and bundle-budget classification, not scientific source data.
- Live PWA: https://snchat78-svg.github.io/LabVerse/ (deployment is a separate manual workflow).

## Research Studio / Data Quality Review Engine
- Schema v3 stores raw paired X–Y readings, variable names, exact units, learner-declared/imported origin and optional source/method reference. Raw text such as 3.50 is retained; source/method references remain unverified.
- DQR separates blank, incomplete and invalid/non-finite rows; detects numeric X–Y duplicates across text formats; flags repeated X with different Y as possible replicates; and uses a generic 1.5×IQR outlier prompt only with at least four complete pairs and non-zero IQR.
- Outlier flags are prompts for human review, not errors. Raw readings are never removed or corrected. No unit conversion, source-backed physical range, curve fit, result, method validation or experiment approval is inferred.
- DQR panel is lazy-loaded only in Research Studio to preserve the normal Learning Lab bundle budget. The test retains the original 120 KiB learning-path cap and applies a separate strict 4 KiB panel cap plus a separate Research Studio path cap.
- Unit tests pass and browser smoke previously passed 88 groups on the previous parity-test commit. Latest parity assertion has been fixed and exact-head re-run #650 is in progress.

## Recent code/test commits
- fb865608 — initial DQR helper, panel, tests and CI step.
- a3e18d2 — ENTRY_ISSUES status precedence.
- 7e801a0 — zero-IQR test wording.
- 0c4fe1f — lazy-loaded Research Studio panel and smoke selector correction.
- 08d8b42 — separate lazy Research Studio bundle path in budget checks, without raising the existing task-path ceiling.
- 44d5990 — scope the PWA safety text assertion to the protocol section.
- 7a4f185 — scope parity assertion to the protocol planning section and explicitly verify the separate DQR panel.

## Fixed roadmap gates — do not change without evidence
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
- Phase 3 Android PWA acceptance remains owner-run; use docs/ANDROID_PWA_FIELD_ACCEPTANCE_CHECKLIST_HI_2026_12_16.md, preserve local drafts and record actual phone/browser outcomes. Chromium CI is not physical Android acceptance.
- Phase 4.1 KIT-052 physical construction/tube-fit, qualified Physics decision and independent laboratory-safety review remain open.

## Next exact software action
1. Inspect exact-head React app CI #650. If the new parity assertion passes, confirm stockroom coverage and final job success.
2. Then add a source-backed expected-range registry only for qualified expected ranges with exact variable-definition and unit matches. No inferred physical limits, silent unit conversions, auto-rejection or curve fitting.
3. At the beginning of the next session, inspect live main HEAD, docs/PHASE_STATE.md, docs/ROADMAP.md and docs/WORK_LOG.md.
