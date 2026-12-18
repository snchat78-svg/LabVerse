# Phase 4.1 — KIT-038 spirit-level multi-task evidence review (2026-12-18)

## Decision

Retain `NCERT-PHY-KIT-038 — Spirit level` as a source-backed, candidate-only apparatus relationship for five existing RBSE Class XI Physics task records. Keep every relationship **NOT_PROMOTED**. Do not add KIT-038 to any task's `sourceItemIds`, operational apparatus list, or canonical inventory mapping.

The item has direct use in the cited **NCERT comparison methods**. That does not establish the RBSE practicals use the same equipment configuration: the reviewed RBSE source rows provide task titles only, not detailed apparatus lists.

## Item identity and source boundary

The official NCERT 2018 Manual of Secondary Stage Physics Laboratory Kit (document 13164, ISBN 978-93-5292-653-4) lists item serial 38, “Spirit level”, on printed page xvi and describes its purpose as checking whether a surface is horizontal. The manual carries an ALL RIGHTS RESERVED notice; this report uses original factual paraphrase and source links only. [Official NCERT kit manual](https://ncert.nic.in/division/dek/pdf/Manual_Secondary_Stage_Physics_Laboratory_Kit-11%2612_EN.pdf#page=16).

## Five existing task-candidate relationships reviewed

| Existing RBSE task candidate | NCERT comparison method | Evidence-backed role of spirit level | Boundary |
|---|---|---|---|
| `RBSE-XI-PHY-EXP-07` — limiting friction vs normal reaction | Kit-manual Experiment 7, printed p.27 | Listed in apparatus; procedure explicitly checks the table-top is horizontal with the spirit level. | NCERT method role is explicit; RBSE page 117 does not list apparatus. |
| `RBSE-XI-PHY-EXP-08` — downward force on a roller on an inclined plane | Kit-manual Experiment 8, printed pp.31–32 | Listed in apparatus; precaution explicitly says to place the inclined plane on a horizontal surface using the spirit level. | NCERT method role is explicit; RBSE page 117 does not list apparatus. |
| `RBSE-XI-PHY-ACT-A02` — mass by metre scale and moments | Kit-manual Activity 2, printed pp.64–66 | Included in the kit-manual apparatus list. A separate 2025–26 NCERT Class XI Physics Laboratory Manual Activity 2 explicitly uses it to set the wedge horizontal. | Nuance: the 2018 kit-manual procedure does not separately spell out this leveling step. The explicit step is supplementary NCERT evidence, not RBSE proof. [2025–26 NCERT Physics manual, Activity 2](https://ncert.nic.in/pdf/publication/sciencelaboratorymanuals/classXI/physics/kelm108.pdf#page=4). |
| `RBSE-XI-PHY-ACT-A04` — limiting rolling friction | Kit-manual Activity 4, printed pp.70–72 | Listed in apparatus; procedure explicitly checks the horizontal surface with a spirit level before placing the rollers. | NCERT method role is explicit; RBSE page 118 does not list apparatus. |
| `RBSE-XI-PHY-ACT-A06` — energy conservation of a ball on an inclined plane | Kit-manual Activity 6, printed pp.76–78 | Listed in apparatus; procedure explicitly adjusts the experimental table horizontally using the spirit level. | NCERT method role is explicit; RBSE page 118 does not list apparatus. |

These five task IDs and candidate relationships already exist in the Class XI Physics additional-item adjudication. This work verifies their item-level method detail; it does not create a new task relation or expand the candidate set. [Existing LabVerse candidate register](../data/curriculum/rbse_xi_physics_additional_item_relevance_adjudication_2026_11_26.csv).

## Reconciliation and repository changes

- Added `data/catalogues/phase4_1_physics_kit_038_spirit_level_multi_task_evidence_2026_12_18.csv`, a five-row evidence ledger mapping each existing task candidate to the source method, source pages, leveling role, RBSE boundary and unresolved gates.
- Added a focused Node regression test. It asserts the five expected task IDs, the Activity 2 evidence nuance, and candidate-only/no-promotion status.
- Extended the canonical stockroom reconciliation validator to require all five KIT-038 candidate records to remain present, expert-review-only and NOT_PROMOTED.
- Wired the new regression test and source/report paths into the scientific source-data workflow.
- No inventory item, task sourceItemIds, operational link, category, model, 3D asset, simulation, scientific result or learner UI was changed.

## Open gates and evidence limits

- RBSE-specific apparatus equivalence: **NOT ESTABLISHED**; reviewed RBSE pages 117–118 show task titles only.
- Physical stock and exact item variant: **NOT VERIFIED**.
- Procurement/authenticity: **NOT AUTHENTICATED**.
- Rights for reuse/adaptation of the NCERT manual: **NOT GRANTED**; the manual says ALL RIGHTS RESERVED.
- Qualified Physics and safety review: **PENDING**; no execution approval.
- Visual confirmation: the PDF screenshot endpoint was unavailable for the selected item/method pages. This audit is based on official PDF text extraction and does **not** claim item illustration or physical-variant verification.

## Phase and next work

Phase 4.1 remains **IN PROGRESS**. The next distinct existing Physics candidate in this unlinked-inventory queue is `NCERT-PHY-KIT-047 — Grease 10g`, currently associated with Boyle's-law syringe work. Review whether that association belongs only to the alternate NCERT syringe method or is supported by current RBSE/NCERT traceability before changing any relationship. Do not promote without authoritative RBSE evidence, procurement, rights, safety and qualified review.

The independent Phase 3 Android PWA field checklist remains outstanding. Do not clear site data or uninstall the PWA before the owner completes real-device local-draft/offline checks.
