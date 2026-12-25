# Phase 4.1 — Biology SPEC-141 Spirillum permanent-slide comparator audit

**Date:** 25 December 2026  
**Queue:** 116 — `NCERT-BIO-WM-SPEC-141`, Permanent Slide - W.M. Spirillum  
**Target:** `RBSE-XI-BIO-SP-02` — plant/microbe specimen identification  
**Decision:** one bacteria-identification comparator candidate only; `CANDIDATE_MATCH_NOT_EXPERT_VERIFIED` / `NOT_PROMOTED`.

## Uploaded register evidence and limits

Historical uploaded row 141 identifies a permanent slide, W.M. Spirillum, printed manual page 158 / indexed PDF page 163. Its index row is visually confirmed on uploaded PDF p.4. The register states borosilicate glass, 75 × 25 × 1 mm, one piece, whole-mount sample with contrast stain and organism information label. The individual detail page remains `NOT_VISUALLY_CHECKED_THIS_PASS`. Historical upload SHA-256 `9df41c69800ae3e8da8cac3fae265b8a6c4a4035e4deec16325c32b225309dcb` identifies only this uploaded variant, not authenticated original NCERT bytes. Catalogue dimensions/material are not independently confirmed from the individual detail page.

## Independent curriculum and method evidence

The official NCERT *Manual of Secondary Stage Biology Laboratory Kit for Grades XI and XII* (2018), Category (F), lists W.M. Spirillum as a permanent slide (one piece). Exercise 2 directs study of representative bacteria, fungi and plant groups using provided permanent slides and embedded material; its slide list explicitly includes Spirillum, Oscillatoria, Spirogyra, Rhizopus and yeast budding:
- https://ncert.nic.in/division/dek/pdf/Manual_Secondary_Stage_Biology_Laboratory_Kit-11%2612_EN.pdf#page=24
- https://ncert.nic.in/division/dek/pdf/Manual_Secondary_Stage_Biology_Laboratory_Kit-11%2612_EN.pdf#page=33

The official Board of Secondary Education Rajasthan Class XI Biology Practical syllabus for session 2025–2026, Section B spotting item 2, lists **Bacteria** generically; it does not name Spirillum as a required species or exact slide:
- https://rajeduboard.rajasthan.gov.in/anudeshika-etc/11_2026.pdf

Together these sources support only a bacteria-identification comparator candidate. They do not establish that RBSE specifically requires Spirillum, that uploaded SPEC-141 is the same slide described in the NCERT manual, or that its organism is correctly identified.

## Candidate and non-promotion boundary

The repository also has a pre-existing Class XII Zoology spotting candidate reference: `RBSE-XII-BIO-SP-Z02` includes SPEC-141 once among six candidate slide references, its current `sourceItemIds` contains the same candidate, and the stockroom audit records class link `XII`. That is an existing candidate-level association, not proof that this uploaded slide exactly matches an organism required by RBSE, and it is not a new link created by this XI follow-up. The XI traceability addition is separate; neither class association is promoted to an expert-verified exact item match.

SPEC-141 is appended once to the existing `RBSE-XI-BIO-SP-02` candidate-reference list in the XI traceability, byte-identical consolidated mirror and six-pack index. Relationship: `NCERT_SPIRILLUM_PERMANENT_SLIDE_BACTERIA_IDENTIFICATION_COMPARATOR_CANDIDATE_ONLY`.

Unchanged by this follow-up: existing canonical task crosswalks/counts; the pre-existing Class XII `SP-Z02` candidate association and runtime `sourceItemIds`; stockroom task links, inventory, physical stock and procurement; task method, specimen identity, safety, rights or expert approval; any source photograph, 3D asset, simulator or scientific result. The candidate remains `CANDIDATE_MATCH_NOT_EXPERT_VERIFIED`; promotion remains `NOT_PROMOTED`. Do not reuse uploaded slide photography.

## Verification and next exact work

A deterministic validator and focused tests are added to source-data CI. Exact-head CI must pass before this unit is called CI-verified.

**Next Phase 4.1 item:** queue order 117, `NCERT-BIO-WM-SPEC-142` — Permanent Slide, W.M. Oscillatoria. Re-read its row and previous evidence before work. Keep SPEC-141's detail-page verification open until the matching authenticated source/detail page is obtained through an authorized route.
