# Phase 4.1 — ZM-06 SPM method comparators and candidate-role revision

**Date:** 23 December 2026  
**Canonical task:** RBSE-XII-BIO-ZM-06 — Suspended particulate matter (SPM) in city air at different sites  
**Practical-register row:** 25; pages 144–147; Zoology Major / ZOOLOGY_MAJOR_ANY_ONE.

## Decision

The RBSE practical list establishes the task title and row mapping, but not an authenticated detailed method. Two NCERT school-lab manuals describe passive leaf-deposition methods whose result is **mg/cm² of leaf area**. CPCB high-volume SPM and PM10 gravimetric protocols are different air-volume-normalised measurement systems whose result is **µg/m³**. These methods are not interchangeable. This evidence review does not claim a measured result, fieldwork permission, approved instrument or RBSE method approval.

## 1. NCERT Class XII Laboratory Manual — Exercise 22

Official source: [Laboratory Manual: Biology, Class XII, Exercise 22](https://www.ncert.nic.in/pdf/publication/sciencelaboratorymanuals/classXII/biology/lelm214.pdf), printed page 84.

The manual describes an outdoor passive-deposition comparison. Requirements include broad leaves, Vaseline, laboratory balance and weights, a brush, paper clips and twine thread; graph paper estimates two-sided leaf area. Three five-leaf bundles are prepared, weighed with bags, exposed at traffic-level sites, then reweighed after about two hours at roughly 10 ft. Output is deposited particle mass per leaf area, **mg/cm²**. The manual warns deposited mass may be milligrams or less and recommends a very sensitive laboratory balance.

This method does **not** record sampled air volume or flow rate. Do not relabel its result as µg/m³, PM10 or PM2.5. Site access, safe attachment, teacher risk assessment and learner permission are not established here.

## 2. NCERT Secondary Stage Biology Laboratory Kit Manual — Exercise 57

Official source: [Manual of Secondary Stage Biology Laboratory Kit, Grades XI–XII, Exercise 57](https://ncert.nic.in/division/dek/pdf/Manual_Secondary_Stage_Biology_Laboratory_Kit-11%2612_EN.pdf), printed pages 105–107. Front matter records First Edition March 2018, reprints through March 2020, **ALL RIGHTS RESERVED**, and kit-only distribution. Reuse permission is not recorded.

This is a distinct kit-manual version of passive leaf deposition. It names broad leaves, a laboratory balance, graph paper, zipper bags, petroleum jelly and thread. It compares five-leaf bundles at three traffic-level sites using pre/post mass and two-sided leaf area; output is again **mg/cm²**. Keep this requirements variant distinct from Exercise 22.

## 3. CPCB methods — separate measurement systems, not school leaf-method substitutions

### A. High-volume gravimetric SPM

Official reference: [CPCB National Ambient Air Quality Monitoring — High Volume Method](https://cpcb.nic.in/openpdffile.php?id=UHVibGljYXRpb25GaWxlLzk5N18xNzM1NTM2Nzg4X21lZGlhcGhvdG8yNDM5LnBkZg%3D%3D).

This protocol draws air through a size-selective inlet and an 8 × 10 in filter at typical flow near 1132 L/min. Filter mass gain before/after sampling is divided by the **known sampled-air volume**. It requires a high-volume sampler, calibrated/recorded flow, elapsed-time records and controlled filter weighing/quality control. Output is **µg/m³**.

### B. PM10 gravimetric method

Official reference: [CPCB PM10 Gravimetric Method](https://cpcb.nic.in/openpdffile.php?id=UHVibGljYXRpb25GaWxlLzk5OF8xNzM1NTM2ODg4X21lZGlhcGhvdG8xMzAyMi5wZGY%3D).

This is size-selective PM10 measurement requiring a PM10 inlet, high-volume sampler/flow control, calibrated flow measurement, an 8 × 10 in glass-fibre filter and analytical weighing. The source describes 8 h/24 h sampling with flow readings and filter conditioning. Output is **PM10 µg/m³**. PM10 is a defined size fraction, not the school leaf-deposition method or unqualified total SPM.

Do not fabricate a sampler, flow, air-volume record, blank/conditioning record, PM10 result or conversion from the school leaf method. Neither CPCB pathway is implemented or approved for learner use here.

## 4. Candidate adjudication

Six existing catalogue records remain **POSSIBLE_ROLE_OR_VARIANT** candidates only; none is an exact approved item link:

| Item ID | Catalogue item | Possible role | Unresolved fit |
|---|---|---|---|
| SPEC-034 | Zipper Bags | Leaf-bundle containment | 5 × 4 in size and bundle/thread fit unverified |
| SPEC-040 | Graph Paper | Leaf-area tracing | Grid pitch and area-reading tolerance not verified |
| SPEC-042 | Petroleum Jelly | Leaf-surface coating | Product identity/formulation and suitability unverified |
| SPEC-071 | Thread Roll | Suspension-thread support | 1 mm cotton thread strength and field fit unverified |
| SPEC-076 | Painting Brush | Possible Class XII support | Function and brush size not established |
| SPEC-081 | U-Clips | Possible paper-clip support | Exact interchangeability not proven |

Four earlier candidate IDs are preserved in the row-level audit but re-dispositioned as **NO_MATCH_TO_NCERT_LEAF_DEPOSITION_VARIANTS**: SPEC-049 Filter Paper, SPEC-068 Plastic Boxes, SPEC-072 Measuring Tape and SPEC-078 Digital Balance (Pocket). The 0.1 g least count does not meet the manual's milligram-or-less sensitive-weighing warning.

All ten detail pages remain **NOT_VISUALLY_CHECKED_THIS_PASS**. Official source byte identity is not verified; rights remain pending, physical stock is not established, assets are not created/approved, and qualified Biology review remains required.

## 5. Missing prerequisites

No actual broad-leaf specimen, suitable sensitive laboratory balance, validated leaf-area uncertainty, approved site dataset, teacher permission record or measured observation is established. CPCB pathways additionally lack a high-volume sampler, size-selective inlet, calibrated flow-measuring device, glass-fibre filters and controlled filter-conditioning workflow. The pocket balance is not a substitute.

## 6. Repository implementation

- Row-level evidence: [data/catalogues/rbse_xii_biology_zoology_major_zm06_candidate_adjudication_2026_12_03.csv](../data/catalogues/rbse_xii_biology_zoology_major_zm06_candidate_adjudication_2026_12_03.csv)
- Comparator ledger: [data/catalogues/rbse_xii_biology_zm06_spm_method_comparator_2026_12_23.csv](../data/catalogues/rbse_xii_biology_zm06_spm_method_comparator_2026_12_23.csv)
- Dashboard task links only the six possible-role IDs: 034, 040, 042, 071, 076 and 081.
- Existing catalogue records were not created or rewritten; the previous four candidates remain documented as method mismatches.
- Metadata totals: **515 records; 1,297 task-reference occurrences; 290 unique linked IDs; zero dangling references; 396 Biology task-candidate references**.
- U-Clips (SPEC-081) now has its first task reference and is removed from no-task-link reconciliation. Unlinked inventory changes from 44 to **43** (Physics 10, Chemistry 8, Biology 25); reagent-only rows remain 182.
- No field sample, stock confirmation, calibrated apparatus, 3D asset, simulator, scientific result or learner fieldwork approval is created.

## Current phase and next task

Phase 1.1 **IN PROGRESS**; Phase 2 **BLOCKED**; Phase 3 **PARTIAL**; Phase 4 **DONE**; Phase 4.1 **IN PROGRESS**; Phases 5–6 **NOT STARTED**. The product goal remains Class XI/XII Physics, Chemistry and Biology practical dashboards with separate subject stockrooms, followed by a real interactive 3D workbench and shared scientific-analysis/notebook runtime.

**Next precise task:** RBSE-XII-BIO-BN-01 — Percentage pollen-germination, practical-register row 26. Preserve and inspect its ten existing IDs before any new mapping: NCERT-BIO-WM-SPEC-005;006;007;009;031;043;057;060;073;176.
