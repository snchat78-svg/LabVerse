# Class XII Biology Botany Minor BN-01 — candidate evidence adjudication (2026-12-03)

## Canonical task identity
**RBSE-XII-BIO-BN-01 — Percentage pollen-germination**; Botany Minor / **BOTANY_MINOR_ANY_ONE**; practical-register row ordinal **26**, pages **144–147**. The existing canonical crosswalk and task-gap row are reused; no duplicate task row is created.

This document evaluates catalogue evidence and candidate apparatus roles only. It does not approve a pollen specimen, germination medium, incubation method, species identity, micrograph or measured result.

## Candidate-by-candidate evidence state
All ten source IDs are classified **ROLE_SUPPORT_ONLY_NOT_TASK_EQUIVALENT**.

| Source item ID | Catalogue label | Role boundary | Detail-page state |
|---|---|---|---|
| NCERT-BIO-WM-SPEC-005 | Glass Pipette | Volume-transfer support only | VISUALLY_CHECKED_CURRENT_UPLOAD |
| NCERT-BIO-WM-SPEC-006 | Cavity Slide | Microscopy carrier only | VISUALLY_CHECKED_CURRENT_UPLOAD |
| NCERT-BIO-WM-SPEC-007 | Dropping Bottle | Liquid-container support only | NOT_VISUALLY_CHECKED_THIS_PASS |
| NCERT-BIO-WM-SPEC-009 | Pasteur Pipette (Dropper) | Graduated liquid-transfer support only | NOT_VISUALLY_CHECKED_THIS_PASS |
| NCERT-BIO-WM-SPEC-031 | Forceps | Manual handling tool only | VISUALLY_CHECKED_CURRENT_UPLOAD |
| NCERT-BIO-WM-SPEC-043 | Glass Dropper with Rubber Bulb | Dropwise liquid-transfer support only | VISUALLY_CHECKED_CURRENT_UPLOAD |
| NCERT-BIO-WM-SPEC-057 | Test Tube | Sample-container support only | VISUALLY_CHECKED_CURRENT_UPLOAD |
| NCERT-BIO-WM-SPEC-060 | Cover Slips | Microscopy cover only | VISUALLY_CHECKED_CURRENT_UPLOAD |
| NCERT-BIO-WM-SPEC-073 | Glass Slide | Blank slide carrier only | VISUALLY_CHECKED_CURRENT_UPLOAD |
| NCERT-BIO-WM-SPEC-176 | Student Laboratory Microscope | Microscope hardware only | VISUALLY_CHECKED_CURRENT_UPLOAD |

Eight individual detail pages were already visually checked in the current uploaded copy (005, 006, 031, 043, 057, 060, 073 and 176). Two detail pages remain explicitly uninspected (007 and 009) and remain in the existing detail-audit queue. Index-page confirmation is not promoted to detail-page verification.

**Row-level evidence ledger:** [Open the ten candidate adjudication rows](data/catalogues/rbse_xii_biology_botany_minor_bn01_candidate_adjudication_2026_12_03.csv).

## Task-level evidence gap
The existing canonical gap register states that the pollen sample, germination medium/sucrose, incubation conditions and verified reference micrographs are not listed. The inventory entries are support equipment only: transfer pipettes/dropper, bottle, slide/cover slip, forceps, test tube and microscope. They do not identify pollen source/species or demonstrate a germination result.

No pollen species, source flower, sample freshness, medium composition/concentration, pH, incubation temperature/duration, microscope image, germination criterion, count or percentage result is invented. Existing BN-01 test-vector IDs remain DESIGN_ONLY; tests have not been run.

## Safety, provenance, stock and rights
- Forceps (SPEC-031) retain the source Sharp point hazard. Fragile status is preserved for the listed glass items.
- SPEC-176 is a Student Laboratory Microscope. Its source index heading incorrectly prefixes Permanent Slide; the item specification and page image show a microscope, not a slide.
- Official byte identity of the uploaded source variants remains unverified. Resource-specific reuse rights remain pending.
- Assets remain **NOT_CREATED / NOT_APPROVED**; physical stock remains **NOT_ESTABLISHED**.
- Qualified Botany/Biology review and source-backed method/result validation remain required.

## Phase status
- Phase 1.1: **IN PROGRESS**. BN-01 candidate roles are recorded; detail inspections for 007/009, source authentication, expert review and phase-exit checks remain open.
- Phase 2: **BLOCKED** pending source-authenticated pollen material/reference data, validated germination medium and conditions, known-ground-truth images/counts, rights review and expert/safety review.
- Phase 4.1 remains **IN PROGRESS** with four previously recorded qualified subject-review conflicts.
- Real 3D assets and scientific runtime remain **NOT STARTED**.

## Verification
Run node scripts/validate-rbse-xii-biology-botany-minor-bn01-candidate-adjudication.mjs. The validator reconciles all ten rows to source catalogue/index/detail/provenance records, confirms the eight/two detail state, forceps hazard, microscope index correction, existing task-gap boundary and next-task continuity. A pass means documentary integrity only, not scientific or biological validation.

**Next canonical task:** **RBSE-XII-BIO-BN-02 — Pollen-tube development on flower stigma**, Botany Minor / **BOTANY_MINOR_ANY_ONE**, practical-register row **27**, pages **144–147**. It retains the same ten source IDs; its existing gap states that flower/stigma sample, pollen source, medium and validated pollen-tube images are not provided.


## 2026-12-23 method comparator addendum

The earlier candidate adjudication records equipment roles only and remains valid as a ten-ID support-only review. A separate method comparison has now identified two non-RBSE NCERT variants with a 1000x boric-acid discrepancy (10 mg vs 10 g per 100 mL) and different observation times (10 vs 20 minutes). The RBSE row itself remains title-only. See [BN-01 method comparator report](PHASE_4_1_BIOLOGY_BN01_POLLEN_GERMINATION_METHOD_COMPARATOR_2026_12_23.md), [machine-readable comparator](../data/catalogues/rbse_xii_biology_bn01_pollen_germination_method_comparator_2026_12_23.csv), and [additional candidate triage](../data/catalogues/rbse_xii_biology_bn01_additional_candidate_triage_2026_12_23.csv). These sources do not promote the original ten IDs, create a recipe, approve reagent use or establish a scientific result. The two uninspected original item details (SPEC-007 and SPEC-009) remain queued.
