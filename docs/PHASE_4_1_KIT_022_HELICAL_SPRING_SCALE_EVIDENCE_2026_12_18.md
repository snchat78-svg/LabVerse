# Phase 4.1 — KIT-022 helical-spring scale evidence review (2026-12-18)

## Decision

Retain NCERT-PHY-KIT-022 — Plane mirror strips with scale as a **PARTIAL_ANALOGUE / supporting measuring-scale candidate** for RBSE-XI-PHY-EXP-10. Keep it candidate-only and NOT_PROMOTED. Do not add it to the task's source-item links.

## Cross-source evidence

1. **Kit manual item schedule:** the 2018 NCERT Manual of Secondary Stage Physics Laboratory Kit lists serial 22 on printed page xiv as “Plane mirror strips with scale” and states that it is used in experiments having a helical spring. The page image was inspected; the manual also states ALL RIGHTS RESERVED. [Official NCERT kit manual](https://ncert.nic.in/division/dek/pdf/Manual_Secondary_Stage_Physics_Laboratory_Kit-11%2612_EN.pdf#page=16).
2. **Method requirements:** the same manual's Experiment 9 (printed pp.33–36) determines a helical spring's force constant and effective mass using oscillation and a T²–m graph. Its apparatus list requires a spring pointer and a 15–30 cm measuring scale. The procedure sets the scale vertically close to the spring, keeps the pointer free from contact, and records the pointer's rest/mean position. It does not expressly call the scale a plane-mirror strip. [Experiment 9 source](https://ncert.nic.in/division/dek/pdf/Manual_Secondary_Stage_Physics_Laboratory_Kit-11%2612_EN.pdf#page=61).
3. **Procurement specification:** NCERT's Division of Educational Kits “How to Get Kits” schedule lists a plane mirror strip mounted on a wooden strip, 300 mm × 45 mm, mirror thickness 2 mm, wooden backing 10 mm thick, graduations from 0 to 240 mm and two rings/screws on the back; quantity one. Its procurement item number is 24 in that schedule, distinct from kit-manual serial 22. The exact physical stock in this repository has not been verified. [Official NCERT procurement/specification schedule](https://ncert.nic.in/division/dek/pdf/Howtogetkits.pdf#page=66).
4. **RBSE boundary:** the existing LabVerse traceability record for RBSE-XI-PHY-EXP-10 identifies the helical-spring task and uses NCERT Kit Manual Experiment 9 as a comparable method source, but RBSE page 117 supplies the task title only and does not establish this apparatus item as a required RBSE component. KIT-022 is not in the current task candidate source-item list.

## Relevance judgment

The two roles are consistent: the kit manual explicitly associates this item with helical-spring experiments, while Experiment 9 requires a vertical graduated scale for pointer-position readings. The procurement specification further describes a graduated mirror-backed board that could serve as a stable measuring reference.

That evidence supports a **specific ancillary scale role**, stronger than an unrelated inventory item. It still does not prove the method requires this exact mirror-backed assembly: the method names a generic measuring scale and does not explicitly prescribe the mirror, wooden backing or rear rings. Accordingly, keep PARTIAL_ANALOGUE—not DIRECT_ANALOGUE—and retain the expert-review-only/no-promotion boundary.

## Repository work

- Refined the existing candidate evidence and reviewer note without changing its PARTIAL_ANALOGUE strength or NOT_PROMOTED status.
- Refined the 46-item unlinked-inventory explanation and next-evidence action.
- Added a focused row-level source/procurement evidence ledger and this report.
- Added three regression tests and explicit KIT-022 assertions to the two existing inventory reconciliation validators; wired the new test into scientific source-data CI.
- No canonical inventory record, task source-item link, app asset, 3D model, apparatus stock claim, scientific calculation or learner UI was changed.

## Open gates

- Physical stock/condition and the exact mirror/scale variant: NOT VERIFIED.
- Supplier/procurement authenticity: NOT AUTHENTICATED.
- Rights to reproduce/adapt the 2018 manual: not granted; prior permission is required.
- Qualified Physics and safety review: pending; no execution approval.
- Page-image verification of Experiment 9 and procurement specifications: not completed because the PDF screenshot endpoint was unavailable for those pages. Only the kit item-schedule page image was inspected.

## Next step

KIT-022 remains an unpromoted supporting candidate. Continue with the next distinct Phase 4.1 inventory item only after this source-data CI passes. Keep Phase 4.1 IN PROGRESS and preserve the independent Phase 3 Android handset checklist.
