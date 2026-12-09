## 2026-12-09 — Physics measurement: Vernier caliper calculation tool — implemented; exact-head CI pending

[Implementation report](docs/PHASE_3_VERNIER_CALIPER_CALCULATOR_2026_12_09.md) · Component: `app/src/VernierCaliperCalculator.tsx` · Calculation contract: `app/src/vernierCaliper.ts` · Browser checks: `app/tests/smoke.mjs`.

- Added a student-facing Vernier caliper calculator in Physics Scientific Analysis, tied to the Class XI Vernier practical context (`RBSE-XI-PHY-EXP-01`).
- Learner enters the actual main-scale division, number of Vernier divisions, zero direction/zero-check coincidence, and each M.S.R./coincidence pair.
- Calculates least count, Vernier contribution, observed reading, signed zero error, corrected readings and the mean after at least three valid readings. mm↔cm conversion preserves the physical values.
- Rejects invalid scale/coincidence inputs. It does not assume a universal supplied caliper configuration.
- Source method: official NCERT Class XI Physics Laboratory Manual, Experiment 1, printed pages 24–27. The manual's 1 mm / 10-division example is only the editable demonstration default. Actual instrument range, calibration and uncertainty remain unknown in the kit schedule.
- Candidate apparatus IDs and RBSE task method/model readiness remain unchanged. This is a calculation tool, not a calibrated result, approved procedure, or running physical simulation.
- Exact-head React CI verification pending; do not mark this slice complete until the final Actions run passes all required checks.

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
