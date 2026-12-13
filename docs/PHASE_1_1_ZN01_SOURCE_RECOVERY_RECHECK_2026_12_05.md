# Phase 1.1 — ZN-01 source recovery recheck (2026-12-05)

## Purpose
Recheck the exact active source-recovery pointer from `docs/NEXT_WORK_REGISTER_2026_11_10.md` before attempting any ZN-01 candidate adjudication. This is a bounded acquisition/provenance audit; it does not repeat the earlier page-content review or promote any item.

## Live repository evidence
- Active task remains `RBSE-XII-BIO-ZN-01`, Class XII Biology Zoology Minor, Biology practical-register row 31, pages 144–147, choice group `ZOOLOGY_MINOR_ANY_ONE`.
- The five existing candidate IDs and their order remain unchanged: `NCERT-BIO-WM-SPEC-047`, `NCERT-BIO-WM-SPEC-073`, `NCERT-BIO-WM-SPEC-060`, `NCERT-BIO-WM-SPEC-125`, `NCERT-BIO-WM-SPEC-176`.
- Pending item-detail visual checks remain SPEC-047 PDF page 54 / printed page 59 and SPEC-125 PDF page 140 / printed page 145.
- The source registry row identifies `BIO-KIT-WITH-MICROSCOPE` as a 59,620,970-byte, 199-page specification candidate and explicitly says official byte equality is not verified. Its recorded filename variants include `SSBK_with_Microscope_copy.pdf` and `SSBK_with_Microscope_222.pdf`.

## Current Library acquisition check
The accessible Library PDF listing on 2026-12-05 returned eight PDF entries:
- `MSCL_copy.pdf` — 19,798,501 bytes
- `12_2027_copy.pdf` — 18,279,805 bytes
- `11_2027_copy.pdf` — 23,343,499 bytes
- `Document from S_L_K_1998.pdf` — 8,213,743 bytes
- `20260924_194053.pdf` — 459,717 bytes
- `5_6334453055039216442.pdf` — 301,414 bytes (two separate Library entries)
- `मानदेय सूचना.pdf` — 13,764 bytes

No listed PDF has the registered specification's 59,620,970-byte size or its registered filename. A semantic Library search for the Biology-with-microscope specification and registered filename returned no matching specification file; it surfaced unrelated documents and the Class XI syllabus PDF. This is a statement about the currently accessible Library index/listing only, not proof that no copy exists in any other account or source.

## Decision and scientific boundary
The registered specification binary is still not available through the checked Library route. Do not substitute `MSCL_copy.pdf`, the Biology manual, syllabus PDFs, or an unverified third-party mirror. Do not use the two historical differing fingerprints as interchangeable copies. Until the exact binary is recovered and hashed:
- do not visually inspect or claim to have inspected pages 54/140;
- do not promote any of the five candidates to an exact match;
- do not infer an embryo slide/specimen, species, preparation, stain, method, quantities, hazards, permission, results, procurement or rights;
- do not copy the NCERT visual-card artwork.

## Verification
- Re-read the live `main` roadmap, phase state, next-work register and canonical product brief.
- Read the live source-registry row for `BIO-KIT-WITH-MICROSCOPE`.
- Enumerated the accessible Library PDF entries and ran a semantic Library search for the registered source.
- No source binary was acquired; no SHA-256 was computed; no item page was inspected; no validator or CI run is claimed.

## Phase state and next exact action
- Phase 1.1: **IN PROGRESS** — ZN-01 source recovery remains the primary pointer.
- Phase 2: **BLOCKED** — method provenance, rights, hazard evidence and qualified review gates remain open.
- Phase 4.1: **IN PROGRESS** — four qualified subject-review category decisions remain.
- Phase 5 real 3D assets: **NOT STARTED**.
- Phase 6 deterministic scientific runtime: **NOT STARTED**.

**Next action:** recover the already-registered `BIO-KIT-WITH-MICROSCOPE` binary through an existing accessible source route, verify filename/byte count, compute SHA-256, then inspect PDF pages 54 and 140. Only after that may the five existing candidate relationships be adjudicated. No repeat-upload request is made.
