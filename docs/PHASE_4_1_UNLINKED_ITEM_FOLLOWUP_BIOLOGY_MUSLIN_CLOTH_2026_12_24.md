# Phase 4.1 — Biology Muslin Cloth candidate-only follow-up

**Date:** 24 December 2026  
**Item:** `NCERT-BIO-WM-SPEC-075` — Muslin Cloth  
**Historical state:** no task-candidate reference in the 8 December 2026 unlinked-inventory snapshot.  
**Decision:** append one **NCERT preparation-step comparator candidate only** to `RBSE-XI-BIO-BN-03`; **NOT_PROMOTED**.

## Why this item was selected

The frozen 8-Dec reconciliation records SPEC-075 with no existing task candidate. The current stockroom item-level audit still marks the record `NOT_LINKED`, with no linked task and no item page in the operational read model.

The historical uploaded Biology-with-microscope catalogue row says:
- item label: Muslin Cloth;
- PDF p.89 / printed p.84;
- material: **not specified**;
- dimensions: 150 × 150 mm;
- quantity: 1 piece;
- evidence: OCR text, with the item-index entry visually confirmed in that uploaded copy;
- individual detail page: `NOT_VISUALLY_CHECKED_THIS_PASS`;
- historical upload SHA-256: `9df41c69800ae3e8da8cac3fae265b8a6c4a4035e4deec16325c32b225309dcb`.

This hash identifies the historical uploaded variant only; the bytes are not authenticated as an official NCERT original. The material, weave, pore size/filter grade and practical suitability of the uploaded item have not been established. The listed dimensions are recorded as catalogue OCR, not as a verified measurement.

## Separate official NCERT method comparators

The official NCERT-hosted *Manual of Secondary Stage Biology Laboratory Kit, Grades XI and XII* (2018), Exercise 23, “To separate the plant pigments (chloroplast pigments) by paper chromatography” (printed p.38), lists muslin cloth in the requirements and describes filtering the ground leaf-pigment extract through muslin cloth to collect the filtrate. This is a **preparation-step comparator only**.

A separate official NCERT *Class XI Biology Laboratory Manual* for 2025–26, Exercise 23, independently lists muslin cloth and describes the same filtration substep. This corroborates the comparator role, but neither manual proves the historical uploaded SPEC-075 item is an NCERT-supplied kit item or that the registered RBSE practical uses the same method.

The relevant RBSE practical-register row is `RBSE-XI-BIO-BN-03` — “Separate plant pigments by paper chromatography” (source register row 9; PDF pages 132–133 in the current project crosswalk). The RBSE source title alone does not supply the full solvent composition, sample identity, filter specification or accepted reference chromatogram.

The 2018 manual front matter states **ALL RIGHTS RESERVED** and that the manual can be distributed only with its kit. No reuse permission or licence was established. Only a short paraphrase of the method role is recorded; no NCERT text, diagram or photograph is copied into the app or repository.

**Visual-review limit:** screenshots of the relevant pages from both official NCERT PDFs could not be retrieved in this pass. Only their extracted text layers were reviewed. No image-based page inspection is claimed.

## Candidate decision and exact boundary

| Target task | Candidate relationship | Supported scope | Explicitly not established |
|---|---|---|---|
| `RBSE-XI-BIO-BN-03` — Separate plant pigments by paper chromatography | `NCERT-BIO-WM-SPEC-075` appended once as `NCERT_PREPARATION_STEP_COMPARATOR_CANDIDATE_ONLY`. | Filtering ground leaf-pigment extract through muslin cloth to collect filtrate before chromatography. | Exact kit identity, cloth material/weave/filter grade, whether 150 × 150 mm is adequate, physical stock, RBSE method equivalence, solvent identity/composition, pigment/sample correctness, chromatogram bands, Rf values or experimental result. |

The candidate ID is appended after the six pre-existing IDs, with their original order preserved, in:
- `data/catalogues/rbse_xi_biology_traceability.csv`
- `data/catalogues/rbse_xi_biology_traceability_consolidated.csv`
- `data/catalogues/rbse_six_pack_task_index_traceability.csv`

The XI Biology traceability file and its consolidated copy remain byte-identical. The canonical practical-register crosswalk and dashboard `sourceItemIds` remain unchanged. The separate candidate-adjudication and gap ledgers are not reclassified by this preparation-step note.

## Unchanged gates

- SPEC-075 remains a user-uploaded candidate, not byte-authenticated against NCERT. Its individual specification page was not visually checked.
- No physical stock, procurement, inventory link, operational task link, canonical crosswalk mapping, task runtime `sourceItemIds`, method approval, chromatography reference data, asset, simulator or scientific result was created.
- No solvent handling is authorized by this note. Any future practical requires qualified Biology/teacher review plus school-laboratory ventilation, fire and chemical-safety controls.
- NCERT reuse rights remain unestablished. The 2018 manual's all-rights-reserved and kit-only distribution conditions remain visible.

**Phase states remain:** Phase 1.1 IN PROGRESS; Phase 2 BLOCKED; Phase 3 PARTIAL; Phase 4 DONE; Phase 4.1 IN PROGRESS; Phases 5–6 NOT STARTED.

## Next exact work

**Priority 1 remains BN-01 source authentication.** A fresh check found the registered Biology-with-microscope specification listed on NCERT's official DEK specification-documents page, but the actual attachment bytes could not be retrieved in this pass. Preserve the two historical source fingerprints independently. Do not repeat the refused GeM runner route, use a tender mirror, merge hashes or request another upload. Continue only through a materially different authorized official NCERT/GeM route that returns the complete original bytes. Then record exact size/page count/SHA-256, reconcile cover/index/edition, and inspect SPEC-007 (PDF p.16) and SPEC-009 (PDF p.18). Keep the 10 mg versus 10 g boric-acid discrepancy and live pollen method blocked pending authoritative source/corrigendum and qualified Botany review.

If BN-01 remains blocked, continue with the next distinct unlinked Phase 4.1 item only after its own official-source and task-substep evidence audit. Do not repeat completed SPEC-033, SPEC-070, SPEC-077 or SPEC-075.
