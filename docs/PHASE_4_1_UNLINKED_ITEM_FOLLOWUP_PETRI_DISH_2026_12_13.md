# Phase 4.1 — Unlinked Chemistry stockroom item follow-up: Petri Dish (2026-12-13)

## Disposition

`NCERT-MSCL-SPEC-019 — Petri Dish` remains **unlinked to an RBSE practical task**. Its uploaded item record has a related official NCERT MSCL manual comparator, but the two records are not identical enough to merge into an authenticated procurement item, and no reviewed RBSE Chemistry method register identifies this item as a task requirement.

## Source comparison

### User-uploaded candidate record

The repository's upload-derived specification register records serial 19, “Petri Dish”, on printed page 22 / PDF page 24. It states soda glass, outer diameter 100 mm, depth 25 mm and quantity 4. The associated detailed audit labels the source file as `USER_UPLOADED_UNAUTHENTICATED`. The photographed item is described as a shallow open dish without a specified cover.

### Official NCERT comparator

The official NCERT *Manual of Microscale Chemistry Laboratory Kit* (publication code 13166; ISBN 978-93-5007-861-7) lists item 20 as “Soda-glass Petri dish without cover”, printed page 8, with diameter 10 cm and “4 sets”. The manual is available from the NCERT-hosted source URL recorded in the repository: [NCERT Manual 01](https://n20.ncert.org.in/pdf/school-kit/Manual_01.pdf). Its front matter carries an ALL RIGHTS RESERVED notice; only factual metadata and original paraphrase are retained here.

The labels and nominal diameter/material are consistent at a broad comparator level. However, the uploaded 25 mm depth is not present in the official item-index summary, and the official manual's “4 sets” is not equivalent by itself to the upload's “4” pieces. The source reconciliation ledger already records this as `QUANTITY_WORDING_AMBIGUITY`. Do not infer the number of individual dishes per set.

## RBSE practical relevance review

- The existing NCERT MSCL manual-to-RBSE Chemistry crosswalk and the reviewed RBSE Chemistry Unit 2–7 apparatus/reagent candidate registers do not establish a Petri-dish requirement for a named RBSE practical.
- The current Class XI and Class XII Chemistry task traceability registers also contain no task-specific Petri-dish candidate.
- An item can be useful for storage, holding or observing materials in some laboratory context; that general possibility is not sufficient evidence to attach it to a named practical.
- No cross-curriculum match is inferred from manual experiment topics or from the word “Petri dish”.

## Bounded decision

- Preserve the upload-derived item row, its `GLASSWARE` category, source reference and evidence state.
- Preserve the official manual comparator as a distinct source item (`MSCL-MAN-APP-020`); do not merge serial 19 and serial 20.
- Preserve the existing quantity ambiguity: upload quantity 4 versus official manual wording “4 sets”.
- Preserve the 2026-12-08 unlinked reconciliation as an unchanged historical snapshot.
- Do not add a candidate ID to any RBSE task register, task `sourceItemIds` or runtime task link.
- Do not claim current physical stock, procurement authenticity, calibrated dimensional tolerance, safety approval or 3D asset permission.

## Deterministic verification contract

The validator and regression test assert that:
1. the upload record remains serial 19, page 22/PDF 24, soda glass, 100 mm outer diameter, 25 mm depth and quantity 4;
2. the official NCERT manual record remains a separate item 20, printed page 8, 10 cm diameter and “4 sets”;
3. the source reconciliation continues to label the quantity wording ambiguous and the upload unauthenticated;
4. the item remains absent from the reviewed RBSE Chemistry candidate and task ledgers;
5. the historical 2026-12-08 unlinked row remains unchanged with zero task links;
6. no operational task link, physical stock or procurement approval is introduced.

No React application code or scientific model is modified.
