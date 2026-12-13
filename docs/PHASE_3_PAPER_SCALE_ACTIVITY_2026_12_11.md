# Phase 3 Physics — RBSE-XI-PHY-ACT-A01 Paper Scale Worksheet

Date: 2026-12-11  
Status: IMPLEMENTED / STUDENT-INPUT ONLY / DOMAIN REVIEW PENDING / CI_BROWSER_TESTED  
Implementation and regression-test head: `eb99de981bced0702b239d60bb7f61e8bdba15c4`

## Task and source evidence

- RBSE Class XI Physics Activity A01 is listed in the user-uploaded `11_2027_copy.pdf`, PDF page 118 (155-page source), under Section A: make a paper scale with least count 0.2 cm and 0.5 cm. The source registry records the uploaded file as 23,343,499 bytes, SHA-256 `a1899f74bdf72303c0ada379c96b515f11ac3e61ba0d10c30f146b56e345a8c5`; this is upload provenance, not independent authentication against the current official endpoint.
- The current official RBSE syllabus index is at https://rajeduboard.rajasthan.gov.in/anudeshika-etc/anudeshika-syllabus.htm. The Activity A01 row is supported by the uploaded 2026–27 PDF page 118; it states the activity title and two target least counts, but does not provide a construction method or apparatus list on that page.
- Comparable construction method: NCERT, *Class XI Physics Laboratory Manual*, academic year 2025–26, Activity 1, PDF pages 1–2 / printed pages 126–127: https://ncert.nic.in/pdf/publication/sciencelaboratorymanuals/classXI/physics/kelm108.pdf. The manual specifies thick drawing/ivory sheet, white paper, pencil, sharpener, eraser, metre ruler and fine-tip pen. It describes a 30 cm baseline, centimetre marks, perpendicular construction guides, five parallel guides for 0.2 cm and two for 0.5 cm, and a diagonal interpolation. It also warns about parallax and graduation-line thickness. This is a comparable NCERT method only; it is not RBSE method approval or a procurement specification.
- Construction content in the app is paraphrased. No NCERT figure, page image or extended manual wording is reproduced.

## Delivered implementation

- Added `app/src/paperScale.ts` with deterministic scale specifications, interval-count expectations, reading calculations and measured-span comparison functions.
- Added `app/src/PaperScaleActivity.tsx`, lazy-loaded only for `RBSE-XI-PHY-ACT-A01` in Scientific Analysis.
- The guide explains construction of both scales. Learners enter full-centimetre marks, fractional divisions, the object measured, reference-ruler identity and its least count, the observed interval counts and the measured 0–5 cm paper spans.
- The 0.2 cm scale requires 25 small intervals across 5 cm; the 0.5 cm scale requires 10. A mismatch blocks Notebook transfer. The tool reports mean measured interval spacing and deviation from the nominal division but deliberately uses no fabricated acceptance tolerance.
- The same object’s two entered readings are computed as whole centimetres plus fractional divisions × nominal least count. The app does not infer a reading from a camera or sense a physical paper scale.
- Added `paper-scale` to the typed instrument-transfer contract and local Observation Notebook transfer source. Three records are saved: each scale reading plus a combined division/reference comparison.
- Added Playwright browser coverage for task navigation, both readings, a deliberately wrong 0.2 cm division count, save gating, the correct 25/10 counts, and Notebook provenance.

## Scientific and product boundaries

- The division count and entered reference comparison document the learner's construction check; they do not certify traceable calibration or accuracy. The app cannot inspect line thickness, paper stretch, actual alignment, reference-ruler calibration or parallax.
- Candidate item IDs `NCERT-PHY-KIT-071/065/082/083` remain candidate mappings, not verified equipment matches. No procurement, lab stock, material quantity, teacher approval, RBSE method equivalence, or physical/3D apparatus simulation is claimed.
- Qualified Physics/teacher review and rights review remain open. Phase 1.1 remains IN PROGRESS; Phase 2 BLOCKED; Phase 3 PARTIAL; Phase 4 bounded navigation DONE; Phase 4.1 IN PROGRESS; Phase 5/6 NOT STARTED.

## Verification and next action

- React app GitHub Actions [run #314](https://github.com/snchat78-svg/LabVerse/actions/runs/48740570994) completed **SUCCESS** at the exact code/test head `eb99de981bced0702b239d60bb7f61e8bdba15c4`.
- Passed: TypeScript typecheck; generated subject data vs canonical inventory; production build; production bundle budget; React browser smoke **77/77 groups** (including ACT-A01 guided method, 3.4 cm / 3.5 cm calculation, rejection of an incorrect division count, and three-record Observation Notebook transfer); static ↔ React parity **16/16 groups**; item-level stockroom coverage **PASS**, with **515 cabinet-route memberships across 3 subjects**.
- CI fixes retained in the repository: the bundle-budget check now classifies task-specific `Activity` chunks under the existing 8 KiB per-task calculator/tool cap (no budget was increased); the integer-input regular expressions in `paperScale.ts` were corrected after browser smoke exposed an over-escaped pattern.
- Inventory and the RBSE Physics traceability row record `WORKSHEET_IMPLEMENTED; STUDENT_INPUT_ONLY; DOMAIN_REVIEW_PENDING; CI_BROWSER_TESTED`.
- Remaining review gates: RBSE method equivalence is not established by the comparable NCERT manual; candidate item mappings `NCERT-PHY-KIT-071/065/082/083` remain unverified; exact procurement/stock, permissions/rights and qualified Physics/teacher review are still open. Physical accuracy and calibration are not certified by the app.
- Overall phases unchanged: Phase 1.1 IN PROGRESS; Phase 2 BLOCKED; Phase 3 PARTIAL; bounded Phase 4 DONE; Phase 4.1 IN PROGRESS; Phase 5/6 NOT STARTED.
- **Next exact task for a fresh conversation:** `RBSE-XI-PHY-ACT-A02` — **Determine mass using a metre scale and moments**. Start by auditing the RBSE 2026–27 source wording/page, existing ACT-A02 task crosswalk/gap evidence, comparable method provenance and candidate item relevance. Do not invent masses, support geometry, knife-edge/friction corrections, apparatus stock or expert approval. Do not repeat ACT-A01 or reopen EXP-17 Part A; keep EXP-17 Part B blocked pending authoritative correction/adjudication.
