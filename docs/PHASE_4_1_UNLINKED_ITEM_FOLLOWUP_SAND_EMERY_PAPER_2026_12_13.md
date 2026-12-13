# Phase 4.1 — Unlinked stockroom item follow-up: Sand and emery paper (2026-12-13)

## Disposition

`NCERT-PHY-KIT-094 — Sand and emery paper` is recorded as a **direct NCERT apparatus analogue candidate only** for six existing Class XII Physics task records: `RBSE-XII-PHY-EXP-01, EXP-02, EXP-03, EXP-04, EXP-06, EXP-07`. It remains `NOT_PROMOTED`. `EXP-05` is deliberately excluded because the reviewed NCERT manual evidence did not show an explicit sand-paper listing for that experiment.

This is a bounded Phase 4.1 follow-up to the earlier 41-item unlinked set. It does not close a curriculum, Phase 1.1, or Phase 2 acceptance gate.

## Primary-source evidence

The official NCERT *Manual of Secondary Stage Physics Laboratory Kit for Grades XI and XII* (document 13164; ISBN 978-93-5292-653-4) lists item serial 94 as **“Sand and emery paper”** on the item schedule at the printed-page boundary around xxiii/xxiv; its schedule use field says “Miscellaneous use”. The catalogue's source-page crosswalk records the row at printed page xxiii. [Official NCERT item schedule](https://ncert.nic.in/division/dek/pdf/Manual_Secondary_Stage_Physics_Laboratory_Kit-11%2612_EN.pdf).

The same NCERT manual explicitly lists sand paper in the material/apparatus for Class XII Experiments 1, 2, 3, 4, 6 and 7:
- Experiment 1 covers resistance per unit length of a wire using a V–I graph; the procedure uses sand paper to clean connecting-wire ends.
- Experiment 2 covers resistance by metre bridge and resistivity.
- Experiment 3 covers series/parallel resistance combination by metre bridge.
- Experiment 4 compares the EMF of two primary cells using a potentiometer.
- Experiment 6 measures galvanometer resistance by half-deflection and figure of merit.
- Experiment 7 converts a galvanometer into an ammeter/voltmeter.

The item schedule name and experiment apparatus term are close but not identical: the schedule lists **sand and emery paper**, while the experimental methods state **sand paper**. This supports candidate-level traceability, not the exact identity of a physical sheet, its grit/grade, dimensions, quantity or school procurement.

## Reconciliation and bounded decision

- The 2026-12-08 unlinked reconciliation recorded `NCERT-PHY-KIT-094` as having no candidate within that earlier reviewed scope. That historical file remains unchanged; this follow-up supplements it with subsequently-retrieved experiment-level evidence.
- Added `NCERT-PHY-KIT-094` as a candidate-only ID to the existing Class XII task candidate fields for EXP-01, EXP-02, EXP-03, EXP-04, EXP-06 and EXP-07 across:
  - `data/catalogues/rbse_xii_physics_experiment_traceability.csv`
  - `data/catalogues/rbse_xii_physics_traceability.csv`
  - `data/catalogues/rbse_six_pack_task_index_traceability.csv`
- EXP-05 is not changed. The canonical task `sourceItemIds` / operational task links are not changed; the stockroom item-level audit remains unlinked.
- The canonical inventory item name, raw category, source reference and evidence status are not changed.
- No item ID is promoted and no physical stock, procurement, grit/grade, safety approval, rights clearance, asset, model or simulation state is inferred.

## Unresolved questions and exclusions

The manual's item schedule image and experiment diagrams are not reused. A PDF text-layer read was possible, but the screenshot endpoint was unavailable in this pass; visual inspection of the page images is therefore **not verified**. The source does not specify the exact grade/grit, paper backing, dimensions, stock quantity or procurement equivalence of the paper item. A qualified Physics reviewer must assess whether the item is useful and equivalent for each proposed task before any future promotion. The manual carries an ALL RIGHTS RESERVED notice; no text, table, diagram or image is reproduced here and no permission is claimed.

The target task titles are taken from the repository's existing Class XII task traceability register. The relationships are NCERT comparators, not proof of RBSE method approval, exact apparatus equivalence or expert approval.

## Verification contract

A focused validator and regression test verify that:
1. item 94 exists in the canonical inventory and item-level audit, with no operational task link;
2. the NCERT source crosswalk, label comparison and variant review retain the exact catalogue name, serial, page and open physical/image limits;
3. candidate ID fields only are updated for six matching Class XII task rows in all three task-index ledgers;
4. EXP-05 remains excluded;
5. the 2026-12-08 unlinked snapshot remains unchanged and the candidate is still NOT_PROMOTED.

No app code or scientific model was modified.

## Exact-head CI verification — 2026-12-13

- Source-data integrity [run #226](https://github.com/snchat78-svg/LabVerse/actions/runs/49075805587) completed **SUCCESS** with exact `head_sha=6cbbe4518870b22a16b7848291aa08b4c7e3d3e3`.
- The Maganin wire and sand/emery paper follow-up validators and regression tests all passed in the same full source-data job; the existing Physics, Chemistry, Biology, stockroom, ZN-01 and reagent evidence guards also passed.
- Initial source-data [run #225](https://github.com/snchat78-svg/LabVerse/actions/runs/49075760173) failed only because the new validator expected the phrase “sand and emery paper” contiguously, while the recorded source-variant gap used the equivalent quoted wording “sand” and “emery paper”. The validator was corrected to check the ordered source terms without requiring punctuation-specific phrasing. The corrected validator and test passed in #226.
- This work changed candidate-ID evidence and tests only; no React application code or scientific model was changed.
