# Phase 3 — RBSE-XI-PHY-EXP-14 Cooling Curve worksheet (2026-12-11)

## Implementation scope

The next sequential Phase 3 Physics task after CI-verified EXP-13 is RBSE-XI-PHY-EXP-14, “Cooling curve of a hot body”. The React app now has a task-scoped, lazy-loaded, learner-entered worksheet.

- Captures start/end enclosure-water temperatures, each thermometer's measured least count, stopwatch least count, the actual hot-body thermometer range/scale reference, and 5–20 paired elapsed-time / hot-body-temperature observations.
- Calculates the mean enclosure temperature, signed enclosure drift, excess temperature `θ−θ₀`, and `log10(θ−θ₀)` at every observation.
- Validates finite readings, increasing elapsed time, measured time separation above stopwatch resolution, positive excess temperature and a negative fitted logarithmic slope.
- Performs ordinary least-squares fit of `log10(θ−θ₀)` against time and derives `k′ = −ln(10) × slope`. R² and enclosure drift are diagnostics, not fabricated pass thresholds. Temperature increases exceeding the entered thermometer least count are flagged and retained rather than silently removed.
- Draws the excess-temperature cooling curve and the log-linear graph with the fitted line. Raw and derived observations can be transferred to the local Observation Notebook only after all evidence/supervision checks.

## Method source and boundaries

Comparable method: official NCERT 2025–26 Class XI Physics Laboratory Manual, Experiment 14, printed pp.104–107:
https://www.ncert.nic.in/pdf/publication/sciencelaboratorymanuals/classXI/physics/kelm107.pdf

The manual describes a hot-body thermometer (T1), a second thermometer for enclosure water (T2), enclosure temperature at the beginning/end and the two plots. It describes the mean enclosure temperature as the reference temperature for excess-temperature calculations. RBSE page 117 establishes the task title only; this comparison does not approve the NCERT procedure as the RBSE method.

The existing catalogue/gap review identifies a thermometer item type but does not establish a second instrument, exact range, least count, calibration, double-walled outer vessel/insulating lid, heat source, heating geometry, actual hot-body sample, current school stock or procurement equivalence. No catalogue candidates were promoted and no unknown temperature, thermal constant, sample mass, geometry, or safe heating specification was filled in. Heater/burner handling and hot-water preparation/transfer are gated to qualified lab staff; the app is not an instruction to perform unsupervised heating.

## Verification

The React browser smoke test covers EXP-14 task navigation, eight measured rows, two plotted graphs, time-order rejection, setup-check gating, three Notebook outputs and raw observation retention. **GitHub Actions exact-head CI: SUCCESS** — [run 48712667365](https://github.com/snchat78-svg/LabVerse/actions/runs/48712667365) on code/test commit `865a7a571c3758944deef997e61231048864a0b6`. TypeScript, generated subject-data integrity, production build, bundle budget, browser smoke, dashboard-to-React parity and full 515-item stockroom coverage passed.

## Remaining gates

This is student-input calculation code, not live sensors, calibrated apparatus, a real-time physical simulation, uncertainty propagation, physical stock verification, procurement/right clearance, safety certification, qualified Physics sign-off or RBSE method equivalence. Phase 3 remains PARTIAL; Phase 1.1, Phase 2, Phase 4.1 and future real 3D/runtime gates are unchanged.
