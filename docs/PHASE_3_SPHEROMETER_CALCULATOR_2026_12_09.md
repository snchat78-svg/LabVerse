# Phase 3 — Spherometer calculation tool

**Date:** 9 December 2026  
**Scope:** Class XI Physics · RBSE practical `RBSE-XI-PHY-EXP-03` — radius of curvature of a spherical surface.  
**Implementation state:** Student-input calculation tool implemented; exact-head GitHub Actions verification passed. Task-to-kit matching and scientific approval remain pending.

## Method basis

The method is based on the official NCERT *Manual of Secondary Stage Physics Laboratory Kit*, Experiment 3 (printed pages 12–15). The manual describes measuring screw pitch and least count, measuring the three sides between the three leg impressions, reading the spherical surface and a plane-glass reference, repeating the paired readings, and calculating the radius. Official source: [NCERT Manual of Secondary Stage Physics Laboratory Kit (Physics)](https://ncert.nic.in/division/dek/pdf/Manual_Secondary_Stage_Physics_Laboratory_Kit-11%2612_EN.pdf).

## Calculation contract

- Pitch: (p = y/x), where (y) is measured vertical travel and (x) is the number of complete rotations.
- Least count: (LC = p/N), where (N) is the actual entered circular-scale division count.
- Circular contribution above the reference: (n\,LC). Below the reference: ((n-N)\,LC). The direction is selected for each spherical and plane reading; invalid scale divisions and main-scale values off the entered smallest division are rejected.
- Mean distance between legs: (l = (AB + BC + CA)/3).
- Paired sagitta: (h_i = |S_i - P_i|), where (S_i) is the spherical-surface total reading and (P_i) is the plane-glass total reading. The signed difference is retained in the notebook notes; its magnitude is used as positive sagitta.
- Mean sagitta: (h = \operatorname{mean}(h_i)), requiring at least four complete valid pairs.
- Radius: (R = l^2/(6h) + h/2). The (h/2) term is retained.

## Implementation

- Added the pure calculation contract in `app/src/spherometer.ts` for pitch, least count, direction-aware scale readings, sagitta, means, radius and mm↔cm input conversion.
- Added `app/src/SpherometerCalculator.tsx` to Physics Scientific Analysis, linked only to task `RBSE-XI-PHY-EXP-03`.
- The learner records AB, BC and CA, then enters four or more paired readings for the spherical surface and plane reference. Additional trials can be added up to the component limit; incomplete or invalid rows block result transfer.
- The tool displays pitch, least count, mean leg spacing, base-circle radius, mean sagitta and radius of curvature.
- Added a Save action to transfer the radius, practical ID, instrument settings, geometry and raw reading directions/values to the Observation Notebook.
- Extended the shared notebook transfer contract to recognise Spherometer; notebook schema version 1 and local-only storage remain unchanged.

## Demonstration fixture (automated test only)

The browser test uses 1 mm pitch and 100 circular divisions (LC = 0.01 mm), all three leg-impression sides set to 30 mm, and paired readings producing (S=1.5\,mm), (P=0.5\,mm), (h=1\,mm). Therefore (R = 30^2/(6\times1)+1/2=150.5\,mm). These are synthetic test values, not a physical measurement or an instrument specification.

## Boundaries and unresolved work

- The 1 mm pitch / 100-division configuration is an editable worked example, not a universal spherometer specification. Learners must enter their own instrument markings and readings.
- The existing Physics manual item register only supplies candidate apparatus rows. The task-to-kit match remains `CANDIDATE_MATCH_NOT_EXPERT_VERIFIED`; the manual does not establish that a watch glass is the intended spherical test surface for every setup.
- Exact instrument calibration, measurement range, leg spacing, contact-point geometry, uncertainty and backlash characteristics are not established. The calculator must not be presented as a calibration certificate or as a predictive/validated physical simulation.
- The NCERT manual is linked as the method reference. No NCERT figures, tables or manual passages were copied into the app.
- Planned focused vectors still to complete: zero/circular-division boundary, mm↔cm result preservation, small-sagitta stability and geometry deviations. Physics subject-expert review remains required before any guided/approved experiment mode.

## Exact-head automated verification

The final app/test source commit is `29567151d18d57ed530df7ab4b075e3d425f65c9`. GitHub Actions [run #180](https://github.com/snchat78-svg/LabVerse/actions/runs/48274248798) completed **SUCCESS** on that exact head:

- TypeScript typecheck and generated subject data verification: PASS.
- Production build and bundle budget: PASS.
- React browser smoke: **62 groups passed**, including the Spherometer below-reference calculation and Observation Notebook transfer.
- Static ↔ React parity: **16 groups passed**.
- Item-level stockroom coverage: **515 unique IDs passed**.

The documentation commit that records this report is separate from the verified app/test commit; it does not alter application source or test behavior.
