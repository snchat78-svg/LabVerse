# Phase 1.1 — ZN-01 source recovery follow-up (2026-12-05)

## Purpose

Record a new bounded acquisition attempt for the already-registered Biology-with-microscope specification. This follow-up extends the earlier Library-only recheck with a recursive PDF inventory, current-turn attachment check, current NCERT specification-index lookup, and a direct official-PDF access attempt. It does not repeat or replace the original page audit and does not promote any source item.

## Current repository pointer

- Task: `RBSE-XII-BIO-ZN-01`, Class XII Biology Zoology Minor, practical-register row 31, pages 144–147, choice group `ZOOLOGY_MINOR_ANY_ONE`.
- Preserve the five existing candidate IDs in this order: `NCERT-BIO-WM-SPEC-047`, `NCERT-BIO-WM-SPEC-073`, `NCERT-BIO-WM-SPEC-060`, `NCERT-BIO-WM-SPEC-125`, `NCERT-BIO-WM-SPEC-176`.
- Pending detail checks: SPEC-047 PDF page 54 / printed page 59; SPEC-125 PDF page 140 / printed page 145.
- The next-work pointer remains source recovery → byte count/SHA-256 → detail-page inspection → five-candidate adjudication. No candidate or task ID was changed.

## New retrieval evidence

### Official NCERT index

The live NCERT Department of Educational Kits specification index continues to list **Secondary Stage Biology Kit with Microscope (Grade 11 & 12)** and **Secondary Stage Biology Kit without Microscope (Grade 11 & 12)** as separate entries. The two variants must remain separate. Official index: https://www.ncert.nic.in/division/dek/specification_documents.php?ln=en.

### Direct official PDF attempt

- Registered target: https://ncert.nic.in/division/dek/pdf/SSBK_with_Microscope.pdf.
- A direct web open returned an inaccessible/internal-error response. No PDF payload or page image was returned.
- No SHA-256 or downloaded byte count could therefore be computed in this run.
- Earlier official-endpoint response metadata already recorded in `data/catalogues/ncert_official_spec_attachment_size_recheck_2026_11_10.csv` gives a content length of 59,585,913 bytes. This is historical response metadata, not a current successful download measurement.

### Complete accessible Library PDF inventory

A recursive Library listing filtered to PDFs completed with no pagination cursor and returned eight PDF entries:

| File | Bytes |
|---|---:|
| `11_2027_copy.pdf` | 23,343,499 |
| `12_2027_copy.pdf` | 18,279,805 |
| `20260924_194053.pdf` | 459,717 |
| `5_6334453055039216442.pdf` | 301,414 |
| `5_6334453055039216442.pdf` (second Library entry) | 301,414 |
| `Document from S_L_K_1998.pdf` | 8,213,743 |
| `MSCL_copy.pdf` | 19,798,501 |
| `मानदेय सूचना.pdf` | 13,764 |

No listed file matches the registered Biology-with-microscope filename or 59,620,970-byte size. The current conversation attachment listing is empty. These are findings about the accessible Library/current-turn routes only; they do not negate the historical receipt records or prove that no copy exists in another authorized source location.

### Historical fingerprints and official size metadata

The source registry and upload receipts preserve two historical 59,620,970-byte / 199-page user-upload variants:

- Earlier variant SHA-256: `c88112e9013d37028091214dc5473eb81af6bf6cc54e71b266aee779826517d2`.
- Current indexed variant SHA-256: `9df41c69800ae3e8da8cac3fae265b8a6c4a4035e4deec16325c32b225309dcb`.

Their byte counts are equal, but their SHA-256 hashes differ. The previously recorded official NCERT response content length is 59,585,913 bytes, 35,057 bytes smaller than either upload. Neither user upload is byte-authenticated by filename, page count or size; preserve both fingerprints separately.

## Page-level evidence boundary

The existing 177-row catalogue/index audit confirms the item labels and printed-page references. It explicitly records SPEC-047 as not visually checked at the detail-page level in that pass and SPEC-125 as index-confirmed only; the individual visual card/detail page is still uninspected. Do not infer a slide, specimen, species, preparation, stain, method, quantities, hazards, learner permission, results or reuse rights from the index labels.

No page 54 or page 140 inspection is claimed in this follow-up. Do not copy NCERT visual-card artwork.

## Machine-readable audit

- Route evidence ledger: `data/catalogues/biology_zn01_source_recovery_followup_2026_12_05.csv`.
- Latest route-ledger commit: https://github.com/snchat78-svg/LabVerse/commit/32d48847b922e32b783cf62d23b06947835b4000. Read-back validation: 7 data rows, 11 columns per row; all CSV quotes parsed successfully.
- This ledger records the official-index check, direct-PDF retrieval outcome, complete accessible Library PDF inventory, current-turn attachment state, historical source fingerprints, size comparison and pending page queue.
- No source/item/task IDs, crosswalk relationships, rights, hazards, stock status, assets or scientific outcomes were changed.

## Verification and phase status

- Re-read live `main` copies of `ROADMAP.md`, `PHASE_STATE.md`, `NEXT_WORK_REGISTER_2026_11_10.md`, `WORK_LOG.md` and the canonical product brief.
- Re-read the source registry, upload receipts, 177-row Biology source index audit, and item catalogue rows for SPEC-047 and SPEC-125.
- Verified the recursive Library PDF listing returned eight entries and no next-page cursor.
- Verified current conversation files: none attached.
- Official NCERT index lookup: variant entries confirmed. Direct PDF bytes remain inaccessible.
- No PDF screenshot/page inspection, SHA-256 computation, candidate adjudication, validator execution or CI run is claimed. This is a documentation/data evidence update only.

**Phase 1.1:** IN PROGRESS — ZN-01 source recovery remains the exact primary pointer.  
**Phase 2:** BLOCKED — method provenance, rights, hazards and qualified review gates remain open.  
**Phase 4.1:** IN PROGRESS — four qualified subject-review decisions remain.  
**Phase 5:** real 3D assets NOT STARTED.  
**Phase 6:** deterministic scientific runtime NOT STARTED.

## Next exact action

Recover the already-registered `BIO-KIT-WITH-MICROSCOPE` binary from an existing authorized source route, verify the complete byte count and SHA-256, then visually inspect PDF pages 54 and 140. Only after that may the existing five candidate relationships be adjudicated. Do not request a repeat upload and do not substitute the Biology manual, syllabus, MSCL or an unauthenticated mirror.
