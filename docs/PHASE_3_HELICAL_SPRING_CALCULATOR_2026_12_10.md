# Phase 3 — RBSE-XI-PHY-EXP-10 helical-spring worksheet (2026-12-10)

## Delivered on main

Implemented a task-scoped React worksheet for the RBSE Class XI practical **Helical spring force constant and effective mass using oscillation and a T²–m graph**.

- Three increasing measured total-suspended-mass settings, mean pointer position, complete oscillation count and three separate time observations for each load.
- Records stopwatch least count and measuring-scale least count; does not assume a school instrument's actual calibration.
- Calculates mean time, period T = mean(t₁,t₂,t₃)/n, T² and repeated-time sample standard deviation.
- Rejects incomplete/non-positive readings, repeated or non-increasing masses, mass over the teacher-approved total-load limit, non-increasing T², and repeat times that do not satisfy the entered stopwatch's minimum 1% timing target (100 × least count).
- Calculates the three pairwise spring constants K = 4π²Δm/Δ(T²), the least-squares T²-versus-mass slope and intercept, graph spring constant K = 4π²/a, R², and effective-mass estimate m₀ = b/a where the fitted y-intercept is positive.
- Shows a measured-point / least-squares graph and a table of the three pairwise K values.
- Six setup confirmations gate transfer of the graph K, effective-mass estimate, mean pairwise K and observation details to the local Physics Observation Notebook.
- Only lazy-loads when the corresponding experiment task is selected.

## Source evidence and scientific limitations

Comparable method: NCERT, *Manual of Secondary Stage Physics Laboratory Kit*, Grade XI, Experiment 9, printed pages 33–36:
https://ncert.gov.in/division/dek/pdf/Manual_Secondary_Stage_Physics_Laboratory_Kit-11%2612_EN.pdf

The manual describes a helical spring with pointer, hanger, rigid support, measuring scale, balance and 0.1 s stopwatch; three load settings; three repeated timing observations per setting; graphing T² against load mass; pairwise force-constant calculations; and extracting K from the slope and effective mass from the graph intercept. It states that a 0.1 s stopwatch needs a measured time greater than 10 seconds for a 1% timing target.

The RBSE task title is present on RBSE page 117; the comparable NCERT method is not proof of full RBSE method equivalence or approval.

**Mass-convention caveat:** the NCERT observation table labels its column “mass of the load, m” while its apparatus includes a hanger, but the table does not explicitly state whether that mass includes the hanger. The worksheet operationally defines entered m as total suspended mass including the hanger. A qualified Physics reviewer must confirm that convention before interpreting b/a as the spring's spring-only effective mass. This caveat is shown in the app and stored with notebook records; it must not be silently resolved by assumption.

Actual spring specification, spring mass, rate, maximum safe load/extension, elastic-limit behaviour, hanger convention, scale/stopwatch calibration, physical procurement/stock, NCERT rights and RBSE equivalence are not established. The learner must enter a teacher-approved load ceiling for the exact apparatus. No live sensor, physical spring response, 3D apparatus model, safety certification or uncertainty propagation is claimed.

## Verification

- React app checks [run 48476150016](https://github.com/snchat78-svg/LabVerse/actions/runs/48476150016) PASS on commit `67e855a173c957ce35b3d0f3e070fc61d368bb76`: TypeScript, canonical generated-inventory verification, production build, lazy task-path bundle budget, complete React browser smoke, static dashboard parity, and full 515-item stockroom coverage.
- The EXP-10 browser smoke exercises three load settings, three repeated timings per load, fitted graph outputs, load-limit rejection, insufficient-time rejection, all six setup confirmations and three local notebook output records. Values such as 20.000 N/m and 0.020000 kg are test-fixture outputs, not observed school-lab data.
- Source-data integrity [run 48475549805](https://github.com/snchat78-svg/LabVerse/actions/runs/48475549805) and dashboard integrity [run 48475549806](https://github.com/snchat78-svg/LabVerse/actions/runs/48475549806) PASS for the implementation commit.

## Phase status and next exact work

Phase 3 remains **PARTIAL**: EXP-10 is calculator-implemented, student-input-only and browser-CI-tested; Physics review, load/mass convention, physical procurement and 3D simulation remain open. Phase 1.1 remains IN PROGRESS; Phase 2 remains BLOCKED; Phase 4.1 remains IN PROGRESS; real 3D/scientific runtime remain NOT STARTED.

**Next exact Physics calculator task:** `RBSE-XI-PHY-EXP-11` — Boyle's law for air at constant temperature, P–V and P–1/V graphs. Before coding, use the current page-117 RBSE task row and the comparable NCERT Physics Laboratory Kit Experiment 10 (printed page 37 onward) plus its method/equipment-gap records. In the NCERT analogue, pressure change is inferred from supported added mass divided by the known syringe piston area; the listed syringe area and piston/disc masses are specified/given values, not evidence of a calibrated pressure sensor. Keep syringe area, piston/disc mass, airtightness, temperature stability, safe load and RBSE equivalence as measured/source-reviewed inputs; do not invent pressure-sensor specifications or claim a real-time physical apparatus model.

The separate Phase 1.1 evidence lane remains ZN-01 visual/detail-page inspection for SPEC-047 and SPEC-125 followed by five-ID adjudication; it is not closed by this Physics calculator work.
