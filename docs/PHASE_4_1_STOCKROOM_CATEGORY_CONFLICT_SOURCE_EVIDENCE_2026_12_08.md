# Phase 4.1 — Source-backed evidence for the four stockroom category conflicts (2026-12-08)

## Scope

This is a focused evidence packet for the four known category conflicts. It does not repeat the earlier 515-record desk review and does not make qualified-subject decisions on a reviewer's behalf. It adds official NCERT source references and provisional navigation recommendations while leaving all four categories pending expert review.

Row-level evidence: `data/catalogues/stockroom_category_conflict_source_evidence_2026_12_08.csv`.

## Findings

| Subject / raw category | Items | Current taxonomy shelf | Desk-review alternative | Source-backed provisional recommendation |
|---|---|---|---|---|
| Physics / `ALIGNMENT` | Spirit level; plumb line | Alignment & Levelling | Mechanics, Oscillations & Waves | **Alignment & Levelling** |
| Physics / `LIQUID_TRANSFER` | Glass dropper with rubber bulb | Liquid Handling & Transfer | Fluids & Materials | **Liquid Handling & Transfer** |
| Biology / `DATA_RECORDING` | Graph paper | Data & Recording | Visual Aids | **Data & Recording** |
| Biology / `SAMPLE_CONTAINER` | Plastic Petri dish | Samples & Containers | Storage & Lab Support | **Samples & Containers** |

### Physics

The official NCERT *Manual of Secondary Stage Physics Laboratory Kit, Grades XI and XII* identifies the spirit level as a horizontal-surface check and the small plumb line as a verticality check. Its procedures use these tools to level experimental surfaces and align vertical axes. Both fit a functional “Alignment & Levelling” cabinet more directly than a topic shelf such as “Mechanics, Oscillations & Waves”.

The same manual identifies the glass dropper with rubber bulb as apparatus for transferring drops of chemicals. “Liquid Handling & Transfer” therefore describes its function more precisely than broad “Fluids & Materials”.

### Biology

The official NCERT *Manual of Secondary Stage Biology Laboratory Kit, Grades XI and XII* lists A4 graph paper for calculating leaf area. Exercise 57 traces a leaf outline onto the grid, counts full and partial squares, and uses the result in a quantitative suspended-particulate-matter calculation. This supports a “Data & Recording” shelf rather than grouping the item only with visual teaching aids.

The same manual explicitly describes the plastic Petri dish as a container and lists Petri dishes in practical requirements such as potato osmometer and plasmolysis. This supports “Samples & Containers” as the more discoverable functional shelf than generic “Storage & Lab Support”.

## Evidence and rights boundaries

- Source facts are paraphrased; no NCERT image, figure, table or extended passage is copied into LabVerse.
- The Physics manual identifies NCERT, 2018, ISBN 978-93-5292-653-4 and “ALL RIGHTS RESERVED”. Reproduction requires prior permission; no reuse permission is inferred.
- The Biology manual identifies NCERT, 2018, ISBN 978-93-5292-528-5 and says it can be distributed only with its kit. This is evidence of item function, not a standalone redistribution licence.
- These manuals do not establish physical school stock, procurement, hazard approval, experiment validation, 3D modelling rights or runtime behavior.

## Verification

- Exact-head source-data Actions [#180](https://github.com/snchat78-svg/LabVerse/actions/runs/48088889136): **SUCCESS** at `95fc9902ce2ab8c67d9fada0da884d0dd147759d`; the four-conflict NCERT evidence validator, all 7 focused regression tests and the complete source-data integrity job passed.

## Repository changes

- Added a four-row source-evidence ledger with official NCERT URLs, item IDs, paraphrased item-use evidence, current and alternative shelves, recommendations and rights boundaries.
- Added a deterministic validator and focused regression tests. The validator checks the four exact category/member sets against existing Physics and Biology desk-review ledgers, requires the conflicts to remain pending expert review, and enforces no taxonomy/item/task-link mutation.
- Wired the ledger, validator and tests into source-data CI.
- No taxonomy map, inventory row, task mapping, category value, safety field, stock quantity, 3D asset or scientific model was changed.

## Next gate

All four remain `SOURCE_SUPPORTED_NAVIGATION_RECOMMENDATION_ONLY`; qualified Physics and Biology reviewers must approve, revise or reject them. The app must continue disclosing alternatives until review is recorded.

Phase 4.1 remains **IN PROGRESS**. Phase 1.1 remains **IN PROGRESS** on primary Biology-with-microscope specification authentication and queued detail-page checks. Phase 2 remains **BLOCKED**. Phase 5 real 3D assets and Phase 6 deterministic scientific runtime remain **NOT STARTED**.
