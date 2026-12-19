# Phase 4.1 — KIT-052 pinch clip / pinch cock method-boundary audit

**Review date:** 2026-12-19  
**Scope:** Existing candidate `NCERT-PHY-KIT-052` for `RBSE-XI-PHY-EXP-16` only.  
**Decision:** Keep `PARTIAL_ANALOGUE`, candidate-only and `NOT_PROMOTED`.

## Finding

The NCERT kit item schedule and the resonance-tube methods support the same broad function: controlling water flow so a resonance-tube water level can be set. They do **not** establish that the spring-operated clip in the separate item schedule is physically identical or interchangeable with the pinch cock supplied with the rubber tube in the method. No task link or apparatus approval is justified.

## Source comparison

1. **2018 NCERT Physics Laboratory Kit, item schedule, printed p. xviii, serial 52.** The extracted appearance-column description identifies a spring-operated metal clip with a circular finger ring and two gripping ends; its stated use is as a water stopper in a resonance-tube assembly. This description is taken from the official PDF text/accessible extraction. The PDF page screenshot route was unavailable in this review, so the item depiction is **not visually verified**. No dimensions, jaw opening, clamping force or compatible tube diameter are established by this item schedule. [Official NCERT kit manual](https://ncert.nic.in/division/dek/pdf/Manual_Secondary_Stage_Physics_Laboratory_Kit-11%2612_EN.pdf#page=20).

2. **2018 NCERT kit-manual Experiment 14, printed p. 52.** The resonance-tube method uses a pinch cock on the rubber-tube/reservoir arrangement. Its procedure closes the cock before lowering the reservoir, loosens it gradually to lower the water level, closes it at the first resonance position, and opens it again when moving toward the second resonance. This confirms the *flow-control role* in that method, not the exact construction of the separate kit-list item. [Official NCERT kit manual, Experiment 14](https://ncert.nic.in/division/dek/pdf/Manual_Secondary_Stage_Physics_Laboratory_Kit-11%2612_EN.pdf#page=81).

3. **NCERT 2025–26 Class XI Physics Laboratory Manual, Experiment 16, printed p. 115.** The method describes a pinch cock provided with the rubber tube to hold the water level / air-column length. Its procedure closes and slowly loosens the cock to set the first resonance and uses it again while adjusting for the second resonance. This is more recent NCERT method evidence, but it still does not specify that the fitting is the same spring-operated clip described as item 52 in the 2018 kit schedule. [Official NCERT 2025–26 Physics manual, Experiment 16](https://www.ncert.nic.in/pdf/publication/sciencelaboratorymanuals/classXI/physics/kelm107.pdf#page=12).

4. **RBSE boundary.** The reviewed RBSE 2027 Class XI source entry on page 118 provides the speed-of-sound practical title, not a detailed apparatus list. The NCERT comparison methods therefore cannot be promoted into an RBSE-prescribed component list. Existing LabVerse task traceability for EXP-16 does not add KIT-052 to operational `sourceItemIds`; the item remains an unlinked inventory record with one expert-review candidate in the separate adjudication register.

## Additional official tender and supplier evidence recovered on 2026-12-19

5. **NCERT 2020 e-tender, Annexure-6, printed p. 102, item 52.** The Senior Secondary Physics Lab Kit tender describes a “metal pinch clip with spring mechanism and circular loop handle”; the specification is only **“As per sample”**, quantity 1. It gives no separate dimensions, jaw opening/profile, spring force, metal grade/finish or compatible tube measurements. The extracted page description is useful source evidence, but the PDF screenshot request for this page returned inaccessible; direct image inspection is still **NOT DONE**. The tender also says samples were available for viewing at NCERT DEK only during 14 December 2020–7 January 2021; that historical window has passed and current access is not confirmed. [Official NCERT tender](https://ncert.nic.in/pdf/announcement/tender/tenderofkits2020.pdf#page=102).

6. **Commercial kit listing lead — Scientificshops / D N INDIA ENTERPRISES.** Its “Class 12 Physics Lab Kit in Wooden Box” item list includes “52. Pinch Clip 1”. The listing provides no separate clip specifications, and it does not establish NCERT empanelment or prove that the supplied part is the 2020 tender sample. [Supplier kit listing](https://scientificshops.com/product/class-12-physics-lab-kit-in-wooden-box-senior-secondary-physics-lab-kit/).

7. **Functional comparator lead — ScienceLab / Jain Scientific Equipments Pvt Ltd.** A search-result extract identifies pinch-clip product code **SLE/CH/67** and describes it as squeezing flexible rubber/silicone tubing closed. The same extract says material/finish and tubing suitability are confirmed on enquiry and asks for tube outside diameter and wall thickness. The full page did not open in this review. This is a **functional comparator only**, not evidence that SLE/CH/67 is NCERT KIT-052 or fits the resonance-tube hose. [Supplier category listing](https://scilabexport.com/category/chemistry-lab-equipment).

**Decision unchanged:** These sources now provide a formal sample-only tender description and two supplier enquiry leads, but none supplies an authenticated KIT-052 sample drawing/specification or tube-fit dimensions. Keep `PARTIAL_ANALOGUE`, zero task links, `NOT_PROMOTED`, physical stock `NOT_VERIFIED`, and procurement `NOT_AUTHENTICATED`.
## Repository and regression changes

- Added a one-row evidence ledger at `data/catalogues/phase4_1_physics_kit_052_pinch_cock_boundary_2026_12_19.csv`.
- Added this report and a Node regression test that binds the item schedule, both method sources, existing candidate register and stockroom no-link state.
- Extended the Physics source crosswalk and stockroom unlinked-item validators to protect the exact candidate classification and the open visual/physical gates.
- Added the test and all new paths to the scientific source-data GitHub Actions workflow.
- No canonical inventory fields, EXP-16 operational item links, assets, 3D models, simulation, scientific outputs or learner UI were changed.

## Gates that remain open

| Gate | Status |
|---|---|
| RBSE-specific apparatus equivalence | NOT ESTABLISHED — source page is title-only |
| Item-page visual verification | NOT DONE — screenshot endpoint unavailable |
| Physical construction / tube compatibility | NOT VERIFIED |
| Physical school stock | NOT VERIFIED |
| Procurement / supplier authenticity | NOT AUTHENTICATED |
| NCERT reproduction/adaptation rights | NOT GRANTED; manual states ALL RIGHTS RESERVED |
| Qualified Physics review | PENDING; no execution approval |
| Laboratory safety review | PENDING; no execution approval |

## Next exact action

Obtain an accessible official item-page image or a supplier/physical sample specification. Compare the clip's mechanism and jaw geometry against the actual resonance-tube rubber-tube fitting and confirm compatible tube sizes. Then request qualified Physics and laboratory-safety decisions. Until those gates close, keep `PARTIAL_ANALOGUE`, zero operational task links and `NOT_PROMOTED`.

Phase 4.1 remains **IN PROGRESS**. Phase 1.1, Phase 2, Phase 3, bounded Phase 4, Phases 5–6 retain their existing roadmap states. The separate owner-run Android PWA acceptance checklist also remains open.
