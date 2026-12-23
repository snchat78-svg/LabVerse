# Phase 4.1 — ZM-05 turbidity method comparators and candidate-role update

**Date:** 23 December 2026  
**Task:** RBSE-XII-BIO-ZM-05 — Turbidity of water samples  
**Decision:** Document two distinct NCERT source versions and both alternatives within each version. Add only two existing catalogue IDs as possible support roles. Do not implement an RBSE procedure, NTU meter workflow, sample-handling routine or scientific result.

## 1. RBSE task boundary

The RBSE 2026–27 upload maps Biology practical-register row 24 (pages 144–147) to “Study turbidity of water samples”. The upload remains title-only for this task; official byte identity/revision and detailed method are **NOT_VERIFIED**. Neither NCERT manual below is RBSE approval.

## 2. Two NCERT source versions — keep their alternatives separate

### A. NCERT Laboratory Manual: Biology, Class XII — Exercise 20

Official source: [NCERT Biology Class XII Laboratory Manual, Exercise 20](https://www.ncert.nic.in/pdf/publication/sciencelaboratorymanuals/classXII/biology/lelm212.pdf#page=13), printed pages 70–73.

**Variant A — Secchi’s Disc method (printed pp.70–72).** The source describes an iron disc of about six inches with a central weight and opposite hook, a rope, meter rod, alternating black/white paint and a paint brush. The disc is lowered until it disappears (A), then raised until it reappears (B); the mean X = (A+B)/2 is recorded in centimetres and repeated at different pond sites. The source interprets a larger X as lower relative turbidity / deeper photic zone. It explicitly says fieldwork must be under strict teacher supervision to prevent drowning.

**Variant B — measuring-cylinder sedimentation (printed pp.72–73).** The source calls for three 500 mL cylinders of the same height; about 2 litres are collected per source and 500 mL is placed in each cylinder, left undisturbed overnight. The output is sediment thickness and whether the water above is turbid, semiturbid or clear. It is not an NTU reading.

These are two alternatives in one manual; they are not the same method and must not be merged.

### B. Manual of Secondary Stage Biology Laboratory Kit, Grades XI–XII — Exercise 55

Official source: [NCERT Secondary Stage Biology Laboratory Kit Manual, Exercise 55](https://ncert.nic.in/division/dek/pdf/Manual_Secondary_Stage_Biology_Laboratory_Kit-11%2612_EN.pdf#page=127), printed pages 96–97. Front matter identifies the 2018 first edition/reprints, states **ALL RIGHTS RESERVED**, and says the manual is distributed only with its kit; permission to reproduce its content or illustrations is not recorded.

**Variant A — Secchi Disk method.** The manual lists a disc, rope of moderate thickness, metre rod, black and white paints and paint brush. It describes lowering the disc until the contrasting segments begin to disappear, measuring the rope length and repeating at different points of the water body. Greater visibility length indicates lower turbidity. The flowchart does not specify an output unit.

**Variant B — measuring cylinder / glass tumbler sedimentation.** The manual says to collect about 250 mL from each of two water bodies, transfer 100 mL into measuring cylinders or glass tumblers, leave them undisturbed overnight and compare settled sediment. More settled sediment is described as greater turbidity.

Do not collapse this 100 mL kit-manual method into the separate 500 mL same-height cylinder variant in the Class XII manual.

## 3. Existing catalogue candidate adjudication

The six original task IDs and their order are preserved:
- SPEC-003 Plastic Beaker
- SPEC-008 Measuring Cylinder
- SPEC-057 Test Tube
- SPEC-063 Watch Glass
- SPEC-068 Plastic Boxes
- SPEC-078 Digital Balance (Pocket)

Two additional **existing** inventory IDs are appended as **POSSIBLE_ROLE_OR_VARIANT**, not exact matches:
- **NCERT-BIO-WM-SPEC-036 — Rope:** catalogue text records cotton, 4 m length and 4 mm diameter. Both Secchi variants ask for a rope but do not establish a numeric minimum length/thickness; adequacy is unverified.
- **NCERT-BIO-WM-SPEC-076 — Painting Brush:** a possible support role for the paint brush in the Secchi variants; No. 1 synthetic-hair brush details are not a verified method fit.

Both added item detail pages remain explicitly uninspected; source identity has two uploaded variants and is not byte-authenticated. The links are one-to-many safe: these IDs retain their other existing task links.

### Existing vessel roles remain variant-bound

- In the Class XII manual’s 500 mL variant, SPEC-008’s largest listed size is 100 mL; it does **not** meet the required three same-height 500 mL cylinders.
- In the 2018 kit manual’s different 100 mL variant, SPEC-008 is a possible cylinder-role reference only; quantity/height fit is unresolved.
- SPEC-003 is a polypropylene beaker, not the 2018 manual’s glass tumbler; it remains a possible vessel-role reference only, not an exact glass-tumbler match.
- No Secchi disc assembly, iron weight/hook, metre/meter rod or black/white paint is established in the current Biology catalogue.

All eight candidate links remain candidate-only. Exact catalogue item IDs are still blank. Source-byte identity, resource-specific rights, physical stock, original asset approval and qualified Biology review remain open.

## 4. Measurement, field safety and implementation boundary

The catalogue has no turbidimeter/nephelometer or certified standards for an optical/NTU pathway; these NCERT comparator variants do not require them and neither reports NTU. Secchi variants use visibility length/depth; cylinder variants use sediment thickness/clarity observation. Do not generate NTU values, standard curves, calibration records, sample readings or conversions from these sources.

The Class XII manual specifically warns of drowning risk and requires strict teacher supervision for its pond field activity. Do not implement learner water-entry/collection steps or infer fieldwork approval. The kit manual’s Exercise 55 does not state an independent safety approval; no sample provenance or learner handling authorization is on file.

Both PDFs were reviewed through their text layers. PDF screenshots were attempted but the screenshot endpoint reported that the source PDFs were inaccessible, so no pixel-level page review is claimed. Exercise illustrations are not copied. Source reuse permission remains unverified for the Class XII manual and explicitly unrecorded for the 2018 kit manual.

## 5. Repository changes and verification contract

- Structured comparator ledger: [data/catalogues/rbse_xii_biology_zm05_water_turbidity_method_comparator_2026_12_23.csv](../data/catalogues/rbse_xii_biology_zm05_water_turbidity_method_comparator_2026_12_23.csv)
- Candidate ledger: [data/catalogues/rbse_xii_biology_zoology_major_zm05_candidate_adjudication_2026_12_03.csv](../data/catalogues/rbse_xii_biology_zoology_major_zm05_candidate_adjudication_2026_12_03.csv)
- Dashboard task read-model now links eight candidates while preserving the first six and all existing cross-task relationships.
- Practical-register crosswalk, Biology traceability/gap ledgers, and generated stockroom metadata audit are reconciled.
- Existing validators are extended; no duplicate validation system is introduced.
- Expected metadata: **515 catalogue records; 1,295 task-reference occurrences; 289 unique linked IDs; zero dangling references; 394 Biology practical candidate references.**
- Documentary evidence only: no calibrated measurement, physical inventory, sample, NTU result, approved method, 3D asset, runtime simulator or scientific/safety approval was created.

## Current phase and next task

Phase 1.1 remains **IN PROGRESS**; Phase 2 remains **BLOCKED**; Phase 3 remains **PARTIAL**; Phase 4 remains **DONE**; Phase 4.1 remains **IN PROGRESS**; Phases 5–6 remain **NOT STARTED**.

**Next exact task:** RBSE-XII-BIO-ZM-06 — Suspended particulate matter (SPM) in city air at different sites. Read its existing four-ID adjudication and gap report first; preserve SPEC-049, SPEC-068, SPEC-072 and SPEC-078. Do not infer a calibrated air sampler, flow meter, PM monitor or sample-conditioning method.
