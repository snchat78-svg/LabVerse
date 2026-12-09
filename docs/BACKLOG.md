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
- [ ] Physics instrument readings and calculations.
- [ ] Biology microscope/specimen interactions.
- [ ] Guided/free/exam modes and observation notebook.
- [ ] Offline operation and low-end Android performance.

## Later

- [ ] Teacher/classroom mode.
- [ ] Optional cloud backup and multi-device sync.
- [ ] Exportable practical journal/PDF.
- [ ] More 3D assets and validated phenomena.
- [ ] Optional AI assistance for explaining already-computed results, strictly grounded in structured evidence and never authoritative over the domain engine.
- [ ] Additional boards as separately versioned curriculum packs.
