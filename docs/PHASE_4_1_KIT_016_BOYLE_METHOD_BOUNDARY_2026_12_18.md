# Phase 4.1 — KIT-016 Boyle's-law method-boundary audit (2026-12-18)

## Decision

Keep `NCERT-PHY-KIT-016 — Solid wooden/plastic block for holding beam balance and syringe` as a **candidate-only alternate NCERT kit-method reference**. It is not a confirmed equipment match for the current `RBSE-XI-PHY-EXP-11` implementation baseline and must not be promoted to `sourceItemIds` or an operational task link.

The prior `DIRECT_ANALOGUE` label was too strong. The corrected relationship is:

`ALTERNATE_NCERT_KIT_METHOD_ONLY_NOT_RBSE_METHOD_EQUIVALENT`

## Source comparison

- The official NCERT Secondary Stage Physics Kit manual lists item 16 on printed page xiii as a wooden/plastic block used to hold a beam balance and a syringe during pressure-volume work. [Official kit manual — item schedule](https://ncert.nic.in/division/dek/pdf/Manual_Secondary_Stage_Physics_Laboratory_Kit-11%2612_EN.pdf#page=15).
- The same kit manual's Experiment 10 is a Boyle's-law syringe method. Its apparatus list includes a 60 mL syringe and a wooden block with a hole to hold the syringe vertically; the procedure seats the syringe nozzle against the block and uses weights on the piston. [Official kit manual — Experiment 10](https://ncert.nic.in/division/dek/pdf/Manual_Secondary_Stage_Physics_Laboratory_Kit-11%2612_EN.pdf#page=65).
- The current LabVerse traceability row for `RBSE-XI-PHY-EXP-11` cites NCERT 2025–26 Class XI Physics Laboratory Manual Experiment 11 as its comparable method baseline and explicitly marks the kit syringe method as alternate only. That Experiment 11 describes a different mercury-filled connected-tube setup with a Fortin barometer. [Official NCERT 2025–26 Physics Manual — Experiment 11](https://ncert.nic.in/pdf/publication/sciencelaboratorymanuals/classXI/physics/kelm106.pdf#page=3).
- The RBSE task source row supplies the Boyle's-law task title but does not establish a detailed apparatus list in the reviewed page. Similar task titles do not prove that the syringe/block setup is the RBSE method.

Therefore, the block is documented as an explicit component of the **NCERT kit manual's alternate syringe method**, not as a direct equipment match to the currently traced Experiment 11 method. The relationship remains candidate-only pending authoritative RBSE method evidence and qualified Physics review.

## Exact repository changes

- Updated the existing XI Physics additional-item adjudication row for KIT-016 from `DIRECT_ANALOGUE` to the alternate-method boundary above, retaining `NOT_PROMOTED`.
- Updated both existing 46-item unlinked-inventory snapshots so the relationship label no longer overstates method equivalence.
- Added a focused one-row evidence ledger at `data/catalogues/phase4_1_physics_kit_016_boyle_method_boundary_2026_12_18.csv`.
- Added three Node regression tests and wired them into the scientific source-data workflow.
- Added regression checks to the existing reconciliation validators. No canonical inventory, task `sourceItemIds`, operational task link, apparatus asset, model, or live experiment behavior was changed.

## Verification and limits

- The item schedule and method were checked through official NCERT PDF text/search extraction. Attempts to use the PDF screenshot endpoint for the relevant pages were unavailable; page-image verification is **NOT CLAIMED**.
- The NCERT kit manual states **ALL RIGHTS RESERVED**. This report uses source links and original factual paraphrase only; it does not reproduce protected tables, figures, or procedure text.
- Exact item material/variant remains unresolved. Physical stock is NOT VERIFIED, procurement is NOT AUTHENTICATED, and no safety or compatibility approval is granted.
- No asset or simulation model is created. No RBSE method approval, qualified Physics sign-off, or item-specific operational permission is claimed.
- Exact-head source-data CI is the acceptance gate for the new validator and tests; do not mark them verified until the matching workflow run completes successfully.

## Phase 4.1 status and next work

Phase 4.1 remains **IN PROGRESS**. The four qualified cabinet decisions remain open. The next user-owned Phase 3 action also remains the physical Android PWA checklist; no handset result is inferred by this engineering audit.

Next permitted stockroom evidence item after this boundary correction: `NCERT-PHY-KIT-022 — Plane mirror strips with scale`. Inspect its proposed EXP-10 relationship and distinguish source-backed method evidence from a task-level/physical-equipment match before any promotion.
