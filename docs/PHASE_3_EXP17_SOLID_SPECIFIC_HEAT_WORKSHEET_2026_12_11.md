# Phase 3 — EXP-17 Part A solid specific-heat worksheet (2026-12-11)

## Implementation scope
Implemented a student-input calculator for the solid-sample branch of `RBSE-XI-PHY-EXP-17` only.

Files:
- `app/src/specificHeatSolid.ts` — deterministic pure calculation and validation.
- `app/src/SpecificHeatSolidCalculator.tsx` — worksheet UI, evidence fields, t2-proxy acknowledgement and Notebook transfer.
- `app/src/App.tsx` — lazy-loaded task route.
- `app/src/instrumentTransfer.ts` and `app/src/ObservationNotebook.tsx` — Notebook transfer support.
- `app/tests/smoke.mjs` — browser regression for the full learner flow.

## Calculation contract
The student-entered energy balance is:

`ms·cs·(t2−t3) = (mw·cw + Ccal)·(t3−t1)`

Inputs and meanings:
- `ms`: measured solid-sample mass.
- `mw`: measured initial water mass.
- `cw`: learner-entered water specific heat with its evidence/source.
- `Ccal`: effective calorimeter assembly heat capacity in J/K, entered with evidence and the exact included assembly boundary.
- `t1`: measured initial water temperature.
- `t2`: measured hot-bath temperature used only as a sample-temperature proxy under an explicit equilibrium assumption.
- `t3`: measured final mixture temperature.

The app requires `t2 > t3 > t1`, positive sample/water masses and positive property/heat-capacity inputs. The result remains blocked until Ccal, its evidence/source and assembly boundary are supplied. The app never infers Ccal from the calorimeter's bare mass and does not assume the lid/stirrer/assembly boundary.

## Notebook provenance
Three summary records are transferred to the local Physics Observation Notebook. The attached notes preserve raw masses, all three measured temperatures, t2 proxy label, Ccal and cw sources, assembly boundary, instrument least counts, formula, derived values, the equilibrium assumption, and the absence of a numerical heat-loss correction or uncertainty propagation.

## Source and method boundaries
The source audit remains in `docs/PHASE_3_EXP17_FORMULA_PROVENANCE_AUDIT_2026_12_11.md` and its seven-row evidence ledger. RBSE page 118 is title-only evidence. NCERT 2025–26 Class XI Physics Laboratory Manual Experiment 17 (printed pp.119–124) is comparable method evidence, not RBSE procedure approval. Its solid branch is internally coherent as printed, but Ccal assembly provenance and the t2 bath/sample-equilibrium assumption remain open.

Part B liquid remains deliberately unavailable. The source-internal prose/formula temperature-difference conflict has not been resolved by authoritative erratum or qualified written adjudication. The 2018 manual repeating a similar discrepancy is not a corrigendum. No quantitative heat-loss correction is available and none was invented.

## Verification
App GitHub Actions [run #48738050657](https://github.com/snchat78-svg/LabVerse/actions/runs/48738050657) **SUCCESS** at exact code/test SHA `359a2eb5d3308f5791da74a153fdc99541e3b6c8`. Passing gates: TypeScript, canonical generated subject data, Chromium, production build, bundle budget, React browser smoke (including EXP-17), dashboard-to-React parity and complete 515-item stockroom coverage.

Smoke fixtures are synthetic and are not physical experiment readings, calibration results or material-property measurements. Canonical inventory and traceability status is now `CALCULATOR_IMPLEMENTED; STUDENT_INPUT_ONLY; DOMAIN_REVIEW_PENDING; CI_BROWSER_TESTED`. The existing nine candidate IDs remain unchanged/unpromoted; `NCERT-PHY-KIT-025` remains review-only.

## Open gates
Qualified subject-expert/RBSE review, physical apparatus stock, calibration/effective heat-capacity evidence, source rights and safety review remain open. Phase 3 remains PARTIAL. No real 3D apparatus or live physical runtime is added by this worksheet.

## Exact next work
`RBSE-XI-PHY-ACT-A01` — make a paper scale with least count 0.2 cm or 0.5 cm. Audit the RBSE source and existing Activity-A01 crosswalk/gap records before implementation; define source-supported scale construction and actual least-count verification. Do not repeat EXP-17 Part A or its formula audit. Keep Part B blocked until authoritative correction/adjudication resolves the conflict.
