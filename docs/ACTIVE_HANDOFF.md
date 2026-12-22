# LabVerse — Active Handoff

Repository: https://github.com/snchat78-svg/LabVerse  
Branch: main  
Latest verified main: 0b8833eb9e900eddaefd03393fe083a77c378f2e. Read the live main ref before starting any new work.

## 2026-12-22 — ZM-04 exact-head verification and regression reconciliation

- Latest main evidence/reconciliation commit: `0b8833eb9e900eddaefd03393fe083a77c378f2e`.
- ZM-04 comparator work was introduced in [f31ed958](https://github.com/snchat78-svg/LabVerse/commit/f31ed95860fec32f4625f3f0d0a31b53630f3091); follow-up commits corrected the unlinked inventory set and reduced redundant task metadata: [fe0869e](https://github.com/snchat78-svg/LabVerse/commit/fe0869e300841cc03fc3f4dacea6d5c8bbd786de), [bbf222b](https://github.com/snchat78-svg/LabVerse/commit/bbf222b9773a2051c3e9a496faae31c913a1746b), [0b8833e](https://github.com/snchat78-svg/LabVerse/commit/0b8833eb9e900eddaefd03393fe083a77c378f2e).
- Source-data integrity [#447](https://github.com/snchat78-svg/LabVerse/actions/runs/50986174278): **SUCCESS on exact main SHA**. ZM-04 documentary candidate validator passed 141 checks; aggregate practical-register crosswalk passed (392 task-specific candidate references); stockroom metadata passed (515 records, 1,293 task-reference occurrences, 289 unique linked IDs, zero dangling references); unlinked reconciliation passed 44/44 (SPEC-051 now linked to ZM-04; 39 other rows remain unresolved in reviewed scope).
- Dashboard integrity [#355](https://github.com/snchat78-svg/LabVerse/actions/runs/50986174190): **SUCCESS on exact main SHA**.
- Dashboard browser smoke [#138](https://github.com/snchat78-svg/LabVerse/actions/runs/50985810863): **SUCCESS** on `fe0869e`; subsequent commits changed only validation scripts and the separate unlinked reconciliation CSV. The canonical dashboard inventory/data payload is unchanged after `fe0869e`.
- React App checks [#683](https://github.com/snchat78-svg/LabVerse/actions/runs/50985810802): **SUCCESS (31/31)** on `fe0869e`. TypeScript, production build, 120 KiB bundle budget, synthetic mobile cold-start/offline-resume, catalogue interactions, React Profiler, service-worker lifecycle, Playwright browser smoke, static dashboard parity and full stockroom coverage passed.
- The bundle budget had been 128 gzip bytes over on `f31ed958`; redundant ZM-04 explanatory fields were removed from the canonical dashboard task object (method evidence remains in the report/CSV). The four real support-only item links remain. Rebuild on `fe0869e` passed the unchanged 120 KiB budget; the budget itself was not raised.
- Current unlinked inventory reconciliation CSV now excludes SPEC-051 because it has a ZM-04 support-only task link. Both independent reconciliation validators and the metadata coverage audit now agree on 44 unlinked inventory items and 26 unlinked Biology items.

## 2026-12-22 — ZM-04 CI closeout

- Source-data integrity [#447](https://github.com/snchat78-svg/LabVerse/actions/runs/50986174278): **SUCCESS** on implementation main `0b8833eb9e900eddaefd03393fe083a77c378f2e`.
- Dashboard integrity [#355](https://github.com/snchat78-svg/LabVerse/actions/runs/50986174190): **SUCCESS** on the same exact implementation main.
- Dashboard browser smoke [#138](https://github.com/snchat78-svg/LabVerse/actions/runs/50985810863): **SUCCESS** on `fe0869e`; subsequent changes were validator/reconciliation/documentation-only; dashboard inventory payload stayed the same.
- React App checks [#683](https://github.com/snchat78-svg/LabVerse/actions/runs/50985810802): **SUCCESS (31/31)** on `fe0869e`. TypeScript, production build, 120 KiB worst-case path bundle budget, synthetic mobile cold-start/offline-resume, catalogue interactions, React Profiler diagnostics, service-worker lifecycle, Playwright app browser smoke, static dashboard parity and full item-level stockroom coverage passed.
- ZM-04 still has 14 support-only candidates, six open evidence gates and no RBSE method approval, physical stock, learner fixative handling, culture, live-observation claim, micrograph rights, asset or scientific/safety sign-off. No phase advances.
- Always inspect the live main ref before resuming.

## Latest completed work — ZM-04 comparator and biosafety boundary

- Report: [PHASE_4_1_BIOLOGY_ZM04_NCERT_METHOD_AND_BIOSAFETY_BOUNDARY_2026_12_22.md](PHASE_4_1_BIOLOGY_ZM04_NCERT_METHOD_AND_BIOSAFETY_BOUNDARY_2026_12_22.md).
- Machine-readable evidence: data/catalogues/rbse_xii_biology_zm04_water_observation_method_comparator_2026_12_22.csv.
- Compared two separate NCERT methods: Class XII Biology Manual Exercise 21 (about 1 L / one-litre cylinder) and the 2018 Secondary Stage Biology Kit Manual Exercise 56 (about 200 mL / 250 mL beaker). Both name FAA fixation before settling and slide observation. The observed material is fixed/preserved, not live/motile; a live-observation exercise needs a separate authorized method.
- RBSE uploaded register remains title-only and official-byte identity NOT_VERIFIED. Neither NCERT method is RBSE approval.
- Added four existing support-only items: SPEC-003 beaker; SPEC-008 measuring cylinder (max 100 mL; not a 1 L equivalent); SPEC-051 blotting paper; SPEC-063 watch glass. Original ten IDs preserved; total 14 support-only references. Six item details checked; eight queued.
- No FAA/formalin item exists in current reagent list; glacial acetic acid is separate and not a substitute. No culturing, unknown-sample handling, learner FAA handling, live-motility claim, micrograph asset or physical stock is approved.
- Totals expected: 515 records; 1,293 task references; 289 unique linked IDs; 392 Biology candidate references; zero dangling references. The work remains documentary; no model/3D runtime implemented.

## Next exact task — ZM-05

**RBSE-XII-BIO-ZM-05 — Turbidity of water samples**, practical-register row ordinal 24.

Read the existing ZM-05 candidate ledger, gap register and source report before making changes. Preserve its six IDs: SPEC-003, SPEC-008, SPEC-057, SPEC-063, SPEC-068 and SPEC-078. The catalogue does not establish a turbidimeter/nephelometer or certified standards. Do not treat a beaker or measuring cylinder as a turbidity instrument or invent a measurement method/standard.

## Other open blockers

- Physics ACT-B01 molten-wax cooling curve remains EXTERNAL_EVIDENCE_REQUIRED; IMPLEMENTATION_BLOCKED pending official RBSE source identity/detail, method/equipment, rights, qualified Physics and safety evidence. Do not reuse EXP-14 or invent readings.
- Physics KIT-052 remains PARTIAL_ANALOGUE, NOT_PROMOTED and zero task links; physical sample, tube fit, behaviour comparison, expert and safety evidence remain open.
- Biology ZN-01 exact microscope-kit original source remains blocked pending an authorised route. Preserve its existing relationships and do not retry failed aliases or substitute related manuals/reports.
- Do not repeat ZM-03 or ZM-04 evidence comparisons unless materially new sources arrive.

## Fixed phase states

| Phase | State |
|---|---|
| Phase 1.1 — source/equipment evidence | IN PROGRESS |
| Phase 2 — scientific source/data pipeline | BLOCKED |
| Phase 3 — app/offline/performance | PARTIAL |
| Phase 4 — bounded workspace navigation | DONE |
| Phase 4.1 — stockroom/equipment review | IN PROGRESS |
| Phase 5 — real 3D workbench | NOT STARTED |
| Phase 6 — advanced simulation/research | NOT STARTED |

## New-session resume protocol

1. Inspect live main SHA and exact-head Actions runs.
2. Read this file, PHASE_STATE.md, ROADMAP.md, NEXT_WORK_REGISTER_2026_11_10.md, WORK_LOG.md and PRODUCT_VISION_STOCKROOM_AND_3D_WORKBENCH.md.
3. Resume at ZM-05; inspect its existing candidate ledger, source and gap register before changes.
4. Preserve candidate-only status until source/method fit, identity, rights, physical stock, expert and safety gates are supported.
5. Update roadmap, phase state, work log, next-work register and this handoff after each real work unit.

Passing code/CI does not establish physical stock, scientific approval, calibration, safety clearance or reuse permission.
