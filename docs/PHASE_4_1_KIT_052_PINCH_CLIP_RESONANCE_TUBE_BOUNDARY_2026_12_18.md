# Phase 4.1 — KIT-052 pinch-clip / pinch-cock boundary review (2026-12-18)

## Decision

Reclassify the existing `NCERT-PHY-KIT-052 — Pinch clip` candidate for RBSE-XI-PHY-EXP-16 from `DIRECT_ANALOGUE` to **`PARTIAL_ANALOGUE`**. Its function matches the NCERT resonance-tube method's pinch cock, but the item schedule and method use different names and do not prove exact mechanical identity or interchangeability.

Keep it **NOT_PROMOTED**. No `sourceItemIds`, operational apparatus link, inventory link, asset or simulation is added.

## Evidence reviewed

- **2018 NCERT kit item schedule, serial 52, printed p. xviii:** names “Pinch clip”; describes a metallic spring-operated clip with a circular finger ring and two gripping ends; use is as a water stopper in a resonance-tube assembly. [Official NCERT kit manual](https://ncert.nic.in/division/dek/pdf/Manual_Secondary_Stage_Physics_Laboratory_Kit-11%2612_EN.pdf#page=18).
- **2018 NCERT kit-manual Experiment 14, printed p.52:** the resonance-tube reservoir procedure uses a “pinch cock” to control water flow and hold the water level. [Experiment 14 source](https://ncert.nic.in/division/dek/pdf/Manual_Secondary_Stage_Physics_Laboratory_Kit-11%2612_EN.pdf#page=81).
- **2025–26 NCERT Class XI Physics Experiment 16, printed pp.115–116:** describes a pinch cock fitted on the rubber tube to keep the water level/air-column length fixed; procedure closes, loosens and reopens it while finding resonance positions. [Official 2025–26 manual](https://www.ncert.nic.in/pdf/publication/sciencelaboratorymanuals/classXI/physics/kelm107.pdf#page=12).
- **RBSE boundary:** the reviewed RBSE source page 118 gives the resonance-tube task title but no detailed apparatus list; it does not prove the RBSE method uses this exact spring clip.

The matching water-stop function is meaningful support. However, the current method text identifies a pinch cock, not explicitly the scheduled spring-operated pinch clip. Without confirmation of jaw geometry, spring, dimensions and tube compatibility, direct physical equivalence would be unsupported. `PARTIAL_ANALOGUE` is the strongest justified classification.

## Repository changes

- Corrected KIT-052 `analogue_strength` to `PARTIAL_ANALOGUE`; preserved its terminology/identity adjudication class and expert-review-only decision.
- Updated both unlinked-inventory snapshots consistently; current task link count remains zero.
- Added a one-row source evidence ledger and this report.
- Added KIT-052 guards to the Physics source-crosswalk and stockroom reconciliation validators.
- Extended the existing regression suite to assert source support, partial classification, unresolved physical identity and no task link.
- No canonical inventory item, task sourceItemIds, operational link, learner UI, asset, 3D model or simulation was changed.

## Open gates

RBSE-specific apparatus equivalence **NOT ESTABLISHED**; exact pinch-clip/pinch-cock identity and tube-fit compatibility **NOT VERIFIED**; stock and procurement **NOT VERIFIED / NOT AUTHENTICATED**; qualified Physics/safety review **PENDING**; rights **NOT GRANTED** (the NCERT manual states ALL RIGHTS RESERVED). The 2025–26 method PDF page image was inspected; the 2018 item schedule screenshot endpoint was unavailable, so the item illustration was not visually verified.

## Next work

Phase 4.1 remains IN PROGRESS. After KIT-052, inspect the current remaining Physics stockroom candidate queue and existing follow-up reports before selecting the next item. Do not infer task links from names or functional similarity. The separate Phase 3 Android PWA field acceptance remains incomplete; preserve device-local drafts until A2–A12 owner checks finish.
