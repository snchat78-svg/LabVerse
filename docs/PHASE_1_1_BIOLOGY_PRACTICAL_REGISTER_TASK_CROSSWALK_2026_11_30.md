# Phase 1.1 — RBSE Biology practical-register to task-catalogue crosswalk

**Date:** 2026-11-30  
**Status:** Task-level source crosswalk completed; catalogue-item adjudication remains open.

## Work completed

Added `data/catalogues/rbse_biology_practical_register_task_crosswalk_2026_11_30.csv` and linked each existing Biology canonical task in `dashboard/data/inventory.json` back to the supplied RBSE 2026–27 practical-register source rows.

- RBSE Class XI: 24 Biology practical-register rows (4 Botany Major, 2 Zoology Major, 5 Botany Minor, 2 Zoology Minor and 11 spotting rows) linked to 22 existing canonical tasks.
- RBSE Class XII: 27 Biology practical-register rows (6 Botany Major, 6 Zoology Major, 5 Botany Minor, 4 Zoology Minor and 6 spotting rows) linked to 27 existing experiment/spotting tasks.
- Separate Class XII Investigatory Project: one additional source-only crosswalk record linked to existing `RBSE-XII-BIO-PRJ-01`. The source assesses it separately and does not provide a fixed project title or item list; no item IDs were assigned.
- Total: 52 relationship records, 51 actual Biology practical-register rows plus one separate project source entry; 50 unique canonical task IDs (22 Class XI + 28 Class XII).

## Relationship and choice preservation

- Three Class XI spotting lines for root/stem/leaf modifications, inflorescences, and root/stem/leaf forms are three source-row references to the single existing `RBSE-XI-BIO-SP-06` task. No duplicate task IDs were generated.
- Class XII's six spotting records retain three Botany and three Zoology choice tasks and their existing `SPOTTING_BOTANY_ANY_ONE` / `SPOTTING_ZOOLOGY_ANY_ONE` groups. The RBSE wording “one from each” remains intact.
- Existing Chemistry alternative groups and all non-Biology catalogue records were left unchanged.

## Evidence boundary

The user-supplied RBSE XI PDF pages 132–134 and RBSE XII PDF pages 144–147 were page-image reviewed for class, section order, experiment/spotting scope, project entry and Class XII choice structure. The repository source registry records:

| Source | Registered bytes | Registered SHA-256 |
|---|---:|---|
| `11_2027_copy.pdf` | 23,343,499 | `a1899f74bdf72303c0ada379c96b515f11ac3e61ba0d10c30f146b56e345a8c5` |
| `12_2027_copy.pdf` | 18,279,805 | `2249c6233817ba625460a97b1fab829d57d5ce6842a19bb12be80794c40e7e34` |

These are hashes of already registered uploaded sources; official RBSE endpoint byte equality remains **NOT VERIFIED**. Page review is not a rights determination.

Candidate IDs and source/evidence/safety/rights/reviewer statuses are copied from the existing Biology task gap register. They remain candidate-only, not verified item matches, physical stock, procurement, permission to use, or exact physical equivalents. `exact_catalogue_item_ids` is intentionally blank in all records. No quantities, dimensions, concentrations, methods, results, hazards or permissions were introduced.

## Data integration and verification

- Added `practicalRegisterRowRefs`, `practicalRegisterMappingStatus` and `practicalRegisterCrosswalkPath` to the 50 existing Biology dashboard task records; their current `sourceItemIds` and evidence statuses are preserved.
- Added `scripts/validate-rbse-biology-practical-register-crosswalk.mjs` to the scientific source-data workflow for push and pull-request events.
- Validator assertions cover 51 unique source row references, 52 relationship records, 50 task IDs, 382 candidate references across unique tasks, the Class XI SP-06 3-to-1 relationship, six Class XII spotting choices, the separate project record, and zero exact-item promotions.
- Structural checks and GitHub readback are separate from hosted CI status; a local Node execution is not claimed.

## Phase gates

Phase 1.1 remains **IN PROGRESS**: RBSE practical rows are linked to the task catalogue, but catalogue-item adjudication and source-authentication/rights/expert review remain open. The Biology-with-microscope specification Kit Box row remains OCR-only and byte-unauthenticated.

Phase 2 remains **BLOCKED**. This work approves no method, hazard, reagent, rights status, physical stock, 3D asset or runtime feature. Phase 4.1 remains IN PROGRESS; real 3D models and scientific experiment runtime remain NOT STARTED.

## Next exact work unit

Adjudicate existing candidate catalogue links for Class XI Biology spotting tasks `RBSE-XI-BIO-SP-01` through `RBSE-XI-BIO-SP-06` against the already indexed 177-row Biology-with-microscope specification catalogue and its per-item visual-audit evidence. Classify direct source-label matches, possible variants and no-verified-equivalent gaps separately. Keep candidates unpromoted until source-byte, page, rights and qualified Biology-review gates are satisfied.
