# Phase 3 — Simple pendulum L–T / L–T² graph calculator

**Date:** 9 December 2026  
**Scope:** Class XI Physics · RBSE practical \`RBSE-XI-PHY-EXP-06\` — plot L–T and L–T² graphs and find the effective length of a seconds pendulum.  
**Implementation boundary:** learner-entered observation, graph-fit and derived-value helper; not a physical pendulum simulation, calibrated measurement or expert-approved RBSE procedure.

## Method and source basis

Comparable source: NCERT, *Manual of Secondary Stage Physics Laboratory Kit*, Experiment 6, printed pages 23–26.

The manual records string length from the suspension point to the top of the bob hook (\`l\`), bob radius (\`r\`), hook length (\`e\`), and effective length \`L = l + r + e\`. The mean period is \`T = mean elapsed time for n oscillations / n\`. Learners repeat timing for the same \`n\`, change length across about six or seven observations, then plot effective length L on the x-axis against T and T² on the y-axis. The L–T curve is smooth; the L–T² graph is linear. The effective length of a seconds pendulum is read at \`T = 2 s\` (equivalently \`T² = 4 s²\`).

The method requests small angular displacement not greater than 15°, single-plane oscillation without spin/vertical motion/elliptical path, and recommends enough oscillations that the measured elapsed time is about 50 seconds or more. It notes air buoyancy and viscous drag can slightly increase the period.

Official source: https://ncert.gov.in/division/dek/pdf/Manual_Secondary_Stage_Physics_Laboratory_Kit-11%2612_EN.pdf

This NCERT method is comparable source evidence only; it does not replace RBSE teacher approval. No NCERT diagram, table or extended source text has been copied.

## Implementation

- Added pure calculations in \`app/src/simplePendulum.ts\`: effective length, three-repeat mean time, period, T², least-squares T²-versus-L line, R², seconds-pendulum length at T²=4 s², and a fit-derived apparent g value.
- Added \`app/src/SimplePendulumCalculator.tsx\`, shown only for task \`RBSE-XI-PHY-EXP-06\` in Physics Scientific Analysis.
- Learners enter bob radius, hook length, actual metre-scale least count and stopwatch least count. Each length row records string length, oscillation count \`n\`, and three independent elapsed-time readings.
- Requires at least six complete, distinct effective lengths; prevents save for incomplete or invalid rows and duplicate lengths within the entered metre-scale resolution.
- Calculates \`L=l+r+e\`, mean elapsed time, \`T=mean(t)/n\`, and \`T²\`; renders both L–T and L–T² graphs, with a square-root trend based on the fitted L–T² line and a linear regression for L–T².
- Derives seconds-pendulum effective length by evaluating the fitted line at \`T²=4 s²\`; labels whether this length falls inside or outside the measured range. The slope-derived \`g\` is labelled as an apparent fit-based estimate, not a local gravity reference measurement.
- Four source-method setup confirmations cover small angle, planar oscillation, firm clamp/split-cork support and a free swing path. Elapsed-time sets under 50 s and counts under 20 produce method reminders rather than fabricated corrections.
- One explicit action transfers seconds-pendulum effective length, fitted apparent \`g\`, R² and all entered raw length/timing/setup details into three local Observation Notebook records. Notebook schema v1 and local-only storage remain unchanged.
- EXP-06 candidate catalogue IDs remain unchanged and NOT_PROMOTED. No procurement, timing accuracy, calibration, source rights or qualified-expert approval is inferred.

## Automated verification boundary

The browser smoke path populates six distinct lengths, three time readings per length, verifies L–T and L–T² graph points, checks derived second-pendulum length and fitted \`g\`, blocks saving until all setup confirmations are selected, and verifies the three Notebook records and source notes. Implementation is on `main` through code commit `f63dc2df39e9e4746d0a8b56576444f1df8180e9`. Strict TypeScript typecheck and canonical generated-data verification passed on Actions run #193; Chromium/browser smoke, static↔React parity and 515-item stockroom checks remain pending at the time of this update. The work unit must not be called verified until the exact final head's complete app Actions run succeeds.

## Limitations and next gates

- All lengths and elapsed times are entered by the learner; no physical stand, bob, metre scale or stopwatch is sensed.
- The regression result depends on the input data and the simple-pendulum model; it does not validate the real instrument, local gravitational field or experimental setup.
- Small-angle approximation, air buoyancy, viscous drag, timing reaction error, string elasticity, support movement and length-reading parallax can affect the measured period/length.
- Existing apparatus candidate IDs remain CANDIDATE_MATCH_NOT_EXPERT_VERIFIED / NOT_PROMOTED. Procurement specification, item identity, asset rights and qualified Physics/teacher review remain open.
- No 3D pendulum asset, live oscillation simulation or general Phase 2 physics engine is claimed.

## Next roadmap action

Continue with the next unlocked Class XI Physics task only after exact-head CI is recorded. The next sequential task is RBSE-XI-PHY-EXP-07 — limiting friction versus normal reaction and coefficient of friction; preserve its existing source and safety review gates.
