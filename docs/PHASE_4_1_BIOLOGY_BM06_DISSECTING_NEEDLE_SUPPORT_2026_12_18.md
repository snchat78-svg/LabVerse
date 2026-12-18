# Phase 4.1 — Biology BM-06 dissecting-needle supporting-role candidate (2026-12-18)

## Task and decision

Task: `RBSE-XII-BIO-BM-06 — Stain nucleic acid with acetocarmine` (practical-register row 19, RBSE source pages 144–147). The RBSE source-page title does not provide a detailed apparatus list.

Add `NCERT-BIO-WM-SPEC-055 — Dissecting Needle` as the eleventh **candidate source item** with decision class **`POSSIBLE_ROLE_OR_VARIANT`**. This is not an exact approved apparatus link. `exact_catalogue_item_ids` remains empty; physical stock is not established, asset is not created, approval is not approved, and promotion remains **NOT_PROMOTED**. The task's candidate `sourceItemIds` now include SPEC-055, but that does not create an operational apparatus link or approve learner handling.

## Official NCERT method evidence

Source: [NCERT-hosted Manual of Secondary Stage Biology Laboratory Kit, Grades XI & XII (2018)](https://ncert.nic.in/division/dek/pdf/Manual_Secondary_Stage_Biology_Laboratory_Kit-11%2612_EN.pdf).

- Grade XII Exercise 47 is a temporary-mount practical for epidermal cells stained for nucleic acid by acetocarmine. Its requirements explicitly include a dissecting needle (printed p.86).
- The item schedule lists “Dissecting Needles (4)” at serial 16 and names slide preparation among their uses (printed p.xii).
- This supports a slide-preparation role in the NCERT method analogue. It does not establish that the needle itself performs a nucleic-acid stain or a distinct measurement.

## Candidate source and identity boundary

The user-uploaded with-microscope candidate `NCERT-BIO-WM-SPEC-055` is labelled “Dissecting Needle”. Its detail-page record says sharp-pointed stainless steel with plastic holder, 120 mm total length, quantity 4; the current-upload index/detail audit marks pages 2 and 67 visually checked.

However, the candidate source remains `USER_UPLOADED_CANDIDATE / NOT_BYTE_AUTHENTICATED`; two upload hashes are retained. The official NCERT item schedule text names the tool and quantity and lists slide preparation, but does not establish the same 120 mm dimensions/material. RBSE page 144–147 gives the practical title only, not a detailed apparatus list. Therefore same label plus method role supports a possible role/variant candidate, not exact physical identity or an RBSE prescription.

## Repository changes

- Added SPEC-055 to BM-06 candidate source IDs in dashboard task data, task-level gap register and practical-register crosswalk (candidate count: 11).
- Added one candidate decision row to `data/catalogues/rbse_xii_biology_botany_major_bm06_candidate_adjudication_2026_12_03.csv`.
- Decision counts now: 0 direct source-label, 8 possible role/variant, 3 no-verified-equivalent; six requirement gaps remain unchanged.
- Extended the dedicated BM-06 Node validator to require SPEC-055 source joins, NCERT Exercise 47 evidence, no exact item, NOT_PROMOTED, no stock, no asset and rights/safety review gates.
- Updated the existing BM-06 adjudication report and added this follow-up report.
- Stockroom row remains NOT_LINKED; no operational apparatus, 3D asset or simulation is created.

## Open gates

RBSE apparatus equivalence **NOT ESTABLISHED**; uploaded-source byte identity **NOT VERIFIED**; exact physical variant / supplier authenticity **NOT VERIFIED**; physical stock **NOT ESTABLISHED**; resource-specific rights **PENDING**; sharp-tool handling **NOT APPROVED** (simulation only) pending qualified Biology/lab-safety review. The official NCERT PDF text layer was accessible, but screenshot access failed for the item-schedule and Exercise-47 pages, so official illustrations were not visually verified.

## Next work

Continue in canonical Biology practical-register order. BM-06 is a candidate-source update only, not a finished scientific task. Next canonical practical: Class XII Zoology Major ZM-01 — texture of different soil samples; inspect existing adjudication and gaps before choosing any non-duplicate item-level work.
