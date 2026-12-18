# Phase 4.1 — KIT-047 grease/Boyle-method boundary audit (2026-12-18)

## Decision

Retain `NCERT-PHY-KIT-047 — Grease 10g` as an explicit component of the **2018 NCERT kit-manual Experiment 10 syringe/added-weight Boyle's-law method only**. Reclassify its existing RBSE-XI-PHY-EXP-11 candidate relationship from `DIRECT_ANALOGUE` to:

`ALTERNATE_NCERT_KIT_METHOD_ONLY_NOT_RBSE_METHOD_EQUIVALENT`

Keep it candidate-only and **NOT_PROMOTED**. Do not add it to `RBSE-XI-PHY-EXP-11.candidate_ncert_source_item_ids`, the operational apparatus list or the canonical inventory linkage.

## Cross-source method comparison

- **2018 NCERT kit manual, item schedule:** serial 47 is Grease 10g, printed p. xvii; listed use is greasing the syringe. The manual item description identifies a small open container with a separate lid. [Official NCERT kit manual](https://ncert.nic.in/division/dek/pdf/Manual_Secondary_Stage_Physics_Laboratory_Kit-11%2612_EN.pdf#page=17).
- **2018 NCERT kit-manual Experiment 10:** the Boyle's-law method uses a 60 mL graduated syringe and added weights. Its apparatus context includes a syringe, wooden support block, piston/disc assembly and grease. The opening procedure removes the piston, applies grease, reinserts it and checks piston movement before taking readings. Grease is method-specific to this syringe/piston setup. [Experiment 10 source](https://ncert.nic.in/division/dek/pdf/Manual_Secondary_Stage_Physics_Laboratory_Kit-11%2612_EN.pdf#page=65).
- **Current LabVerse EXP-11 method:** traceability follows the 2025–26 NCERT Class XI Physics Laboratory Manual Experiment 11 (printed pp.90–93): connected mercury-filled tubes, Fortin barometer and measurement tools. It does not use the 2018 manual's grease-lubricated syringe method. [Official 2025–26 manual](https://ncert.nic.in/pdf/publication/sciencelaboratorymanuals/classXI/physics/kelm106.pdf#page=3). The inspected pages show the mercury U-tube arrangement and pressure/volume procedure.
- **RBSE boundary:** the reviewed RBSE source page 117 supplies the Boyle's-law task title only, not a detailed apparatus list. Same aim/title does not prove that RBSE uses the 2018 NCERT syringe method.

Thus grease is a source-supported component of an alternate NCERT kit-manual method, not a verified match for the current EXP-11 traceability method or an RBSE-prescribed apparatus.

## Repository changes

- Reclassified the existing KIT-047 candidate to the alternate-method boundary; kept it candidate-only and NOT_PROMOTED.
- Updated both 46-item unlinked-inventory snapshots consistently; current task link count remains zero.
- Added a row-level method evidence ledger at `data/catalogues/phase4_1_physics_kit_047_boyle_grease_method_boundary_2026_12_18.csv` and this report.
- Added KIT-047-specific boundary assertions to the Physics source-crosswalk validator and both unlinked-inventory/stockroom validators.
- Extended the existing Boyle-method regression test suite to verify alternate-method status and no task linkage.
- No canonical item, task sourceItemIds, operational link, asset, 3D model, simulation, scientific result or learner UI was added/changed.

## Open evidence gates

- RBSE-specific method equivalence: **NOT ESTABLISHED**; reviewed source page 117 is title-only.
- Grease composition/grade, packaging variant and material compatibility: **NOT VERIFIED**.
- Physical stock and procurement authenticity: **NOT VERIFIED / NOT AUTHENTICATED**.
- Rights to reproduce/adapt the NCERT manual: **NOT GRANTED**; the manual states ALL RIGHTS RESERVED.
- Qualified Physics and safety review: **PENDING**; no execution approval.
- The 2018 manual PDF page-image screenshot route was unavailable for selected pages. This report uses source text/readback and does not claim physical product-image verification.

## Phase and next work

Phase 4.1 remains **IN PROGRESS**. The next distinct existing candidate in the reviewed unlinked Physics queue is `NCERT-PHY-KIT-052 — Pinch clip`. Audit terminology/function equivalence between the kit item schedule's “pinch clip” and the resonance-tube method's “pinch cock”; do not infer physical equivalence from similar names.

The separate Phase 3 Android PWA field checklist remains outstanding. Preserve device-local drafts; do not clear site data or uninstall before the owner-run A2–A12 checks.
