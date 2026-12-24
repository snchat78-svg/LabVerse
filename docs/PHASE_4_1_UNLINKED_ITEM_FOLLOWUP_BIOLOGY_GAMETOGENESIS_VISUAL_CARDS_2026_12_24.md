# Phase 4.1 — Biology gametogenesis visual-card role audit

**Date:** 24 December 2026  
**Items:** `NCERT-BIO-WM-SPEC-123` — Visual Card - Spermatogenesis; `NCERT-BIO-WM-SPEC-124` — Visual Card - Oogenesis  
**Existing RBSE task:** `RBSE-XII-BIO-SP-Z01` — Permanent T.S. slide of testis/ovary  
**Decision:** retain both existing candidate IDs unchanged but classify their evidence role as visual aids only; neither is a permanent T.S. slide and neither is promoted.

## Why these two cards were audited together

The official NCERT 2018 Biology Kit Manual lists:
- **VA-40 — Spermatogenesis**, quantity 1 pc;
- **VA-41 — Oogenesis**, quantity 1 pc.

Exercise 38 is titled to study discrete stages of gametogenesis in mammalian testis and ovary and instructs students to use visual cards VA-40 and VA-41. This is useful conceptual/teaching evidence for gametogenesis.

The reviewed user-uploaded RBSE Class XII 2026–27 Biology practical source, PDF page **146**, lists Zoology spotting item (a): study the **permanent slide of T.S. of testis/ovary**. These are not the same material type. A gametogenesis visual card may help explain reproductive context, but it does not provide the required physical/histological T.S. slide.

## Uploaded catalogue index evidence

| Source ID | Catalogue label | Printed page | Indexed PDF page | Category | Detail page |
|---|---|---:|---:|---|---|
| SPEC-123 | Visual Card - Spermatogenesis | 138 | 143 | VISUAL_CARD | NOT_VISUALLY_CHECKED_THIS_PASS |
| SPEC-124 | Visual Card - Oogenesis | 139 | 144 | VISUAL_CARD | NOT_VISUALLY_CHECKED_THIS_PASS |

Both index rows are recorded as visually confirmed on uploaded PDF page 4. Source material and dimensions remain `NOT_VERIFIED`. The historical upload fingerprint `9df41c69800ae3e8da8cac3fae265b8a6c4a4035e4deec16325c32b225309dcb` identifies the user-uploaded variant only and does not authenticate the registered original NCERT file.

### Detail-page recovery boundary

The available Library file `MSCL_copy.pdf` is a different 65-page PDF, SHA-256 `db08a381ed1d349dc6ee292c05610d74683cd65b1308223e8472cb4ca2fe5b9d`. It does not match the historical 199-page upload fingerprint and cannot stand in for indexed PDF pages 143 or 144. Both SPEC-123 and SPEC-124 individual detail pages remain uninspected.

## RBSE source evidence

The reviewed user-uploaded `12_2027_copy.pdf` Class XII Biology practical section shows the permanent T.S. testis/ovary slide spotting line on PDF page 146. Repository source-register row ordinal 49 records:
- source range 145–147;
- upload SHA-256 `2249c6233817ba625460a97b1fab829d57d5ce6842a19bb12be80794c40e7e34`;
- byte count `18,279,805`;
- official byte identity `NOT_VERIFIED`;
- page image `PAGE_IMAGE_REVIEWED_IN_THIS_RUN`.

The upload page image is evidence of the text in the reviewed copy; it does not authenticate the copy against the current Board-hosted binary.

## Existing RBSE Z01 mapping — unchanged

The canonical task already has six source IDs:
1. `NCERT-BIO-WM-SPEC-047` — Slide Box
2. `NCERT-BIO-WM-SPEC-073` — Glass Slide
3. `NCERT-BIO-WM-SPEC-060` — Cover Slips
4. `NCERT-BIO-WM-SPEC-123` — Visual Card - Spermatogenesis
5. `NCERT-BIO-WM-SPEC-124` — Visual Card - Oogenesis
6. `NCERT-BIO-WM-SPEC-176` — Student Laboratory Microscope

This audit **does not add, remove or reorder IDs**. It clarifies the scope of SPEC-123 and SPEC-124 already present in the unverified candidate list: they are visual aids, not verified permanent T.S. slides. The current mapping has no authenticated exact T.S. item match; the task remains candidate-only / expert-review open. No claim is made that the two cards depict the same sections, species, tissue, labels or features as a permanent T.S. preparation.

## Role decision and gates

- Existing candidate ID state before/after: unchanged.
- Role: `EXISTING_CANDIDATE_VISUAL_AID_ONLY_NOT_PERMANENT_SLIDE`.
- Promotion: `NOT_PROMOTED`.
- Operational task link changed: `FALSE`.
- Inventory/stock changed: `FALSE`.
- Source authenticity: user-uploaded variant, not authenticated against original NCERT.
- Detail pages: both remain uninspected.
- Rights: do not reproduce NCERT visual cards or source images; create original, reviewed and rights-cleared LabVerse visuals if needed.
- Safety/stock: no physical stock or safety approval established.
- Expert: qualified Biology/Zoology review remains required.

## Implementation and verification

Added a two-row role/evidence ledger, a separate detailed report, deterministic validator, six focused tests and source-data CI wiring. Tests ensure the existing six Z01 IDs are unchanged and the two visual cards are not recast as permanent slides.

**No new task candidate, operational link, stock, procurement, app feature, slide image, model, simulator or 3D asset was added.**

## Next exact work

Resume detail-audit queue order **100**: `NCERT-BIO-WM-SPEC-125` — Visual Card - T.S. of Mammalian Blastocyst (Blastula stage). Compare its own modality against existing RBSE XII Zoology Minor `RBSE-XII-BIO-ZN-01` before any role decision. Keep the SPEC-121 to SPEC-124 detail-page checks open until their matching historical source variant/detail pages are available through an authorized route.
