# Phase 4.1 — ZM-03 pH method comparator and candidate crosswalk update

**Date:** 22 December 2026  
**Task:** RBSE-XII-BIO-ZM-03 — pH of water/soil samples  
**Decision:** Add four existing catalogue items as candidate-only evidence; keep scientific, rights, safety and physical-stock approvals open.

## 1. RBSE task boundary

The uploaded 12_2027_copy.pdf identifies this practical-register task at Biology row ordinal 22. Page 145 lists determining pH of different water/soil samples; Annexure C repeats the task on page 147. The uploaded pages were reviewed. The file fingerprint remains SHA-256 2249c6233817ba625460a97b1fab829d57d5ce6842a19bb12be80794c40e7e34, size 18,279,805 bytes; its official RBSE byte identity/revision is NOT_VERIFIED. Neither reviewed RBSE page supplies the detailed soil-extract, indicator or calibrated-meter procedure.

## 2. Two distinct NCERT comparator methods

### A. NCERT Class XII Biology Laboratory Manual — Exercise 19

Official source: [Laboratory Manual: Biology, Class XII](https://www.ncert.nic.in/pdf/publication/sciencelaboratorymanuals/classXII/biology/lelm212.pdf), Exercise 19, printed pages 67–69.

The reviewed text describes a soil comparison beginning with 10 g of soil and 50 mL distilled water, followed by filtration. The filtrate is compared using three routes: universal pH indicator solution, broad-range indicator paper, and a suitable narrow-range paper selected after the broad-range reading. The method uses separate positions on a clean, dry cavity tile and repeats across samples. Water samples are tested using the indicator procedure. The manual notes that soil-filtrate colour may affect visual comparison and that indicator methods are less accurate than electrometric measurement.

The exercise's principle discusses colorimetric and electrometric pH methods, but the described practical procedure is indicator-based. This is not a calibrated pH-meter protocol: no buffer calibration, electrode slope/offset check or instrument-verification acceptance rule is specified in the reviewed exercise.

### B. NCERT Manual of Secondary Stage Biology Laboratory Kit — Exercise 54

Official source: [Manual of Secondary Stage Biology Laboratory Kit for Grades XI–XII](https://ncert.nic.in/division/dek/pdf/Manual_Secondary_Stage_Biology_Laboratory_Kit-11%2612_EN.pdf), Exercise 54, printed page 95 (2018 first edition; 2024 reprint).

This distinct older kit method also describes 10 g soil plus 50 mL distilled water followed by filtration, but compares broad- and narrow-range indicator papers in two separate cavity positions. Its Exercise 54 requirements do not list universal pH indicator solution. It repeats the paper-strip comparison for further soil samples and water samples.

**Do not merge these methods into one protocol.** Exercise 19 uses three comparison paths (including universal indicator solution); Exercise 54 uses two paper-strip paths. Both are NCERT comparator evidence only, not RBSE method approval. The 2018 kit manual states NCERT copyright/ALL RIGHTS RESERVED; permission to reproduce/adapt either manual is not documented. This report stores paraphrase and source locators only.

The text layers were reviewed. Attempts to obtain visual page screenshots for both official NCERT PDF sources were unavailable; pixel-level visual inspection of those NCERT pages is not claimed.

## 3. Four existing stockroom items added as candidate-only relationships

The catalogue items already exist under stable IDs and may already be linked to other tasks. The new relationships preserve one-to-many mapping; no catalogue item or new stock record is created.

| Existing ID | Catalogue label | New ZM-03 decision | Why it is relevant | Why it is not an exact/approved match |
|---|---|---|---|---|
| NCERT-BIO-WM-SPEC-014 | Cavity Block Tile | POSSIBLE_ROLE_OR_VARIANT | NCERT procedures use a cavity tile/block for separate indicator comparisons. | Six cavities align with the older two-position method across three samples, but not the later three-position method across three samples. Detail page not visually checked. |
| NCERT-BIO-WM-SPEC-020 | Plastic Funnel | DIRECT_SOURCE_LABEL_CANDIDATE | Both NCERT comparator methods name a funnel for soil-filtrate preparation. | Method does not prescribe this plastic material or dimensions; detail page not visually checked; no physical stock/fit confirmed. |
| NCERT-BIO-WM-SPEC-043 | Glass Dropper with Rubber Bulb | DIRECT_SOURCE_LABEL_CANDIDATE | Both NCERT comparator methods name droppers for sample/indicator drops. | Detail page was visually checked in the uploaded variant, but drop volume/calibration and cleaning controls are not specified. Fragile-glass boundary retained. |
| NCERT-BIO-WM-SPEC-049 | Filter Paper | DIRECT_SOURCE_LABEL_CANDIDATE | Both NCERT comparator methods require filter paper for soil-filtrate preparation. | Paper grade/porosity and suitability are not specified; detail page not visually checked; physical stock not confirmed. |

### Updated ZM-03 candidate totals

- 13 stable candidate IDs; original nine IDs preserved.
- 5 direct source-label candidates (two pH-paper labels plus funnel, dropper and filter paper); all remain unapproved candidates.
- 8 possible role/variant candidates, including the six-cavity tile.
- 0 no-verified-equivalent candidate records.
- 6 requirement gaps remain open.

A direct source-label candidate means only that the item name/role appears in a comparable source. It does not mean exact physical identity, RBSE prescription, instrument suitability, calibration, purchase, current school stock or permission for learner handling. Uploaded pH-paper labels show ranges 1–11 and 1–14; they are not assumed identical to the particular broad/narrow papers described by the NCERT comparator manuals. Colour chart, resolution, accuracy and soil-filtrate compatibility remain unverified.

## 4. Requirement gaps retained and refined

1. **Water/soil sample provenance and type:** NCERT gives example sample sources, but the RBSE upload does not identify actual sites, source type, collection date, replicate count, contamination history or sample provenance.
2. **Soil-extract preparation:** a comparable NCERT preparation now exists (10 g + 50 mL distilled water, followed by filtration), but the RBSE-specific procedure and equivalence are unapproved; sample representativeness, any mixing/settling controls, temperature/time and filter-grade conditions remain unestablished for RBSE.
3. **Calibration buffers/reference standards:** no traceable buffer identities, values, expiry/temperature conditions or calibration references are specified for this task.
4. **Calibrated pH meter/electrode:** the later NCERT manual mentions electrometric pH in principle, but its reviewed exercise procedure is indicator-based; no meter/electrode calibration or verification method is established.
5. **Indicator-paper range/resolution/reading validation:** the manual's broad/narrow approach is not proof that uploaded pH-paper variants have matching charts, resolution, accuracy, expiry or soil-extract compatibility.
6. **Source authentication, rights, expert and safety review:** RBSE official-byte identity/revision, NCERT reuse rights, qualified Biology/soil-science review, supervision and sample-contamination controls remain open.

## 5. Repository changes and regression boundaries

- Added four candidate-only rows to the existing ZM-03 adjudication ledger; preserved every original ID and one-to-many relationship.
- Added the three-source method-evidence CSV and this report.
- Updated the ZM-03 candidate list/counts in the gap register, practical-register crosswalk, Class XII traceability/consolidated traceability and dashboard task read-model.
- Regenerated the stockroom metadata coverage audit from the canonical dashboard inventory. Expected totals: 515 records, 1,289 task-reference occurrences, 288 unique linked item IDs and zero dangling references.
- Extended the ZM-03 validator to test both NCERT method variants, distinct indicator paths, the RBSE title-only boundary, the 13 candidate joins, open gaps and no-promotion/physical-stock boundaries.
- Updated the Biology practical-register aggregate validator from 384 to 388 task-specific candidate references and the metadata validator to 1,289 task-reference occurrences. Added the method ledger/report to source-data CI path filters.

No pH results, calibration values, acceptance bands, new asset, 3D model, live sensor, chemical concentration, physical stock claim or permission to handle samples was created. The task remains DESIGN_ONLY; MODEL_NOT_IMPLEMENTED; TESTS_NOT_RUN. Phase 1.1 and Phase 2 do not advance on a comparable-method audit alone.

## Next exact task

Continue canonical Class XII Zoology Major order with **RBSE-XII-BIO-ZM-04 — living microorganisms in water samples**. First read the existing [ZM-04 evidence boundary](PHASE_1_1_CLASS_XII_BIOLOGY_ZOOLOGY_MAJOR_ZM04_EVIDENCE_BOUNDARY_2026_12_03.md), then inspect its candidate ledger and gaps. Do not infer organisms, pathogen status, culture procedures or taxonomy from generic item labels. Keep the explicit no-culture/unknown-sample safety boundary.
