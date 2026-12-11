# Phase 3 Physics — RBSE-XI-PHY-ACT-A02 Moment-Balance Mass Worksheet

Date: 2026-12-11  
Status: IMPLEMENTED / STUDENT-INPUT ONLY / DOMAIN REVIEW PENDING / CI_BROWSER_TESTED  
Implementation and regression-test head: `e22515e6e9e49016486b1da9c7cd23eaaa2572a3`

## Task and source evidence

- The user-supplied RBSE Class XI 2026–27 syllabus PDF, Activity Section A, page 118, lists ACT-A02: determine the mass of a given body using a metre scale by the principle of moments. The activity entry gives the title, not a detailed procedure.
- Comparable method: NCERT, *Class XI Physics Laboratory Manual*, 2025–26, Activity 2, printed pages 128–131. The manual describes a uniform wooden metre scale, unknown load, sharp-edged wooden/metal wedge, weight box, light thread loops (about 30 cm), spirit level and a sturdy raised platform. It instructs learners to balance the bare scale on the wedge to mark its centre of gravity G, suspend known and unknown loads on opposite sides, adjust the known-load loop to restore horizontal balance, measure both arms from G and repeat with lighter/heavier known loads.
- The principle is (M_1 l_1 = M_2 l_2), hence unknown mass (M_2 = M_1 l_1/l_2), where (M_1) is the known suspended mass, (l_1) its lever arm and (l_2) the unknown body's opposite lever arm.
- NCERT is a comparable method reference only; this is not separate RBSE method approval. The activity and procedure in the app are paraphrased; no NCERT figure or extended passage has been copied.

## Existing crosswalk and equipment-gap audit

- Existing ACT-A02 `sourceItemIds` were preserved unchanged: `NCERT-PHY-KIT-071/007/014/015/045/046/044`. No candidate was promoted.
- The 106-row NCERT Physics manual item register labels `NCERT-PHY-KIT-007` as a laboratory-stand assembly (M.S. rod, boss heads, G clamp, clamp types and base plate); it does not state that a sharp-edge wedge is included.
- The separate Activity 2 apparatus list explicitly requires a sharp-edged wedge and raised platform. No separate wedge item is identified in the inspected manual item register. The wedge/pivot and its dimensions/material remain an equipment gap.
- `NCERT-PHY-KIT-038` (spirit level) is an existing source-supported candidate-only relationship for ACT-A02 in the additional-item relevance audit. It remains review-only and **NOT PROMOTED**, not a current task link or approval.
- `NCERT-PHY-KIT-071` is described in the manual register as a folding metre scale and indexed for optical-bench use; that entry does not verify equivalence to the uniform wooden metre scale used in Activity 2. `NCERT-PHY-KIT-044` is a weight pan, while the Activity 2 list says weight box; its exact role is not established by the activity's apparatus list.
- Slotted weights `014/015/045/046` have nominal mass labels in the item register, but current procurement, delivered quantity, accuracy, certification and actual lab stock remain unverified. The current NCERT Physics procurement specification attachment has not been retrieved/authenticated. Do not infer a supplied kit BOM from the manual index.

## Delivered implementation

- Added `app/src/momentsMass.ts` with moment-ratio calculation, per-trial validation, opposite-side metre-scale geometry checks and mean mass summary.
- Added `app/src/MomentsMassCalculator.tsx`, lazy-loaded only for `RBSE-XI-PHY-ACT-A02` in Scientific Analysis.
- Learners enter the actual centre-of-gravity mark from the scale's zero end, choose which side holds the unknown object, describe the known suspended load, then enter at least three and up to five distinct known masses and both measured lever arms for each balanced reading.
- The calculator derives (M_2=M_1l_1/l_2) per trial and the mean, minimum and maximum trial estimates. It rejects non-positive inputs, repeated known loads, and loop distances that would place either load beyond the 0–100 cm scale ends given the entered pivot position and unknown-mass side.
- Setup confirmations cover balancing the bare scale to locate G, stable/horizontal teacher-checked support, opposite hanging loads, re-alignment of G over the wedge at balance, correct accounting of known-side suspended components and teacher observation.
- Added typed `moments-mass` transfer support and three local Observation Notebook records: mean mass, individual trial results and centre-of-gravity/setup/source details.
- No automatic correction, experimental tolerance or certified uncertainty is invented. The result remains learner-input calculation only: the app does not sense the balance, certify standard masses, calibrate the metre scale, verify wedge friction or certify measurement accuracy.

## Verification

- React app GitHub Actions [run #329](https://github.com/snchat78-svg/LabVerse/actions/runs/48744266321) completed **SUCCESS** at the exact implementation/test head `e22515e6e9e49016486b1da9c7cd23eaaa2572a3`.
- Passed: TypeScript typecheck; generated subject data vs canonical inventory; production build; bundle budget; React browser smoke **78/78 groups** (including ACT-A02 three distinct known loads, moment-ratio calculations, invalid loop-position rejection and three-record Observation Notebook transfer); static ↔ React parity **16/16 groups**; item-level stockroom coverage **PASS**, with **515 cabinet-route memberships across 3 subjects**.
- Inventory and Physics traceability record `CALCULATOR_IMPLEMENTED; STUDENT_INPUT_ONLY; DOMAIN_REVIEW_PENDING; CI_BROWSER_TESTED`. Existing item links remain unchanged; the separate spirit-level candidate remains not promoted.
- Qualified Physics/teacher review, exact wedge/pivot procurement and physical stock, standard-mass certification, rights review and RBSE-vs-NCERT method equivalence remain open. This is not a real-time sensed apparatus or 3D physics simulation.
- Overall phases unchanged: Phase 1.1 IN PROGRESS; Phase 2 BLOCKED; Phase 3 PARTIAL; bounded Phase 4 DONE; Phase 4.1 IN PROGRESS; Phase 5/6 NOT STARTED.

## Next exact task

`RBSE-XI-PHY-ACT-A03` — **Plot data using a suitable scale and show error bars due to instrument precision**. Begin with the RBSE page-118 wording and the existing ACT-A03 task crosswalk/gap/equipment evidence. Audit a source-backed data model, instrument least counts and x/y uncertainty rules before coding. Do not invent sample readings, uncertainties or graph scales; do not promote candidate items or claim RBSE method approval. Do not repeat ACT-A01 or ACT-A02.
