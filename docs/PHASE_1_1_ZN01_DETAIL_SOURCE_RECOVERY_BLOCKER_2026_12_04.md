# Phase 1.1 — ZN-01 detail-source recovery diagnosis (2026-12-04)

## Disposition

**BLOCKED at source-byte acquisition.** This is an evidence-based blocker diagnosis, not a completed ZN-01 candidate adjudication. No catalogue item has been promoted, no task IDs have been added, and no scientific method, specimen, result, permission or 3D asset has been invented.

Repository default branch: `main`. Head observed before this work unit: `bf0dd554d086deee7fc77bbefb2b15aaf9673ea9`.

## Exact active curriculum task

- Canonical task: **RBSE-XII-BIO-ZN-01 — Blastula stage of mammalian embryonic development**.
- RBSE Class XII Biology practical-register row ordinal: **31** (Biology-row ordinal, not a stockroom item ID); source: `12_2027_copy.pdf`, pages **144–147**.
- Choice group: `ZOOLOGY_MINOR_ANY_ONE`.
- Existing crosswalk relationship: one register row to one canonical task; preserve the five existing candidate IDs and their order:
  1. `NCERT-BIO-WM-SPEC-047` — Slide Box
  2. `NCERT-BIO-WM-SPEC-073` — Glass Slide
  3. `NCERT-BIO-WM-SPEC-060` — Cover Slips
  4. `NCERT-BIO-WM-SPEC-125` — Visual Card - T.S. of Mammalian Blastocyst (Blastula stage)
  5. `NCERT-BIO-WM-SPEC-176` — Student Laboratory Microscope

The existing row is in `data/catalogues/rbse_biology_practical_register_task_crosswalk_2026_11_30.csv`; its task-level gaps are in `data/catalogues/biology_task_level_gap_register.csv`. The earlier [ZN-01 next-task audit](PHASE_1_1_CLASS_XII_BIOLOGY_ZOOLOGY_MINOR_ZN01_NEXT_TASK_EVIDENCE_AUDIT_2026_12_04.md) is retained as the source of the exact row and candidate ordering.

## Two pending detail-page checks

| Existing ID | Catalogue locator | Current evidence state | Required boundary |
|---|---|---|---|
| `NCERT-BIO-WM-SPEC-047` | Detail PDF page **54**, printed page **59** | Index label/page confirmed; detail row is OCR-derived and `NOT_VISUALLY_CHECKED_THIS_PASS` | The “Slide Box” label establishes storage support only; it does not establish that a suitable blastula slide exists |
| `NCERT-BIO-WM-SPEC-125` | Detail PDF page **140**, printed page **145** | Index label/page confirmed; `INDEX_ONLY; individual specification page not OCR-verified`; dimensions/material are `NOT_VERIFIED` | The title does not verify the card artwork, contents, scientific accuracy or licence; do not copy NCERT artwork |

The index audit confirms the index labels and page locators only; it explicitly does not verify technical details on each item page. The two pending pages must be visually inspected from an authenticated/recoverable complete PDF before their records can be upgraded.

The other three existing candidates remain support-only pending expert review: SPEC-073 is a generic glass slide; SPEC-060 is a cover slip with fragile-glass caution; SPEC-176 is a **Student Laboratory Microscope**, not a permanent slide or specimen. The known index-heading mismatch on SPEC-176 must not be propagated as its item identity.

## Source recovery findings

1. `data/catalogues/source_pdf_registry_2026_11_10.csv` records two user-uploaded Biology-with-microscope variants, each **59,620,970 bytes / 199 pages**, with distinct SHA-256 fingerprints:
   - earlier copy: `c88112e9013d37028091214dc5473eb81af6bf6cc54e71b266aee779826517d2`
   - current index-audit copy: `9df41c69800ae3e8da8cac3fae265b8a6c4a4035e4deec16325c32b225309dcb`
   The hashes differ. Preserve both variant records; equal byte count/page count is not byte identity. Neither upload is authenticated as the official NCERT bytes.
2. `source_pdf_registry` and upload receipts state that these binaries were **not committed to GitHub**. The repository contains derived catalogues and audit records, not the original 59.6 MB PDF bytes.
3. The accessible Library PDF listing in this run returned eight PDFs and did **not** contain either Biology-with-microscope filename. A targeted Library content search for the Slide Box and blastocyst card also did not return the source PDF.
4. The official attachment URL already recorded by the project, `https://ncert.nic.in/division/dek/pdf/SSBK_with_Microscope.pdf`, was attempted again on 2026-12-04 and was inaccessible through the current retrieval route. The existing [Kit Box source-recovery report](PHASE_1_1_BIOLOGY_KIT_BOX_SOURCE_RECOVERY_2026_11_22.md) records the previous large-file retrieval failure as well.

**Conclusion:** neither page 54 nor page 140 was inspected in this work unit. Do not convert OCR/index evidence into verified specification detail. No repeat upload is requested; continue using the existing source registry and recovery routes.

## Scientific, rights and safety boundary

- No mammalian species, embryo source, exact blastula specimen/slide identity, developmental series, stain/fixative, preparation steps, microscope settings, observations, expected result or measured result is established by the current candidate set.
- A slide box, plain slide, cover slips and microscope cannot be represented as an actual embryo specimen.
- SPEC-125 has no recorded reuse permission; no card artwork or 3D asset is approved or created.
- Candidate physical stock remains `NOT_ESTABLISHED`; asset state remains `NOT_CREATED` / `NOT_APPROVED`; source-byte identity and rights remain open.
- Qualified Biology review, specimen/method provenance, rights and hazard/learner-use review remain gates. Phase 2 must stay blocked.

## Product-direction guardrail

The canonical product brief remains the controlling target: three subject stockrooms, one shared source-aware inventory, empty workbench and open-ended supported assembly; eventual scene, observations, analysis and notebook must share one deterministic experiment state. A catalogue placeholder, card image or decorative animation is not a real 3D object or scientific simulation. This source-recovery work does not claim those runtime capabilities exist.

## Precise next action

Recover a complete copy of the already-registered Biology-with-microscope PDF through an existing accessible source route (or retry the official attachment route when it becomes accessible). Record the exact bytes and SHA-256 first; retain both historical fingerprints. Then visually inspect **PDF pages 54 and 140** (printed pages 59 and 145), compare only visible specification details, update the index/detail audit and provenance records, and only then perform ZN-01 candidate-level adjudication with its dedicated ledger/validator. Do not add a new item ID or promote the card art without rights review.

## Verification

- Live GitHub reads confirmed the current task/candidate IDs, source catalogue locators, historic source fingerprints, provenance register and phase gates.
- Library inventory/search did not expose the Biology kit PDF; the current official URL could not be opened.
- No source-page visual audit or candidate-level validator was run because the original bytes were unavailable.
- The active pointer in `NEXT_WORK_REGISTER_2026_11_10.md` was stale (it still named ZM-04); the tracking update replaces it with the ZN-01 source-recovery task. No CI PASS is claimed for this documentation-only diagnosis.
