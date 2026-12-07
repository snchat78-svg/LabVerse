# Phase 1.1 — Class XI Biology Zoology Major candidate-to-catalogue adjudication

**Date:** 2026-12-01  
**Scope:** Existing canonical tasks `RBSE-XI-BIO-ZM-01` and `RBSE-XI-BIO-ZM-02` only.  
**Status:** Existing candidate relationships adjudicated at catalogue-label level; no candidate promoted or approved.

## Source basis

- Existing candidate IDs and unresolved task requirements: `data/catalogues/biology_task_level_gap_register.csv`.
- RBSE 2026–27 practical-register rows 5–6, source PDF `11_2027_copy.pdf`, pages 132–133, from `data/catalogues/rbse_biology_practical_register_task_crosswalk_2026_11_30.csv`. Registered user-upload fingerprint: SHA-256 `a1899f74bdf72303c0ada379c96b515f11ac3e61ba0d10c30f146b56e345a8c5`, 23,343,499 bytes. Official RBSE endpoint byte identity remains `NOT_VERIFIED`.
- The complete 177-row `data/catalogues/ncert_biology_with_microscope_spec_items.csv` and 177-row `data/catalogues/ncert_biology_with_microscope_index_audit_2026_11_10.csv`.
- The visually reviewed index-audit upload variant is SHA-256 `9df41c69800ae3e8da8cac3fae265b8a6c4a4035e4deec16325c32b225309dcb`. The separate historical upload hash `c88112e9013d37028091214dc5473eb81af6bf6cc54e71b266aee779826517d2` remains distinct. Neither establishes official NCERT endpoint byte identity.

## Decision totals

- **11** task-to-item candidate relationships reviewed across **6** unique catalogue item IDs.
- **0** direct source-label matches; **8** possible role/variant candidates; **3** candidate records with no verified equivalent for the particular RBSE task.
- **8** explicit requirement gaps recorded.
- Original canonical task IDs, task candidate IDs, source-row references and sourceItemIds were preserved. Every candidate remains `NOT_PROMOTED`, `NOT_APPROVED`; `exact_catalogue_item_ids` remains blank and physical stock remains `NOT_ESTABLISHED`.

| Canonical task | Existing candidates | Direct label | Possible role/variant | No verified equivalent | Requirement gaps |
|---|---:|---:|---:|---:|---:|
| ZM-01 Salivary amylase on starch | 6 | 0 | 4 | 2 | 4 |
| ZM-02 Urine tests for urea and bile salts | 5 | 0 | 4 | 1 | 4 |
| **This work unit** | **11** | **0** | **8** | **3** | **8** |

## Material decisions

### ZM-01 — Effect of salivary amylase on starch

- `SPEC-003` Plastic Beaker, `SPEC-009` Pasteur Pipette (Dropper), `SPEC-014` Cavity Block Tile and `SPEC-057` Test Tube remain **possible generic vessel/transfer or reaction-surface roles only**. The RBSE task and available kit evidence do not establish a complete assay arrangement, reagent identity, contents, dosing volume or endpoint.
- `SPEC-065` Laboratory Thermometer is **not a verified equivalent**: the task wording does not establish a temperature variable or thermometer use.
- `SPEC-078` Digital Balance is **not a verified equivalent**: the task wording does not establish weighing or a mass-based endpoint, and a balance does not measure enzyme activity.
- Four gaps record missing enzyme/substrate reference materials and provenance, missing indicator/reagent identity, missing validated method/controls, and missing endpoint/measurement/calibration evidence.
- Human saliva must not be collected for the app. Any future demonstration must use synthetic or otherwise approved, traceable data/materials.

### ZM-02 — Test urine for urea and bile salts

- `SPEC-003` Plastic Beaker, `SPEC-009` Pasteur Pipette, `SPEC-014` Cavity Block Tile and `SPEC-057` Test Tube remain **possible generic vessel/transfer or spot-test roles only**. No source establishes the corresponding test format, reagent system, sample-handling arrangement or endpoint.
- `SPEC-078` Digital Balance is **not a verified equivalent** because the RBSE task does not specify weighing or a mass-based test outcome.
- Four gaps record the absence of an approved sample model/provenance, urea-specific reagent/test system, bile-salt-specific reagent/test system, and validated controls/endpoints/interpretation.
- Human urine is sensitive biological material and must not be collected or requested as a learner upload. A future implementation requires an approved synthetic or otherwise safe, traceable dataset.

## Data, dashboard and validation

- Added `data/catalogues/rbse_xi_biology_zoology_major_candidate_adjudication_2026_12_01.csv`: 11 candidate decisions plus 8 requirement gaps.
- Added candidate-adjudication summary metadata to the two existing Biology task rows in `dashboard/data/inventory.json`; original `sourceItemIds`, task IDs and RBSE practical-register links were preserved.
- Added `scripts/validate-rbse-xi-biology-zoology-major-candidate-adjudication.mjs` and wired it into push and pull-request execution in `.github/workflows/labverse-source-data-check.yml`.
- Implementation commits:
  - [1e7916b — 11 candidate decisions and 8 requirement gaps](https://github.com/snchat78-svg/LabVerse/commit/1e7916b1824ad805e8c897b2eb6e5e3da81f1c01)
  - [241c8c0 — dashboard summaries for ZM-01 and ZM-02](https://github.com/snchat78-svg/LabVerse/commit/241c8c0b2511f018391b4b71f4bb8eccd222995c)
  - [db8d578 — Zoology Major candidate-adjudication validator](https://github.com/snchat78-svg/LabVerse/commit/db8d578c033686f150e3e9cdb77a919f2bb96c54)
  - [96b0019 — source-data CI filters and validator step](https://github.com/snchat78-svg/LabVerse/commit/96b0019c347d33ef0fc9ed471d108a5318561477)

## Evidence and phase gates

The index labels are visually confirmed in the historical uploaded variant; that does not authenticate the official NCERT endpoint. Detail-page checks remain limited to the records already audited: the Test Tube (PDF p.69) and Laboratory Thermometer (PDF p.79) were visually checked; other candidate detail pages remain uninspected in this work unit. The source register's catalogue labels are not proof of exact physical specifications, procurement, current stock, approved use or a complete practical kit. NCERT reuse rights and qualified Biology/lab-safety review remain pending.

Phase 1.1 remains **IN PROGRESS**. This ZM-01/ZM-02 candidate-label adjudication unit is complete, but sample/reagent identity, method provenance, detail verification, source authentication, rights and qualified Biology review remain open. Phase 2 remains **BLOCKED** pending method provenance, official source identity, rights, identity-specific hazard/SDS evidence and qualified subject/lab-safety review. Phase 4.1 remains **IN PROGRESS** with four subject-review conflicts. Real 3D assets and scientific experiment runtime remain **NOT STARTED**.

## Next exact task

Continue Phase 1.1 in source-register order with existing Class XI Biology Botany Minor tasks `RBSE-XI-BIO-BN-01` through `RBSE-XI-BIO-BN-05` (6, 8, 6, 6 and 5 existing candidate IDs). Reconcile only those IDs against the same mapped 177-row catalogue and per-item audit. Preserve source/evidence/rights boundaries, and do not repeat SP, BM or ZM work units.
