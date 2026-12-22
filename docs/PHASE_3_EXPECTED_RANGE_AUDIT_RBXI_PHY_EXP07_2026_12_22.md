# Phase 3 — Expected-range source audit: EXP-07 limiting-friction coefficient

**Date:** 22 December 2026  
**Task:** Class XI Physics · RBSE practical `RBSE-XI-PHY-EXP-07`  
**Audited variable:** Coefficient of limiting friction (`μₗ`)  
**Decision:** `NO_PRODUCTION_RANGE`

## Variable identity

For a specified pair of contacting surfaces, the trial coefficient is the ratio of limiting-friction magnitude to normal reaction:

`μₗ = F_L / R`

The practical also reports the mean of the trial ratios and a separate graph estimate from the slope of `F_L` (Y-axis) against `R` (X-axis). The unit is dimensionless (`1`). The surface pair and its condition are part of the variable's operational context; the coefficient is not a universal value for every pair of surfaces.

## Source examined

NCERT, *Laboratory Manual: Physics, Class XI*, academic session 2025–26, ISBN **978-93-5007-062-8**. The relevant official NCERT-hosted section is [Experiment 7 — limiting friction](https://www.ncert.nic.in/pdf/publication/sciencelaboratorymanuals/classXI/physics/kelm103.pdf#page=10); the publication front matter is available in the [official manual PDF](https://www.ncert.nic.in/pdf/publication/sciencelaboratorymanuals/classXI/physics/kelm101.pdf#page=2).

The text layer for Experiment 7 was reviewed across its principle, procedure, observation table, graph, result, precautions, sources of error, discussion and self-assessment (printed pages 68–73). The source defines `F_L = μₗR` and `μₗ = F_L/R`; its table records trial coefficients and a mean; and it says the straight-line graph slope estimates the coefficient. It also makes clear that the value depends on the surfaces in contact. The method is comparable NCERT evidence, not proof of RBSE teacher approval.

**Source identity is kept separate:** the repository's `PHYSICS-MANUAL-13164` record describes the *Manual of Secondary Stage Physics Laboratory Kit* for Grades XI and XII. This audit uses the distinct Class XI *Laboratory Manual: Physics* (ISBN above); the two records are not interchangeable.

## Numeric-bound assessment

No lower or upper numerical acceptance limit for `μₗ` is stated in the reviewed source.

Three nearby statements were checked and deliberately not misclassified as coefficient limits:

1. The note that at least five observations may be required is guidance on the amount of data for plotting the graph, not a lower/upper value for `μₗ`.
2. The graph slope is a method for estimating the measured coefficient for the tested surface pair, not an allowable range.
3. The discussion prints a relative-error expression `ΔF_L/F_L + ΔR/R`, but leaves its numeric result unspecified. It does not supply a tolerance band for `μₗ`.

Therefore, no numeric lower/upper bound is written into the production registry. No assumed interval such as 0–1, textbook example value or generic material-table value is introduced.

## Qualification gates and limitations

- **Content:** relevant NCERT PDF text layer reviewed. Attempts to retrieve screenshots for the relevant PDF pages failed; visual page inspection is not claimed.
- **Reuse rights:** the official manual front matter identifies NCERT copyright and states ALL RIGHTS RESERVED. Permission for this structured dataset use is not documented. The repository stores a paraphrased audit record and source locator, not copied manual tables or figures.
- **Method:** documented NCERT method is comparable source evidence only; RBSE-specific approval is not established.
- **Domain and hazard review:** pending. No source-backed range may be activated until the required qualified reviews and rights evidence are recorded.
- **App boundary:** the existing EXP-07 calculator remains a student-input worksheet. It does not sense physical apparatus, validate the learner's surface pair, calibrate instruments or produce a research-grade friction model.

## Repository change and regression checks

Added:
- `data/curriculum/expected_range_source_audit_2026_12_22.json` — structured variable, source, method, bound assessment, review gates and decision.
- `app/tests/expected-range-exp07-source-audit.mjs` — locks the source identity, equation/graph meaning, missing numeric bounds, rights/review gates and empty-registry decision.
- `test:expected-range-exp07-source-audit` npm script and a dedicated React App CI step; workflow path filters include this report and JSON on push and pull request.

The test confirms the production expected-range registry remains frozen and empty and that this exact variable identity has no applied expected-range match. No production range, app runtime change, experiment threshold, learner data or asset/procurement approval was added.

## Next exact roadmap action

Begin the Phase 3 source/method evidence gate for **RBSE-XI-PHY-EXP-09 — Young's modulus using Searle's apparatus**. Inspect the RBSE task pages 114–119 for the actual measurement requirements; then seek an authoritative method and evidence for the apparatus and extension comparator. Keep the scientific model blocked until method identity, equipment/procurement, source rights, domain review and safety review are supported. Do not repeat the completed EXP-07 coefficient audit or create a calculator from an unverified procedure.


## 2026-12-22 follow-up — next-task pointer corrected after repository reconciliation

The initial next-task note above suggested EXP-09. A subsequent full repository inspection found that EXP-09, EXP-10 and EXP-11 calculators already exist and have prior browser-CI evidence, as do Physics activities ACT-A01–A07. That suggestion is superseded. The correct next sequential Phase 3 activity is ACT-B01 (molten-wax cooling curve), which remains `EXTERNAL_EVIDENCE_REQUIRED; IMPLEMENTATION_BLOCKED` under its existing source audit and gate recheck. Do not recreate EXP-09 or reuse EXP-14. The current Phase 4.1 parallel evidence gate is KIT-052 as recorded in `PHASE_4_1_KIT_052_PINCH_CLIP_PINCH_COCK_BOUNDARY_2026_12_19.md`. See `ROADMAP_RECONCILIATION_2026_12_22.md` and `ACTIVE_HANDOFF.md` for exact resumable state.
