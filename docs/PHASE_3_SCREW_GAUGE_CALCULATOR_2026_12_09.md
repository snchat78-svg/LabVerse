# Phase 3 — Screw Gauge calculator

**Date:** 9 December 2026  
**Scope:** Class XI Physics, RBSE practical RBSE-XI-PHY-EXP-02 — wire diameter, sheet thickness and irregular-lamina volume.  
**Implementation state:** Implemented; exact-head GitHub Actions verification passed.

## Scientific basis

The method is based on the official NCERT Class XI Physics Laboratory Manual, Experiment 2 (printed pages 33–41):

- Pitch is measured as the linear distance moved divided by the number of complete screw rotations.
- Least count is pitch divided by the total number of circular-scale divisions.
- Total observed reading is linear-scale reading plus circular-scale division multiplied by least count.
- Signed zero error is subtracted from each observed reading.
- For wire diameter, two perpendicular readings (d₁ and d₂) are averaged at each of four or more positions.
- For sheet thickness, at least five positions are read and averaged.
- For irregular lamina volume, thickness is measured at five positions; graph-paper area is separately determined from its outline; volume is area multiplied by corrected mean thickness.

Official source: [NCERT Class XI Physics Laboratory Manual, Experiment 2](https://www.ncert.nic.in/pdf/publication/sciencelaboratorymanuals/classXI/physics/kelm102.pdf).

## Implementation

- Added the pure TypeScript calculation contract in app/src/screwGauge.ts for pitch, least count, positive/negative signed zero error, a single reading, mean validation and mm↔cm / squared-unit conversion.
- Added the learner-facing component in app/src/ScrewGaugeCalculator.tsx with instrument inputs, observation rows and three practical modes: wire diameter, sheet thickness and irregular lamina volume.
- For a negative zero error, the calculator uses the circular scale's wrapped count (N − aligned division) to express the signed distance back to circular zero. This deliberately differs from the Vernier signed-index rule.
- Wire mode requires four complete position pairs (d₁ and d₂); sheet and lamina modes require five valid thickness readings. Partial or invalid rows block the mean.
- Lamina volume is calculated only after a valid corrected thickness mean and a separately entered positive graph-paper area are available.
- Added responsive table scrolling, mobile browser smoke coverage and a task-specific integration in Physics Scientific Analysis.
- The earlier Vernier tool remains connected only to its own task.

## Demonstration settings and boundaries

Initial editable values (10 mm moved in 10 complete rotations, 100 circular divisions, 1 mm linear-scale division) demonstrate pitch = 1 mm and least count = 0.01 mm. They are not universal instrument specifications.

This is a manual-observation calculator, not a physical screw-gauge simulator or calibration certificate. Actual instrument travel/range, calibration traceability, uncertainty, backlash magnitude, scale uniformity, school kit supply status and expert approval are not inferred. The RBSE task readiness and candidate apparatus records remain unchanged.

## Automated coverage

Browser checks cover pitch/least-count calculation, paired wire diameter at four positions, positive and negative zero correction, unit conversion, five-position sheet thickness, graph-paper-area × corrected-thickness lamina volume, invalid circular division rejection and mobile page overflow.

Exact-head app/test commit d33cf612ead877a8ad7cfd5bb6eb80e6415a69d7: GitHub Actions run #176 (https://github.com/snchat78-svg/LabVerse/actions/runs/48260350433) SUCCESS. TypeScript, generated-data verification, production build, bundle budget, React browser smoke (59 groups), static↔React parity (16 groups) and complete stockroom coverage (515 unique IDs plus 515 cabinet memberships) all passed.
