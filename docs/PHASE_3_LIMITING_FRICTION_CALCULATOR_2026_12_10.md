# Phase 3 — Limiting-friction observation and graph calculator

**Date:** 10 December 2026  
**Scope:** Class XI Physics · RBSE practical \`RBSE-XI-PHY-EXP-07\` — limiting friction versus normal reaction and coefficient of limiting friction.  
**Implementation boundary:** learner-entered mass observations, deterministic force conversion, table coefficients and graph fit; not a physical friction apparatus, calibrated measurement or expert-approved RBSE procedure.

## Source basis

Comparable source: NCERT, *Laboratory Manual: Physics*, Class XI, Experiment 7, academic session 2025–26, printed pages 68–71. The official manual states \(F_L=\mu_LR\), defines \(\mu_L=F_L/R\), and identifies the slope of the \(F_L\) (Y-axis) versus \(R\) (X-axis) graph as the coefficient for the surface pair. The procedure records the spring-balance range and least count, measures the wooden block mass \(M\) and empty pan mass \(m\), then varies added block mass \(p\) and hanging-pan mass \(q\). Its setup uses a horizontal clean, dry glass/laminated surface, a block, pulley, string and pan, and requires at least five observations.

The calculation follows the source table:
- \(R=(M+p)g/1000\) newtons;
- \(F_L=(m+q)g/1000\) newtons;
- \(\mu_L=F_L/R\).

The \(1000\) factor converts the entered gram masses to kilograms. The spring balance range and least count describe the instrument used to measure \(M\) and \(m\); the interface therefore checks those two measured masses against the entered maximum range. Added masses \(p\) and \(q\) are entered separately as weight-box observations. The graph fit is ordinary least squares; slope, intercept and R² are displayed as diagnostics. The fit is not forcibly passed through the origin and no pass/fail threshold is invented.

Official NCERT PDF: https://www.ncert.nic.in/pdf/publication/sciencelaboratorymanuals/classXI/physics/kelm103.pdf#page=10

This is a comparable NCERT method, not evidence of RBSE teacher approval or a verified procurement specification. The official PDF text was retrieved. Screenshot retrieval for the source page failed in this run, so no image-based page inspection is claimed. No original NCERT figure, table or extended text has been copied.

## Implementation

- Added pure calculations in \`app/src/friction.ts\` for mass-to-force conversion, per-observation \(\mu_L\), least-squares graph slope/intercept and R².
- Added \`app/src/LimitingFrictionCalculator.tsx\`, mounted only for task \`RBSE-XI-PHY-EXP-07\` in Physics → Scientific Analysis.
- Learners enter measured block mass \(M\), empty pan mass \(m\), local acceleration due to gravity, spring-balance maximum range and least count, and the actual surface pair/condition. Each of at least five rows records added block mass \(p\) and added pan mass \(q\).
- Requires at least five complete observations with distinct block-load values. It rejects negative/non-finite masses, missing common settings, measured \(M\) or \(m\) above the entered spring-balance range, and incomplete rows.
- Calculates each \(R\), \(F_L\) and \(F_L/R\); displays the observation table and \(F_L\)-versus-\(R\) scatter/fit. Reports the table mean coefficient, fitted graph slope, intercept and R² without representing the values as a scientific acceptance result.
- Four source-method confirmations cover a clean/dry/level surface, horizontal string, pulley-friction check/reduction, and centred block load with gentle tapping.
- One explicit action transfers three values (table mean coefficient, graph-slope coefficient and R²) plus raw trial values, surface note, instrument range/least count and setup confirmations to the local Observation Notebook. Notebook schema v1 and local-only storage remain unchanged.
- Existing traceability equipment IDs remain candidate-only. No apparatus is promoted, and no physical inventory/procurement/rights/safety approval, apparatus sensing or 3D friction engine is claimed.

## Automated verification

The app smoke workflow exercises the EXP-07 screen, five distinct block loads, \(R\) and \(F_L\) conversions, table coefficients, graph points, setup-confirmation gate and three-record Notebook transfer. Exact-head GitHub Actions must be matched to the final implementation commit before acceptance is claimed.

## Remaining gates

- NCERT is comparative source evidence only; RBSE teacher/subject-expert confirmation of the exact method remains open.
- Existing equipment links remain possible/candidate matches. Procurement-grade balance accuracy, the actual surface pair and pulley equivalence are not established by the register.
- Physical apparatus measurements, pulley drag, string elasticity, surface wear/cleanliness, tapping consistency, calibration and measurement uncertainty are outside this calculator.
- Rights review and qualified Physics review remain open. This tool is not a calibrated real-world result or a research-grade friction model.

## Next roadmap action

Continue with the next incomplete Phase 3 Physics task, \`RBSE-XI-PHY-EXP-08\` — inclined-plane force versus \(\sin\theta\) — while preserving the independent Phase 1.1 source-authentication and Phase 4.1 expert-review gates.
