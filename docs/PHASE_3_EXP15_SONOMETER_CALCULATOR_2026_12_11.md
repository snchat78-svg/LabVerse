# Phase 3 — RBSE-XI-PHY-EXP-15 Sonometer worksheet (2026-12-11)

## Implementation
Added a task-scoped lazy-loaded student worksheet and deterministic calculation module for both RBSE task relationships.
- Part A: one documented wire and fixed measured hanger-plus-load tension, six distinct known tuning-fork frequencies, three resonance-length repeats per fork, mean length, reciprocal length and n·l, plus 1/l versus n fit.
- Part B: one fixed fork frequency and at least four increasing slotted loads, with hanger mass included exactly once in T=Mg; three resonance-length repeats per load, l², T/l² and l² versus T fit.
- Draws frequency-versus-length, reciprocal-length-versus-frequency and l²-versus-tension graphs. Reports fit R² and an effective linear density inferred from Part B slope as a diagnostic only.
- Validates distinct fork frequencies, increasing loads, positive readings and the entered length least count. Transfers raw readings and derived outputs into three local Notebook records after supervision checks.

## Comparable method and evidence
Official NCERT 2025–26 Class XI Physics Laboratory Manual Experiment 15, printed pp.108–113:
https://www.ncert.nic.in/pdf/publication/sciencelaboratorymanuals/classXI/physics/kelm107.pdf

The comparable method uses six known tuning forks at fixed tension with paper-rider resonance and n·l / 1/l-vs-n analysis. Its second part keeps the fork frequency fixed, adds loads in 0.5 kg steps and uses at least four loads, checking l² versus T / T/l². This is not proof of RBSE method equivalence.

NCERT Physics Kit candidate rows include sonometer 053, tuning-fork set 028, wedge 027, slotted-weight options 014/015/045/046 and U-shaped magnet 074. The Physics gap review separately identifies wire set candidate 026. These are unverified candidates, not evidence of school stock or procurement. The worksheet uses the tuning-fork method, not the alternate AC/U-magnet configuration.

Actual school stock, wire material/linear density, fork frequencies, mass calibration, load capacity, pulley friction, bridge geometry, metrology uncertainty, procurement, NCERT content rights and qualified Physics/RBSE sign-off remain open.

## Scientific and safety limits
Tension uses entered total mass (hanger plus slotted load) multiplied by entered g; pulley friction may cause actual tension to differ from ideal Mg. Effective linear density is inferred from graph slope and is not an independent wire measurement. R², n·l spread and T/l² are diagnostics without invented pass thresholds. Teacher checks do not certify safety or RBSE approval.

## Verification
Browser smoke coverage covers six forks, repeated lengths, four loads, three graphs, invalid load order, supervision gate and Notebook raw-data transfer. **Exact-head GitHub Actions pending**; do not mark CI_BROWSER_TESTED until the run for the implementation commit succeeds. Phase 3 remains PARTIAL.
