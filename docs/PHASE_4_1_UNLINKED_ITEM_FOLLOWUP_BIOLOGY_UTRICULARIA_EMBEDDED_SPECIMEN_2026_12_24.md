# Phase 4.1 — Biology embedded specimen Utricularia: hydric-plant role and species-identity audit

**Date:** 24 December 2026  
**Source item:** `NCERT-BIO-WM-SPEC-134` — Embedded Specimen - Utricularia  
**Existing RBSE task:** `RBSE-XII-BIO-SP-B03` — Hydric plant (Hydrilla/Vallisneria/another)  
**Decision:** retain the existing candidate ID unchanged as a **potential hydric-plant comparator**, but keep species identity, exact specimen content and subject-expert approval unresolved. Do not promote it to an exact Hydrilla/Vallisneria match.

## Why this is a legitimate but conditional comparison

The user-uploaded RBSE Class XII 2026–27 practical source, PDF page **146**, says the Botany spotting item is a hydric plant: Hydrilla, Vallisneria or another hydric plant. The page image was visually reviewed in this pass.

The official NCERT *Manual of Secondary Stage Biology Laboratory Kit for Grades XI and XII* (2018), Exercise 51, explicitly lists **Utricularia** among embedded materials used to study plant ecological adaptations in xeric and hydric conditions, alongside Hydrilla, Marsilea, Salvinia and Pistia (manual PDF page 95). This establishes a meaningful source-backed relationship to the adaptation exercise.

However, the genus label alone is not enough to claim a hydric species. The Botanical Survey of India *Flora of Bilaspur District* describes both aquatic species (including U. aurea and U. exoleta) and a terrestrial species (U. caerulea) within Utricularia. India Flora Online similarly records U. aurea in stagnant waters, U. exoleta as aquatic/free-floating, and U. caerulea in moist grassland/rocks. So the particular embedded specimen must be identified to species (or otherwise taxonomically verified) before anyone asserts its habitat or diagnostic hydric adaptations.

This audit therefore retains the existing B03 candidate status and clarifies the gate; it does not add a new source ID or operational link.

## Uploaded catalogue evidence

The historical user-uploaded Biology-with-microscope catalogue records:

- item/index no. **134**;
- label **Embedded Specimen - Utricularia**;
- printed manual page **151** / indexed PDF page **156**;
- category `EMBEDDED_SPECIMEN`;
- material: acrylic embedded specimen;
- dimensions: **85 × 60 × 14 mm**;
- quantity: **1 piece**;
- source note: specimen is to be original;
- index row visually confirmed on uploaded PDF page 4;
- catalogue evidence says `INDEX_CONFIRMED; item 134 visual sample inspected`;
- individual detail page remains `NOT_VISUALLY_CHECKED_THIS_PASS`;
- historical upload SHA-256 `9df41c69800ae3e8da8cac3fae265b8a6c4a4035e4deec16325c32b225309dcb`.

The historic hash identifies the uploaded variant only; it does not authenticate the registered original NCERT specification. A past visual-sample inspection marker is preserved, but this pass does not claim that the indexed PDF page 156 detail specification was reviewed or that it establishes a species epithet.

### Detail-page recovery boundary

The available Library file `MSCL_copy.pdf` is a different 65-page PDF, SHA-256 `db08a381ed1d349dc6ee292c05610d74683cd65b1308223e8472cb4ca2fe5b9d`. It does not match the historical 199-page Biology-with-microscope upload and cannot substitute for the SPEC-134 detail page. No detail-page artwork was used in this audit.

## Independent taxonomic evidence

1. **NCERT Manual (2018), Exercise 51:** explicitly includes Utricularia in the embedded material for plant ecological adaptations in xeric and hydric conditions. This is the direct kit/exercise reference.
2. **Botanical Survey of India, Flora of Bilaspur District, vol. 2:** its Utricularia key distinguishes terrestrial U. caerulea from aquatic U. aurea and U. exoleta; detailed entries describe aquatic habitats such as ditches, ponds and submerged fields.
3. **India Flora Online:** U. aurea is recorded for stagnant waters; U. exoleta as aquatic/free-floating; U. caerulea on moist grasslands and perennially moist rocks.

These references show why the species-level gate matters. They do not prove which species is inside this uploaded embedded specimen.

## Existing RBSE SP-B03 record — unchanged

The canonical crosswalk, XII traceability and dashboard/runtime task currently contain exactly six IDs:

- `NCERT-BIO-WM-SPEC-058`
- `NCERT-BIO-WM-SPEC-072`
- `NCERT-BIO-WM-SPEC-130`
- `NCERT-BIO-WM-SPEC-131`
- `NCERT-BIO-WM-SPEC-134`
- `NCERT-BIO-WM-SPEC-137`

SPEC-134 was already present as an unverified candidate. This audit does not append or remove it, reorder any IDs, change candidate count, alter the task title/status, add dashboard links or modify stockroom/inventory.

The existing task remains:
- candidate match: `CANDIDATE_MATCH_NOT_EXPERT_VERIFIED`;
- item link: `CANDIDATE_ONLY_NOT_EXACT_ITEM_MATCH_NOT_PHYSICAL_STOCK`;
- implementation: `DESIGN_ONLY; MODEL_NOT_IMPLEMENTED; TESTS_NOT_RUN`;
- safety: virtual/approved prepared reference only; safety review required;
- expert: Biology subject-expert review needed.

## Decision and gates

- Role: `EXISTING_HYDRIC_PLANT_CANDIDATE_POTENTIAL_GENUS_RELEVANCE_SPECIES_ID_UNVERIFIED`.
- Candidate-link state before/after: existing unverified ID retained unchanged.
- Promotion: `NOT_PROMOTED`.
- Operational task link changed: `FALSE`.
- Inventory/physical stock changed: `FALSE`.
- Source authenticity: uploaded historical variant, not authenticated against the registered original NCERT file.
- Sample review state: index/sample marker preserved; detail page remains uninspected; species identity unverified.
- Expert review: qualified Botany subject/taxonomy review required.
- Rights: do not reproduce NCERT embedded specimen photos/artwork; future LabVerse visuals must be original and rights-cleared.
- No procurement, physical stock, practical-method, safety, simulator, result or 3D asset approval is established.

## Implementation and verification

Added a machine-readable follow-up ledger, detailed report, deterministic validator and five focused regression tests. The validator asserts that SPEC-134 stays in the existing B03 six-ID list without promotion and that the task remains candidate-only.

**No new app-facing specimen model, image, simulation, inventory item or 3D asset was implemented.**

## Next exact work

Resume queue order **110**: `NCERT-BIO-WM-SPEC-135` — Embedded Specimen - Funaria. Its detail page and taxonomy must be reviewed separately; do not infer an RBSE task relation from the label alone. Keep SPEC-121 through SPEC-134 detail-page checks open until matching historical source variants/details are available through an authorized route.
