# Phase 4.1 — Unlinked Chemistry stockroom item follow-up: Plastic Vials (2026-12-13)

## Disposition

`NCERT-MSCL-SPEC-030 — Plastic Vials` remains a **sample-storage item with no RBSE practical task link**. An official NCERT manual comparator exists, but it specifies PVC whereas the upload-derived candidate specifies HDPE. Similar dimensions and nominal quantity do not establish material identity or current procurement equivalence.

## Source comparison

### User-uploaded candidate

The upload-derived specification register records serial 30, “Plastic Vials”, printed p. 36 / PDF p. 38; material HDPE; height 55 mm; diameter 15 mm; screw cap; one packet of 20. The detailed audit classifies the source file as `USER_UPLOADED_UNAUTHENTICATED`. It describes five narrow vials with differently coloured caps, but the colours are not formal product specifications and must not become reagent labels or required colour codes.

### Official NCERT comparator

The official NCERT *Manual of Microscale Chemistry Laboratory Kit* (publication code 13166; ISBN 978-93-5007-861-7) lists item 31 as “PVC vials” on printed page 10, size 5.5 cm × 1.5 cm, quantity 20. [Official NCERT Manual 01](https://n20.ncert.org.in/pdf/school-kit/Manual_01.pdf). Its rights notice is ALL RIGHTS RESERVED; this record retains factual metadata and original paraphrase only.

The stated dimensions numerically correspond to 55 mm × 15 mm, and the quantity is 20 in both records. However, the official comparator material is PVC and the uploaded candidate material is HDPE. These polymers are not silently interchangeable. No solvent/reagent compatibility, chemical resistance, closure seal, product grade or storage-life property is inferred.

## RBSE task relevance review

The official NCERT manual's experiment index does not establish a task-specific use for these vials, and the reviewed RBSE Chemistry Unit 2–7 apparatus/reagent candidate registers and Class XI/XII Chemistry task traceability contain no task-specific vial candidate. The 2026-12-08 historical stockroom reconciliation likewise records zero task links.

A vial may be convenient for holding or storing samples, but that generic role does not establish that a named practical requires this exact vial, material or closure. No task mapping is created.

## Bounded decision

- Preserve the upload-derived row, `SAMPLE_STORAGE` category, label, dimensions and its unauthenticated evidence state.
- Preserve official manual item 31 as a separate PVC comparator; do not rewrite the upload item as PVC.
- Record the HDPE-versus-PVC material mismatch, despite the matching nominal 55 × 15 mm size and 20-unit count.
- Do not assign chemical compatibility, cap-colour identity, reagent suitability, shelf-life or safe storage claims.
- Do not add a candidate ID, task `sourceItemIds`, operational task link, procurement claim, school-stock quantity or 3D asset.
- Keep the 2026-12-08 unlinked reconciliation unchanged.

## Deterministic verification contract

The validator/test assert that:
1. the upload-derived item retains HDPE, 55 mm × 15 mm, screw-cap and 20-unit packet data;
2. the official manual comparator remains a separate PVC-vial item 31, 5.5 cm × 1.5 cm, quantity 20;
3. the material mismatch is explicitly captured rather than normalised away;
4. the upload item remains absent from reviewed RBSE Chemistry task/candidate registers;
5. the historical 2026-12-08 row remains unchanged and has zero task links;
6. no solvent compatibility, procurement, physical-stock or task approval is claimed.

No React app code or scientific model is modified.
