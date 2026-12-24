# Phase 4.1 — Biology Marsilea fern-allied Pteridophyte comparator follow-up

**Date:** 24 December 2026  
**Candidate:** `NCERT-BIO-WM-SPEC-138` — Embedded Specimen - Marsilea  
**Target task:** `RBSE-XI-BIO-SP-02` — Identify plant/microbe specimen set  
**Decision:** append one **fern-allied Pteridophyte comparator candidate only**; `CANDIDATE_MATCH_NOT_EXPERT_VERIFIED` / `NOT_PROMOTED`.

## Why SPEC-138 is the next distinct unit

The frozen 8 December 2026 unlinked-inventory reconciliation records SPEC-138 with no existing task-candidate IDs and no task link in the runtime task read model. The stockroom unlinked reconciliation also records no existing task candidate reference. This is a separate candidate from SPEC-139 Salvinia and SPEC-140 Pistia; each has independent taxonomy and task-evidence boundaries.

## Uploaded catalogue row — index-only evidence

The historical user-uploaded Biology-with-microscope catalogue records:
- index no. 138, label **Embedded Specimen - Marsilea**;
- PDF p.160 / printed p.155;
- category `EMBEDDED_SPECIMEN`;
- source material and dimensions/technical details: `NOT_VERIFIED`;
- quantity: one per indexed specimen;
- index entry visually confirmed on uploaded PDF p.4;
- individual item detail page: `NOT_VISUALLY_CHECKED_THIS_PASS`;
- historical upload SHA-256: `9df41c69800ae3e8da8cac3fae265b8a6c4a4035e4deec16325c32b225309dcb`.

That hash identifies only this historic uploaded variant. It does **not** establish byte identity with the registered original NCERT specification. The index entry establishes the label in that uploaded copy, not the actual specimen's species, source material, dimensions, preservation method, label accuracy or provenance.

## Independent NCERT and Botanical Survey of India evidence

The official NCERT *Manual of Secondary Stage Biology Laboratory Kit for Grades XI and XII* (2018) lists **Marsilea** as item 5 under Category (E), **Acrylic Embedded Specimens** (printed page xxiii). The same manual's Exercise 51 uses Marsilea among the embedded materials to study ecological adaptations in hydric and xeric plants. This supports the manual's educational/kit context for Marsilea; it is not the present procurement specification and does not authenticate the uploaded SPEC-138 detail page:  
https://ncert.nic.in/division/dek/pdf/Manual_Secondary_Stage_Biology_Laboratory_Kit-11%2612_EN.pdf#page=24

The Botanical Survey of India Species Datasheet identifies **`Marsilea quadrifolia L.`** and records class Equisetopsida, subclass Polypodiidae, order Salviniales, family Marsileaceae and genus Marsilea. It also records North India and peninsular India within the species distribution and lacustrine/riverine habitat:  
https://bsi.gov.in/uploads/userfiles/file/Chromosome%20Database/Species%20data/Pteridophytes/Marsilea%20quadrifolia.pdf

The Botanical Survey of India's Pteridophytes section describes the Indian Pteridophyte group as **ferns and fern-allies**:  
https://bsi.gov.in/page/en/pteridophytes

Taken together, these sources support Marsilea as a **fern-allied Pteridophyte group comparator**. They do not establish that the uploaded acrylic object is *Marsilea quadrifolia*, or that it is an exact specimen for an RBSE spotting station.

## RBSE task boundary

The repository's reviewed RBSE 2026–27 Class XI practical-register crosswalk records `RBSE-XI-BIO-SP-02` as the plant/microbe specimen-identification task and includes **Fern** in the task scope. The underlying project source record cites the uploaded `11_2027_copy.pdf`, pages 133–134, and keeps its official-byte identity status `NOT_VERIFIED`. The candidate link is therefore limited to the fern/Pteridophyte substep and does not certify the uploaded syllabus PDF against a current Board-hosted binary.

Marsilea is not claimed as the exact same fern material as the NCERT visual aid **Dryopteris (Fern)**. The 2018 NCERT manual separately lists Dryopteris as a fern visual card and Marsilea as an embedded specimen. Preserve that distinction.

## Candidate decision and exact boundary

`NCERT-BIO-WM-SPEC-138` is appended once after the existing 18 SP-02 candidates (the original 16 plus SPEC-139 and SPEC-140) in:
- `data/catalogues/rbse_xi_biology_traceability.csv`
- `data/catalogues/rbse_xi_biology_traceability_consolidated.csv`
- `data/catalogues/rbse_six_pack_task_index_traceability.csv`

The XI traceability and consolidated copy remain byte-identical. Relationship: `NCERT_PTERIDOPHYTE_FERN_ALLY_GROUP_COMPARATOR_CANDIDATE_ONLY`. Status: `CANDIDATE_MATCH_NOT_EXPERT_VERIFIED`; promotion: `NOT_PROMOTED`.

| Evidence | What it supports | What it does not support |
|---|---|---|
| RBSE 2026–27 project task record | Fern is within SP-02's task scope. | Board-hosted binary authentication or a requirement for Marsilea. |
| NCERT Biology Kit Manual | Marsilea is listed as an acrylic embedded specimen; Exercise 51 uses it in hydric/xeric adaptation study. | Identity of the uploaded SPEC-138 object or current procurement equivalence. |
| BSI Marsilea species datasheet | Taxonomic comparator for Marsilea / Marsileaceae / Salviniales / Polypodiidae. | That the uploaded object is *M. quadrifolia*. |
| BSI Pteridophytes section | Ferns and fern-allies are the Pteridophyte group context. | That Marsilea replaces a Dryopteris fern station. |
| Uploaded SPEC-138 index row | The historic upload labels item 138 “Embedded Specimen - Marsilea”. | Detail-page confirmation, exact species, material, provenance or official byte identity. |

## Unchanged operational, safety and rights gates

- No canonical practical-register crosswalk candidate list or candidate count was changed.
- No dashboard/runtime `sourceItemIds`, stockroom task link, task item page, physical stock, procurement record, exact specimen approval, method approval, safety approval, simulator, result or 3D asset was changed.
- The frozen 8-Dec unlinked inventory and stockroom reconciliations remain unchanged.
- Candidate status remains `CANDIDATE_MATCH_NOT_EXPERT_VERIFIED`; promotion remains `NOT_PROMOTED`.
- Actual specimen identity, species label, source and suitability require qualified Biology review. Live specimen handling/school use requires teacher/school safety approval.
- NCERT manual artwork, photos, specimen images and copied manual text are not included. Only authored factual notes and source links are recorded; reuse permission is not established.

## Verification and next exact work

A deterministic validator and five focused regression tests were added; both push and pull-request source-data CI filters and validation steps include this unit. Exact-head source-data integrity workflow [#51588579086](https://github.com/snchat78-svg/LabVerse/actions/runs/51588579086) completed **SUCCESS** on implementation SHA `f4bed1050e99c5aee85a22cc3f6710f0c7c0c3c8`: all 111 steps completed. The Marsilea validator, all five focused tests, both prior Salvinia/Pistia validators and test pairs, and the final reagent-reference task-evidence audit passed.

**Next:** resume BN-01 original Biology-with-microscope specification authentication only through a materially new authorized official NCERT/GeM route. Do not repeat refused GeM endpoints, use tender mirrors, or request a re-upload. If BN-01 remains blocked, the next audit target is **SPEC-121 — Visual Card: Mitosis**. First compare its visual-card modality with the RBSE SP-05 permanent-slide requirement; do not map it as a replacement or candidate unless a task substep is independently supported. Do not repeat completed SPEC-033, SPEC-070, SPEC-074, SPEC-075, SPEC-077, SPEC-138, SPEC-139 or SPEC-140.
