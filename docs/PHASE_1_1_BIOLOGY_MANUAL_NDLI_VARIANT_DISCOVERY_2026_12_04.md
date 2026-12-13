# Phase 1.1 — NDLI discovery of a separate NCERT Biology kit manual record (2026-12-04)

## Result

A National Digital Library of India (NDLI) catalogue entry was found for **Manual of Secondary Stage Biology Laboratory Kit: Class 11 and 12**. NDLI identifies the content provider and rights holder as NCERT, copyright year 2018, publisher date 2020-03-01, 141 pages, PDF, and access restriction `Open`. The page is hosted by the National Digital Library of India at IIT Kharagpur.

[NDLI catalogue record](https://ndl.iitkgp.ac.in/se_document/ncert/ncert_v/school_kits_007)

## Do not merge with the existing registered upload

The source registry already records user-uploaded `BIO-MANUAL-13163`:

- Registered upload: **20,028,910 bytes**, 141 pages.
- SHA-256: `c6303b94bcb9a94d08a54aabf56f22d94aaf87f296d083917ab8b6fb6a6bc086`.
- Registry status: content inspected, official byte equality not verified; two user-uploaded copies share the same registered byte stream; binary not committed to GitHub.

The NDLI catalogue advertises a PDF of **17,917,055 bytes**, a difference of **2,111,855 bytes**. NDLI page does not expose a SHA-256. The viewer route loaded without document text/bytes in this work unit. Therefore the NDLI catalogue item is a **separate source-variant discovery record**, not a byte-authenticated replacement or mirror of the existing upload.

Machine-readable record: [NDLI manual source discovery CSV](data/catalogues/ncert_biology_manual_ndli_discovery_2026_12_04.csv) · [data commit](https://github.com/snchat78-svg/LabVerse/commit/8ea4090fa9396009a7bc67f8d816f05770a4c4a8).

## Scope boundary

- This is the **Biology teaching manual**, not the separate **Biology kit specification document**.
- It may eventually supply a source-backed method/exercise reference after its bytes and the relevant pages are checked.
- It cannot establish item-125 artwork or dimensions, reuse permission, physical stock, nor substitute for the still-uninspected Biology kit specification detail pages.
- The NDLI field `Access Restriction: Open` is not a grant to reproduce NCERT manual text, diagrams, photographs or visual-card artwork in LabVerse.
- No curriculum task/item IDs, candidate classifications, procedures, quantities, hazards, specimen identities, observations, scientific results or asset states were changed.

## Relationship to current ZN-01 execution pointer

The current Phase 1.1 pointer remains **RBSE-XII-BIO-ZN-01**, Biology practical-register row 31. The required two visual checks still concern the separate Biology-with-microscope **specification** PDF:
- SPEC-047: PDF page 54 / printed page 59.
- SPEC-125: PDF page 140 / printed page 145.

This NDLI manual discovery does not unblock those specification pages. The earlier [ZN-01 source-recovery blocker report](PHASE_1_1_ZN01_DETAIL_SOURCE_RECOVERY_BLOCKER_2026_12_04.md) remains active.

## Verification and next action

- Live repository readback confirmed the registered source row and its existing SHA-256.
- NDLI page readback confirmed the catalogue metadata listed above.
- The NDLI viewer did not expose complete PDF bytes or a document-page rendering in this run. No byte hash or page-level manual claim is recorded for the NDLI version.
- **Next exact task remains:** recover the complete registered Biology-with-microscope specification PDF; hash the bytes; inspect pages 54 and 140. Separately, recover the NDLI manual file and reconcile it with the existing `BIO-MANUAL-13163` upload before using manual-specific exercise/method references.
