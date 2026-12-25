## 2026-12-25 — Current unlinked-item snapshot after SPEC-149 SP-04 candidate link

The 2026-12-08 46-item summary below is preserved as a historical baseline. SPEC-149 now appears exactly once as a possible SP-04 meristem-microscopy candidate, so it is no longer part of the current unlinked set. Current counts: **41 unlinked inventory items** (Physics 10, Chemistry 8, Biology 23), of which five are existing Physics support-only candidates and 36 have no candidate relationship in the reviewed ledgers. SPEC-149 remains unpromoted and its uploaded detail page 171, exact item identity, physical stock, safety, rights and expert-review status remain unverified.

---

# Phase 4.1 — Unlinked stockroom item reconciliation (2026-12-08)

## Objective and scope

This follows the 515-row metadata coverage audit without repeating it. The exact **46 inventory records** whose current task `sourceItemIds` reference count is zero were reconciled against the existing subject-specific task/candidate ledgers on `main`.

The row-level decision ledger is `data/catalogues/stockroom_unlinked_item_reconciliation_2026_12_08.csv`. It preserves the original stable ID, name, category, source and evidence label, and makes no edits to the canonical inventory.

## Outcome

| Subject | Unlinked inventory records | Existing source-backed task candidates found | No candidate reference found in reviewed task ledgers |
|---|---:|---:|---:|
| Physics | 10 | 5 | 5 |
| Chemistry | 8 | 0 | 8 |
| Biology | 28 | 0 | 28 |
| **Total** | **46** | **5** | **41** |

### Physics — five existing candidates; none promoted

The existing XI Physics additional-item relevance adjudication contains nine candidate relationships across five catalogue IDs:

| Item ID | Item | Existing task candidate(s) | Existing disposition |
|---|---|---|---|
| NCERT-PHY-KIT-016 | Solid wooden/plastic block | RBSE-XI-PHY-EXP-11 (Boyle’s law) | Source-supported candidate; NOT_PROMOTED |
| NCERT-PHY-KIT-022 | Plane mirror strips with scale | RBSE-XI-PHY-EXP-10 (helical spring) | Partial/supporting candidate; NOT_PROMOTED |
| NCERT-PHY-KIT-038 | Spirit level | RBSE-XI-PHY-EXP-07, EXP-08, ACT-A02, ACT-A04, ACT-A06 | Source-supported NCERT analogue candidates; NOT_PROMOTED |
| NCERT-PHY-KIT-047 | Grease 10g | RBSE-XI-PHY-EXP-11 (Boyle’s law) | Source-supported candidate; NOT_PROMOTED |
| NCERT-PHY-KIT-052 | Pinch clip | RBSE-XI-PHY-EXP-16 (resonance tube) | Functional candidate; NOT_PROMOTED |

These are **candidate relationships only**, not task catalogue links. The audit explicitly records unresolved RBSE-vs-NCERT method equivalence, identity/variant limitations where relevant, unknown procurement, NCERT rights review, and no safety/execution approval. They remain outside `tasks[].sourceItemIds`; no promotion was made.

The other five Physics records (Kit box with carton, Plastic box, Maganin wire, Sand and emery paper, Glass dropper with rubber bulb) were found in the Physics catalogue serial/page readback but had no task candidate entry in the reviewed task-relevance crosswalks.

### Chemistry — eight records remain unlinked

The eight records are: Kit Box; Micro Test Tube Brush; Petri Dish; Plastic Vials; Parchment Paper; Thread; Plastic Boxes; Chromatography Jar. No exact ID reference was found in the reviewed general curriculum/task crosswalk, NCERT MSCL manual-to-RBSE task crosswalk, reagent crosswalk reconciliation, or the Unit 2–7 task-scoped candidate/retrieval ledgers.

This does not prove that these items are unnecessary. It means the reviewed source records do not currently support an item-to-practical link. Preserve them in All stock and the stockroom.

### Biology — 28 records remain unlinked

The 28 items comprise kit/storage/cleaning/consumable and support tools, two visual cards (Mitosis and Meiosis), three embedded plant specimens (Marsilea, Salvinia, Pistia), and three permanent slides (Amoeba, dicot shoot apex, dicot root apex). No exact ID reference was found in the reviewed general curriculum/task crosswalk, Biology task-level gap register, Biology practical-register/task crosswalk, or the 22 existing XI/XII Biology candidate-adjudication ledgers.

Several visual/slide/specimen rows are still index-only; the reconciliation does not upgrade page inspection or rights status. Do not treat the unlinked items as invalid or remove them.

## Verified boundaries

- All 46 rows still have `current_task_link_count=0` in the current task read-model.
- Five Physics IDs have candidate-only records in a separate relevance audit; those decisions remain `NOT_PROMOTED`.
- No Chemistry or Biology ID had an exact candidate reference in the listed ledgers.
- No new task IDs, sourceItemIds, item identities, catalogue categories, physical-stock assertions, procurement values, safety approvals, rights approvals, action contracts, 3D assets or scientific results were created.
- The separate 182 Chemistry/Biology reagent-reference records were not part of this 46-inventory-item reconciliation.

## Phase status

- Phase 4.1 remains **IN PROGRESS**. Its four cabinet conflicts still need qualified review: Physics `ALIGNMENT` / `LIQUID_TRANSFER`; Biology `DATA_RECORDING` / `SAMPLE_CONTAINER`.
- Phase 1.1 remains **IN PROGRESS** on the exact NCERT Biology-with-microscope source-recovery gate.
- Phase 2 scientific models remain **BLOCKED** pending authentic method/source evidence, rights, hazard review and qualified subject review.
- Phase 5 reusable 3D asset contract and real workbench remain **NOT STARTED** under the roadmap gate; Phase 6 deterministic science runtime remains **NOT STARTED**.

## Verification

A deterministic validator rebuilds this 46-row reconciliation from the canonical inventory, the last metadata coverage audit and the existing Physics candidate evidence. It also checks exact absence of the other 41 IDs across the registered subject-specific task/candidate ledgers. The script and ledger are wired into source-data CI.

- Exact-head source-data Actions [#168](https://github.com/snchat78-svg/LabVerse/actions/runs/48014470793): **SUCCESS** at `326f2ab00f521709662d010ae8577a444cd3f45d`; the new 46-item reconciliation validator and all prior source-data checks passed.

## Next exact work

1. Resume the exact Biology ZN-01 original-source recovery only when an existing authorized route can expose the complete registered file; do not retry failed routes or substitute a different PDF.
2. Obtain qualified Physics/Biology decisions for the four existing cabinet conflicts.
3. Continue item-to-task reconciliation only from source-backed method and item evidence; keep candidate-only/unknown states separate.
4. Once Phase 4.1's domain decisions are closed, proceed in order to the reusable 3D asset contract, representative real 3D workbench, supported interaction contracts, and deterministic subject science models.


---

## 2026-12-19 delta — current unlinked set reconciled after BM-06 source reference

The 46-row table above records the original 2026-12-08 snapshot. The later BM-06 source-reference update added `NCERT-BIO-WM-SPEC-055 — Dissecting Needle` as a candidate-source reference for `RBSE-XII-BIO-BM-06`. The canonical item remains in inventory; it is no longer in the current no-task-reference set. This is a source candidate reference, not a verified physical-stock statement or approved apparatus mapping.

The current metadata-derived reconciliation is now **45** unlinked inventory items: Physics **10**, Chemistry **8**, Biology **27**. Five existing Physics candidate IDs remain candidate-only / NOT_PROMOTED; **40** other current unlinked IDs have no exact candidate reference in the reviewed task ledgers. Both derived CSV snapshots and their validators have been synchronized to this 45-row current set. No canonical inventory item was deleted and no new operational task link was created by this correction.

