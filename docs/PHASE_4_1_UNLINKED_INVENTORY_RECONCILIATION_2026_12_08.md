## 2026-12-25 — Current unlinked-inventory snapshot after SPEC-149 SP-04 candidate link

The 2026-12-08 baseline and its original 46-row totals below are retained as historical evidence. In the current inventory read model, SPEC-149 now has one candidate-only SP-04 task reference and has therefore been removed from the current unlinked-item ledger; its identity, stock, safety, rights and expert-review gates are still open. The live unlinked set is now **41 items**: Physics 10, Chemistry 8, Biology 23. Five existing Physics source-backed candidates remain NOT_PROMOTED; 36 records remain without a task candidate in the reviewed scope. This update does not promote SPEC-149 as an exact item or physical-stock match.

---

# Phase 4.1 — Unlinked inventory reconciliation (2026-12-08)

## Purpose and boundaries

This work-unit follows the 2026-12-08 metadata audit, without repeating it. It traces the **46 inventory records** that have no direct link from the current `sourceItemIds` arrays to the existing subject task catalogue. It checks pre-existing task-scoped crosswalks and candidate-adjudication ledgers. This is a documentary reconciliation; it does not create curriculum links, approve equipment, or claim live stock.

The row-level decision ledger is `data/catalogues/unlinked_inventory_reconciliation_2026_12_08.csv`.

## Findings

| Subject | Unlinked items | Existing source-backed candidates not promoted | No task candidate found in reviewed scope |
|---|---:|---:|---:|
| Physics | 10 | 5 | 5 |
| Chemistry | 8 | 0 | 8 |
| Biology | 28 | 0 | 28 |
| **Total** | **46** | **5** | **41** |

### Physics: five candidate-only relationships retained

- `NCERT-PHY-KIT-016` → `RBSE-XI-PHY-EXP-11` (Boyle's law): direct analogue candidate only.
- `NCERT-PHY-KIT-022` → `RBSE-XI-PHY-EXP-10` (spring constant): partial analogue only; exact scale/pointer role is unresolved.
- `NCERT-PHY-KIT-038` → `RBSE-XI-PHY-EXP-07`, `EXP-08`, `ACT-A02`, `ACT-A04`, `ACT-A06`: source-backed analogue candidates only; RBSE method equivalence still needs expert confirmation.
- `NCERT-PHY-KIT-047` → `RBSE-XI-PHY-EXP-11` (Boyle's law): direct analogue candidate only.
- `NCERT-PHY-KIT-052` → `RBSE-XI-PHY-EXP-16` (resonance tube): candidate only; the manual's “pinch clip” versus method's “pinch cock” equivalence is not established.

All five have existing relevance-audit rows explicitly marked `NOT_PROMOTED`. They remain candidate records and have **not** been added to task `sourceItemIds`.

The other five Physics records—`NCERT-PHY-KIT-002`, `037`, `079`, `094`, and `105`—have source item-schedule labels/use notes but no task-specific candidate row in the two reviewed Physics relevance ledgers. The spelling “Maganin wire” for item 079 is preserved exactly as the current source register records it.

### Chemistry and Biology: no candidate promotion

The eight unlinked Chemistry apparatus records were not found as direct item candidates in the reviewed task-scoped Chemistry unit/crosswalk records. The 28 Biology records were not found as direct task-specific candidates in the existing Biology practical-register crosswalk, task-level gap register or Class XI/XII candidate-adjudication ledgers reviewed for this audit.

This finding is strictly scoped to those existing ledgers. It does not mean that these storage items, consumables, care tools, visual aids, specimens or slides are unimportant. It means there is not enough source evidence in the checked task registers to attach them to a named practical. Index-only Biology cards/slides/specimens remain subject to individual detail-page verification.

## Verification

- Exact-head source-data Actions [#172](https://github.com/snchat78-svg/LabVerse/actions/runs/48083842904): **SUCCESS** at `8ba4220a7106c6c91aae464494f43b4306fa91cc`; the 46-item reconciliation validator and all existing source-data checks passed.

## Exact changes

- Added a **46-row** append-only-style reconciliation ledger with source label, evidence state, existing task-link state, pre-existing candidate IDs, relationship type, promotion boundary and next evidence action.
- Added a deterministic validator that regenerates the expected reconciliation from the canonical inventory and the previously verified 515-row metadata audit, and asserts the exact 46-ID set, the 5 candidate-only items, 41 unresolved-scope items and all no-mutation boundaries.
- Wired this validator into source-data CI for push and pull requests.
- Updated `PHASE_STATE.md`, `ROADMAP.md` and `NEXT_WORK_REGISTER_2026_11_10.md` with this work-unit and the next exact action.

## Verification limits and next gate

- No source item, raw category, candidate status, task `sourceItemIds`, safety note, procurement field, quantity, rights state, 3D model or scientific output was changed.
- Candidate-only relationships are **not** verified exact-equipment links; 41 items remain unlinked pending evidence.
- Phase 1.1 remains **IN PROGRESS** on exact NCERT Biology-with-microscope source recovery. Phase 2 remains **BLOCKED**. Phase 4.1 remains **IN PROGRESS** pending four qualified category decisions and full evidence acceptance. Phase 5 real 3D assets and Phase 6 scientific runtime remain **NOT STARTED**.
- Next: keep the source gate active; for the 41 items, seek item-level source/page evidence and task-specific method relevance before any mapping. Obtain qualified Physics/Biology review on the four existing cabinet conflicts. Only after these gates should production 3D asset creation and state-driven simulation proceed.
