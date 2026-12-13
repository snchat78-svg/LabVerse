# Phase 3 — RBSE-XI-PHY-EXP-13 Stokes viscosity worksheet (2026-12-10)

## Implementation on main

Added the task-scoped **Liquid Viscosity — Terminal Velocity of Spheres** worksheet.

- Learners enter the actual liquid identity, liquid density and reference at the measured mean temperature; sphere material/grade, density and source; diameter measurement method/least count; stopwatch least count; start/end liquid temperatures and local gravitational acceleration. The model rejects a diameter instrument resolution equal to or larger than any measured sphere and timing observations that do not exceed the stopwatch resolution.
- Captures the actual tube bore/usable length, release-to-A offset and separately measured A–B and B–C band distances. The values are not pre-filled from the NCERT example apparatus.
- Uses three distinct measured sphere diameters made from the same documented ball material.
- For each sphere size, records three repeated A–B and A–C drop timings. The paired chronology is validated (tAC must exceed tAB for each drop), then tBC = mean(tAC) − mean(tAB) is calculated. A–B and B–C speeds are calculated independently using their own measured band distances; the displayed terminal-speed estimate is their mean.
- Displays the A–B/B–C velocity difference for every sphere. No automatic tolerance is invented: the learner must confirm that terminal motion was checked and band positions/timing were repeated as needed.
- Converts each measured diameter to radius in metres and r². The three points are plotted as terminal velocity v against r².
- Calculates the origin-constrained graph slope s = sum(r²v)/sum(r⁴), then the Stokes estimate eta = 2(sigma−rho)g/(9s). The free-intercept least-squares fit and R² are retained as diagnostics; the Reynolds number Re = 2rho r v/eta is displayed as a regime diagnostic, not an auto-approval threshold.
- Seven setup confirmations gate a three-record local Observation Notebook transfer (viscosity, graph slope and R²), including teacher confirmation that the liquid is suitable for the Newtonian-fluid/Stokes-law model. All raw A–B/A–C drop times, mean interval readings, measured sphere diameters, density sources, temperature, geometry, least counts and limitations are retained in the Notebook note.
- The component is lazy-loaded only for RBSE-XI-PHY-EXP-13 in Physics. The local Notebook has a dedicated “Stokes’ Viscosity — Terminal Velocity” source label.

## Source method and boundaries

Comparable method: official NCERT 2025–26 Class XI Physics Laboratory Manual, Experiment 13, printed pages 99–102:
https://ncert.nic.in/pdf/publication/sciencelaboratorymanuals/classXI/physics/kelm106.pdf

Its method describes Stokes' law for a falling sphere, the buoyancy-corrected viscosity relation, a wide-bore vertical liquid column with three timing bands A/B/C, A–B and A–C elapsed times, terminal-motion checking from successive intervals, repeated drops and a v versus r² graph. The RBSE 2026–27 page 117 row establishes the practical title only. This NCERT procedure is comparable source evidence, not proof of RBSE method equivalence or approval.

The existing gap review lists candidate IDs NCERT-PHY-KIT-018 (steel balls), 030 (funnel), 008 (measuring cylinder), 009 (stopwatch), 029 (plastic beaker) and 031 (thermometer). It separately flags NCERT-PHY-KIT-033 as a shared apparatus reference in the kit preface. These are catalogue/method candidates only: no item is promoted, and no current school stock, procurement specification, exact bore/length, calibration, density grade or liquid identity is established.

## Scientific limits and review gates

- The worksheet does not apply a numeric wall-correction model. Actual tube bore and the no-wall-contact/wide-bore condition remain teacher-verified inputs; the code only checks that the tube bore is greater than the largest ball and reports the bore/ball diameter ratio.
- Terminal-speed differences, free-intercept fit, R² and Reynolds numbers are diagnostics. No universal acceptance cut-off is fabricated.
- The density sources must match the entered liquid temperature and documented sphere grade; the app cannot authenticate those sources.
- No uncertainty propagation, physical sensor acquisition, 3D fluid simulation, apparatus stock verification, procurement approval, safety certification, NCERT content-reuse permission or RBSE equivalence is claimed. Reynolds number and the interval-speed comparison remain diagnostics; no universal numeric acceptance threshold is hard-coded.
- Qualified Physics review must confirm the RBSE method, apparatus geometry, sphere/liquid material conventions, terminal regime and Stokes-law validity before this worksheet is considered scientifically approved.

## Browser verification status

Playwright smoke coverage verifies three distinct spheres, repeated A–B/A–C timings, paired-time chronology rejection, instrument least-count input, v–r² plotting, setup-check gating and three-record local Notebook transfer. Exact-head React app CI [run 48545797172](https://github.com/snchat78-svg/LabVerse/actions/runs/48545797172) **SUCCESS** on code/test commit `65c5fe65aa11cafef6bedb21194c382ca9c12a90`: TypeScript, generated subject data, production build, bundle budget, browser smoke, static dashboard parity and complete 515-item stockroom coverage passed. The canonical dashboard inventory and Physics task traceability now record `CI_BROWSER_TESTED`; the calculator remains student-input only.

## Next exact work

After exact-head verification and synchronizing the EXP-13 inventory/traceability status, continue sequentially to RBSE-XI-PHY-EXP-14 — cooling curve of a hot body. First audit its RBSE task wording, comparable NCERT method, temperature instrument range, sample/heating geometry and safety controls; do not assume apparatus stock or invent a method.
