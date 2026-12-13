# Phase 4.1 — Unlinked Chemistry stockroom item follow-up: Plastic Boxes (2026-12-13)

## Disposition

`NCERT-MSCL-SPEC-049 — Plastic Boxes` is a **general storage/packing item with no RBSE practical task link**. The official NCERT manual item-description table identifies the boxes as used for packing glass items. The separate repository item-index row has a 5 mm depth discrepancy for the second box; preserve it rather than silently editing canonical source records.

## Source comparison

### User-uploaded candidate

The upload-derived specification register lists two transparent plastic boxes, one each:
- Box i: 225 × 125 × 85 mm.
- Box ii: 235 × 150 × 80 mm.

The first box is described as having a lock lid. The source file remains `USER_UPLOADED_UNAUTHENTICATED`; polymer type, load rating, sealing performance and current physical stock are not established.

### Official NCERT manual

The official NCERT *Manual of Microscale Chemistry Laboratory Kit* (publication code 13166; ISBN 978-93-5007-861-7) records manual item 50 as “Plastic storage boxes”. The repository's item-index row (printed p. 13) records box sizes 225 × 125 × 85 mm and 235 × 150 × 75 mm. However, the official manual's item-description table on printed p. 13 lists the second size as 235 × 150 × 80 mm and states the use as packing glass items. [Official NCERT MSCL Manual](https://www.ncert.nic.in/division/dek/pdf/Manual_MicroScale_Chemistry_Laboratory_Kit-11%2612_EN.pdf).

Thus the uploaded dimensions match the official item-description table, but differ by 5 mm from the value preserved in the repository's manual-index crosswalk. The existing upload reconciliation was based on that item-index value and records a dimension variance. This new follow-up supplements the prior record; it does not rewrite the original index or historical reconciliation.

## Task-link decision

The source describes protective storage/packing of glass items, not an experimental method step, measurement instrument, sample vessel or reaction container. Keep the item in the storage catalogue. Do not map it to practicals merely because glassware is used in experiments.

## Bounded decision

- Preserve the upload-derived two-box entry, sizes, quantity and unauthenticated evidence state.
- Preserve the existing official manual-index value (75 mm) and record the separate official manual item-description-table value (80 mm) as a source conflict.
- Preserve the 2026-12-08 historical unlinked reconciliation unchanged.
- Do not infer plastic polymer, chemical resistance, liquid-tightness, reagent compatibility, storage of chemicals, procurement equivalence, school physical stock or 3D asset rights.
- Do not add a current RBSE task candidate, `sourceItemIds` or operational practical link.

## Deterministic verification contract

The validator/test assert that:
1. the upload retains both box dimensions and quantity one each;
2. the repository manual-index record remains 75 mm for the second box;
3. the official item-description table evidence is separately recorded as 80 mm and “to pack glass items”;
4. the 5 mm discrepancy remains explicit and does not mutate the existing crosswalk;
5. the historical 2026-12-08 row remains unlinked with zero task links;
6. no task mapping, polymer/chemical compatibility, physical stock, procurement or asset approval is introduced.

No React application code or scientific model is changed.
