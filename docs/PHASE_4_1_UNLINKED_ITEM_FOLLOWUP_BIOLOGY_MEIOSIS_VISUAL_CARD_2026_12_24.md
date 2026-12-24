# Phase 4.1 — Biology meiosis visual-card support-only audit

**Date:** 24 December 2026  
**Source item:** `NCERT-BIO-WM-SPEC-122` — Visual Card - Meiosis  
**Existing RBSE task:** `RBSE-XII-BIO-BN-03` — Meiosis stages using permanent slides  
**Decision:** supplementary visual-aid context only; **not** a permanent-slide candidate, not a task-equipment candidate and not promoted.

## Executive finding

The match in subject matter is real, but the modalities remain different. The user-uploaded RBSE Class XII 2026–27 Biology practical source says Botany Minor item 3 is to study the different stages of meiosis **by permanent slide**. The same page was visually reviewed in this pass.

The official NCERT 2018 Biology Kit Manual gives an explicit complementary arrangement: VA-39 visual cards (39_a to 39_e), quantity five, are used **and** permanent slides are used for Exercise 39 on meiosis. The manual separately lists nine meiosis permanent-slide stages in onion pollen mother cells. This is strong evidence that meiosis cards can support learning alongside slide observation. It is not proof that the uploaded catalogue row SPEC-122 is exactly any of the five VA-39 cards.

Therefore SPEC-122 is recorded in a separate evidence ledger only. It is deliberately **not** appended to the existing 13 BN-03 task candidate IDs, canonical practical crosswalk, dashboard/runtime `sourceItemIds`, stockroom or inventory.

## Uploaded catalogue evidence — index only

The historical user-uploaded Biology-with-microscope catalogue records:

- item/index no. **122**;
- label **Visual Card - Meiosis**;
- printed manual page **133** / indexed PDF page **138**;
- category `VISUAL_CARD`;
- index row visually confirmed on uploaded PDF page 4;
- source material and dimensions: `NOT_VERIFIED`;
- individual item detail page: `NOT_VISUALLY_CHECKED_THIS_PASS`;
- historical upload SHA-256: `9df41c69800ae3e8da8cac3fae265b8a6c4a4035e4deec16325c32b225309dcb`.

The fingerprint identifies the historical uploaded variant only; it does not authenticate it against the registered original NCERT specification. The index label does not prove the individual card artwork/content, exact number of panels, biological material shown, or identity with VA-39a–VA-39e.

### Detail-page recovery attempt

The available Library file `MSCL_copy.pdf` is a different 65-page scan, SHA-256 `db08a381ed1d349dc6ee292c05610d74683cd65b1308223e8472cb4ca2fe5b9d`. Its fingerprint differs from the historical SPEC-122 upload fingerprint above. It is not the missing 199-page historical Biology-with-microscope upload and cannot be used as the individual SPEC-122 detail page. The exact detail page remains uninspected; no artwork from that file was used.

## RBSE 2026–27 task source

The reviewed user-uploaded `12_2027_copy.pdf` is the source registered for Class XII Biology practicals. PDF page **145** (within the crosswalk's 144–147 source range) contains Botany Minor item 3: study the different stages of meiosis by permanent slide. Page 145 was visually reviewed, including the line in Devanagari and its English rendering.

Repository source-register row 28 records:
- file: `12_2027_copy.pdf`;
- source page range: `144–147`;
- PDF SHA-256 receipt: `2249c6233817ba625460a97b1fab829d57d5ce6842a19bb12be80794c40e7e34`;
- byte count: `18,279,805`;
- official byte identity status: `NOT_VERIFIED`;
- page-image review status: `PAGE_IMAGE_REVIEWED_IN_THIS_RUN`.

The upload's source content is visually reviewed, but its byte identity against the current Board-hosted original is not authenticated. Do not describe it as a byte-authenticated Board PDF.

## Independent official NCERT manual evidence

The official NCERT *Manual of Secondary Stage Biology Laboratory Kit for Grades XI and XII* (2018) gives three relevant records:

1. **Visual aids table:** `VA-39 — Stages of Meiosis (39_a to 39_e)`, quantity **5 pcs** (PDF p.27 / printed xxvi).
2. **Exercise 39:** “To study the stages of meiosis using permanent slides”; the manual explicitly instructs the user to use visual cards **VA-39a–VA-39e AND permanent slides** showing stages of meiosis (PDF p.97 / manual page 67).
3. **Permanent-slide contents table:** nine onion pollen-mother-cell stages are listed separately: Prophase-I Leptotene-Zygotene, Prophase-I Pachytene, Prophase-I Diplotene-Diakinesis, Metaphase-I, Anaphase-I, Telophase-I, Metaphase-II, Anaphase-II and Telophase-II (PDF p.24 / printed xxiv).

Official source:
- Visual aids/permanent slides contents: https://ncert.nic.in/division/dek/pdf/Manual_Secondary_Stage_Biology_Laboratory_Kit-11%2612_EN.pdf#page=27
- Exercise 39: https://ncert.nic.in/division/dek/pdf/Manual_Secondary_Stage_Biology_Laboratory_Kit-11%2612_EN.pdf#page=97

These records corroborate the complementary card-plus-slide teaching modality. They do not establish that the separately uploaded catalogue row 122 is identical to VA-39a, VA-39b, VA-39c, VA-39d or VA-39e. Do not infer a one-to-one panel mapping from the index label.

## Modality and task boundary

| Record | Modality | Safe conclusion |
|---|---|---|
| Uploaded SPEC-122 | Visual card; detail page uninspected | Supplementary meiosis visual-aid candidate only |
| NCERT manual VA-39a–VA-39e | Five visual cards | Category/exercise evidence for visual support |
| NCERT manual meiosis stage set | Nine separately listed permanent slides | Slide observation uses actual permanent slides |
| RBSE XII BN-03 | Permanent-slide practical | Visual card is not a substitute for the required slide |

## Existing BN-03 mapping preserved

The task already has **13** candidate/support hardware records in its task crosswalk and runtime:

- `NCERT-BIO-WM-SPEC-047` — Slide Box
- `NCERT-BIO-WM-SPEC-073` — Glass Slide
- `NCERT-BIO-WM-SPEC-060` — Cover Slips
- `NCERT-BIO-WM-SPEC-167` through `NCERT-BIO-WM-SPEC-175` — nine index-listed meiosis permanent-slide candidates
- `NCERT-BIO-WM-SPEC-176` — Student Laboratory Microscope

SPEC-122 was **not** added to that list. The nine slide IDs remain index-only/content-unverified under the existing BN-03 adjudication. The slide box, blank glass slides, cover slips and microscope do not themselves establish the actual meiotic specimen/stage content.

No candidate count/order, canonical practical crosswalk, gap register, dashboard/runtime `sourceItemIds`, stockroom task link, inventory, practical method, physical stock, procurement, rights approval, safety approval, subject review, simulator, result or 3D asset changed.

## Promotion, source, rights and safety gates

- Task-candidate status: `SUPPORTING_VISUAL_AID_ONLY_NOT_TASK_EQUIPMENT_CANDIDATE`.
- Promotion: `NOT_PROMOTED`.
- Operational task link: `FALSE`.
- Inventory/physical stock change: `FALSE`.
- Uploaded source identity: `USER_UPLOADED_CANDIDATE_NOT_BYTE_AUTHENTICATED_AGAINST_NCERT_ORIGINAL`.
- Individual detail-page state: `NOT_VISUALLY_CHECKED_THIS_PASS`.
- Expert review: qualified Biology/Botany subject review required.
- Rights: do not copy NCERT card images, diagrams, exact layout or source slide photographs. Create original, reviewed and rights-cleared LabVerse visuals if a later UI needs them.
- No physical stock or safety approval is established.

## Implementation and verification

Added a separate machine-readable support-only evidence ledger, detailed report, deterministic validator, five focused regression tests and source-data CI wiring. The validator asserts that SPEC-122 is absent from all existing BN-03 candidate/runtime mappings and that the 13 source IDs remain unchanged.

**No app-facing visual, lesson, 3D model, slide content, or simulator behavior was implemented in this audit.** The work is source/task evidence and CI protection.

## Next exact work

Resume queue order **98**: `NCERT-BIO-WM-SPEC-123` — Visual Card - Spermatogenesis. Begin with its own source/detail-page identity check and compare it against the existing RBSE XII Zoology spotting task for the permanent T.S. of testis/ovary. Do not equate a visual card to a permanent slide or add a task relation from label similarity. SPEC-121 and SPEC-122 remain in their detail-audit queue as unresolved until their matching historical source variants/detail pages are obtained through an authorized route. Continue BN-01 authentication only through a materially new authorized official NCERT/GeM route; do not repeat refused endpoints, use tender mirrors or request re-upload.
