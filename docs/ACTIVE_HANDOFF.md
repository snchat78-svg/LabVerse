# LabVerse — Active Handoff (2026-12-18)

## Current verified repository state

- Repository: [snchat78-svg/LabVerse](https://github.com/snchat78-svg/LabVerse); continue on `main` only.
- Latest code/data commit: [0193e0b](https://github.com/snchat78-svg/LabVerse/commit/0193e0bea3fdb4e0285dda4b92e317021bcb5a1a) — added the KIT-038 spirit-level audit, evidence ledger, regression test, stockroom validator guards and CI workflow step.
- Previous exact-head source-data validation: [Actions #331 — SUCCESS](https://github.com/snchat78-svg/LabVerse/actions/runs/50295749757) at `08841626c2aee24e1767ba4cf2e5d2241b6a5142`.
- New exact-head source-data validation [#332](https://github.com/snchat78-svg/LabVerse/actions/runs/50299721327) and dashboard checks [#327](https://github.com/snchat78-svg/LabVerse/actions/runs/50299721310) were queued for `0193e0bea3fdb4e0285dda4b92e317021bcb5a1a`; recheck exact SHA and conclusion before calling the new work CI-verified.
- Live React PWA: https://snchat78-svg.github.io/LabVerse/
- Preserved legacy dashboard: https://snchat78-svg.github.io/LabVerse/dashboard/

## Completed Phase 4.1 evidence units

### KIT-016 — Boyle-method boundary

See [KIT-016 report](PHASE_4_1_KIT_016_BOYLE_METHOD_BOUNDARY_2026_12_18.md). The 2018 NCERT kit-manual syringe/wooden-block method is treated as an alternate NCERT method, not equivalent to the currently traced RBSE/NCERT mercury U-tube method. It remains candidate-only and NOT_PROMOTED. Exact-head source-data run #328 passed. No task sourceItemIds or operational item link was added.

### KIT-022 — helical-spring measuring scale

See [KIT-022 report](PHASE_4_1_KIT_022_HELICAL_SPRING_SCALE_EVIDENCE_2026_12_18.md). The plane mirror strip with scale is retained as a PARTIAL_ANALOGUE supporting-scale candidate for EXP-10 only. The method requires a generic measuring scale; it does not expressly prescribe the mirror-backed assembly. It remains candidate-only and NOT_PROMOTED. The latest prior source-data CI #331 passed after the KIT-022 test was aligned to the canonical stockroom schema. No task link, physical stock assertion or asset was created.

### KIT-038 — spirit-level multi-task evidence

See [KIT-038 report](PHASE_4_1_KIT_038_SPIRIT_LEVEL_MULTI_TASK_EVIDENCE_2026_12_18.md). The five-row ledger covers the existing EXP-07, EXP-08, ACT-A02, ACT-A04 and ACT-A06 candidate relationships. The NCERT comparison methods explicitly use a spirit level for horizontal alignment; Activity 2 uses a supplementary 2025–26 NCERT procedure because the 2018 kit-manual procedure does not spell out the leveling step. RBSE pages 117–118 still provide titles only, not detailed apparatus. All five remain candidate-only and NOT_PROMOTED. No task sourceItemIds, operational link, canonical inventory edit, simulation, asset or learner UI was changed.

## Next engineering task — Phase 4.1

Proceed to the next distinct existing candidate: `NCERT-PHY-KIT-047 — Grease 10g`, currently associated with Boyle's-law syringe work. Check whether that use belongs only to the alternate 2018 NCERT syringe method or is supported by current RBSE/NCERT traceability. Preserve the candidate boundary; do not promote without authoritative RBSE method evidence, exact item/procurement verification, rights clearance, qualified Physics review and safety review. Do not repeat KIT-016, KIT-022 or KIT-038.

## Separate owner-run task — Phase 3 Android acceptance

The installed PWA and basic offline use were reported by the owner, but detailed Android acceptance remains incomplete. Use [Hindi Android checklist](ANDROID_PWA_FIELD_ACCEPTANCE_CHECKLIST_HI_2026_12_16.md) on the live root URL. Complete A2–A4 local draft save/restore, then A5–A12 offline restore, subject isolation and lifecycle checks; record actual phone/browser details and five timing samples. Do not clear site data, uninstall or use Incognito before testing because drafts are device-local. Keep Phase 3 PARTIAL until evidence is returned and reviewed.

## Fixed roadmap gates — do not change, skip or reorder

| Phase | State |
|---|---|
| Phase 1.1 — source/equipment evidence | IN PROGRESS |
| Phase 2 — scientific source/data pipeline | BLOCKED |
| Phase 3 — app engineering, offline and performance | PARTIAL |
| Bounded Phase 4 — workspace navigation | DONE |
| Phase 4.1 — stockroom/equipment review | IN PROGRESS |
| Phase 5 — real 3D workbench | NOT STARTED |
| Phase 6 — advanced simulation/research | NOT STARTED |

Keep original-source, method, rights, hazard and qualified-review gates open until evidence closes them. Learner-facing PWA/UI and any future APK remain English-only. Native APK and cloud sync are not claimed.

## Session continuity

At every new session, inspect live main HEAD, this file, `docs/ROADMAP.md`, `docs/PHASE_STATE.md`, `docs/WORK_LOG.md`, and exact-head CI. Continue KIT-047 after the KIT-038 validation has been reviewed. Do not repeat completed deployments or evidence units without new evidence. Update the handoff, phase state, roadmap, work log and Hindi status after each verified work unit.
