# Phase 3 — RBSE-XI-PHY-EXP-08 inclined-plane calculator (2026-12-10)

## Scope delivered

Implemented a task-scoped, student-input-only worksheet for the Class XI Physics practical “Downward gravitational component on roller on inclined plane; force versus sin(theta)”.

- `app/src/inclinedPlane.ts` contains the pure calculation contract for angle, sine, hanging-pan tension, the roller's gravitational component parallel to the plane, their difference, and an ordinary least-squares line fit.
- `app/src/InclinedPlaneCalculator.tsx` collects roller mass M1, empty pan mass M2, local g, actual roller/plane surface description, optional mass-instrument note, and three or more observations (up to eight).
- Each observation supports either a learner-entered added pan mass M3 when the roller moves down at judged constant velocity, or the manual's optional downward/upward threshold bracket. In bracket mode the average of the two entered added masses is used; the raw pair is retained.
- The worksheet calculates W=(M2+M3)g, M1 g sin(theta), and the diagnostic difference M1 g sin(theta)-W. It plots measured W against sin(theta), shows a fitted line, and overlays the theoretical reference M1 g sin(theta).
- Five observed setup confirmations gate notebook transfer. Three fitted-graph outputs plus raw readings, setup notes and source caveat transfer to the local Observation Notebook.
- The task-specific view is lazy-loaded only for `RBSE-XI-PHY-EXP-08`; styles are responsive for mobile. Browser smoke coverage checks normal and threshold readings, invalid angle rejection, graph points, save gating, and notebook transfer.

## Scientific/source boundary

Comparable source: NCERT, *Laboratory Manual Physics, Class XI*, academic session 2025–26, Experiment 8, printed pp.74–76: https://www.ncert.nic.in/pdf/publication/sciencelaboratorymanuals/classXI/physics/kelm104.pdf

The manual defines W=(M2+M3)g and the W-versus-sin(theta) graph. For steady downward motion it distinguishes the measured string tension W from the gravitational component M1 g sin(theta), with rolling resistance in the force balance. It also describes an optional bracketing method using the average of downward- and upward-verge tensions. These distinctions are retained in the UI: measured tension and the gravity component are separate values, and their difference is not labelled a calibrated rolling-friction measurement.

The RBSE practical wording is the canonical task identity; the NCERT manual is a comparable method only, not proof of RBSE procedural equivalence. Candidate IDs NCERT-PHY-KIT-010/011/012/024/090 remain NOT_PROMOTED. No inventory link, procurement fact, live-use permission, safety clearance, asset right or expert approval was inferred. Roller slip, pulley drag, string alignment, surface uniformity, angle/mass measurement uncertainty and judging constant velocity remain limitations.

This is a calculator and observation worksheet only: it does not sense real apparatus, create a 3D physical setup, or claim a calibrated scientific simulation.

## Verification

The initial CI attempts exposed two TypeScript defects and were used to correct the transfer-source type and the notebook save-gate declaration order. The final commit is being checked by GitHub Actions. Do not mark this work-unit CI-verified until the React app workflow for the exact final `main` SHA succeeds, including typecheck, generated-data check, production build, bundle budget, browser smoke, parity and stockroom coverage.

## Next

After exact-head CI passes, continue in canonical Physics experiment order with `RBSE-XI-PHY-EXP-09` (Young's modulus using Searle's apparatus). First inspect its current gap/method evidence; do not infer dimensions, extension comparator, supplied wire or procedure from generic catalogue candidates.
