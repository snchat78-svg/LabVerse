# Phase 3 — EXP-12 capillary-rise source and equipment audit

**Date:** 2026-12-10  
**Task:** `RBSE-XI-PHY-EXP-12` — Surface tension of water by capillary rise.  
**Status:** Source-method audit and student-entered calculator implemented on `main`; exact-head React app CI passed on 2026-12-10; qualified subject review remains pending.

## Source alignment

The RBSE XI Physics task register (printed pp. 114–119; task p. 117) names the experiment as “Surface tension of water by capillary rise”.

A distinct, directly relevant method source exists in the official NCERT 2025–26 Class XI Physics Laboratory Manual, Experiment 12, printed pp. 95–97:
- Apparatus on p. 95: glass/plastic capillary tube, travelling microscope, beaker, cork with pin, clamps and stand, thermometer, dilute nitric acid solution, dilute caustic soda solution, water and plumb line.
- Principle on p. 95: `2πrT ≈ πr²hρg`; hence the manual's approximate expression is `T = hρgr/2`.
- Procedure and height readings on pp. 95–96: the capillary is held vertical, the pin tip is set to just touch the beaker-water surface, and the travelling-microscope crosswire is set tangential to the **lowest point** of the concave capillary meniscus. Record `h₁` at the meniscus and `h₂` at the pin tip; `h = h₁ − h₂`. The observation table provides three trials.
- Diameter table on p. 96: determine internal diameter in two mutually perpendicular directions, `d₁` and `d₂`; mean diameter `d=(d₁+d₂)/2`, and `r=d/2`. The table provides three measurement rows.
- Discussion on p. 97: for the more precise meniscus-shape correction the manual gives `T = (ρgr/2)(h+r/3)`. The approximate and corrected outputs must remain visibly distinct.

For calculation, microscope readings are `MSR + (Vernier divisions × least count)`; use the signed difference `h₁−h₂`, not an absolute value. Convert `h` and `r` to metres, use density in kg/m³ and gravitational acceleration in m/s², and report surface tension in N/m. Water temperature is recorded before and after; the density source must match the mean measured temperature. The manual does not specify a numeric allowable temperature-drift threshold or a contact-angle measurement, so the calculator does not invent either.

## Keep the separate kit activity separate

The NCERT Manual of Secondary Stage Physics Laboratory Kit for Grades XI–XII lists a capillary-rise **Activity 11** on printed p. 88, but its purpose is to study the effect of detergent on water surface tension. It is a related apparatus/activity, not the same aim as the RBSE task and not a substitute for the separate NCERT Laboratory Manual Experiment 12. The current kit crosswalk's `PARTIAL_ANALOGUE` classification for this kit activity is retained.

## Equipment evidence and unresolved gaps

- `NCERT-PHY-KIT-020` capillary tube: a direct component candidate in the kit's detergent Activity 11; the kit image/readback does not establish bore, length or wall thickness, does not identify an exact online procurement specification, and does not prove physical school stock. Keep unpromoted.
- `NCERT-PHY-KIT-029` plastic beaker (100 mL and 250 mL): conditional/ancillary only; the kit item schedule describes it for a specific-heat practical and does not prove exact use or capacity for this experiment.
- `NCERT-PHY-KIT-007` laboratory stand assembly: may support a capillary tube, but the full travelling-microscope/pointer clamp arrangement and supplied quantities are not established.
- `NCERT-PHY-KIT-071` folding meter scale: its manual description ties it to an optical bench. It must not be treated as a generic ruler or as a replacement for a travelling microscope.
- The RBSE/kit crosswalk does not verify a travelling microscope, cork-and-pin pointer assembly, plumb line, thermometer, suitable clamps, cleaning reagents, their safe custody, or procurement. The kit manual's image evidence also does not establish actual apparatus dimensions or stock counts.

No candidate kit ID is promoted by this audit. A qualified Physics subject expert must confirm the RBSE method, microscope configuration/least count, actual capillary bore, internal-edge reading process, and the local lab's safety controls before the task is considered fully validated.

## Calculator implementation on main

`app/src/capillaryRise.ts` implements the signed three-trial height and three-row perpendicular internal-diameter calculation. `app/src/CapillaryRiseCalculator.tsx` exposes the microscope least count, water density and its source, before/after water temperature, gravity, instrument readings, safety/setup confirmations, the approximate and r/3-corrected outputs, and transfer to the local Observation Notebook. Inputs are student-entered; no sensor is connected.

Safety gate: the NCERT source describes caustic-soda/nitric-acid cleaning and cutting the capillary at the marked level to measure its internal diameter. The worksheet requires qualified staff to have performed/approved cleaning, rinsing, removal/cutting and diameter measurement; it explicitly states that students do not handle those cleaning chemicals or cut glass. No chemical concentrations or student chemical-handling procedure are supplied.

The app component and browser regression test are on `main`. Exact-head React app CI [run 48522176867](https://github.com/snchat78-svg/LabVerse/actions/runs/48522176867) passed for commit `730b41a182b9826e3eba3894426b06314f92df40`: TypeScript, generated subject data, production build, bundle budget, React browser smoke, static-dashboard parity and complete 515-item stockroom coverage. The canonical dashboard inventory and task traceability now record `CI_BROWSER_TESTED`. No live 3D/sensor simulation, physical stock, safety sign-off, rights clearance or RBSE equivalence is claimed.

## Verification sources

- NCERT 2025–26 Class XI Physics Laboratory Manual, Experiment 12, printed pp. 95–97: https://ncert.nic.in/pdf/publication/sciencelaboratorymanuals/classXI/physics/kelm106.pdf
- NCERT kit manual, Grades XI–XII, ISBN 978-93-5292-653-4 (item-list and image evidence only): https://ncert.nic.in/division/dek/pdf/Manual_Secondary_Stage_Physics_Laboratory_Kit-11%2612_EN.pdf

## Next gate

1. Pass exact-head TypeScript, production build, bundle-budget and browser-smoke checks (including signed height/diameter rejection and Notebook transfer).
2. Update the canonical inventory and traceability record only after the exact-head checks pass.
3. Obtain qualified Physics review of the manual-vs-RBSE method, apparatus geometry and water-density reference; keep source and kit candidates provisional.
