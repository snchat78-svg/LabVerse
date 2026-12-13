# Phase 4.1 — Unlinked stockroom item follow-up: Maganin wire (2026-12-13)

## Disposition

`NCERT-PHY-KIT-079 — Maganin wire` is recorded as a **source-supported NCERT analogue candidate only** for the existing Class XII Physics task `RBSE-XII-PHY-EXP-07` (convert a known galvanometer into an ammeter or voltmeter). It remains `NOT_PROMOTED`.

This is a bounded Phase 4.1 item-level follow-up to the 41 records that had no task candidate in the 2026-12-08 reviewed scope. It does not close any Phase 1.1 or Phase 2 gate.

## Primary-source evidence

The official NCERT *Manual of Secondary Stage Physics Laboratory Kit for Grades XI and XII* is document 13164, ISBN 978-93-5292-653-4. It identifies its first edition as October 2018 and lists reprints through August 2024. The printed front matter carries an **ALL RIGHTS RESERVED** notice. [Official NCERT PDF front matter](https://ncert.nic.in/division/dek/pdf/Manual_Secondary_Stage_Physics_Laboratory_Kit-11%2612_EN.pdf).

The item schedule's serial 79 is printed on page xxi as **“Maganin wire”** and describes its use in converting a galvanometer into an ammeter and voltmeter. This is consistent with the task theme, but is only item-schedule text evidence. [NCERT item schedule, printed page xxi](https://ncert.nic.in/division/dek/pdf/Manual_Secondary_Stage_Physics_Laboratory_Kit-11%2612_EN.pdf).

NCERT Experiment 7, printed pages 119–124, concerns conversion of a known galvanometer into an ammeter/voltmeter. Its apparatus list names **constantan or manganin wire of 26 or 30 SWG**. The text also describes measuring the wire radius and calculating a required length. This provides an independent method-level analogue for the candidate relationship; it does not establish that catalogue serial 79 is that exact wire. [NCERT Experiment 7, printed pages 119–124](https://ncert.nic.in/division/dek/pdf/Manual_Secondary_Stage_Physics_Laboratory_Kit-11%2612_EN.pdf).

## Reconciliation and bounded decision

- The previous 2026-12-08 reconciliation correctly recorded `NCERT-PHY-KIT-079` as having no task candidate **within that earlier reviewed scope**. That historical CSV remains unchanged; this follow-up adds newly-reviewed evidence rather than rewriting the old audit.
- A candidate-only relationship has been added to the existing Class XII task-index candidate fields in:
  - `data/catalogues/rbse_xii_physics_experiment_traceability.csv`
  - `data/catalogues/rbse_xii_physics_traceability.csv`
  - `data/catalogues/rbse_six_pack_task_index_traceability.csv`
- The task's operational `sourceItemIds` / runtime mapping has **not** been changed. The stockroom item audit still has no operational task link for this item.
- The canonical inventory item's name, raw category, source reference and evidence state have not been changed.
- No item ID is promoted; no physical stock, procurement, calibration, tolerance, safety approval, rights clearance, 3D asset, model or simulation operation is claimed.

## Unresolved questions and exclusions

The item schedule says “Maganin”; the Experiment 7 apparatus prose says “manganin” or “constantan”. This spelling/material difference is deliberately preserved. The available text does not prove which material the serial-79 catalogue entry denotes. No gauge, dimensions, resistance, quantity, source impression-specific variant or current school stock has been authenticated for that catalogue item. A qualified Physics reviewer and procurement/specification evidence are required before any promotion.

The PDF text layer could be inspected, but the PDF screenshot endpoint was unavailable in this pass. The item-schedule image and Experiment 7 circuit figure are therefore **not visually verified** and are not copied or used as an asset. The manual's all-rights-reserved notice remains in force; only factual metadata and brief original paraphrases are retained, with no reproduction permission claimed.

The target Class XII task title is read from the repository's existing task traceability register. This candidate link is NCERT comparator evidence, not proof of the official RBSE method, exact RBSE apparatus equivalence, or qualified subject approval. Official RBSE source authenticity and task-method approval gates remain separate.

## Verification contract

The focused validator and test assert that:
1. serial 79 exists in the canonical inventory and item-level audit with the same source label and raw category;
2. the NCERT index/source crosswalk and variant-review record preserve the printed label, page and open image/specification limitations;
3. only candidate-ID fields in the three Class XII task-index ledgers include `NCERT-PHY-KIT-079`;
4. the previous unlinked reconciliation stays intact as a historical snapshot;
5. the operational task link remains absent and the candidate is not promoted.

No application code was modified. Source-data CI is required for this data/documentation update; no app-feature or scientific-model verification is claimed.

## Exact-head CI verification — 2026-12-13

- Source-data Actions [run #220](https://github.com/snchat78-svg/LabVerse/actions/runs/49075450602) completed **SUCCESS** at exact `head_sha=f00005117cd2eee5e822531b0674ad2e6e301c57`.
- The new deterministic validator and all three focused Node regression tests passed. The full source-data integrity job also passed, including the pre-existing Physics, Chemistry, Biology, stockroom, ZN-01 and reagent evidence guards.
- Initial source-data run [#219](https://github.com/snchat78-svg/LabVerse/actions/runs/49075369366) failed only in the new test's overbroad negative regex: the valid state `CANDIDATE_MATCH_NOT_EXPERT_VERIFIED` contains the substring `EXPERT_VERIFIED`. The candidate data validator itself passed, as did all earlier source-data steps. The test was corrected to assert that exact expected unverified status, and run #220 then passed at the final code/test head.
- No React application code changed. Earlier exact-head app-foundation checks remain recorded separately; this Phase 4.1 follow-up is source/data/test work only.

