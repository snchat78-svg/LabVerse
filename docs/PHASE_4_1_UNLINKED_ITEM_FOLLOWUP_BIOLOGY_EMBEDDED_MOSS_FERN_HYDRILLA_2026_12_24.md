# Phase 4.1 — Biology embedded plant specimens: Funaria, Dryopteris and Hydrilla role audit

**Date:** 24 December 2026  
**Items:** SPEC-135 Funaria, SPEC-136 Dryopteris, SPEC-137 Hydrilla  
**Existing RBSE tasks:** SP-02 (moss/fern plant groups), SP-B03 (hydric plant Hydrilla/Vallisneria/another)  
**Decision:** retain all existing candidate IDs unchanged as label-level specimen candidates; do not promote to exact physical items, verified species or school stock.

## Evidence scope

The reviewed user-uploaded RBSE 2026–27 Class XI Biology practical source `11_2027_copy.pdf`, PDF pages **133–134**, lists moss and fern in the plant/microbe identification set. Those page images were visually reviewed in this pass. Its byte identity against the Board-hosted original remains `NOT_VERIFIED`; source-register row 36 records SHA-256 `a1899f74bdf72303c0ada379c96b515f11ac3e61ba0d10c30f146b56e345a8c5`, 23,343,499 bytes.

The reviewed user-uploaded RBSE 2026–27 Class XII source `12_2027_copy.pdf`, PDF page **146**, lists Hydrilla, Vallisneria or another hydric plant for Botany SP-B03. That page image was visually reviewed. Its byte identity against the Board-hosted original remains `NOT_VERIFIED`; register row 48 records SHA-256 `2249c6233817ba625460a97b1fab829d57d5ce6842a19bb12be80794c40e7e34`, 18,279,805 bytes.

## Official NCERT kit manual evidence

The official NCERT *Manual of Secondary Stage Biology Laboratory Kit for Grades XI and XII* (2018), Exercise 2, lists **Funaria** and **Dryopteris** as embedded materials for studying representative plant/microbe groups (manual PDF page 3).

Exercise 51 explicitly lists **Utricularia, Hydrilla, Marsilea, Salvinia and Pistia** as embedded materials to study plant ecological adaptations under xeric and hydric conditions (manual PDF page 95).

Source references:
- Exercise 2: https://ncert.nic.in/division/dek/pdf/Manual_Secondary_Stage_Biology_Laboratory_Kit-11%2612_EN.pdf#page=3
- Exercise 51: https://ncert.nic.in/division/dek/pdf/Manual_Secondary_Stage_Biology_Laboratory_Kit-11%2612_EN.pdf#page=95

## Taxonomic cross-check

- **Funaria:** ITIS lists Funaria as a genus in Division Bryophyta (mosses); NCBI Taxonomy also places it under Bryophyta/Bryopsida/Funariaceae. This supports the moss-group label, not an exact species or specimen.
- **Dryopteris:** BSI's genus datasheet places Dryopteris in Equisetopsida / Polypodiidae / Polypodiales / Dryopteridaceae; BSI flora references identify it as a terrestrial fern genus. This supports fern-group alignment, not exact species or diagnostic structures.
- **Hydrilla:** NCERT Exercise 51 and RBSE SP-B03 both explicitly name Hydrilla. This is a direct label-level relation; its uploaded item detail, exact species and diagnostic structures still require verification.

## Uploaded catalogue index evidence

| ID | Catalogue item | Printed page | Indexed PDF page | Detail state |
|---|---|---:|---:|---|
| SPEC-135 | Embedded Specimen - Funaria | 152 | 157 | NOT_VISUALLY_CHECKED_THIS_PASS |
| SPEC-136 | Embedded Specimen - Dryopteris | 153 | 158 | NOT_VISUALLY_CHECKED_THIS_PASS |
| SPEC-137 | Embedded Specimen - Hydrilla | 154 | 159 | NOT_VISUALLY_CHECKED_THIS_PASS |

All three index rows are visually confirmed on historical upload PDF page 4. Their source material and dimensions remain `NOT_VERIFIED`; the quantity field is an index-level transcription, not a verified procurement quantity. The historic upload SHA-256 `9df41c69800ae3e8da8cac3fae265b8a6c4a4035e4deec16325c32b225309dcb` identifies only the uploaded variant.

The available Library file `MSCL_copy.pdf` is a different 65-page PDF with SHA-256 `db08a381ed1d349dc6ee292c05610d74683cd65b1308223e8472cb4ca2fe5b9d`. It is not the historical 199-page upload and cannot substitute for SPEC-135/136/137 detail pages 157–159.

## Existing RBSE task mappings preserved

**SP-02** canonical crosswalk and runtime keep the same 16 IDs:
`103;104;105;106;107;108;109;110;111;112;135;136;142;143;144;145`.

The separate XI traceability row retains three later comparator-only IDs at the end (`139;140;138`); those do not enter the canonical crosswalk/runtime set. This audit adds or removes nothing.

**SP-B03** canonical crosswalk, XII traceability and runtime keep the same six IDs:
`058;072;130;131;134;137`.

## Role decisions

- SPEC-135: existing moss-group specimen candidate at genus-label level; exact species/specimen identity unverified.
- SPEC-136: existing fern-group specimen candidate at genus-label level; exact species/specimen identity unverified.
- SPEC-137: existing Hydrilla label-level candidate for RBSE's explicit Hydrilla example; exact item identity/species/detail content unverified.

All remain candidate-only, not promoted. Operational links and inventory/stock remain unchanged. No new task source ID or specimen model was created. Qualified Biology/Botany review, source authenticity, individual detail-page review, provenance, rights and safety gates remain open.

## Implementation and verification

Added a three-row evidence ledger, detailed report, deterministic validator, five regression tests and source-data CI wiring. The validator locks the exact candidate ID order in canonical crosswalk, traceability and runtime records.

**No app-facing specimen model, 3D asset, simulation, procurement or physical stock record was created.**

## Next exact work

Resume detail-audit queue order **113**: `NCERT-BIO-WM-SPEC-139` — Embedded Specimen - Pistia (if the queue remains in this exact order after re-reading main). Its previous comparator-only classification as a monocot remains separate from an exact RBSE specimen match; do not promote based only on genus/monocot similarity.
