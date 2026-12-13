# Phase 4.1 — Category membership review register (2026-11-23)

## Work performed
- Re-read the canonical product brief, current phase state, roadmap, next-work register, source taxonomy and inventory read-model.
- Joined every one of the 135 subject/category taxonomy entries to the actual member records in `dashboard/data/inventory.json`.
- Preserved all raw categories, IDs, member names, record types and evidence-state labels.
- Added `data/catalogues/stockroom_category_membership_review_2026_11_23.csv`, one row per subject/category combination, including member IDs/names, current proposal, membership consistency notes, a desk-review candidate and the required expert decision.

## Reconciliation
- Category combinations reviewed: **135/135**.
- Underlying member rows represented: **515/515**.
- The register is a complete membership crosswalk for the current snapshot. It is not an approval of cabinet mappings.
- All recommendations carry `DESK_REVIEW_CANDIDATE_NOT_DOMAIN_APPROVED`. No source category or catalogue record was changed.

## Four previously unmapped category decisions — provisional only
| Subject/category | Actual member records | Desk-review candidate | Why it remains provisional |
|---|---|---|---|
| Physics / ALIGNMENT | Spirit level; Plumb line (small size) | Mechanics, Oscillations & Waves | Alignment/verticality tools; domain reviewer should confirm whether mechanics or a dedicated alignment/support shelf is more suitable |
| Physics / LIQUID_TRANSFER | Glass dropper with rubber bulb | Fluids & Materials | Liquid-transfer tool; no dedicated Physics transfer shelf currently exists |
| Biology / DATA_RECORDING | Graph Paper | Visual Aids | Observation/recording support; a dedicated measurement/recording shelf may be more discoverable |
| Biology / SAMPLE_CONTAINER | Plastic Petri Dish | Storage & Lab Support | Sample/culture container; confirm whether it belongs in a dedicated sample-preparation/container shelf |

The four suggestions are navigation candidates based on the member names/details, not scientific classification, safe-use permission or source authentication. The raw `ALIGNMENT`, `LIQUID_TRANSFER`, `DATA_RECORDING` and `SAMPLE_CONTAINER` labels remain intact in the source taxonomy and item audit.

## Important scope findings
- Biology has a separate `VISUAL_CARD` group with 50 visual-aid records; these are not specimens or slides and remain their own record type.
- The taxonomy membership crosswalk exposes source-evidence limits but does not repair them. OCR/index-only rows remain at their original evidence state.
- Mixed record types and broad source labels must be reviewed before any shelf can be treated as a definitive science taxonomy.
- No asset, 3D model, physical procurement status, safety approval, scientific action or runtime capability is created by this review.

## Next work
1. Perform a second pass across category groups with mixed types, ambiguous names or source-evidence limitations.
2. Domain-review and approve/revise/reject the four provisional cabinet candidates; only then update the authoritative taxonomy and regenerate the item audit.
3. Continue the 515-record source/page/edition/variant/class/session/rights, safety and task-scope review.
4. Keep Phase 1/1.1 source authentication and Phase 2 hazard/domain blockers visible. Phase 5 real 3D remains gated by the asset provenance/licence contract.


## 2026-11-29 addendum — subject desk-review lanes complete

The follow-on subject desk reviews are now complete at the internal consistency level:
- Chemistry: 30 categories / 177 catalogue references; 30 recommendations match; 0 conflicts (see `chemistry_stockroom_cabinet_desk_review_2026_11_29.csv`).
- Physics: 60 categories / 105 apparatus records; 58 match; 2 proposal conflicts (`ALIGNMENT`, `LIQUID_TRANSFER`).
- Biology: 45 categories / 233 records (175 inventory records plus 58 manual reagent references); 43 match; 2 proposal conflicts (`DATA_RECORDING`, `SAMPLE_CONTAINER`).

Across all subjects, the desk-review ledger now covers **135/135 categories and 515/515 member records**: 131 current recommendations agree with the taxonomy proposal; four conflicts remain for qualified subject-expert decisions. These are not expert approvals. All 135 records retain pending-review status and their original evidence limitations. No raw source category, inventory record, physical stock/procurement claim, safety permission or 3D asset was changed.

The Physics and Biology ledgers each have a dedicated Node validator, both wired into push and pull-request scientific source-data CI. Combined source-data CI [run 46247611129](https://github.com/snchat78-svg/LabVerse/actions/runs/46247611129) **PASS** on workflow commit `9884b5c2995c3e2ba25fd4375faa55e76f2ecbb5`.

Next: implement clear provisional/unapproved shelf-status disclosure in both the static and React dashboards, preserving parity and accessibility. Phase 4.1 remains IN PROGRESS until expert decisions and the other source, rights, procurement and safety exit gates are resolved.


## 2026-11-29 addendum — disputed category status surfaced in both dashboards

- Added shared `dashboard/data/stockroom-review-status.json` as the single UI status source, tied to the Physics/Biology desk-review ledgers and the raw taxonomy. It contains exactly four proposal conflicts: Physics `ALIGNMENT` / `LIQUID_TRANSFER` and Biology `DATA_RECORDING` / `SAMPLE_CONTAINER`; Chemistry has no cabinet-proposal conflicts.
- React and static dashboards show provisional classification and mark the four affected cabinets/categories/items as **Review required**. The existing taxonomy proposal and raw category remain unchanged; no label is promoted to expert approval. Accessibility/keyboard behavior and identical shared state are covered by app smoke/parity tests.
- Validation: shared status source-data contract [run 46248478152](https://github.com/snchat78-svg/LabVerse/actions/runs/46248478152) **PASS**; dashboard integrity [run 46249469493](https://github.com/snchat78-svg/LabVerse/actions/runs/46249469493) **PASS**; desktop/mobile static browser smoke [run 46249469534](https://github.com/snchat78-svg/LabVerse/actions/runs/46249469534) **PASS**; React app [run 46249469572](https://github.com/snchat78-svg/LabVerse/actions/runs/46249469572) **PASS**, including production build, React browser smoke, static↔React parity and the 515-item exactly-once stockroom coverage check.
- This closes the **provisional-status UI disclosure sub-unit**, not the four subject-expert decisions. All four remain pending; no 3D asset, safety permission, or physical inventory state was created.
