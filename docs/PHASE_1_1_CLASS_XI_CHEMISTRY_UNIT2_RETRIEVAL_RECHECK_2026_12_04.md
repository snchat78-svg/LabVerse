# Phase 1.1 — Class XI Chemistry Unit 2 official-source retrieval recheck (2026-12-04)

## Why this work was selected

The live roadmap contains a distinct Phase 1.1 source-closure task for Class XI Chemistry Unit 2: recover the official NCERT Unit 2 manual body, file `kelm202.pdf`, whose recorded index locators are printed pages 16, 18–20; compare it with the previously inspected third-party copy before method/item decisions. The existing Unit 2 / PRA-02–PRA-03 crosswalk (26 rows) is preserved and was not rebuilt. This is a parallel source-retrieval lane only; the primary current execution pointer for Biology ZN-01 remains unchanged.

## Current official route discovered

The current NCERT Science Laboratory Manuals index lists Class XI Chemistry **Unit-2 Basic Laboratory Techniques**. Its Unit-2 link resolves to the official URL:

`https://www.ncert.nic.in/pdf/publication/sciencelaboratorymanuals/classXI/chemistry/kelm202.pdf`

The official index link was followed, but the PDF endpoint returned an internal retrieval error in this session. The same file path on the alternate NCERT host `ncert.gov.in` also did not expose usable PDF content. A binary download was not obtained, so there is no current byte count, page count, SHA-256 or page-image verification for `kelm202.pdf`.

The official NCERT index page also exposes Class XI Chemistry manual Units 1–7 as separate navigation entries. The Unit 2 URL is therefore retained as the source locator, not treated as verified content. An indexed NCERT result for a different filename (`kelm201.pdf`) describes a 2025–26 English Class XI Chemistry laboratory manual with Unit 2 listed from printed page 16; it is not silently substituted for the exact Unit 2 link `kelm202.pdf`.

## Separate NDLI variant lead

NDLI separately catalogues a Hindi resource titled **Laboratory techniques: Chemistry Laboratory Manual for Class 11** (record `lab_manual_131`), with NCERT as content provider/rights holder, 22 pages, 7,403,922 bytes and an Open access restriction. The NDLI page/PDF bytes and SHA-256 were not retrieved in this pass. This catalogue metadata does not establish the underlying PDF's byte identity, edition relationship to `kelm202.pdf`, or a licence to reproduce content. The Hindi NDLI record remains a separate source variant and is not used as a substitute for the English source.

## Retrieval and Library result

- The official NCERT index route identifies the exact Unit 2 PDF URL, but the PDF body was inaccessible through the current web retrieval path.
- An alternate official host attempt did not provide the PDF body.
- The current Library listing/search did not surface a separate Chemistry Unit 2 PDF. This is a current-session retrieval observation only; it does not prove that a prior file was never supplied.
- The earlier inspected third-party copy was not reprocessed or promoted. Because official bytes were not obtained, no source-to-source comparison was possible.
- No repeat-upload request is made.

## Data and decision boundary

Added [source-variant discovery CSV](../data/catalogues/ncert_xi_chemistry_unit2_source_variant_discovery_2026_12_04.csv) with separate records for the official English NCERT Unit 2 source locator and the NDLI Hindi metadata lead.

The existing 26-row PRA-02/PRA-03 crosswalk remains unchanged. No practical/task IDs, item IDs, reagent/product identities, quantities, methods, safety status, rights status, stock status, experiment result or scientific model were changed or promoted. No new candidate link was created.

## Verification / phase status

- GitHub read-back of the new CSV and this report is the required repository verification.
- No app code, runtime, validator or workflow changed; no CI pass is claimed.
- Phase 1.1 remains **IN PROGRESS**. This Chemistry source-retrieval attempt remains **BLOCKED** pending the official English PDF bytes and page/hash comparison.
- The current primary Phase 1.1 pointer remains **RBSE-XII-BIO-ZN-01** source recovery: obtain the registered Biology-with-microscope specification bytes, then inspect SPEC-047 PDF page 54 and SPEC-125 PDF page 140. Those pages remain uninspected.
- Phase 2 remains **BLOCKED**; Phase 4.1 remains **IN PROGRESS**; real 3D assets and deterministic scientific runtime remain **NOT STARTED**.

## Next exact action

Keep the ZN-01 pointer in place and continue approved official-source retrieval attempts for its already-registered Biology-with-microscope PDF. For the parallel Chemistry Unit 2 lane, retrieve the official `kelm202.pdf` through an accessible NCERT route, compute its SHA-256 and inspect the relevant printed pages against the known third-party copy. If no official bytes are available, retain the no-promotion boundary; do not substitute NDLI Hindi metadata, alternate-host text or a differently named whole-manual search result.
