# Phase 1.1 — Class XI Biology spotting candidate-to-catalogue adjudication

**Date:** 2026-11-30  
**Scope:** Existing canonical tasks `RBSE-XI-BIO-SP-01` through `RBSE-XI-BIO-SP-06` only.  
**Status:** Label-level candidate adjudication recorded; no item is promoted or approved.

## Source set and method

Reconciled the existing task-scoped candidate IDs in `data/catalogues/biology_task_level_gap_register.csv` against the complete 177-row `data/catalogues/ncert_biology_with_microscope_spec_items.csv` and its 177-row `data/catalogues/ncert_biology_with_microscope_index_audit_2026_11_10.csv`. RBSE source titles, pages and row references were carried from the completed 2026-11-30 practical-register crosswalk. No candidate ID was invented, deleted or silently replaced.

The index audit records visual confirmation of index labels/pages in a historical uploaded variant with audit source hash `9df41c69800ae3e8da8cac3fae265b8a6c4a4035e4deec16325c32b225309dcb`. The source registry separately retains the other historical upload hash `c88112e9013d37028091214dc5473eb81af6bf6cc54e71b266aee779826517d2`; these variants are not merged. Neither hash proves official NCERT endpoint byte equality. Index confirmation is not detail-page visual inspection; detail page/status is copied per item.

## Decision totals

- **69** task-to-item candidate relationships across six tasks.
- **59** distinct catalogue item IDs retained across those relationships.
- **47** direct source-label candidates (label match only; detail content may remain uninspected).
- **16** possible role/variant candidates (format, species/subtype or accessory relationship needs qualified review).
- **6** candidate IDs classified as no verified catalogue equivalent for the specific SP-06 morphology task.
- **9** additional requirement-level gaps recorded explicitly.

| Canonical task | Existing candidates | Direct label | Possible role/variant | No verified equivalent | Requirement gaps |
|---|---:|---:|---:|---:|---:|
| SP-01 Compound microscope parts | 4 | 1 | 3 | 0 | 1 |
| SP-02 Plant/microbe specimen set | 16 | 15 | 1 | 0 | 2 |
| SP-03 Animal specimen set | 17 | 14 | 3 | 0 | 1 |
| SP-04 Cell/tissue slides | 11 | 5 | 6 | 0 | 2 |
| SP-05 Mitosis slides | 6 | 4 | 2 | 0 | 1 |
| SP-06 Plant morphology / inflorescence / venation | 15 | 8 | 1 | 6 | 2 |

## Material decision notes

- **SP-01:** `NCERT-BIO-WM-SPEC-176` is a direct instrument-label candidate. Its detail page 198 and photographs were visually checked as a Student Laboratory Microscope; the index heading mismatch (“Permanent Slide: Student Laboratory Microscope”) is preserved, not propagated as its category. `SPEC-083` is a different dissecting-microscope subtype. Glass Slide and Cover Slips are station support, not microscope parts.
- **SP-02:** Labels for bacteria, Oscillatoria, Spirogyra, mushroom, lichen, Marchantia, Funaria, Dryopteris, Pinus and the named permanent slides are direct label candidates. `SPEC-112` is only a Pinus reproductive-organ variant. Embedded specimens and permanent slides remain different representation types from a live/preserved specimen set; no full monocot/dicot pair was identified in the current candidate set.
- **SP-03:** Fourteen labels directly identify the listed animal taxon/card candidates. Silkmoth vs silkworm, Apple Snail vs snail and Dogfish vs shark remain possible species/life-stage variants. All these indexed items are visual cards, not proof of a preserved/live animal specimen collection.
- **SP-04:** Five permanent-slide labels directly name requested tissues: xylem/phloem (two), parenchyma, collenchyma and sclerenchyma. Nerium and Lotus sections are possible context only. Muscles and Blood Cells are generic visual cards, not muscle-fibre or mammalian blood-smear slide labels. No direct candidate label was found for palisade cells, guard cells or squamous epithelium.
- **SP-05:** Prophase, Metaphase, Anaphase and Telophase slide labels are direct stage candidates. The item labels do not identify onion root tip or grasshopper somatic-cell origin; Glass Slide and Student Laboratory Microscope are only station support.
- **SP-06:** Eight visual-card labels directly name root, stem or leaf modifications. Herbarium Sheets are possible display/documentation support only. Lichen/Bryophyta/Moss/Fern/Gymnosperm/Pinus reproductive cards do not establish SP-06 morphology. No indexed labels directly evidence inflorescence forms or the broader root/stem/leaf forms and venation station.

## Explicit requirement gaps

Nine requirement-level records are included in the machine-readable crosswalk: a dedicated microscope-parts label/chart; monocot/dicot plant entries; a complete physical plant/microbe specimen set; a complete physical animal specimen set; palisade/guard/squamous slide labels; muscle-fibre/mammalian blood-smear slide format; onion-root/grasshopper material identity; inflorescence forms; and root/stem/leaf forms plus venation.

These are gaps in the **existing task candidate set**, not claims that an item cannot exist elsewhere. Do not infer a substitute.

## Data and validation

- Added `data/catalogues/rbse_xi_biology_spotting_candidate_adjudication_2026_11_30.csv` with 69 item decisions plus 9 requirement-gap records.
- Added candidate decision metadata to the six existing Biology dashboard task rows, preserving all original `sourceItemIds`, source links and three SP-06 RBSE row references.
- Added `scripts/validate-rbse-xi-biology-spotting-candidate-adjudication.mjs` and push/PR hooks in `.github/workflows/labverse-source-data-check.yml`.
- Validator checks every candidate ID against the task gap register, 177-row item catalogue and 177-row index audit; checks index/detail evidence fields, task source rows, per-task decisions and explicit gaps; and prohibits exact-item promotion, approval or physical-stock claims.

## Evidence / rights / safety boundary

Every item remains `NOT_PROMOTED`, `NOT_APPROVED`, with `exact_catalogue_item_ids` blank. Candidate evidence is label-level only. A source label does not prove slide/card artwork, exact biological content, an exact physical specification or current procurement stock. Upload source-byte equality with the official NCERT endpoint remains unverified; reuse rights remain pending; Biology expert review remains open. No methods, hazards, quantities, organism handling, 3D geometry or runtime features were approved.

## Phase status and next exact work

Phase 1.1 remains **IN PROGRESS**: this six-task candidate-adjudication sub-unit is complete at label level, but detail-source review, source authentication, rights and qualified Biology review remain open. Phase 2 remains **BLOCKED**. Phase 4.1 remains IN PROGRESS with four qualified subject-review conflicts. Real 3D assets and scientific runtime remain NOT STARTED.

**Next exact work unit:** adjudicate Class XI Biology spotting tasks `RBSE-XI-BIO-SP-07`, `SP-08` and `SP-09` against the same indexed catalogue and per-item audit, preserving candidate-only status and evidence/page boundaries. Do not repeat SP-01–SP-06.
