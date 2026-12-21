# LabVerse — Active Handoff (2026-12-21)

Repository: https://github.com/snchat78-svg/LabVerse
Branch: main
Current code commit: [13c52db7e1ac3d744dad65b8585872222d294785](https://github.com/snchat78-svg/LabVerse/commit/13c52db7e1ac3d744dad65b8585872222d294785)

## Latest work
Only `app/tests/smoke.mjs` changed in 13c52db. Browser-smoke logs from #660 and #661 showed the test queried the Expected ranges sibling section inside the narrower `#research-dataset-quality` status container. That ID intentionally wraps only DQR status/notes. The test now queries `#research-expected-range-heading` and reads its parent section for title/no-match assertions; DQR checks remain on their original container.

## Exact-head CI
- React App CI #663 targets exact code SHA 13c52db. At last inspection TypeScript, canonical subject-data validation and Research Studio DQR/expected-range unit tests PASS; Chromium installation IN_PROGRESS; no failed steps/artifacts. The changed browser assertion is not yet verified until this run reaches smoke tests.
- React App CI #660 (code SHA efc1095) and #661 (docs SHA cd2786c) both failed only the stale expected-range smoke selector assertion; logs inspected, artifacts empty. #660 had already passed build, bundle budget, PWA v4 offline, Pages, mobile baseline, React Profiler and service-worker checks.
- React App CI #662 (prior docs SHA 24a9df3) was in progress at mobile interaction measurement; it predates 13c52db. Source-data CI #420 on the same prior docs SHA succeeded.

## Feature and evidence boundaries
Research Studio expected-range matching: exact variable name + operational definition + unit; possible matches stay unapplied; all exact one-to-many links remain; no unit conversion, source auto-selection, raw-data edit or auto-rejection. Apply only after source content/use rights/method/domain/hazard gates all pass. Production registry is intentionally empty; Phase 2 remains BLOCKED.
Draft schema v4 adds X/Y operational definitions; v3 migration preserves raw pairs and provenance and leaves definitions blank. No real 3D/runtime claim.

## Phase states
| Phase | State |
|---|---|
| Phase 1.1 — source/equipment evidence | IN PROGRESS |
| Phase 2 — scientific source/data pipeline | BLOCKED |
| Phase 3 — app engineering/offline/performance | PARTIAL |
| Phase 4 — bounded workspace navigation | DONE |
| Phase 4.1 — stockroom/equipment review | IN PROGRESS |
| Phase 5 — real 3D workbench | NOT STARTED |
| Phase 6 — advanced simulation/research | NOT STARTED |

## Next exact task
1. Inspect #663 on exact SHA 13c52db; verify the corrected separate expected-range section assertion passes in browser smoke.
2. Finish all remaining browser smoke, dashboard parity and full item-level stockroom checks; inspect failed logs/artifacts. Check #662 separately but do not count it for the current code commit.
3. After app acceptance, audit one measurable variable from an existing source-grounded practical at range-record level. Do not populate the production registry until exact applicability, source citation/locator, rights, method provenance and domain/hazard review are documented.
At every next session start inspect live main and re-read PHASE_STATE, ROADMAP, NEXT_WORK_REGISTER_2026_11_10, WORK_LOG and the canonical PRODUCT_VISION_STOCKROOM_AND_3D_WORKBENCH.
