# Phase 1.1 — Class XII Biology Zoology Minor ZN-01 next-task evidence audit (2026-12-04)

## Decision

After the completed Botany Minor BN-05 row 30 work unit, the next canonical Biology register row is **row ordinal 31**: **RBSE-XII-BIO-ZN-01 — “Blastula stage of mammalian embryonic development”** (RBSE practical register source text: “Study mammalian embryonic development at blastula stage”), pages 144–147, choice group **ZOOLOGY_MINOR_ANY_ONE**.

The row ordinal is a Biology-only 1-based register reference, not an item ID. The existing register-to-task crosswalk records one register row to one canonical task and supplies five existing candidate IDs. The dashboard inventory carries the same five IDs and row reference; no new IDs or duplicate task rows are needed.

## Existing candidate set (preserved in source order)

1. `NCERT-BIO-WM-SPEC-047` — Slide Box
2. `NCERT-BIO-WM-SPEC-073` — Glass Slide
3. `NCERT-BIO-WM-SPEC-060` — Cover Slips
4. `NCERT-BIO-WM-SPEC-125` — Visual Card - T.S. of Mammalian Blastocyst (Blastula stage)
5. `NCERT-BIO-WM-SPEC-176` — Student Laboratory Microscope

This is an inherited candidate list, not an approved bill of materials or proof that the task can be performed with these items.

## Evidence reconciliation

| Candidate | Current evidence | Safe interpretation |
|---|---|---|
| SPEC-047 Slide Box | Index label/page visually confirmed; individual detail not visually checked in the index audit; detail queue retains a pending visual inspection | Storage/support only; do not infer that a suitable blastula slide is present |
| SPEC-073 Glass Slide | Detail page previously visually checked; source describes plain glass slides | Generic slide support; no specimen or tissue content established |
| SPEC-060 Cover Slips | Detail page previously visually checked; fragile-glass caution retained | Generic microscopy support; not a biological specimen |
| SPEC-125 Blastocyst visual card | Index-only; individual specification/artwork page not visually inspected; provenance manifest says NOT_CREATED asset / no reuse permission | Label is relevant, but image content, accuracy, source licence and reuse permission are unverified; do not copy card artwork |
| SPEC-176 Student Laboratory Microscope | Detail page visually checked; source identifies a microscope, not a slide | Viewing instrument only. The source index heading’s “Permanent Slide” prefix is a known index-heading mismatch and must not be repeated as an item identity |

The five candidates remain `CANDIDATE_MATCH_NOT_EXPERT_VERIFIED`. The current task-gap register explicitly states that no verified embryo slide/specimen is established and the visual card remains index-only.

## Evidence and safety boundaries

- The Biology kit source is a user-uploaded copy with two distinct upload hashes; neither is authenticated as the official current source bytes.
- No mammalian species, embryonic stage series, slide preparation, staining/fixation method, specimen source, microscopy observations or expected result is established by this candidate list.
- No physical stock, procurement, calibration, learner handling permission, asset creation or reuse rights are established.
- Do not treat the five candidates as five mandatory apparatus items; the task may require an approved prepared reference or a rights-cleared original teaching aid, subject to expert review.
- Keep any future image/model asset original or individually licensed. Do not reproduce NCERT card artwork or source images without written permission.

## Exact next action

Perform a candidate-level evidence adjudication for **ZN-01** using these five existing IDs only. First visually inspect the individual detail pages for SPEC-047 and SPEC-125 (SPEC-073, SPEC-060 and SPEC-176 already have historical detail-page visual checks), then reconcile each against the current index audit, detail queue, asset provenance manifest and task-gap register. Preserve support-only distinctions and the index-heading mismatch. Only after that inspection should a row-level adjudication ledger/validator be considered.

## Phase status

- Phase 1.1: **IN PROGRESS**; this audit establishes the next task and recovers its exact existing candidate set, but does not complete candidate adjudication.
- Phase 2: **BLOCKED** pending authoritative method/source provenance, rights, item/specimen verification, biological safety review and qualified Biology approval.
- Phase 4.1: **IN PROGRESS**; four qualified subject-review conflicts remain.
- Real 3D assets and scientific runtime: **NOT STARTED**.

## Sources inspected

- `data/curriculum/rbse_2026_27_practical_register_xi_xii.csv` — Biology row 31 and exact RBSE source wording/page range.
- `data/catalogues/rbse_biology_practical_register_task_crosswalk_2026_11_30.csv` — canonical ZN-01 task, one-to-one row mapping and five IDs.
- `data/catalogues/biology_task_level_gap_register.csv` — task-specific evidence gaps and expert-review state.
- `data/catalogues/ncert_biology_with_microscope_index_audit_2026_11_10.csv` and `biology_with_microscope_detail_audit_queue_2026_11_10.csv` — item-level index/detail evidence.
- `data/catalogues/asset_provenance_license_manifest_2026_11_29.csv` and `docs/PHASE_1_1_ASSET_PROVENANCE_LICENSE_MANIFEST_2026_11_29.md` — source identity, rights and asset boundaries.
- `dashboard/data/inventory.json` — existing dashboard task linkage and register row reference.
