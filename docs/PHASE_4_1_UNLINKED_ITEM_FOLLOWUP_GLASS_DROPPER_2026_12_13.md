# Phase 4.1 — Unlinked stockroom item follow-up: Glass dropper with rubber bulb (2026-12-13)

## Disposition

`NCERT-PHY-KIT-105 — Glass dropper with rubber bulb` is **source-supported as a general liquid-transfer tool, but no RBSE practical task candidate is established** in the reviewed task registers. The item remains operationally unlinked. Do not promote the NCERT-only method match into an RBSE task link.

## Primary-source evidence

The official NCERT *Manual of Secondary Stage Physics Laboratory Kit for Grades XI and XII* (document 13164; ISBN 978-93-5292-653-4) lists serial 105 on printed page xxv as “Glass dropper with rubber bulb”, used “for transferring drops of chemicals”. The manual's Experiment 14, a water refractive-index method using a convex lens and plane mirror, includes a dropper in the apparatus list and instructs the learner to put a few drops of water between the lens and mirror (printed pp. 152–155). [Official NCERT manual, item schedule and Experiment 14](https://ncert.nic.in/division/dek/pdf/Manual_Secondary_Stage_Physics_Laboratory_Kit-11%2612_EN.pdf).

## RBSE task comparison — important non-equivalence

The repository's current RBSE Class XII `EXP-14` is “Glass-slab refractive index using travelling microscope”, not the NCERT water-lens method. Its recorded apparatus candidates do not include KIT-105. The repository's Class XI `EXP-14` is a cooling-curve practical, also not the NCERT water-lens method. Therefore, matching the experiment number across curricula would be incorrect. No other reviewed Class XII task-candidate register contains KIT-105.

The NCERT manual establishes a real NCERT method use, but it does not establish a corresponding RBSE method. This is a source-backed exclusion from task mapping, not a claim that droppers are scientifically irrelevant.

## Bounded decision

- Keep the canonical item label, `LIQUID_TRANSFER` category, source reference and evidence state unchanged.
- Preserve the 2026-12-08 historical unlinked reconciliation unchanged.
- Record the NCERT Experiment 14 method as comparator evidence only.
- Do not add KIT-105 to RBSE task candidate fields, `sourceItemIds` or operational task links.
- Do not infer physical stock, exact drop volume, calibration, procurement, safety approval or 3D asset status.

## Limits

The item-schedule and method text layers were read; the source illustrations were not visually verified in this follow-up. The item schedule does not establish exact tip geometry, drop volume, bulb material, dimensions, stock quantity or current school procurement. The manual carries an all-rights-reserved notice; this report uses factual metadata and original paraphrase only, with no source image or substantial text reproduced.

## Deterministic verification contract

The validator/test assert that:
1. KIT-105 canonical item, source serial/page, label and variant records remain intact;
2. the NCERT manual's item use and Experiment 14 dropper use are captured in the follow-up ledger;
3. KIT-105 remains absent from all three RBSE Class XII task candidate registers;
4. the distinct RBSE Class XI and XII EXP-14 identities remain visible and are not conflated;
5. the historical 2026-12-08 no-link row and zero task-link count remain unchanged;
6. no runtime task link, physical stock, procurement or approval state is added.

No app code or scientific model is changed.
