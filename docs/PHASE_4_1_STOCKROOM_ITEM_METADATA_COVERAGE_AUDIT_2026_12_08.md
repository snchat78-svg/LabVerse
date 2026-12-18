# Phase 4.1 — Stockroom item metadata and task-link coverage audit (2026-12-08)

## Snapshot and method

Audited the canonical `dashboard/data/inventory.json` read-model on `main` (blob SHA `a2838ddcd35403475a555aba62baf2e720af9444`; file metadata `generatedAt=2026-11-09`). The audit is a read-only reconciliation of the 515 current inventory/reagent records against the 171 subject practical/task records and each task's existing `sourceItemIds`.

The row-level result is `data/catalogues/stockroom_item_metadata_coverage_2026_12_08.csv`. No inventory record, task ID, source label, evidence label, safety note, procurement value, quantity, category, or candidate decision was changed.

## Results

| Subject | Apparatus/inventory rows | Reagent-reference rows | Tasks | Inventory IDs linked to tasks | Inventory IDs with no task link |
|---|---:|---:|---:|---:|---:|
| Physics | 105 | 0 | 80 | 95 | 10 |
| Chemistry | 53 | 124 | 41 | 45 | 8 |
| Biology | 175 | 58 | 50 | 147 | 28 |
| **Total** | **333** | **182** | **171** | **287** | **46** |

- All **515/515** records have a unique ID, non-empty name, source category, source reference, evidence label and record type in this snapshot.
- The 171 tasks contain **1,283** item-reference occurrences across **287 unique** item IDs. **0 dangling references** were found: every referenced ID resolves inside the matching subject's current inventory/reagent collections.
- The 287 linked unique IDs map to class scope as **111 XI-only**, **101 XII-only**, and **75 both XI and XII**, derived only from the classes of existing tasks that reference each ID.
- **46 inventory/apparatus records** have no task link in the current read-model (Physics 10, Chemistry 8, Biology 28). This is a gap flag for reconciliation, not proof that the items are irrelevant or should be deleted.
- All **182 reagent-reference records** have no direct task link in the current task `sourceItemIds` arrays. They remain references; this audit does not infer that they are supplied, procured, or needed for a specific experiment.

## Metadata capture gaps

| Field | Non-empty value recorded | Empty or field not present | Interpretation |
|---|---:|---:|---|
| Safety note | 331 | 184 | Empty/not-present means the catalogue has no captured safety note for that row; it is not a safety clearance. |
| Procurement status | 105 | 410 | The 105 Physics values explicitly say `NOT_ESTABLISHED_BY_ITEM_SCHEDULE`; the remaining 410 rows have no procurement field. No current physical stock is established. |
| Quantity | 228 | 287 | Quantity is present on 228 apparatus/inventory records and absent from 287 rows. This is catalogue metadata only, not a live stock count. |

By subject, the safety field is not populated on all 105 Physics records, 28 Chemistry inventory records, and 51 Biology inventory records (184 total). The blank safety fields remain pending evidence/review; no hazard status was inferred.

## Phase status and boundaries

- This closes a **bounded, read-only Phase 4.1 metadata-coverage audit** only. Phase 4.1 remains **IN PROGRESS** because four cabinet placements still need qualified subject-expert decisions: Physics `ALIGNMENT` and `LIQUID_TRANSFER`; Biology `DATA_RECORDING` and `SAMPLE_CONTAINER`.
- Phase 1.1 remains **IN PROGRESS** on exact NCERT Biology-with-microscope source recovery. The official binary was not available through the previously registered route; no similar manual or mirror is substituted.
- Phase 2 scientific models remain **BLOCKED** pending source/method provenance, rights, hazards, and qualified review.
- Phase 5 real 3D assets and Phase 6 deterministic scientific runtime remain **NOT STARTED**.

This audit does **not** approve safety, rights, procurement, physical stock, procedures, model assets, 3D readiness, or scientific results. It does not establish that an unlinked record should be removed. The inventory remains the canonical source of truth.

## Verification

A deterministic Node validator, `scripts/validate-stockroom-item-metadata-coverage.mjs`, rebuilds the expected CSV from the canonical inventory and task links, byte-compares it to the committed audit, checks row/ID uniqueness, checks that every task reference resolves, and asserts the snapshot totals and explicit metadata boundaries. It is wired into scientific source-data CI.

- Exact-head source-data Actions [#166](https://github.com/snchat78-svg/LabVerse/actions/runs/47997715017): **SUCCESS** at `2d35e33f5e94144bc70ded99684e7e9e989ea1c2`; the new metadata-coverage validator and all existing source-data checks passed.

## Next exact work

1. Continue ZN-01 only when an existing authorized route provides the complete registered original; verify bytes and SHA-256 before inspecting SPEC-047 PDF p.54 and SPEC-125 PDF p.140.
2. Reconcile the 46 unlinked inventory IDs against the existing task-register/candidate crosswalks, preserving unresolved rows rather than fabricating links.
3. Obtain qualified Physics/Biology review for the four existing category conflicts. Only after the relevant Phase 4.1 gates close should the reusable 3D asset contract and representative scene proceed.


## 2026-12-18 delta — BM-06 candidate source reference

The BM-06 candidate-source list gained `NCERT-BIO-WM-SPEC-055 — Dissecting Needle` as an eleventh `POSSIBLE_ROLE_OR_VARIANT` reference. This updates the inventory-derived metadata audit row for SPEC-055 to show one task reference in `RBSE-XII-BIO-BM-06`. This is a candidate source association only: the BM-06 decision row keeps `exact_catalogue_item_ids` empty, physical stock `NOT_ESTABLISHED`, approval `NOT_APPROVED`, promotion `NOT_PROMOTED`, and sharp-tool use simulation-only pending qualified review. It is not a confirmed/approved physical apparatus assignment.

Updated inventory-derived totals: **1,284** task-reference occurrences, **288** unique linked item IDs, **0** dangling references; Biology now has **383** task-reference occurrences, **148** linked inventory records and **27** unlinked inventory records. Across Physics, Chemistry and Biology, **45** inventory items have no task reference. Class coverage is XI-only 111, XII-only 102 and both XI/XII 75. The 515-record inventory itself is unchanged; this is an updated derived audit, not a stock count.
