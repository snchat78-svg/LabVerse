# Phase 4.1 — Biology Toothpick candidate-only follow-up

**Date:** 24 December 2026  
**Item:** `NCERT-BIO-WM-SPEC-077` — A Box of Toothpicks  
**Historical state:** no task-candidate reference in the 8 December 2026 unlinked inventory snapshot.  
**Decision:** append one **NCERT preparation-step comparator candidate only** to `RBSE-XI-BIO-SP-04`; **NOT_PROMOTED**.

## Why this item was selected

The frozen 8-Dec reconciliation records SPEC-077 with no task-candidate reference. The current stockroom audit still marks the record `NOT_LINKED`, with no task links, and says its item page is not present in the operational read model.

The uploaded Biology-with-microscope catalogue row describes a wooden toothpick with one pointed end, length 63 mm and quantity one box of 100. It points to **PDF p.91 / printed p.86** of the historical uploaded variant and records SHA-256 `9df41c69800ae3e8da8cac3fae265b8a6c4a4035e4deec16325c32b225309dcb`. This is still a user-uploaded candidate, **not byte-authenticated against NCERT**. Its detail-page field remains `NOT_VISUALLY_CHECKED_THIS_PASS`; the catalogue's index audit is not an individual item-page inspection. No physical stock or procurement was checked.

## Separate official NCERT comparator

The official NCERT-hosted *Manual of Secondary Stage Biology Laboratory Kit, Grades XI and XII* (2018) is available at:

https://ncert.nic.in/division/dek/pdf/Manual_Secondary_Stage_Biology_Laboratory_Kit-11%2612_EN.pdf

Exercise 5, “To prepare and study temporary slides of animal tissues” (printed p.4), lists a toothpick among the tools and describes using its broad end to collect cheek epithelial cells for a temporary squamous-epithelium slide. This supports only a **preparation-step comparator** relevant to the squamous-epithelium component of the RBSE spotting task. It does not prove that the candidate toothpick is a supplied NCERT kit item, that RBSE prescribes this exercise, or that this is an approved RBSE procedure.

The comparator manual's front matter states **ALL RIGHTS RESERVED** and that it is distributed only with its kit. No reuse permission or licence has been established. No NCERT text, diagram or photograph has been copied into the app or repository. The PDF screenshot endpoint was unavailable in this pass; only the extracted text layer was reviewed.

## Candidate decision and exact boundary

| Target task | Candidate relationship | Boundary |
|---|---|---|
| `RBSE-XI-BIO-SP-04` — Identify plant and animal cell/tissue slides | `NCERT-BIO-WM-SPEC-077` added once as `NCERT_PREPARATION_STEP_COMPARATOR_CANDIDATE_ONLY`. | Support is limited to the cheek-cell preparation substep associated with squamous epithelium in the separate NCERT comparator. The toothpick is not itself a slide/specimen and does not establish the RBSE spotting method. |

The existing XI Biology candidate IDs were preserved and SPEC-077 appended once in:
- `data/catalogues/rbse_xi_biology_traceability.csv`
- `data/catalogues/rbse_xi_biology_traceability_consolidated.csv`
- `data/catalogues/rbse_six_pack_task_index_traceability.csv`

The XI file and its consolidated copy remain byte-identical. No other task candidate row was changed.

## Unchanged gates

- The canonical Biology practical-register crosswalk, dashboard `sourceItemIds`, stockroom inventory, source catalogue, item-level audit and both frozen 8-Dec snapshots remain unchanged.
- No physical stock, procurement, live sampling, specimen approval, consent/biosafety/teacher clearance, Biology expert approval, rights permission, original 3D asset, simulator, measurement or scientific result was created.
- SPEC-077 remains a user-uploaded candidate, not byte-authenticated against NCERT. Its individual detail page was not visually checked in this pass; do not infer specifications beyond the catalogue OCR.
- The toothpick's pointed end and human cheek-cell comparator mean live use remains blocked pending qualified review and appropriate institutional/teacher authorization.

**Phase states remain:** Phase 1.1 IN PROGRESS; Phase 2 BLOCKED; Phase 3 PARTIAL; Phase 4 DONE; Phase 4.1 IN PROGRESS; Phases 5–6 NOT STARTED.

**Primary next task:** recover/authenticate the registered Biology-with-microscope original through a materially different authorized official NCERT/GeM route; preserve both historical hashes separately; then reconcile cover/index/version and inspect SPEC-007 (PDF p.16) and SPEC-009 (PDF p.18) for BN-01. Do not repeat the refused GeM runner route, use tender mirrors, merge hashes, or request another upload. Keep the 10 mg vs 10 g boric-acid discrepancy and live pollen practical blocked until authoritative source/erratum and qualified Botany review.


## 2026-12-25 additive traceability note

A later Phase 4.1 audit added `NCERT-BIO-WM-SPEC-149` exactly once after SPEC-077 in the legacy XI and six-pack candidate lists for SP-04. This does not change the 24-Dec Toothpicks decision or promote SPEC-077: the cheek-cell preparation comparator remains candidate-only, and the canonical dashboard/crosswalk still does not include SPEC-077.
