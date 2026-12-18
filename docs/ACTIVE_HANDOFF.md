# LabVerse — Active Handoff (2026-12-18)

## Current repository state

- Repository: [snchat78-svg/LabVerse](https://github.com/snchat78-svg/LabVerse); continue on `main` only.
- Latest code/data HEAD at this handoff: [7f737f5](https://github.com/snchat78-svg/LabVerse/commit/7f737f5d58f8e615067b04b3e48d54edb8dfcab5).
- Exact-head source-data CI [#336 — SUCCESS, 91/91 steps](https://github.com/snchat78-svg/LabVerse/actions/runs/50301095960). Includes Physics source crosswalk, unlinked inventory reconciliation, stockroom reconciliation and KIT-016/022/038 regression tests.
- Dashboard checks [#329 — SUCCESS](https://github.com/snchat78-svg/LabVerse/actions/runs/50300954450) at code/data commit `29e8472`; the subsequent `7f737f5` change only adjusts a KIT-047 regression assertion to accept its detailed NOT_VERIFIED explanation.
- Latest KIT-038 source-data validation [#334 — SUCCESS](https://github.com/snchat78-svg/LabVerse/actions/runs/50300010690) at `ba86a98`.
- Live React PWA: https://snchat78-svg.github.io/LabVerse/
- Preserved legacy dashboard: https://snchat78-svg.github.io/LabVerse/dashboard/

## Completed Phase 4.1 evidence units

### KIT-016 — Boyle-method boundary

See [KIT-016 report](PHASE_4_1_KIT_016_BOYLE_METHOD_BOUNDARY_2026_12_18.md). The 2018 NCERT kit-manual syringe/wooden-block method is alternate method context, not equivalent to the current EXP-11 2025–26 mercury U-tube traceability method. Candidate-only and NOT_PROMOTED. No task sourceItemIds or operational link.

### KIT-022 — helical-spring measuring scale

See [KIT-022 report](PHASE_4_1_KIT_022_HELICAL_SPRING_SCALE_EVIDENCE_2026_12_18.md). The plane mirror strip with scale remains a PARTIAL_ANALOGUE supporting-scale candidate for EXP-10 only. The method requires a measuring scale but does not expressly prescribe the mirror-backed assembly. Candidate-only and NOT_PROMOTED.

### KIT-038 — spirit-level multi-task evidence

See [KIT-038 report](PHASE_4_1_KIT_038_SPIRIT_LEVEL_MULTI_TASK_EVIDENCE_2026_12_18.md). Five existing candidates cover EXP-07, EXP-08, ACT-A02, ACT-A04 and ACT-A06. NCERT procedures support leveling roles, but RBSE source pages 117–118 in the reviewed register provide task titles only. All five remain candidate-only and NOT_PROMOTED. No task sourceItemIds, operational link, canonical stock claim, simulation, model or learner UI was added. Exact-head source-data CI #334 passed after preserving the existing task-specific decision distinctions.

### KIT-047 — Grease 10g / Boyle-method boundary

See [KIT-047 report](PHASE_4_1_KIT_047_BOYLE_GREASE_METHOD_BOUNDARY_2026_12_18.md). The 2018 NCERT kit-manual Experiment 10 expressly greases the piston in its syringe/added-weight Boyle's-law method. Current EXP-11 traceability follows the 2025–26 NCERT Class XI Experiment 11 mercury U-tube method; RBSE source page 117 gives only the task title. KIT-047 was corrected from DIRECT_ANALOGUE to `ALTERNATE_NCERT_KIT_METHOD_ONLY_NOT_RBSE_METHOD_EQUIVALENT`. It remains candidate-only and NOT_PROMOTED. No item/task link or sourceItemIds change was made.

The KIT-047 audit added a one-row evidence ledger, report, Physics source-crosswalk assertions, both unlinked-inventory/stockroom validator guards, aligned reconciliation snapshots and an extension to the Boyle-method regression tests. Initial run #335 exposed one overly strict test expectation for a detailed NOT_VERIFIED reason; that test was corrected without changing the evidence boundary. Exact-head source-data CI #336 then passed all 91 steps.

## Next engineering task — Phase 4.1

Proceed to `NCERT-PHY-KIT-052 — Pinch clip`, the next distinct candidate for RBSE-XI-PHY-EXP-16 (speed of sound using a resonance tube).

Preliminary source read:
- The 2018 NCERT kit item schedule describes a metallic spring-operated pinch clip with a circular finger ring and two gripping ends; its stated purpose is to stop water in a resonance-tube assembly.
- The 2018 kit-manual Experiment 14 and the 2025–26 NCERT Class XI Physics Experiment 16 both use the term “pinch cock” for controlling/stopping water through the rubber tube and fixing the water level.
- Functional role is consistent, but exact mechanical identity/variant between the named “pinch clip” and “pinch cock” is not yet established. Keep the existing candidate-only / NOT_PROMOTED state; inspect the source item depiction and method context further before any classification change. Never infer direct physical equivalence from the shared water-stopping function alone.

## Separate owner-run task — Phase 3 Android acceptance

Installed PWA and basic offline use were reported by the owner, but detailed Android acceptance remains incomplete. Use [Hindi Android checklist](ANDROID_PWA_FIELD_ACCEPTANCE_CHECKLIST_HI_2026_12_16.md) on the live root URL. Complete A2–A4 local draft save/restore, then A5–A12 offline restore, subject isolation and lifecycle checks; record actual phone/browser details and five timing samples. Do not clear site data, uninstall or use Incognito before testing because drafts are device-local. Keep Phase 3 PARTIAL until evidence is returned and reviewed.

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

At every new session, inspect live main HEAD, this file, `docs/ROADMAP.md`, `docs/PHASE_STATE.md`, `docs/WORK_LOG.md`, and exact-head CI. Continue with KIT-052 after confirming current main SHA. Do not repeat KIT-016/022/038/047 or completed deployments without new evidence. Update handoff, phase state, roadmap, work log and Hindi status after each verified work unit.
