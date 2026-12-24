# Phase 4.1 — Biology Salvinia plant-group comparator follow-up

**Date:** 24 December 2026  
**Candidate:** `NCERT-BIO-WM-SPEC-139` — Embedded Specimen - Salvinia  
**Target task:** `RBSE-XI-BIO-SP-02` — Identify plant/microbe specimen set  
**Decision:** append one **Pteridophyte-group spotting comparator candidate only**; `CANDIDATE_MATCH_NOT_EXPERT_VERIFIED` / `NOT_PROMOTED`.

## Why this is the next distinct item

The frozen 8 December 2026 unlinked-inventory reconciliation records SPEC-139 with no existing task-candidate IDs and no task link in the current task read model. The current item-level stockroom audit also records it as `NOT_LINKED`, with no linked task and no item page in the operational read model.

The historical user-uploaded Biology-with-microscope catalogue row records:
- index no. 139, label **Embedded Specimen - Salvinia**;
- PDF p.161 / printed p.156;
- category `EMBEDDED_SPECIMEN`;
- source material and technical dimensions: `NOT_VERIFIED`;
- quantity: one per indexed specimen;
- index row visually confirmed in the uploaded variant on PDF p.4;
- individual item detail page: `NOT_VISUALLY_CHECKED_THIS_PASS`;
- historical upload SHA-256: `9df41c69800ae3e8da8cac3fae265b8a6c4a4035e4deec16325c32b225309dcb`.

That hash identifies the historical user-uploaded variant only. It does **not** authenticate this copy against the registered original NCERT specification. The page index confirms only the item label in that upload; the specimen itself, its exact taxonomic identity, provenance, physical form, material and label accuracy remain unverified.

## Official syllabus and NCERT taxonomy comparator

The Board of Secondary Education Rajasthan's official Class XI Biology practical syllabus for session 2025–2026 lists **Fern** in Section B, spotting item 2 among the plant/microbe specimens (PDF page 6 of 7):  
https://rajeduboard.rajasthan.gov.in/anudeshika-etc/11_2026.pdf#page=138

The official NCERT Class XI Biology textbook, Chapter 3 **Plant Kingdom**, Reprint 2026–27, Figure 3.3 (printed p.31) is captioned as **Pteridophytes** and depicts Selaginella, Equisetum, Fern and Salvinia in the same figure:  
https://ncert.nic.in/textbook/pdf/khbo103.pdf#page=9

The screenshot of NCERT printed p.31 was visually inspected in this pass. This gives a current official NCERT taxonomy/group comparator for Salvinia in the Pteridophytes context. It does not establish that the RBSE spotting station specifically requires Salvinia, that the uploaded SPEC-139 is the official kit specimen, or that it can replace whichever fern material a teacher/examiner chooses.

The official NCERT textbook terms restrict republication and inclusion in digital content packages/software without written permission. This repository stores only source links and brief factual evidence notes: no NCERT illustration, photo, textbook page image or copied lesson text is incorporated into LabVerse. Any future LabVerse visual must be independently created and checked for scientific accuracy.

## Candidate decision and exact boundary

`NCERT-BIO-WM-SPEC-139` is appended once at the end of the existing candidate ID list for `RBSE-XI-BIO-SP-02` in:
- `data/catalogues/rbse_xi_biology_traceability.csv`
- `data/catalogues/rbse_xi_biology_traceability_consolidated.csv`
- `data/catalogues/rbse_six_pack_task_index_traceability.csv`

The XI traceability and consolidated copy remain byte-identical. The relation is `NCERT_PTERIDOPHYTE_GROUP_SPOTTING_COMPARATOR_CANDIDATE_ONLY`. Existing 16 candidate IDs and their order are preserved.

| Evidence | What it supports | What it does not support |
|---|---|---|
| RBSE official spotting list | Fern is one of the requested plant/microbe spotting groups. | A specific requirement for Salvinia or for a particular kit-supplied embedded specimen. |
| NCERT Figure 3.3, printed p.31 | Salvinia is presented in NCERT's Pteridophytes figure alongside Fern. | That SPEC-139 is an exact RBSE/NCERT physical item or approved substitute. |
| Uploaded SPEC-139 index row | The historical upload labels item 139 as “Embedded Specimen - Salvinia”. | Detail-page confirmation, material, specimen identity/provenance, physical stock or official byte identity. |

## Unchanged operational, safety and rights gates

- No canonical practical-register crosswalk candidate list or candidate count was changed.
- No dashboard `sourceItemIds`, runtime catalogue, stockroom link, task item page, physical stock, procurement record, method approval, specimen approval, simulator, result or 3D asset was changed.
- The frozen 8-Dec unlinked reconciliation remains unchanged.
- Candidate status remains `CANDIDATE_MATCH_NOT_EXPERT_VERIFIED`; promotion remains `NOT_PROMOTED`.
- Salvinia's precise specimen form and species identity require qualified Biology review. Any live specimen handling or school use requires teacher/school safety approval; do not infer permissions or availability from an index row.
- NCERT artwork/text is not copied. Reuse permission is not established.

## Phase state and next exact work

Phase states remain: Phase 1.1 IN PROGRESS; Phase 2 BLOCKED; Phase 3 PARTIAL; Phase 4 DONE; Phase 4.1 IN PROGRESS; Phases 5–6 NOT STARTED.

**Verification completed:** source-data integrity run #606 (`51580327830`) completed SUCCESS on exact main SHA `75d9d92baff65160068453e7ae974336d735ae43`; all 104 numbered steps passed, including the Salvinia validator, its focused regression test, and the final reagent-reference audit. See https://github.com/snchat78-svg/LabVerse/actions/runs/51580327830

**Next:** resume BN-01 original Biology-with-microscope specification authentication only through a materially different authorized official NCERT/GeM route. Keep historical file fingerprints separate; do not repeat the refused GeM runner route, use tender mirrors or request another upload. If still blocked, select another distinct unlinked Phase 4.1 item only after its own official-source/task-substep audit. Do not repeat SPEC-033, SPEC-070, SPEC-074, SPEC-075, SPEC-077 or SPEC-139.
