# Phase 1.1 / Phase 3 — EXP-17 formula-provenance audit (2026-12-11)

## Bounded work completed
This work unit audited the existing RBSE task and NCERT comparison for RBSE-XI-PHY-EXP-17 (RBSE task page 118) and recorded seven source/method provenance findings in:

- data/curriculum/rbse_xi_physics_exp17_formula_provenance_2026_12_11.csv
- scripts/validate-rbse-xi-physics-exp17-formula-provenance.mjs
- scripts/tests/rbse-xi-physics-exp17-formula-provenance.test.mjs

The validator checks the exact seven evidence-row identities, preserves the nine existing one-to-many item relationships in the canonical inventory, traceability and gap register, keeps NCERT-PHY-KIT-025 as an unpromoted review-only gap candidate, and rejects changes that silently resolve the liquid-method discrepancy or claim RBSE approval.

## Source comparison and finding
- RBSE 2026–27 source-page adjudication confirms the EXP-17 title on page 118. That page record does not establish a detailed apparatus list or approve the NCERT procedure.
- The comparable NCERT 2025–26 Class XI Physics Laboratory Manual, Experiment 17, printed pp.119–124, has separate solid and liquid method branches. The solid branch's printed temperature differences are internally consistent with the described initial/final states, subject to the outstanding calorimeter-capacity and temperature-provenance questions.
- In the liquid branch, the method prose describes the unknown liquid and calorimeter warming from t1 to t3, while the printed energy-balance term and solved denominator use t2 − t1. The observation convention identifies t2 with the hot-bath / sample-heating stage, not the final mixture temperature. This is a source-internal inconsistency; the liquid branch is NOT IMPLEMENTED and must not be silently corrected.
- The 2018 NCERT Secondary Stage Physics Laboratory Kit manual (printed E15, pp.58–60) repeats a similar liquid-branch temperature-difference discrepancy and has a different t2 description between procedure and observation table. It is not a corrigendum to the 2025–26 manual. This older PDF was text-parsed for this audit; page-image inspection was not obtained, so no visual verification is claimed for it.
- The 2025–26 procedure/observation convention also leaves a measurement-provenance assumption: the hot bath is read by thermometer and sample thermal equilibrium is presumed. Do not label a bath reading as a directly sensed sample temperature.
- The manual lists insulation, rapid transfer and reduced heat exchange precautions, but supplies no measured parameters for a quantitative heat-loss correction. No correction, calibration value or uncertainty model is invented.
- Calorimeter capacity needs review: the source's weighed assembly wording varies around the calorimeter/stirrer/lid, while the specific-heat term is assigned to the calorimeter material. No independent water-equivalent calibration is supplied. Do not assume the thermal capacity of a complete assembly from a bare copper mass.

## Catalogue and rights boundary
The existing nine candidate source-item IDs remain unchanged and NOT_PROMOTED: NCERT-PHY-KIT-032, 031, 006, 029, 034, 035, 049, 014, 015. The existing equipment-gap register mentions NCERT-PHY-KIT-025 (weight box) only as an additional candidate to consider; this audit does not add it to sourceItemIds. Manual listing is not evidence of physical school stock, procurement, compatibility, safety or RBSE equivalence.

The NCERT manuals are copyright-protected. This audit stores LabVerse-authored paraphrases and provenance statuses only; no manual figure, table or extended passage is reproduced and no reuse permission is inferred.

## Phase state and exact next work
- Phase 1.1: IN PROGRESS.
- Phase 2: BLOCKED pending source/method provenance, rights, hazard and qualified-domain gates.
- Phase 3: PARTIAL; no EXP-17 calculator has been implemented in this work unit.
- Phase 4: bounded navigation DONE.
- Phase 4.1: IN PROGRESS.
- Phase 5/6: NOT STARTED.

**Next exact task:** begin RBSE-XI-PHY-EXP-17 Part A (solid sample) as a student-input worksheet only, after exact-head CI for EXP-16 is successful. Make the calorimeter assembly's effective heat capacity / water-equivalent provenance an explicit required input or explicit blocker; keep t2 labelled as the measured hot-bath temperature/proxy, not a direct sensor reading of the sample. Preserve all raw observations and assumptions in Notebook transfer. Do NOT implement the Part B liquid branch until an authoritative erratum/corrigendum or qualified written adjudication resolves the t2 versus t3 conflict. Do not add/promote any inventory candidate, and do not claim RBSE method equivalence, calibrated results, physical stock, 3D apparatus or live sensing.
