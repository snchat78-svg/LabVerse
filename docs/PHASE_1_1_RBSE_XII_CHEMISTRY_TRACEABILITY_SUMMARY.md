# RBSE 2026–2027 Class XII Chemistry — Traceability Summary

Audit date: 2026-11-08  
Phase: 1 / subphase 1.1  
Status: DESIGN_ONLY / CANDIDATE_APPARATUS_CROSSWALK — not verified for learner or research use.

## 1. Source-task structure

The RBSE Class XII Chemistry practical section (master register pages 137–140) is represented by 14 traceability records:
- Redox titrimetric analysis: REDOX-01 and REDOX-02 are two numbered sub-items (i) and (ii) under one 10-mark heading. The RBSE page does not print “OR” between them; the assessment selection/requirement rule is NOT_SPECIFIED_BY_RBSE_SOURCE. Do not encode them as alternatives or assume both are compulsory.
- Systematic qualitative analysis: QUAL-01.
- Four-mark OR block: OPT-01 through OPT-04; these are mutually exclusive branches in the source option group.
- Five-mark content-based practical block: KIN-01 through KIN-03, THERMO-01 through THERMO-03 and ELECTRO-01. These are source-listed alternatives/groups; do not interpret all seven as simultaneous requirements for one assessment attempt.

The CSV preserves these 14 source task IDs and their choice_group values. Redox records use `REDOX_10_MARK_BLOCK`; the distinct four-mark option branches retain `FOUR_MARK_OR_BLOCK`.



## 1A. Redox source structure correction — 2026-11-29

The RBSE page 137–140 visual readback shows two separately numbered sub-items under one 10-mark Redox titrimetric-analysis heading: (i) KMnO4 against standard oxalic acid and (ii) KMnO4 against standard ferrous ammonium sulphate. No “OR” is printed between them. The assessment rule (whether both are required or one may be selected) is NOT_SPECIFIED_BY_RBSE_SOURCE. Earlier labels describing them as “alternatives” or “one selected” have therefore been corrected; do not infer either obligation.

The uploaded RBSE PDF byte size and SHA-256 match the existing repository source-registry record; official-server byte identity remains unverified. The official NCERT-hosted Class XII Chemistry Hindi Unit 6 manual has separate Experiments 6.1 and 6.2 corresponding to these two pairs. It is supporting method reference only, not proof of RBSE-exact methodology or permission to run the experiments. The text was reviewed; page-image screenshot requests returned HTTP 502.

No NCERT procedure, table, image or text has been copied. The official source remains link/citation only; written LabVerse reuse permission is not recorded. Exact current reagent grade/purity/hydration, stock, SDS, exposure/compatibility/waste controls and qualified expert acceptance remain unresolved. No method, calculation engine, concentration, observation, result or learner action has been implemented.

Machine-readable readback: `data/catalogues/rbse_xii_chemistry_redox_method_source_readback_2026_11_29.csv`. Audit report: `docs/PHASE_1_1_CLASS_XII_CHEMISTRY_REDOX_SOURCE_SCOPE_AUDIT_2026_11_29.md`.

## 2. Apparatus crosswalk totals

- 14 task/choice records.
- 167 candidate MSCL apparatus/material references across 38 distinct OCR catalogue item IDs.
- 82 proposed asset references.
- 14 proposed model/rule IDs.
- 62 planned test-vector IDs.

These are candidate apparatus references only. The source is the user-uploaded MSCL_copy.pdf OCR catalogue; it remains NOT_BYTE_AUTHENTICATED against the official NCERT attachment. The official MSCL attachment link returned HTTP 502 in the 2026-11-08 retrieval check.

## 3. Chemical reagent and method boundary

The MSCL CSV is not a reagent bill of materials. It does not prove that KMnO4, oxalic acid, ferrous ammonium sulphate, HCl, NaOH, salts, organic compounds, indicators, solvents or analytical standards are supplied. No reagent or reaction product should be inferred from the glassware list.

The RBSE task register lists 13 cation and 12 anion candidates for the qualitative-analysis group, but this does not provide the complete reagent group scheme, concentrations, confirmatory-test sequence or interference matrix. The app must use a finite curated and source-backed decision graph; unknown or conflicting samples return NOT_MODELLED/NEEDS_REVIEW.

## 4. Scientific, safety and rights controls

- Redox titration: separate source sub-items are listed, but the assessment selection rule is unspecified. Balanced stoichiometry, standard solution identity/purity/hydration state, endpoint vs equivalence point, burette calibration and uncertainty are separate validated fields.
- Kinetics: reaction identity, concentrations, temperature, timing endpoint and calibrated observation method are required; no kinetic law inferred from the title alone.
- Thermochemistry: calorimeter constant, heat capacity, sample mass, temperature change and heat-loss correction must be declared.
- Electrochemistry: electrode/source identity, cell polarity, concentration/activity, temperature and voltage calibration are required.
- Organic synthesis and volatile/corrosive/toxic workflows remain virtual/reference-data only. No real handling, heating or disposal instructions are approved.
- The OCR MSCL copy includes a mercury thermometer and asbestos-centred wire gauze; neither can become a learner-usable physical asset.
- Original LabVerse assets and explanations are required; NCERT imagery/text reuse is subject to rights review.

## 5. Source and verification status

- All 14 task IDs were checked against the RBSE master register. Redox structure was rechecked against the RBSE page image on 2026-11-29; the previous “one selected” claim was removed.
- All 38 candidate MSCL catalogue item IDs were checked against the OCR catalogue before crosswalk creation.
- The CSV contains 14 rows and 18 columns, including choice_group, source-evidence status, candidate status, assets, model/test IDs, safety/rights/review fields and unresolved gaps.
- Repository/document checks are not scientific or software tests. No Chemistry model, solver, reaction engine, 3D asset or executable test has been implemented or run.
- Chemistry subject-expert, analytical-method, safety and source-rights review remain open.

Machine-readable register: data/catalogues/rbse_xii_chemistry_traceability.csv.  
Detailed crosswalk: docs/PHASE_1_1_RBSE_XII_CHEMISTRY_TRACEABILITY.md.

## 6. Next work unit

Complete the remaining Class XII redox primary-procedure provenance, NCERT edition/rights, identity-specific SDS, exposure/compatibility/waste and qualified Chemistry/lab-safety gates before any scientific implementation. Then continue to the next open Class XII Biology source/traceability task. Phase 1.1 and Phase 1 remain IN PROGRESS; Phase 2 remains BLOCKED.


## Task-level reagent evidence matrix — 2026-11-09

The new consolidated matrix `data/catalogues/rbse_chemistry_task_reagent_evidence_matrix.csv` contains one row for each of the 14 Class XII Chemistry task/choice IDs. It preserves redox and other OR choice groups and separately records candidate 2018 manual reagent labels, manual-body-only references, ambiguous labels, formulation variants and current-supply/method/safety blocks. See `docs/PHASE_1_1_RBSE_CHEMISTRY_TASK_REAGENT_EVIDENCE_MATRIX.md`. Candidate overlap is not evidence that the current kit supplies the chemical or that an experiment is approved.
