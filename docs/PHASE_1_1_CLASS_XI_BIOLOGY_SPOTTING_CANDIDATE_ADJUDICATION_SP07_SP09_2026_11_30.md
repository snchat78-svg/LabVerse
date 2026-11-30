# Phase 1.1 — Class XI Biology spotting candidate adjudication: SP-07 to SP-09

**Date:** 2026-11-30  
**Scope:** Existing canonical tasks `RBSE-XI-BIO-SP-07`, `SP-08` and `SP-09` only.  
**Status:** Candidate relationships adjudicated at catalogue-label level; no candidate promoted or approved.

## Source basis

- Existing task-level candidate IDs from `data/catalogues/biology_task_level_gap_register.csv`.
- RBSE source rows 43, 44 and 45 and page-image-reviewed task wording from `data/catalogues/rbse_biology_practical_register_task_crosswalk_2026_11_30.csv`, source PDF `11_2027_copy.pdf`, pages 133–134.
- The complete 177-row Biology-with-microscope item catalogue and 177-row per-item index/detail audit.
- Historical index audit hash remains `9df41c69800ae3e8da8cac3fae265b8a6c4a4035e4deec16325c32b225309dcb`. It confirms indexed labels/pages in a user-uploaded variant, not official NCERT endpoint byte identity.

## Decisions

| Canonical task | Existing candidates | Direct source-label | Possible role/variant | No verified equivalent | Requirement gaps |
|---|---:|---:|---:|---:|---:|
| SP-07 Experimental setups | 10 | 0 | 8 | 2 | 4 |
| SP-08 Human skeleton and joints | 2 | 1 | 1 | 0 | 2 |
| SP-09 Frog external morphology | 1 | 1 | 0 | 0 | 2 |
| **This work unit** | **13** | **2** | **9** | **2** | **8** |

### SP-07 — Experimental setups

- `SPEC-018` Tripod Stand, `019` G Clamp, `021` Cork with a Hole, `022` Rubber Tube, `031` Forceps, `041` Scalpel, `057` Test Tube and `064` Laboratory Stand remain **possible role/variant** candidates only. These are generic apparatus or tool labels; they do not establish any complete RBSE setup or diagram.
- `SPEC-017` Spirit Lamp and `065` Laboratory Thermometer are **not verified equivalents** for the four named setup-identification requirements.
- Four separate gaps record: anaerobic-respiration setup/media/diagram; phototropism setup/light-direction control; apical-bud-removal setup and plant material; transpiration-suction assembly/diagram.
- Spirit-lamp open flame and scalpel sharp-tool hazards remain virtual-only / no learner-handled workflow. No method, quantities, concentration, sample, calibration or results were invented.

### SP-08 — Human skeleton and joints

- `SPEC-048` Human Skeleton (Synthetic) is a **direct source-label candidate** for the skeleton component only; its detailed page was not visually checked in this audit.
- `SPEC-126` Visual Card - Muscles is only a **possible adjacent anatomy aid**. Muscles are not joints; its card artwork/detail remains uninspected.
- Two gaps remain: a dedicated joint model/specimen set and a verified joint-type visual identification chart.

### SP-09 — Frog external morphology

- `SPEC-099` Visual Card - Frog (Rana) is a **direct taxon-label candidate only**. It is INDEX_ONLY; the individual detail page/artwork is not visually checked. A visual card does not satisfy or prove the RBSE model/preserved-specimen format.
- Two gaps remain: a frog model/preserved-specimen format and verified external-morphology content.

## Data and implementation

- Extended `data/catalogues/rbse_xi_biology_spotting_candidate_adjudication_2026_11_30.csv` with 13 candidate decisions and 8 requirement gaps. The combined ledger now contains **82 candidate decisions and 17 requirement gaps**, covering **70 unique catalogue item IDs**.
- Updated the three existing Biology dashboard task rows with candidate adjudication counts and the crosswalk path; original `sourceItemIds`, canonical task IDs and source-row references remain unchanged.
- Extended `scripts/validate-rbse-xi-biology-spotting-candidate-adjudication.mjs` to validate SP-01–SP-09, all candidate IDs, catalogue and audit evidence, per-task counts, source-row links, and no-promotion/approval/stock assertions.
- Implementation commits:
  - [52e1031 — SP-07 to SP-09 candidate decisions and gaps](https://github.com/snchat78-svg/LabVerse/commit/52e1031439375a4a04ff640273bdbd26f21ee866)
  - [f66c358 — dashboard summaries for SP-07 to SP-09](https://github.com/snchat78-svg/LabVerse/commit/f66c35881cfc6ed347bcccd002c58f3fa4811c72)
  - [1eead94 — extend validator through SP-09](https://github.com/snchat78-svg/LabVerse/commit/1eead9445e0e6e6e3e790d3ac9e1ca4216528237)

## Verification

- [Scientific source-data integrity run 46370835268](https://github.com/snchat78-svg/LabVerse/actions/runs/46370835268): **PASS**, including the extended SP-01–SP-09 validator.
- [Dashboard checks run 46370830419](https://github.com/snchat78-svg/LabVerse/actions/runs/46370830419): **PASS**.
- [Desktop/mobile browser smoke run 46370830508](https://github.com/snchat78-svg/LabVerse/actions/runs/46370830508): **PASS**.
- [React app checks run 46370830465](https://github.com/snchat78-svg/LabVerse/actions/runs/46370830465): production build, typecheck and browser smoke passed; parity/stockroom coverage was still running at report preparation and must be checked before marking the full run complete.
- Earlier failed source-data runs 46370822886 and 46370830518 were triggered before the validator-extension commit and executed the old assertion (99 actual records vs 78 expected). The later validator commit corrected the expected counts and the latest source-data run passed. They are not the final verification result.

## Evidence and phase gates

All candidates remain `NOT_PROMOTED`, `NOT_APPROVED`, `NOT_ESTABLISHED` physical stock; `exact_catalogue_item_ids` remains blank. Candidate matching is not physical-equipment equivalence, current stock, official source-byte authentication, reuse permission or expert approval. RBSE PDF byte identity remains NOT VERIFIED. NCERT reuse rights and qualified Biology review remain open. No actual 3D assets, scientific runtime, experiment methods or learner-facing physical-tool permission were added.

Phase 1.1 remains **IN PROGRESS**. Phase 2 remains **BLOCKED** pending method provenance, source identity, rights, hazard/SDS evidence and qualified subject/lab-safety review. Phase 4.1 remains **IN PROGRESS** with four subject-review conflicts. Real 3D assets and scientific experiment runtime remain **NOT STARTED**.

## Next exact task

Continue Phase 1.1 with the existing Class XI Biology practical tasks `RBSE-XI-BIO-BM-01` through `RBSE-XI-BIO-BM-04` (candidate counts 4, 8, 8 and 5). Reconcile only their existing IDs against the mapped catalogue/audit; retain source identity and evidence status, separate direct labels from possible variants and explicit no-match gaps, and do not repeat SP-01–SP-09.
