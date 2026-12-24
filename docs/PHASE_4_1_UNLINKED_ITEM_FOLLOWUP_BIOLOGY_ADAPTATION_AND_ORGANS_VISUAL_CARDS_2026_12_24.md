# Phase 4.1 — Biology adaptation and organ-comparison visual-card role audit

**Date:** 24 December 2026  
**Items:** SPEC-128 to SPEC-133 — Xeric/hydric adaptation cards, homologous organs and analogous organs  
**Existing RBSE tasks:** SP-B02 (xeric plant), SP-B03 (hydric plant), SP-Z03 (xeric/hydric animal), BN-05 (homologous/analogous organs in plants), ZN-03 (homologous/analogous organs in animals)  
**Decision:** preserve all existing candidate ID sets unchanged; record visual-reference roles and explicitly flag two pre-existing animal/plant subject mismatches. No card is promoted to a physical specimen, animal/plant sample, or approved teaching asset.

## Source evidence and modality

The reviewed user-uploaded Class XII 2026–27 Biology practical source `12_2027_copy.pdf` (pages **145–147**) was visually inspected in this pass:
- Botany spots: xeric plant (Euphorbia, cactus or any xeric plant); hydric plant (Hydrilla, Vallisneria or any hydric plant).
- Zoology spot: xeric or hydric animal.
- Botany Minor exercise: homologous and analogous organs in plants.
- Zoology Minor exercise: homologous and analogous organs in animals.

Repository source-register rows 47, 48, 51, 30 and 33 record the uploaded copy:
- SHA-256: `2249c6233817ba625460a97b1fab829d57d5ce6842a19bb12be80794c40e7e34`
- Bytes: `18,279,805`
- Board-hosted original byte identity: `NOT_VERIFIED`
- Relevant page-image status: `PAGE_IMAGE_REVIEWED_IN_THIS_RUN`

These reviewed images establish the task wording in this uploaded copy, not byte-authenticity against the current Board binary.

## Official NCERT Kit Manual (2018) visual-aid records

The visual-aid index (PDF page 27 / printed xxvi) lists:
- VA-45 — Xeric animal adaptations: Camel, Chameleon, Kangaroo Rat (1 pc)
- VA-46 — Xeric plant adaptations: Aloe, Opuntia, Cycas (1 pc)
- VA-47 — Aquatic animal adaptations: Fish, Penguin, Dolphin (1 pc)
- VA-48 — Hydrophytes: Hydrilla, Water Hyacinth, Water Lily (1 pc)
- VA-49 — Homologous organs: 49_a plants and 49_b animals (2 pcs)
- VA-50 — Analogous organs: 50_a plants and 50_b animals (2 pcs).

Exercise 51 instructs use of VA-46 and VA-48 cards, embedded plant materials and relevant permanent slides for plant xeric/hydric adaptations. Exercise 52 explicitly uses VA-45 and VA-47 for xeric/hydric animal adaptations. Exercise 53 explicitly uses VA-49a, VA-49b, VA-50a and VA-50b for homologous/analogous comparisons in plants and animals.

Official manual references:
- Contents table: https://ncert.nic.in/division/dek/pdf/Manual_Secondary_Stage_Biology_Laboratory_Kit-11%2612_EN.pdf#page=27
- Exercise 51–53: https://ncert.nic.in/division/dek/pdf/Manual_Secondary_Stage_Biology_Laboratory_Kit-11%2612_EN.pdf#page=94

This establishes the intended card category and exercise context. It does **not** prove the content of any individual uploaded SPEC-128–133 detail page, because those pages remain uninspected.

## Item-by-item role decisions

| SPEC | Catalogue title | Printed / indexed PDF page | Existing task role |
|---|---|---|---|
| 128 | Adaptation: Xeric (Animals) | 143 / 148 | SP-Z03 visual support; **not** SP-B02 plant support |
| 129 | Adaptation: Xeric (Plants) | 144 / 149 | SP-B02 visual support only |
| 130 | Adaptation: Aquatic (Animals) | 145 / 150 | SP-Z03 visual support; **not** SP-B03 plant support |
| 131 | Adaptation: Hydrophytes (Plants) | 146 / 151 | SP-B03 visual support only |
| 132 | Homologous Organs (Plants and animal) | 147 / 152 | BN-05 plant-side and ZN-03 animal-side visual reference; exact panel not verified |
| 133 | Analogous Organs (Plants and animal) | 149 / 154 | BN-05 plant-side and ZN-03 animal-side visual reference; exact panel not verified |

All six catalogue entries are `VISUAL_CARD`, source material/dimensions `NOT_VERIFIED`, index rows visually confirmed on uploaded PDF page 4, individual detail pages `NOT_VISUALLY_CHECKED_THIS_PASS`. Historic upload SHA-256 `9df41c69800ae3e8da8cac3fae265b8a6c4a4035e4deec16325c32b225309dcb` identifies the historical user-uploaded variant only.

Available Library file `MSCL_copy.pdf` is a different 65-page file, SHA-256 `db08a381ed1d349dc6ee292c05610d74683cd65b1308223e8472cb4ca2fe5b9d`. It does not match the historical 199-page source and cannot substitute for indexed detail pages 148–154.

## Important pre-existing subject mismatches found

Two existing crosswalk candidate entries are not supported by the card's indexed subject:
1. SPEC-128 is an **animal** xeric card but is listed in the **plant** task SP-B02. It is recorded as `EXISTING_CANDIDATE_SUBJECT_MISMATCH_NOT_SUPPORTED` for B02. Its animal-side role for SP-Z03 is separately visual-support-only.
2. SPEC-130 is an **animal** aquatic card but is listed in the **plant** task SP-B03. It is recorded as `EXISTING_CANDIDATE_SUBJECT_MISMATCH_NOT_SUPPORTED` for B03. Its animal-side role for SP-Z03 is separately visual-support-only.

These entries were **not silently removed or promoted**. The mismatch is documented for a later explicit adjudication. This audit makes no candidate list, canonical crosswalk, traceability or runtime edits.

## Existing task mappings preserved exactly

- SP-B02 remains 5 IDs: SPEC-038, 058, 072, 128, 129.
- SP-B03 remains 6 IDs: SPEC-058, 072, 130, 131, 134, 137.
- SP-Z03 remains 14 IDs: SPEC-058, 091, 092, 094, 095, 096, 097, 098, 099, 100, 101, 102, 128, 130.
- BN-05 remains 5 IDs: SPEC-038, 058, 107, 132, 133.
- ZN-03 remains 14 IDs: SPEC-048, 091, 092, 094, 095, 096, 097, 098, 099, 100, 101, 102, 132, 133.

The runtime inventory, canonical crosswalk and XI/XII traceability rows are asserted unchanged. No task candidate count/order, operational source link, stockroom, physical stock, procurement, model, simulator, method, rights, safety or expert approval changed.

## Detail-page, identity and approval boundaries

- All six individual item-detail pages remain uninspected.
- The historic Biology-with-microscope upload hash is not authenticated against the registered original NCERT file.
- Exact correspondence between uploaded cards and VA-45–VA-50 subcards is unproven.
- For organ comparison, the combined index labels do not establish which plant or animal pairs appear on the detail pages; homology/analogy scientific criteria still need expert review.
- Do not reproduce NCERT card artwork or page images. Future LabVerse visuals must be original, reviewed and rights-cleared.
- No physical stock or safety approval is established; qualified Biology subject review remains required.

## Implementation and verification

Added a ten-row role/mismatch ledger, detailed audit report, deterministic validator, six regression tests and source-data CI wiring. Checks verify that all five affected task mappings stay byte-for-byte at their existing ID values and that the two subject mismatches remain explicitly labelled as unsupported rather than promoted.

**No app-facing diagrams, 3D assets, specimen models, physical stock, procurement or simulator work was implemented in this audit.**

## Next exact work

Resume detail-audit queue order **109**: `NCERT-BIO-WM-SPEC-134` — Embedded Specimen: Utricularia. The existing sample inspection record for item 134 should be checked first; compare it to SP-B03 hydric plant task, preserving the distinction that RBSE names Hydrilla/Vallisneria while item 134 is Utricularia. Do not infer exact item substitution without expert/taxonomic review.
