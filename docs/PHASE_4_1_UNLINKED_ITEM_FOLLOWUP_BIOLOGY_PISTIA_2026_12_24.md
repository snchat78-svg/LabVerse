# Phase 4.1 — Biology Pistia monocot spotting comparator follow-up

**Date:** 24 December 2026  
**Candidate:** `NCERT-BIO-WM-SPEC-140` — Embedded Specimen - Pistia  
**Target task:** `RBSE-XI-BIO-SP-02` — Identify plant/microbe specimen set  
**Decision:** append one **monocot specimen-identification comparator candidate only**; `CANDIDATE_MATCH_NOT_EXPERT_VERIFIED` / `NOT_PROMOTED`.

## Why this is a distinct next item

The frozen 8 December 2026 unlinked-inventory reconciliation records SPEC-140 with no existing task-candidate IDs and no task link in the current task read model. The stockroom item-level reconciliation likewise records it as having no existing task candidate reference. This follow-up is separate from the prior Salvinia Pteridophyte-group comparator; it uses independent monocot evidence.

## Uploaded catalogue row — limited evidence

The historical user-uploaded Biology-with-microscope catalogue records:
- index no. 140, label **Embedded Specimen - Pistia**;
- PDF p.162 / printed p.157;
- category `EMBEDDED_SPECIMEN`;
- source material and technical details: `NOT_VERIFIED`;
- quantity: one per indexed specimen;
- the index row was visually confirmed on PDF p.4 in the historical upload;
- individual item detail page: `NOT_VISUALLY_CHECKED_THIS_PASS`;
- historical upload SHA-256: `9df41c69800ae3e8da8cac3fae265b8a6c4a4035e4deec16325c32b225309dcb`.

That hash identifies the historical uploaded variant only. It does **not** authenticate the file against the registered original NCERT specification. The index row establishes the label in that upload, not the actual specimen's taxonomic identity, material, dimensions, physical form or provenance.

## Independent task and taxonomy evidence

The Board of Secondary Education Rajasthan's official Class XI Biology Practical syllabus for session 2025–2026 lists, in Section B (spotting), specimen identification including **one monocotyledon and one dicotyledon** (any eight from the listed set):  
https://rajeduboard.rajasthan.gov.in/anudeshika-etc/11_2026.pdf#page=138

The official NCERT *Manual of Secondary Stage Biology Laboratory Kit for Grades XI and XII* (2018) includes **Pistia** in Category (E), **Acrylic Embedded Specimens**. This is evidence that Pistia occurs in an NCERT Biology kit manual's embedded-specimen category; it is not the current procurement specification and does not authenticate the uploaded SPEC-140 row:  
https://ncert.nic.in/division/dek/pdf/Manual_Secondary_Stage_Biology_Laboratory_Kit-11%2612_EN.pdf#page=24

The USDA NRCS PLANTS Database classifies *Pistia stratiotes* L. (water lettuce) as Group **Monocot**, Class Liliopsida – Monocotyledons, Family Araceae:  
https://plants.sc.egov.usda.gov/plant-profile/PIST2

The Botanical Survey of India's 2024 *Flora of Nawegaon National Park and Nagzira Wildlife Sanctuary, Maharashtra* lists *Pistia stratiotes* under Araceae and describes its aquatic/marsh habitat and identifying morphology (PDF p.268):  
https://bsi.gov.in/uploads/documents/publications/e-publications/english/Flora_of_Nawegaon_National_Park_and_Nagzira_Wildlife_Sanctuary%2C_Maharashtra.pdf

Taken together, these sources support only a **monocot comparator candidate** for the existing spotting substep. They do not prove that the uploaded item is the same specimen as the 2018 manual, that its taxonomic label is correct, or that RBSE specifically requires Pistia rather than another suitable monocot specimen.

## Candidate decision and exact boundary

`NCERT-BIO-WM-SPEC-140` is appended once after the existing 17 candidate IDs (the original sixteen plus SPEC-139) in:
- `data/catalogues/rbse_xi_biology_traceability.csv`
- `data/catalogues/rbse_xi_biology_traceability_consolidated.csv`
- `data/catalogues/rbse_six_pack_task_index_traceability.csv`

The XI traceability and consolidated copy remain byte-identical. The relationship is `NCERT_MONOCOT_SPECIMEN_SPOTTING_COMPARATOR_CANDIDATE_ONLY`; decision remains `CANDIDATE_MATCH_NOT_EXPERT_VERIFIED`.

| Evidence | What it supports | What it does not support |
|---|---|---|
| RBSE official Class XI practical syllabus | One monocotyledon specimen is in the spotting identification set. | A specific requirement for Pistia. |
| NCERT 2018 Biology kit manual | Pistia appears in the Acrylic Embedded Specimens category. | Identity of the uploaded SPEC-140 page or current procurement specification. |
| USDA NRCS PLANTS Database | *Pistia stratiotes* is classified as a monocot. | That the uploaded specimen is actually *Pistia stratiotes*. |
| BSI 2024 flora | Species description and aquatic/marsh habitat comparator. | A physical sample, specimen provenance or RBSE acceptance. |
| Uploaded SPEC-140 index row | The historical uploaded index labels item 140 as “Embedded Specimen - Pistia”. | Detail-page confirmation, exact species, material, provenance or official byte identity. |

## Unchanged operational, safety and rights gates

- No canonical practical-register crosswalk candidate list or candidate count was changed.
- No dashboard `sourceItemIds`, runtime catalogue, stockroom link, task item page, physical stock, procurement record, method approval, specimen approval, simulator, result or 3D asset was changed.
- The frozen 8-Dec unlinked reconciliation remains unchanged.
- Candidate status remains `CANDIDATE_MATCH_NOT_EXPERT_VERIFIED`; promotion remains `NOT_PROMOTED`.
- Exact Pistia specimen identity, species label and suitability require qualified Biology review. Any live specimen handling or school use requires teacher/school safety approval.
- NCERT text and artwork are not copied. This report stores authored factual notes and source links only; reuse permission is not established.

## Verification and next exact work

A deterministic source-data validator and five focused regression tests were added, and the scientific source-data workflow now includes both. Exact-head source-data integrity workflow [#51586462284](https://github.com/snchat78-svg/LabVerse/actions/runs/51586462284) completed **SUCCESS** on implementation commit `1153464e32d0bb72df34013f7f8305489b4d73ec`: all 109 job steps completed; the Pistia validator, all five focused tests, inherited Salvinia validator/tests and final reagent-reference task-evidence audit passed. Dashboard checks [#51585857759](https://github.com/snchat78-svg/LabVerse/actions/runs/51585857759) also completed **SUCCESS** on the implementation/data commit.

**Next:** verify the exact-head source-data integrity run. Fix only any actual validator/test failures. Then continue BN-01 original Biology-with-microscope authentication only through a materially new authorized official NCERT/GeM route; do not repeat the refused route, use tender mirrors or request another upload. If BN-01 remains blocked, audit the next distinct unlinked item (starting with SPEC-138 only after its own official-source and task-substep audit). Do not repeat completed SPEC-033, SPEC-070, SPEC-074, SPEC-075, SPEC-077 or SPEC-139.