# Phase 3 — Beam Balance mass calculator

**Date:** 9 December 2026  
**Scope:** Class XI Physics · RBSE practical `RBSE-XI-PHY-EXP-04` — mass of two different objects using a beam balance.  
**Implementation state:** Student-input calculation tool implemented; exact-head GitHub Actions verification passed. Task-to-kit mapping, physical instrument calibration and scientific approval remain pending.

## Method basis

The method is based on the official NCERT *Manual of Secondary Stage Physics Laboratory Kit*, Experiment 4 (printed pages 16–17). It describes a two-pan balance and standard gravitational masses in gram and milligram ranges, asks the learner to check the unloaded horizontal condition and equal pan distances from the fulcrum, and requires at least three readings for each of two objects. The manual also specifies forceps for handling standard masses, descending-magnitude order, and placing weights at the centre of the pan.

Official source: [NCERT Manual of Secondary Stage Physics Laboratory Kit — Experiment 4](https://ncert.nic.in/division/dek/pdf/Manual_Secondary_Stage_Physics_Laboratory_Kit-11%2612_EN.pdf).

## Calculation contract

For a two-pan balance at equilibrium, the principle of moments is:

[
m g x_1 = m_1 g x_2
]

For the verified equal-arm condition (x_1=x_2):

[
m=m_1
]

The manual's observation table separates gram standard masses (x) and milligram standard masses (y), then expresses the object's mass as their combined value. The tool calculates each entered trial as:

[
m_i = x_i + \frac{y_i}{1000} quad \text{grams}
]

It calculates the mean independently for each object, with at least three complete valid readings required.

## Implementation

- Added the pure calculation contract in `app/src/beamBalance.ts`: gram/milligram total validation, conversion to grams, equal-arm mass identity and repeat mean.
- Added `app/src/BeamBalanceCalculator.tsx` and linked it only to `RBSE-XI-PHY-EXP-04` in Physics Scientific Analysis.
- Provides two separate object cards with editable names and independent reading tables. Each object starts with three rows; more rows can be added, while incomplete/invalid rows prevent a mean and save.
- Requires learner confirmation of four physical setup checks before saving: unloaded beam horizontal, equal pan distances, gram/milligram weight sets checked, and forceps/descending-order/central-pan handling.
- Adds one deliberate Save action that transfers both means together, each raw gram/milligram entry, each trial total, object name and setup confirmations to the Observation Notebook.
- Extends the shared transfer source type and Notebook allowlist to recognise Beam Balance. Existing notebook schema version 1 and local-only persistence remain unchanged.
- The task ID and candidate kit-item links were not promoted or changed.

## Demonstration fixture (automated test only)

Object 1 readings: 100 g + 250 mg = 100.25 g; 100 g + 260 mg = 100.26 g; 100 g + 240 mg = 100.24 g. Mean = **100.25 g**.

Object 2 readings: 50 g + 500 mg = 50.5 g; 50 g + 600 mg = 50.6 g; 50 g + 700 mg = 50.7 g. Mean = **50.6 g**.

These are synthetic regression-test values, not physical measurements or prescribed sample masses.

## Apparatus, safety and scientific boundaries

- The existing traceability row retains its previous candidate source IDs and remains `CANDIDATE_MATCH_NOT_EXPERT_VERIFIED`.
- NCERT Experiment 4 also lists a physical weight box and a spirit level. `NCERT-PHY-KIT-025` (physical weight box) is noted separately as an additional candidate in the existing method-equipment gap ledger; `NCERT-PHY-KIT-038` (spirit level) is not linked in the task row. Neither has been auto-promoted. Qualified Physics review is required before changing apparatus links.
- NCERT states that many physical balances are usually designed for up to 250 g. That is not a universal rating; the tool does not hard-code it. The learner must check the actual balance's stated capacity and must not exceed it.
- The tool does not sense beam tilt or equilibrium, verify equal arms, simulate torque/friction/inertia, establish standard-mass traceability or instrument sensitivity, or issue a calibration certificate.
- It warns against directly weighing hot/cold objects, chemicals, liquids or powders. The manual also states that standard masses should be handled with forceps, placed centrally, and added in descending order.
- NCERT manual content is copyrighted. The app uses original UI and explanations; no NCERT images, tables or passages were copied.

## Exact-head automated verification

The final app/test source commit is `fc63c3900811d2a3cbd9989ce3bfdce77835d199`. GitHub Actions [run #184](https://github.com/snchat78-svg/LabVerse/actions/runs/48306200184) completed **SUCCESS** on that exact head:

- TypeScript typecheck and generated subject data verification: PASS.
- Production build: PASS.
- Bundle budget: PASS — total JavaScript gzip 140,932 bytes under 144 KiB; largest JavaScript chunk 92,331 bytes under 96 KiB; CSS gzip 9,178 bytes under 10 KiB. The total-JavaScript limit was deliberately adjusted from 135 KiB to 144 KiB to accommodate the new lazy-loaded practical tool; per-chunk and CSS limits were not raised.
- React browser smoke: **63 groups passed**, including the Beam Balance calculation and two-record Observation Notebook transfer.
- Static ↔ React parity: **16 groups passed**.
- Complete item-level stockroom coverage: **515 unique IDs passed**.

## Next roadmap step

The subsequent sequential Class XI Physics target, RBSE-XI-PHY-EXP-05 — parallelogram law for a wooden block, has since been implemented as a learner-input calculator and verified in Actions run #186. The next sequential target is RBSE-XI-PHY-EXP-06 — simple pendulum L–T / L–T² graphs and effective length. Phase 1.1 Biology original specification authentication and Phase 4.1 qualified category decisions remain open in parallel.

The report/roadmap documentation commit is separate from the exact-head app/test commit above and does not alter the tested application code.
