# Phase 4.1 — BN-01 pollen-germination method comparator and evidence boundary

**Date:** 23 December 2026  
**Canonical task:** RBSE-XII-BIO-BN-01 — Percentage pollen-germination  
**RBSE practical-register row:** 26; pages 144–147; Botany Minor / BOTANY_MINOR_ANY_ONE.

## Decision

The RBSE practical-register entry reviewed for row 26 establishes the title only; it does not provide a detailed method, pollen source, medium composition, concentration, timing or observation protocol. Two NCERT-hosted manuals provide useful but **separate comparator variants**. They must not be blended into a single recipe or treated as RBSE approval.

The central discrepancy is substantial: the Class XII Biology Laboratory Manual specifies **10 mg boric acid per 100 mL**, while the separate 2018 Secondary Stage Biology Laboratory Kit Manual text specifies **10 g per 100 mL**—a 1000-fold difference. The manuals also differ in observation timing (10 vs 20 minutes) and slide arrangement (ordinary slide vs cavity slide). The repository records both source readings and blocks operational use pending authoritative source/erratum review and qualified Botany review.

## 1. NCERT Class XII Biology Laboratory Manual — Exercise 2

Official source: [NCERT Laboratory Manual: Biology, Class XII](https://www.ncert.nic.in/pdf/publication/sciencelaboratorymanuals/classXII/biology/lelm202.pdf), printed page 13.

The manual describes synthetic pollen germination medium containing sucrose, calcium nitrate and boric acid in distilled water, with a stated alternative of 10% sucrose solution. It uses mature pollen placed on a coverslip, inverted onto a slide and observed after 10 minutes. The observation guidance counts total pollen and germinated pollen over 3–5 microscope fields; percentage is calculated as (n/N \times 100), where (N) is total pollen and (n) is germinated pollen. The manual names several possible plant sources but does not select a single species for this RBSE task. 【turn159558view0】

This is an NCERT comparator, not evidence that RBSE approved this method, a particular pollen source, an incubation environment or a measured result.

## 2. Manual of Secondary Stage Biology Laboratory Kit, Grades XI–XII — Exercise 36

Official source: [NCERT Secondary Stage Biology Laboratory Kit Manual](https://ncert.nic.in/division/dek/pdf/Manual_Secondary_Stage_Biology_Laboratory_Kit-11%2612_EN.pdf), printed page 65. The manual front matter identifies a March 2018 first edition and reprints through March 2020, states ALL RIGHTS RESERVED, and says the manual is distributed only with its kit.

This distinct kit-manual variant names a 100 mL measuring cylinder, Petri dish, cavity slides, coverslips, brush, dissecting needle, beaker, microscope and mature pollen. Its text records 10 g sucrose, 30 mg calcium nitrate and **10 g boric acid** per 100 mL, followed by observation after 20 minutes on a cavity slide. It tabulates three microscope fields and an average. 【turn239927view0】

The 10 g boric-acid quantity is quoted here only as a documented source-text discrepancy. It is not silently corrected, endorsed or converted into a learner recipe. The PDF screenshot endpoint could not be opened in this run; only text-layer review is claimed, not pixel review. The manual's reuse rights remain unresolved.

## 3. RBSE task boundary

The RBSE register crosswalk maps row 26 to “Determine percentage of pollen grain germination”. The reviewed entry does not state a method or endorse either NCERT comparator. The uploaded register's exact official byte identity remains NOT_VERIFIED. Keep the task title and canonical ID unchanged.

## 4. Reagent reference traceability

The existing 58-row Biology manual reagent catalogue already contains three names that appear in the comparator methods:

| Reference ID | Reagent label | Recorded status |
|---|---|---|
| NCERT-BIO-MANUAL-REAG-009 | Boric Acid | Not supplied with kit; reference only; no live-use approval |
| NCERT-BIO-MANUAL-REAG-013 | Calcium Nitrate | Not supplied with kit; reference only; no live-use approval |
| NCERT-BIO-MANUAL-REAG-052 | Sucrose Crystals | Not supplied with kit; reference only; no live-use approval |

Their source register says these reagents are institution/school/teacher managed and require identity-specific SDS and qualified-expert review. They are not proof of physical stock, formulation, task assignment or permission to handle. Distilled water is named by the methods, but no matching row was identified in this 58-row Biology reagent register during this pass.

## 5. Additional apparatus records for future review — not task links

The separate triage file records five existing catalogue IDs that appear to correspond to kit-manual requirement labels: SPEC-003 Plastic Beaker, SPEC-008 Measuring Cylinder, SPEC-055 Dissecting Needle, SPEC-059 Plastic Petri Dish and SPEC-076 Painting Brush. They remain **POSSIBLE_ROLE_ONLY_NOT_PROMOTED** and **NOT_LINKED_TO_BN01**. SPEC-003/008 are polypropylene; the method does not establish material equivalence. SPEC-008's 100 mL graduation is only a possible volume-measurement role. SPEC-055 has a sharp-point hazard. The other detail pages remain visually uninspected in this pass. Do not append these to the task dashboard until item detail, source fit, safety and expert checks support it.

The original ten BN-01 candidate IDs and their order are unchanged. Eight of their detail pages are previously visually checked; SPEC-007 and SPEC-009 remain uninspected in the existing queue. All ten original candidates remain support-only, not a validated pollen method.

## 6. Required closure gates

1. Authenticate the registered Biology-with-microscope specification source through an already-authorized route; inspect the existing SPEC-007 and SPEC-009 detail pages (PDF pages 16 and 18). Do not request a duplicate upload or substitute another source.
2. Resolve the 10 mg vs 10 g boric-acid discrepancy against authenticated NCERT source bytes, corrigenda/errata if any, and a qualified Botany reviewer. Keep the 10/20 minute variants separate until then.
3. Decide whether the five additional catalogue IDs warrant support-only task links after detail-page, material, safety and expert checks.
4. Establish a traceable pollen source/species, approved reference imagery/counting criteria and validated observation environment before designing a result-producing simulator.
5. Keep specimen collection, reagent handling and any live practical blocked until school/teacher approval and identity-specific safety review are documented.

## Repository implementation

- Comparator ledger: `data/catalogues/rbse_xii_biology_bn01_pollen_germination_method_comparator_2026_12_23.csv`
- Additional candidate triage: `data/catalogues/rbse_xii_biology_bn01_additional_candidate_triage_2026_12_23.csv`
- Validator: `scripts/validate-rbse-xii-biology-botany-minor-bn01-method-comparator.mjs`
- The task gap register now records the method conflict and reagent-supply boundary.
- The original candidate ledger and dashboard task mapping were not promoted or rewritten; no stock, specimen, method approval, asset, simulator or scientific result was created.

**Phase states unchanged:** Phase 1.1 IN PROGRESS; Phase 2 BLOCKED; Phase 3 PARTIAL; Phase 4 DONE; Phase 4.1 IN PROGRESS; Phases 5–6 NOT STARTED.
