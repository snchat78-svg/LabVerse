# Phase 4.1 — Biology muscle and blood-cell visual-card role audit

**Date:** 24 December 2026  
**Items:** `NCERT-BIO-WM-SPEC-126` — Visual Card - Muscles; `NCERT-BIO-WM-SPEC-127` — Visual Card - Blood Cells  
**Existing RBSE task:** `RBSE-XI-BIO-SP-04` — Plant and animal cell/tissue slides  
**Decision:** retain both existing candidate IDs unchanged as supplementary visual references; neither is a verified tissue slide or blood smear.

## RBSE task evidence

The reviewed user-uploaded RBSE Class XI Biology 2026–27 practical source, `11_2027_copy.pdf`, pages **133–134**, lists the following under animal/plant tissue examples studied through temporary/permanent slides:
- muscle fibres;
- mammalian blood smear;
- alongside multiple plant cell/tissue examples and squamous epithelium.

Both page images were visually reviewed in this pass. Repository source-register row ordinal **38** records the upload receipt:
- SHA-256 `a1899f74bdf72303c0ada379c96b515f11ac3e61ba0d10c30f146b56e345a8c5`;
- byte count `23,343,499`;
- official Board byte identity: `NOT_VERIFIED`;
- page-image status: `PAGE_IMAGE_REVIEWED_IN_THIS_RUN`.

The uploaded page text/image is reviewed evidence about this copy only; it is not a byte-authenticated current Board-hosted binary.

## NCERT kit manual visual-aid evidence

The official NCERT *Manual of Secondary Stage Biology Laboratory Kit for Grades XI and XII* (2018), visual-aid contents table (PDF page 27 / printed xxvi), lists:
- **VA-43 — Photomicrographs of Skeletal, Smooth and Cardiac Muscle**, quantity 1 pc;
- **VA-44 — Blood cells**, quantity 1 pc.

These entries corroborate that the kit has visual-card categories relevant to muscle and blood-cell teaching. They do not establish that uploaded SPEC-126 or SPEC-127 is item-identical to the corresponding VA-43/VA-44 resource, and they do not transform photomicrographs into microscope slides.

## Independent NCERT Class XI Biology Laboratory Manual method context

The official NCERT *Laboratory Manual: Biology* for Class XI (2025–26), Exercise 5, provides separate learning processes:
- **Muscular tissue:** temporary stained preparation and observation of striated muscle fibres; permanent slides of smooth muscle and cardiac muscle are also observed (PDF pages 36–38).
- **Blood smear:** prepare a blood film, stain it, then observe RBCs, WBCs and platelets (PDF pages 35–36).

This evidence distinguishes visual photomicrographs from the actual practical slide preparation/observation. It does not authenticate the uploaded card details or prove physical stock.

Official references:
- NCERT Grade XI–XII kit visual-aid index: https://ncert.nic.in/division/dek/pdf/Manual_Secondary_Stage_Biology_Laboratory_Kit-11%2612_EN.pdf#page=27
- NCERT Class XI Biology Laboratory Manual, Exercise 5: https://www.ncert.nic.in/pdf/publication/sciencelaboratorymanuals/classXI/biology/kelm305.pdf#page=4
- Muscle fibre observation continuation: https://www.ncert.nic.in/pdf/publication/sciencelaboratorymanuals/classXI/biology/kelm305.pdf#page=5
- Cardiac muscle observation: https://www.ncert.nic.in/pdf/publication/sciencelaboratorymanuals/classXI/biology/kelm305.pdf#page=6

## Uploaded catalogue index evidence

| Item | Catalogue label | Printed page | Indexed PDF page | Category | Individual detail page |
|---|---|---:|---:|---|---|
| SPEC-126 | Visual Card - Muscles | 141 | 146 | VISUAL_CARD | NOT_VISUALLY_CHECKED_THIS_PASS |
| SPEC-127 | Visual Card - Blood Cells | 142 | 147 | VISUAL_CARD | NOT_VISUALLY_CHECKED_THIS_PASS |

Both index rows are visually confirmed on historical upload PDF page 4. Material and dimensions remain `NOT_VERIFIED`. Historic upload SHA-256 `9df41c69800ae3e8da8cac3fae265b8a6c4a4035e4deec16325c32b225309dcb` identifies only the uploaded variant, not the registered original NCERT specification.

### Detail-page recovery boundary

Available Library file `MSCL_copy.pdf` is a different 65-page PDF, SHA-256 `db08a381ed1d349dc6ee292c05610d74683cd65b1308223e8472cb4ca2fe5b9d`. It does not match the historical 199-page Biology-with-microscope upload and cannot substitute for indexed PDF pages 146 and 147. Neither SPEC-126 nor SPEC-127 detail page was inspected.

## Existing SP-04 candidate mappings preserved

The canonical practical crosswalk and dashboard/runtime task already contain **11** IDs, in this order:
- `NCERT-BIO-WM-SPEC-073`
- `NCERT-BIO-WM-SPEC-147`
- `NCERT-BIO-WM-SPEC-148`
- `NCERT-BIO-WM-SPEC-151`
- `NCERT-BIO-WM-SPEC-152`
- `NCERT-BIO-WM-SPEC-153`
- `NCERT-BIO-WM-SPEC-154`
- `NCERT-BIO-WM-SPEC-155`
- `NCERT-BIO-WM-SPEC-126`
- `NCERT-BIO-WM-SPEC-127`
- `NCERT-BIO-WM-SPEC-176`

The separate XI traceability row has one additional substep comparator, `NCERT-BIO-WM-SPEC-077`, for cheek-cell preparation. That ID and its comparator boundary remain exactly as previously recorded; it is not a slide or tissue specimen. This audit changes no IDs, order, counts or operational links in any of the three data layers.

## Role decisions

- SPEC-126: `EXISTING_CANDIDATE_VISUAL_REFERENCE_ONLY_NOT_TISSUE_SLIDE`.
- SPEC-127: `EXISTING_CANDIDATE_VISUAL_REFERENCE_ONLY_NOT_BLOOD_SMEAR`.
- Candidate ID state before/after: unchanged.
- Promotion: `NOT_PROMOTED`.
- Operational link change: `FALSE`.
- Inventory/stock change: `FALSE`.
- Source identity: historical upload is not authenticated against the registered original NCERT file.
- Detail pages: both uninspected.
- Rights: do not copy VA-43/VA-44 artwork or source photomicrographs. Any future LabVerse visual must be independently authored, reviewed and rights-cleared.
- Expert review: qualified Biology subject review remains required.
- Physical stock and safety approval: not established.

## Implementation and verification

Added a two-row role/evidence ledger, detailed report, deterministic validator, five focused tests and source-data CI wiring. The checks preserve canonical crosswalk count/order, the separate traceability-only SPEC-077 comparator, and dashboard/runtime IDs.

**No new task candidate, operational link, stock, method, procurement record, 3D model, simulator or user-facing visual was implemented.**

## Next exact work

Resume detail-audit queue order **103**: `NCERT-BIO-WM-SPEC-128` — Visual Card - Adaptation: Xeric (Animals). Compare it only to existing RBSE syllabus/task records after its own source identity and task evidence review. Keep SPEC-121 through SPEC-127 detail-page checks open until their matching historical source variant/detail pages are available via an authorized route.


## 2026-12-25 additive cross-view note

A later Phase 4.1 source audit added `NCERT-BIO-WM-SPEC-149` once to the current SP-04 candidate list. The canonical crosswalk and dashboard/runtime task now contain 12 IDs, with SPEC-149 appended after SPEC-176. The XI legacy traceability list keeps SPEC-077 as a separate cheek-cell preparation comparator and then appends SPEC-149, for 13 entries. This does not change the role or promotion boundary for SPEC-126/127: both remain unpromoted visual aids, not tissue slides or blood-smear slides.
