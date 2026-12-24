# Phase 4.1 — Biology mitosis visual-card support-only audit

**Date:** 24 December 2026  
**Source item:** `NCERT-BIO-WM-SPEC-121` — Visual Card - Mitosis  
**RBSE comparison task:** `RBSE-XI-BIO-SP-05` — Identify mitosis slides of onion root tip or grasshopper somatic cells  
**Decision:** supporting visual-aid context only; **not** a permanent-slide candidate, not a task equipment candidate and not promoted.

## Result at a glance

SPEC-121 is a visual card, while the RBSE 2026–27 Class XI spotting text reviewed for SP-05 explicitly asks students to study mitosis in onion root-tip cells / grasshopper somatic cells **from permanent slides**. The official NCERT Biology Kit Manual independently describes a teaching arrangement in which both visual cards and permanent slides are used for the mitosis exercise. That supports a possible supplementary teaching role for a mitosis card, but it does not turn the card into a slide or establish that the uploaded SPEC-121 is exactly the manual's VA-38 pair.

Accordingly, SPEC-121 is documented in this separate evidence ledger only. It is deliberately **not** appended to the SP-05 candidate IDs, canonical practical crosswalk, dashboard/runtime `sourceItemIds`, stockroom, or inventory.

## Uploaded catalogue evidence — index only

The historical user-uploaded Biology-with-microscope catalogue records:

- item/index no. **121**;
- label **Visual Card - Mitosis**;
- PDF page **136** / printed page **131**;
- category `VISUAL_CARD`;
- index row visually confirmed on uploaded PDF page 4;
- source material and dimensions: `NOT_VERIFIED`;
- individual item detail page: `NOT_VISUALLY_CHECKED_THIS_PASS`;
- historical upload SHA-256: `9df41c69800ae3e8da8cac3fae265b8a6c4a4035e4deec16325c32b225309dcb`.

The hash identifies the historical uploaded variant only. It does not authenticate that file as the registered original NCERT specification. The index label does not establish the actual artwork, depicted species, card dimensions, material, contents or provenance.

A recovery check of the visible Library file named `MSCL_copy.pdf` did **not** resolve the detail page. That copy has 65 PDF pages and SHA-256 `db08a381ed1d349dc6ee292c05610d74683cd65b1308223e8472cb4ca2fe5b9d`, which differs from the historical SPEC-121 upload fingerprint above. It is therefore a different file and is not used as item-detail evidence; its last scanned page is not a substitute for the indexed PDF page 136. The SPEC-121 individual detail page remains `NOT_VISUALLY_CHECKED_THIS_PASS`.

## RBSE 2026–27 task requirement

The user-uploaded `11_2027_copy.pdf` Class XI Biology practical section was visually reviewed on page 133 (crosswalk scope pages 133–134). Spotting item 5 says to study mitosis in onion root-tip cells and animal cells (grasshopper) **from permanent slides**. The page is headed Biology (Practical), Session 2026–2027, Class XI.

This supports the permanent-slide modality in the reviewed upload. However, the uploaded PDF's byte identity against the current Board-hosted original remains `NOT_VERIFIED`; the repository's source-authentication gate remains open. This report does not describe the upload as byte-authenticated official Board source.

## Independent official NCERT manual evidence

The official NCERT *Manual of Secondary Stage Biology Laboratory Kit for Grades XI and XII* (2018) provides useful modality context:

1. Its kit contents table lists **VA-38 — Stages of Mitosis (38_a and 38_b)**, quantity **2 pcs** (manual PDF page 27).
2. The permanent-slide contents table separately lists the four onion-root-tip mitosis stages: **Prophase, Metaphase, Anaphase and Telophase**, one slide each.
3. **Exercise 6** says to use visual cards **VA-38a and VA-38b AND permanent slides** showing Prophase, Metaphase, Anaphase and Telophase (manual PDF page 36 / Exercise 6, printed page 6).

Official source:  
https://ncert.nic.in/division/dek/pdf/Manual_Secondary_Stage_Biology_Laboratory_Kit-11%2612_EN.pdf#page=36  
Kit contents table:  
https://ncert.nic.in/division/dek/pdf/Manual_Secondary_Stage_Biology_Laboratory_Kit-11%2612_EN.pdf#page=27

This is category/teaching-role corroboration only. The manual does **not** establish that the separately uploaded catalogue row 121 is byte-for-byte, artwork-for-artwork or item-ID identical to VA-38a/VA-38b. No manual visual artwork was copied into LabVerse.

## Modality decision

| Source / item | Modality | Permitted conclusion |
|---|---|---|
| Uploaded SPEC-121 | Visual card; detail page uninspected | Possible stage-recognition aid only; exact contents and manual identity unverified |
| NCERT manual VA-38a/VA-38b | Two visual cards | Supports a visual teaching aid in the NCERT exercise |
| NCERT manual mitosis set | Four separate permanent slides | Slide observation uses actual permanent slides for the four named stages |
| RBSE 2026–27 uploaded SP-05 text | Permanent slides | SPEC-121 is not a substitute for the stated task material |

## Candidate, runtime and operational boundary

The existing SP-05 source list remains exactly:

- `NCERT-BIO-WM-SPEC-156` — Permanent Slide - Mitosis Prophase
- `NCERT-BIO-WM-SPEC-157` — Permanent Slide - Mitosis Metaphase
- `NCERT-BIO-WM-SPEC-158` — Permanent Slide - Mitosis Anaphase
- `NCERT-BIO-WM-SPEC-159` — Permanent Slide - Mitosis Telophase
- `NCERT-BIO-WM-SPEC-073`
- `NCERT-BIO-WM-SPEC-176`

SPEC-121 was **not** added to this list. No canonical practical crosswalk candidate count or IDs changed; no dashboard/runtime `sourceItemIds`, stockroom task link, item page, physical stock, procurement record, practical method, safety approval, simulator, result or 3D asset changed. The RBSE task remains design-only / model not implemented / tests not run at the application layer.

## Remaining verification and rights gates

- Inspecting the SPEC-121 individual detail page remains outstanding; do not claim its visual contents were checked.
- The original registered Biology-with-microscope PDF remains unauthenticated; do not use the upload SHA as its official hash.
- Qualified Biology review is required before learner-facing scientific visual content is accepted.
- No physical stock or safety approval is established.
- Do not reuse NCERT VA-38 artwork or page images. A future LabVerse visual must be independently authored, reviewed and rights-cleared.

## Implementation and verification

This follow-up adds a machine-readable evidence row, a deterministic source-data validator, five focused regression tests and source-data CI wiring. The validator intentionally asserts that SPEC-121 is absent from the existing SP-05 task links and runtime IDs.

**No user-facing visual asset or app feature was implemented in this source-audit step.** The completed work is evidence/traceability protection and CI coverage; overall project phase statuses remain unchanged.

## Next exact work

Resume BN-01 original Biology-with-microscope specification authentication only if a materially new authorized official NCERT/GeM route becomes available. Do not repeat refused GeM endpoints, use tender mirrors or request a re-upload. If BN-01 remains blocked, choose the next distinct unlinked Phase 4.1 item from the current queue and complete its own source/modality/task audit before any task relation is considered. Do not repeat SPEC-121, SPEC-138, SPEC-139, SPEC-140 or previously completed SPEC-033, SPEC-070, SPEC-074, SPEC-075 and SPEC-077.
