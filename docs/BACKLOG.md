## 2026-12-09 — Physics instrument result transfer to Observation Notebook — implemented; exact-head CI verified

Implementation report: docs/PHASE_3_INSTRUMENT_RESULT_TRANSFER_2026_12_09.md. Shared transfer contract: app/src/instrumentTransfer.ts. Notebook persistence: app/src/ObservationNotebook.tsx.

- Added an explicit Save corrected result to Observation Notebook action to the Vernier caliper and Screw Gauge calculators.
- Calculator transfers retain result value/unit, instrument setup, least count or pitch, signed zero-check settings and all entered scale-reading pairs in the saved record notes.
- Transfers are linked to the registered practicals RBSE-XI-PHY-EXP-01 and RBSE-XI-PHY-EXP-02. The app selects the matching practical automatically.
- Screw Gauge irregular-lamina mode saves both the corrected mean thickness and the derived volume as separate linked notebook records, retaining graph-paper area.
- Kept the existing notebook schema version 1. Transfers validate all records and capacity before writing; they are persisted as one local-storage update before the UI reports success. Duplicate pending actions are guarded.
- Updated notebook wording to distinguish manually entered observations from explicitly transferred calculation outputs. The local-only / no-cloud-sync boundary is preserved.
- Exact-head app/test commit 65416b7e9bf0460b48527a25542de34f3ee23a17: GitHub Actions run #178 (https://github.com/snchat78-svg/LabVerse/actions/runs/48272077671) SUCCESS. TypeScript, generated-data verification, production build, bundle budget, React browser smoke (61 groups), static↔React parity (16 groups) and complete item-level stockroom coverage (515 unique IDs) all passed.

---

## 2026-12-09 — Physics measurement: Screw Gauge calculator — implemented; exact-head CI verified

Implementation report: docs/PHASE_3_SCREW_GAUGE_CALCULATOR_2026_12_09.md. Component: app/src/ScrewGaugeCalculator.tsx. Calculation contract: app/src/screwGauge.ts. Browser checks: app/tests/smoke.mjs.

- Added a student-facing Screw Gauge calculator for the Class XI practical RBSE-XI-PHY-EXP-02, with dedicated wire-diameter, sheet-thickness and irregular-lamina-volume modes.
- Pitch is derived from the measured distance moved over complete rotations; least count is derived from pitch and the actual circular-scale division count entered by the learner.
- Reads linear scale and circular divisions, computes circular contribution, observed reading, signed zero error and corrected reading; rejects invalid/off-scale observations and incomplete entries.
- Wire mode takes paired d₁/d₂ readings at 90° for at least four positions. Sheet and lamina modes require five valid thickness readings. Lamina volume additionally requires a separately measured graph-paper area.
- Negative screw-gauge zero error uses wrapped circular divisions; mm↔cm and squared-area conversion preserve physical values.
- The editable 10 mm / 10-turn / 100-division values are a worked demonstration only. No universal instrument spec, calibration, uncertainty, backlash correction, procurement or physical-use permission is inferred.
- Official method basis: NCERT Class XI Physics Laboratory Manual, Experiment 2, printed pages 33–41. Candidate apparatus IDs and RBSE task method/model readiness remain unchanged.
- Exact-head app/test commit d33cf612ead877a8ad7cfd5bb6eb80e6415a69d7: GitHub Actions run #176 (https://github.com/snchat78-svg/LabVerse/actions/runs/48260350433) SUCCESS. TypeScript, generated-data verification, production build, bundle budget, React browser smoke (59 groups), static↔React parity (16 groups) and complete stockroom coverage (515 unique IDs plus 515 cabinet memberships) all passed.

---

## 2026-12-09 — Physics measurement: Vernier caliper calculation tool — implemented; exact-head CI verified

[Implementation and verification report](docs/PHASE_3_VERNIER_CALIPER_CALCULATOR_2026_12_09.md) · Component: `app/src/VernierCaliperCalculator.tsx` · Calculation contract: `app/src/vernierCaliper.ts` · Browser checks: `app/tests/smoke.mjs`.

- Added a student-facing Vernier caliper calculator in Physics Scientific Analysis, tied to the Class XI Vernier practical context (`RBSE-XI-PHY-EXP-01`).
- Learner enters the actual main-scale division, number of Vernier divisions, zero direction/zero-check coincidence, and each M.S.R./coincidence pair.
- Calculates least count, Vernier contribution, observed reading, signed zero error, corrected readings and the mean after at least three valid readings. mm↔cm conversion preserves the physical values.
- States its direct-Vernier assumption explicitly (`n V.S.D. = (n − 1) M.S.D.`); the 1 mm / 10-division setting is an editable NCERT worked example, not a universal instrument specification.
- Rejects invalid scale/coincidence inputs. No unknown supplied range, calibration, tolerance or uncertainty budget is inferred.
- The corrected mean is shown before the raw Observation Notebook, making it easy for a student to transfer the checked result and conditions.
- Candidate apparatus IDs and RBSE task method/model readiness remain unchanged. This is a calculation tool, not a calibrated result, approved procedure, or running physical simulation.
- Exact-head app/test commit `5555c7f7343b2c576e6359ed5e81206674c71ccc`: GitHub Actions [#175](https://github.com/snchat78-svg/LabVerse/actions/runs/48258601068) **SUCCESS**. Typecheck, source-data parity, production build, bundle budget, React smoke (**52 groups**), static↔React parity (**16 groups**) and stockroom coverage (**515/515 IDs + 515/515 cabinet memberships**) all passed.

---




# Backlog and Future Enhancements

## Required before first useful release

- [ ] Full RBSE Class 11/12 Physics practical coverage.
- [ ] Full RBSE Class 11/12 Chemistry practical coverage.
- [ ] Full RBSE Class 11/12 Biology practical coverage.
- [ ] Real 3D assets for required apparatus/material categories.
- [ ] One end-to-end scientifically verified practical per subject for pilot.
- [ ] Chemistry visual reaction outcomes from reviewed rules.
- [ ] Physics instrument readings and calculations (partial: Class XI EXP-01 through EXP-04 calculation tools are implemented; remaining practicals, apparatus review and validated scientific models remain open).
- [ ] Biology microscope/specimen interactions.
- [ ] Guided/free/exam modes and observation notebook.
- [ ] Offline operation and low-end Android performance (PWA app-shell/offline navigation and worker-update lifecycle verified; Notebook offline save/recovery verified by exact-head #563; Workbench offline draft/source+instance ID recovery verified by exact-head #565; Research Studio draft recovery pending exact-head #566; physical Android/WebView and native background-resume validation remain open; field procedure: docs/ANDROID_PWA_FIELD_ACCEPTANCE_CHECKLIST_2026_12_16.md).

## Later

- [ ] Teacher/classroom mode.
- [ ] Optional cloud backup and multi-device sync.
- [ ] Exportable practical journal/PDF.
- [ ] More 3D assets and validated phenomena.
- [ ] Optional AI assistance for explaining already-computed results, strictly grounded in structured evidence and never authoritative over the domain engine.
- [ ] Additional boards as separately versioned curriculum packs.

## Physics instrument calculation backlog

- [x] Class XI Vernier caliper calculation tool; exact-head app CI verified on 9 December 2026.
- [x] Class XI Screw Gauge calculation tool covering wire diameter, sheet thickness and irregular-lamina volume; exact-head app CI verified by Actions run #176.
- [x] Class XI Spherometer student-input calculation tool with paired surface/plane readings, mean sagitta, radius relation and Observation Notebook transfer; exact-head app CI verified by Actions run #180. Expert approval, procurement/calibration and physical simulation remain open.
- [x] Class XI Beam Balance two-object mass calculator with gram/milligram entries, three-or-more repeats per object, equal-arm setup confirmations and combined notebook transfer; exact-head app CI verified by Actions run #184. Apparatus review, capacity/sensitivity and physical simulation remain open.
- [x] Class XI Parallelogram Law calculator for EXP-05 with analytical resultant, graphical OC × scale comparison, repeated distinct P/Q load pairs, COC′ note and Observation Notebook transfer; exact-head app CI verified by Actions run #186 (64 browser groups, 16 parity groups, 515 IDs + 515 cabinet memberships). Candidate apparatus links remain unpromoted; this is not a physical simulation.
- [x] Class XI Simple Pendulum EXP-06 student-input calculator: L=l+r+e, three timing repeats, at least six distinct lengths, L–T/L–T² graph points and fit, seconds-pendulum length at T²=4 s², fit-derived g/R² and three-record Notebook transfer; exact-head React CI run #193 verified (65 browser groups, 16 parity groups, 515 IDs + 515 cabinet memberships). Six apparatus candidates remain unpromoted; this is not a physical pendulum simulation.
- [x] Add a deliberate action to transfer corrected instrument outputs plus instrument settings and zero-error assumptions into saved Observation Notebook records (exact-head CI verification tracked in the dated roadmap entry).
