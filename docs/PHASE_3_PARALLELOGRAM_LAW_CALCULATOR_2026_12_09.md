# Phase 3 — Parallelogram-law calculator

**Date:** 9 December 2026  
**Scope:** Class XI Physics · RBSE practical RBSE-XI-PHY-EXP-05 — measurement of the weight of a wooden block using the parallelogram law.  
**Implementation boundary:** learner-entered observation calculator and formula cross-check; not a physical force-table simulation, calibrated result, or expert-approved RBSE method.

## Source basis

The comparable method is NCERT, *Manual of Secondary Stage Physics Laboratory Kit*, Experiment 5, printed pages 19–21 (ISBN 978-93-5292-653-4). The manual describes an improvised Gravesand apparatus with two pulleys, two hanger/slotted-weight forces, a suspended wooden block, strong thread, white paper, thin mirror strip and pencil. It gives the vector resultant:

R = √(P² + Q² + 2PQ cos θ)

At equilibrium, the block weight balances the resultant. The graphical method uses the parallelogram diagonal OC and a selected force scale: X = OC × s, where s is the newtons represented by 1 cm. It also records angle COC′ between the drawn resultant and the vertical block-weight direction as an indicator of possible measurement error, including unequal pulley friction.

Official source: https://ncert.gov.in/division/dek/pdf/Manual_Secondary_Stage_Physics_Laboratory_Kit-11%2612_EN.pdf

The NCERT manual is a comparable source method, not evidence that the RBSE practical uses an identical procurement set. Its 2018 copyright / all-rights-reserved boundary remains in force. LabVerse contains original UI and equations only; no NCERT figure, table or extended text was copied.

## Implementation

- Added pure calculations in app/src/parallelogramLaw.ts with positive-force, angular-domain, scale and diagonal validation.
- Added app/src/ParallelogramLawCalculator.tsx, visible only for RBSE-XI-PHY-EXP-05 in Physics Scientific Analysis.
- Learners enter P and Q in newtons (each including its hanger), angle θ, the force represented by 1 cm, diagonal OC in centimetres, and optional COC′ deviation.
- Requires at least two complete readings from different hanger-load sets. Blank or invalid rows block saving; up to eight trial rows are supported.
- For every trial, calculates the analytical vector resultant and the independently entered graphical OC × scale weight. It reports the signed difference and percentage difference without imposing a pass/fail threshold.
- Shows means for graphical block weight and analytical resultant. COC′ is retained as an observation only; no automatic angular correction is applied.
- Four source-method setup confirmations are required before transfer: vertical board, freely moving pulleys/no-friction knot, free string/load clearance and mirror-strip/no-parallax marking, and inclusion of hanger mass in P/Q.
- One atomic Observation Notebook transfer saves both mean values, raw readings, scale, deviation angles, setup confirmations and the practical ID. Notebook schema version 1 and local-only storage remain unchanged.
- Updated the task traceability row to record the bounded calculator implementation only. Existing candidate apparatus IDs and expert/procurement/rights/safety statuses were not promoted.

## Automated verification scope

The browser smoke test covers two independent force sets, formula and graphical calculations, mean calculation, required setup confirmations, and the two-record Observation Notebook transfer. It also checks that incomplete setup prevents saving. Exact-head code commit: `acdd8c116c7b69ff19bf43d30a002d7099a89076`. React app Actions [#186](https://github.com/snchat78-svg/LabVerse/actions/runs/48319185881) completed **SUCCESS**: TypeScript PASS; generated subject data PASS; production build PASS; bundle budget PASS; React browser smoke **64/64 groups**; static ↔ React parity **16/16 groups**; stockroom coverage **515/515 unique IDs + 515/515 cabinet memberships**. Dashboard/source-data Actions [#248](https://github.com/snchat78-svg/LabVerse/actions/runs/48319186856) also completed **SUCCESS** at the same commit.

## Limitations and next gates

- P, Q, θ, scale, OC and COC′ are learner-entered observations; the app does not read a live Gravesand apparatus.
- The formula is a deterministic calculation from the stated vector model, not proof that a physical setup reached equilibrium.
- Pulley friction, slotted-weight accuracy, line-marking parallax, physical dimensions, procurement equivalence, asset rights and RBSE teacher/Physics-expert approval remain open.
- Existing candidate source item IDs remain CANDIDATE_MATCH_NOT_EXPERT_VERIFIED / NOT_PROMOTED.
- No 3D assets, physical force-table behaviour, scientific discovery claim or general Phase 2 engine acceptance is made.

## Next roadmap action

The next sequential Physics target is RBSE-XI-PHY-EXP-06 — simple pendulum L–T / L–T² graphs and effective length. Keep Phase 1.1 source authentication and Phase 4.1 qualified cabinet decisions in their independent open tracks. Do not promote candidate apparatus links without evidence and qualified review.
