# Phase 4.1 — Chemistry and Biology reagent-reference task-evidence audit (2026-12-08)

## Objective and boundary

This audit covers the remaining **182 reagent-reference rows** in the canonical read-model: 124 numbered historical Chemistry manual references and 58 Biology manual reagent references.

The row-level ledger is `data/catalogues/stockroom_reagent_reference_task_evidence_audit_2026_12_08.csv`. Each record is reconciled by exact stable ID, not by similar chemical names alone. All 182 currently have zero task links in the canonical `tasks[].sourceItemIds` arrays.

## Chemistry — 124 numbered historical MSCL reagent labels

- The 41-row RBSE Chemistry reagent evidence matrix contains **22 unique numbered reagent IDs**, across **34 task-candidate occurrences and 16 distinct task IDs**. Every matrix row retains `DOCUMENTARY_CANDIDATE_ONLY; CHEMISTRY_EXPERT_AND_METHOD_SOURCE_REVIEW_REQUIRED`; none is promoted into the canonical practical task links.
- The existing 41-row reconciliation distinguishes **5 rows** where screen and matrix candidate IDs align, **7 rows** with extra matrix context/variant IDs, **4 rows** with contextual/species matrix candidates but no task-scoped screen match, **24 rows** with no task-scoped candidate link (not proof of no reagent), and **1 product-output-only row**.
- The task-scoped text screen and matrix share **12 IDs**; the crosswalk's raw-document screen has 18 IDs and its excluded non-reagent/out-of-scope list has six IDs. Those six lexical mentions are exclusions, not reagent recommendations.
- The 124-row safety screen classifies **18 IDs** as exact-label text-occurrence candidates requiring expert validation and **106 IDs** as having no exact label text match (not proof of absence). Task-page textual occurrence is not a validated method, formulation or requirement.
- All 124 labels are marked **BLOCKED_NO_LIVE_USE; SIMULATION_REFERENCE_ONLY** and **NOT_A_CURRENT_SUPPLY_OR_BOM_RECORD**. No current procurement, supplied quantity, concentration, grade or permission is established.

The two unnumbered supplemental manual-body references (potassium permanganate and potassium iodide) remain separate omission/reference records. They are not silently added to the 124 numbered labels or to the 182-row audit.

## Biology — 58 manual reagent references

- The Biology register identifies all **58** labels as **NOT_SUPPLIED_WITH_KIT**, school/institution-managed references, **REFERENCE_ONLY; NO_LIVE_USE_APPROVAL**, with identity-specific SDS and qualified expert review required.
- Exactly one existing Biology adjudication ledger refers to a numbered Biology reagent ID: **NCERT-BIO-MANUAL-REAG-001 (Acetocarmine)** appears in the BM-06 reagent-reference record for RBSE-XII-BIO-BM-06. Its recorded classification is **REFERENCE_ONLY_NOT_KIT_ITEM**, with official kit-manual bytes not retrieved, no procurement/physical stock, `NOT_APPROVED` and `NOT_PROMOTED`.
- The other **57** Biology reagent IDs have no exact ID reference in the reviewed 22 XI/XII candidate-adjudication ledgers, Biology task-gap register or Biology practical-register/task crosswalk. This does not mean a practical needs no reagent; existing source/task gap statements remain open.

## Reconciliation totals

| Measure | Result |
|---|---:|
| Reagent-reference rows audited | 182 |
| Current direct task links | 0 |
| Chemistry numbered references | 124 |
| Chemistry IDs in task-reagent matrix | 22 |
| Chemistry candidate occurrences / distinct task IDs | 34 / 16 |
| Biology manual reference records | 58 |
| Biology reference-only BM-06 crosswalk | 1 |
| Biology IDs without an existing task-ledger ID reference | 57 |

## What was not changed

No reagent identity, source label, formula, concentration, grade, quantity, procurement, physical stock, safety approval, SDS decision, rights status, experiment method, task ID, `sourceItemIds` mapping, 3D asset or scientific result was changed. Names or lexical mentions were not promoted into task links. The records remain documentary references only; unknown/unsupported states stay explicit.

## Verification

- Exact-head source-data Actions [#170](https://github.com/snchat78-svg/LabVerse/actions/runs/48015683763): **SUCCESS** at `1683fac4150d971a02f0ef62d327ede104fe6869`; the 182-row reagent-reference validator and all existing source-data checks passed.

## Phase status

- Phase 4.1 remains **IN PROGRESS**: the three-subject stockroom metadata and 46 unlinked-inventory reconciliations are audited, but four cabinet decisions still require qualified Physics/Biology review.
- Phase 1.1 remains **IN PROGRESS** on the exact NCERT Biology-with-microscope source recovery and pending SPEC-047/SPEC-125 detail pages.
- Phase 2 remains **BLOCKED** on authoritative method/source identity, rights, hazards and qualified review.
- Phase 5 real reusable 3D asset contract/workbench and Phase 6 deterministic scientific runtime remain **NOT STARTED** under the roadmap sequence.

## Next exact work

Continue the four qualified cabinet decisions and the ZN-01 exact-source route when an existing authorized retrieval route becomes available. For the 22 Chemistry reagent task-candidate IDs, obtain authoritative method/formulation evidence and qualified Chemistry review before any task-link promotion. Preserve the 57 unmatched Biology reagent references as reference-only until a source-backed task relationship is established.
