# LabVerse — Active Handoff (2026-12-18)

## Current verified repository state

- Repository: snchat78-svg/LabVerse; continue on main only.
- Last inspected main HEAD before this documentation refresh: [2381e9d](https://github.com/snchat78-svg/LabVerse/commit/2381e9d5c122f44eb9c29476b070d16e6a82ac03).
- Latest exact-head scientific source-data validation: [Actions #328 — SUCCESS](https://github.com/snchat78-svg/LabVerse/actions/runs/50294681825), head 2381e9d5c122f44eb9c29476b070d16e6a82ac03; all 89 job steps passed.
- Focused implementation and regression-test commit: [a48f427](https://github.com/snchat78-svg/LabVerse/commit/a48f427ca39267b531be195fb5dc2b0e6da41ec7); it corrects the canonical Physics crosswalk validator and preserves the KIT-016 alternate-method boundary.
- The immediately preceding source-data attempt #327 exposed a stockroom snapshot wording mismatch; it was normalized in 2381e9d, then #328 passed. Do not treat #326/#327 failures as successful validations.
- Latest React app exact-head CI remains [Actions #586 — SUCCESS](https://github.com/snchat78-svg/LabVerse/actions/runs/50222768324) at bdee51126d12f142cfb2c97da91c655cc24e9f0d. No app source was changed in the KIT-016 work.
- GitHub Pages deployment is complete: [manual deploy run #2 — SUCCESS](https://github.com/snchat78-svg/LabVerse/actions/runs/50060459581), deployed source commit 1b34a2c1faf9250d847d4f6c40c3c9466e292873.
- Live React PWA: https://snchat78-svg.github.io/LabVerse/
- Preserved legacy dashboard: https://snchat78-svg.github.io/LabVerse/dashboard/

## Completed Phase 4.1 work — KIT-016

See [KIT-016 method-boundary report](PHASE_4_1_KIT_016_BOYLE_METHOD_BOUNDARY_2026_12_18.md).

- The 2018 NCERT kit-manual Experiment 10 uses a syringe/wooden-block Boyle's-law method; current LabVerse EXP-11 traceability uses the different 2025–26 NCERT Experiment 11 mercury U-tube method. The reviewed RBSE source page gives a task title, not its detailed apparatus list.
- Replaced DIRECT_ANALOGUE with ALTERNATE_NCERT_KIT_METHOD_ONLY_NOT_RBSE_METHOD_EQUIVALENT; the item remains candidate-only and NOT_PROMOTED.
- Added a row-level evidence ledger, report, three Node regression tests, guards in both unlinked-inventory validators, and a KIT-016 exception in the canonical Physics crosswalk validator.
- Exact-head source-data CI #328 passed at 2381e9d. No task sourceItemIds, operational link, canonical inventory record, 3D asset or simulation was created.
- Physical stock and procurement are not verified; NCERT manual reuse rights are not granted; qualified Physics and safety reviews remain pending.

## Next engineering task — Phase 4.1

Inspect NCERT-PHY-KIT-022 — Plane mirror strips with scale against its proposed RBSE-XI-PHY-EXP-10 relationship. Check source method, item-specific role and whether it is an exact method component or only a candidate/ancillary item. Add an evidence ledger and regression checks only after checking existing source records. Do not promote it to an operational task link without adequate RBSE evidence, procurement, rights and qualified review. Do not repeat KIT-016.

## Separate user-run task — Phase 3 Android acceptance

The installed PWA is reported working offline, but detailed handset acceptance is still incomplete. Use [Hindi Android checklist](ANDROID_PWA_FIELD_ACCEPTANCE_CHECKLIST_HI_2026_12_16.md) on the live root URL. Record A2–A4 online local saves, A5–A12 offline restore/isolation/lifecycle steps, phone/browser metadata and five timing samples. Do not clear site data, uninstall or use Incognito before testing because drafts are device-local. Keep Phase 3 PARTIAL until evidence is returned.

## Fixed roadmap gates — do not change or skip

| Phase | State |
|---|---|
| Phase 1.1 — source/equipment evidence | IN PROGRESS |
| Phase 2 — scientific source/data pipeline | BLOCKED |
| Phase 3 — app engineering, offline and performance | PARTIAL |
| Bounded Phase 4 — workspace navigation | DONE |
| Phase 4.1 — stockroom/equipment review | IN PROGRESS |
| Phase 5 — real 3D workbench | NOT STARTED |
| Phase 6 — advanced simulation/research | NOT STARTED |

Keep the open original-source, method, rights, hazard and qualified-review gates. Do not start Phase 2 or skip to Phases 5–6. Learner-facing app/PWA UI and any future APK remain English-only. Native APK and cloud sync are not claimed.

## Session continuity rules

At each new session, re-check the live main HEAD, this file, docs/ROADMAP.md, docs/PHASE_STATE.md, docs/WORK_LOG.md, and exact-head CI. Continue the next unfinished task; do not repeat completed deployment, KIT-016, or Android synthetic tests without new evidence. Update the handoff, phase state, roadmap, work log and Hindi status after each verified work unit.
