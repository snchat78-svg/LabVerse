# Phase 1.1 — ZN-01 supplementary official manual evidence (2026-12-08)

## Scope

This is a new source-route evidence entry for the existing Biology Class XII ZN-01 source-recovery gate. It does **not** repeat the 2026-12-05 / 2026-12-06 acquisition checks and does not replace the required with-microscope specification source.

## New official-host evidence

The NCERT official-hosted PDF route surfaced through the web reader:

- Title: *Manual of Secondary Stage Biology Laboratory Kit*, Grades 11th & 12th.
- Official URL: `https://ncert.nic.in/division/dek/pdf/Manual_Secondary_Stage_Biology_Laboratory_Kit-11%2612_EN.pdf`
- The indexed cover text identifies NCERT, 2018, ISBN `978-93-5292-528-5`, and “ALL RIGHTS RESERVED”.
- The manual's publication note says the user-manual content may be published without change in its original form, and that the manual can be distributed only with its kit.
- Indexed contents include Exercise 1 on the parts of a student laboratory microscope. Indexed procedure text describes slide preparation/placement, focusing, switching to the 40X objective and fine-focus adjustment.
- The manual itself describes the Secondary Stage Biology Laboratory Kit as containing laboratory instruments, glassware, a compound microscope, permanent slides, stains and cards.

This gives us an official-hosted **supplementary teaching-manual route** for source/method context. It is not the registered procurement/item-specification PDF `SSBK_with_Microscope.pdf` and is not byte-equivalent evidence for it.

## Evidence boundary

- The web reader surfaced indexed/parsed text, but this pass did not acquire a complete PDF binary into the working environment or repository.
- No current byte count, ETag, SHA-256, binary download or page image was obtained. Screenshot rendering was attempted but the reader returned an access error.
- The source registry already contains the historical `BIO-MANUAL-13163` upload record (20,028,910 bytes; 141 pages; SHA-256 `c6303b94bcb9a94d08a54aabf56f22d94aaf87f296d083917ab8b6fb6a6bc086`), explicitly with official byte equality unverified. Similar title/ISBN is not a binary hash match.
- The manual's distribution condition is retained. Do not republish, embed, or distribute its content/assets in the app until applicable rights and kit-distribution terms are reviewed. No permission is inferred for copying figures or source text.
- The manual must not be substituted for the registered “Secondary Stage Biology Laboratory Kit (with microscope)” specification. The official specification's complete original bytes remain unacquired.

## Verification

- Exact-head source-data Actions [#178](https://github.com/snchat78-svg/LabVerse/actions/runs/48086181913): **SUCCESS** at `95575daf1a2a8a785ca992468c9e94794748f174`; the 11-route ZN-01 recheck validator, its 16 focused regression tests, and the complete source-data integrity job passed.

## Repository changes

- Added route `ZN01-2026-12-08-11` to `data/catalogues/biology_zn01_source_recovery_recheck_2026_12_06.csv`, under the pre-existing source ID `BIO-MANUAL-13163`.
- Extended `scripts/validate-biology-zn01-source-recovery-recheck.mjs` to assert the supplementary-only boundary, no-byte/no-hash boundary, NCERT identity and distribution condition.
- Added focused regression tests to `scripts/tests/biology-zn01-source-recovery-recheck.test.mjs`.
- No new source ID, kit item, task link, microscope specification, asset, licence approval or practical method has been created. No source binary was committed.

## Phase status and next gate

- Phase 1.1 / RBSE-XII-BIO-ZN-01: **IN PROGRESS**. The primary with-microscope specification source must still be acquired in complete original form and authenticated with SHA-256 before SPEC-047 PDF page 54 / printed page 59 and SPEC-125 PDF page 140 / printed page 145 are visually re-inspected.
- Phase 2: **BLOCKED**. Source/method provenance, rights, hazards and qualified subject review are not yet closed.
- Phase 4.1: **IN PROGRESS**, with four expert category decisions and item-level source checks still open.
- Phase 5 real 3D assets and Phase 6 deterministic scientific runtime: **NOT STARTED**.

**Next exact action:** use a new authorized NCERT source route that returns the complete registered with-microscope specification payload; do not repeat the unchanged failed download-client attempt, use a mirror, or substitute the manual. Record original filename, exact byte count and SHA-256 first; only then visually inspect the two queued detail pages.
