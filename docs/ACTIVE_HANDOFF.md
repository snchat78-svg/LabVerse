# LabVerse — Active Handoff

Repository: https://github.com/snchat78-svg/LabVerse  
Branch: main  
Latest ZM-03 evidence commit: f6e268e0414e686879f9549b473448094f85f5ec; corrected detail-queue validator commit: 0941455afba0273fcf1d71f29a9d7c8ab4e4a1fa. Live main was 0941455afba0273fcf1d71f29a9d7c8ab4e4a1fa at this handoff. Always inspect the live main ref before starting.

## Exact verification status for this work unit

- Latest main: 0941455afba0273fcf1d71f29a9d7c8ab4e4a1fa.
- Scientific source-data CI [#442](https://github.com/snchat78-svg/LabVerse/actions/runs/50981500207): **SUCCESS** on the exact latest main SHA. ZM-03 candidate validator, Biology practical-register crosswalk aggregate and stockroom metadata coverage all passed.
- Dashboard integrity [#351](https://github.com/snchat78-svg/LabVerse/actions/runs/50981374078) and dashboard browser smoke [#136](https://github.com/snchat78-svg/LabVerse/actions/runs/50981374008): **SUCCESS** on evidence commit f6e268e0414e686879f9549b473448094f85f5ec. The subsequent 0941455 commit changes only the candidate validator's expected detail-review queue; dashboard JSON is unchanged.
- React App CI [#681](https://github.com/snchat78-svg/LabVerse/actions/runs/50981374033): still **IN PROGRESS** on f6e268e0414e686879f9549b473448094f85f5ec at the synthetic mobile catalogue/analysis interaction measurement (22/30 steps checked; no failed step at last inspection). Recheck before declaring complete; this workflow includes the new candidate data in its canonical generated-data/stockroom checks.
- Exact aggregate values printed in CI logs: 388 task-specific Biology candidate references; 515 stockroom records; 1,289 task-reference occurrences; 288 unique linked IDs; zero dangling references.

## Latest work — ZM-03 Biology pH method comparator

- Report: [PHASE_4_1_BIOLOGY_ZM03_PH_METHOD_COMPARATOR_2026_12_22.md](PHASE_4_1_BIOLOGY_ZM03_PH_METHOD_COMPARATOR_2026_12_22.md).
- Machine-readable method evidence: data/catalogues/rbse_xii_biology_zm03_ph_method_comparator_2026_12_22.csv.
- Uploaded RBSE practical pages 145/147 show the task title only; official byte identity/revision remains NOT_VERIFIED.
- Compared two separate NCERT procedures: Class XII Biology Laboratory Manual Exercise 19 (10 g soil + 50 mL distilled water, filtration, universal indicator plus broad/narrow paper paths) and 2018 Secondary Stage Biology Kit Manual Exercise 54 (same soil preparation but two paper-strip paths; no universal indicator solution in that exercise). Neither is RBSE approval. Official NCERT PDF screenshot retrieval was unavailable; text-layer review only.
- Four existing items are now candidate-only links: SPEC-014 cavity block tile (possible role/variant); SPEC-020 funnel (direct label candidate); SPEC-043 glass dropper (direct label candidate, fragile); SPEC-049 filter paper (direct label candidate). No new catalogue IDs or stock records were created; their existing task relationships are preserved.
- ZM-03 total: 13 candidates — 5 direct source-label candidates, 8 possible role/variant, 0 no-verified-equivalent; six requirement gaps remain open. No exact approved item, physical stock, calibrated pH meter, calibration buffers, pH result, asset, RBSE method approval, reuse permission or safety sign-off is claimed.
- ZM-03 task remains DESIGN_ONLY; MODEL_NOT_IMPLEMENTED; TESTS_NOT_RUN.

## Next exact task — ZM-04

**RBSE-XII-BIO-ZM-04 — living microorganisms in water samples.**

Read [PHASE_1_1_CLASS_XII_BIOLOGY_ZOOLOGY_MAJOR_ZM04_EVIDENCE_BOUNDARY_2026_12_03.md](PHASE_1_1_CLASS_XII_BIOLOGY_ZOOLOGY_MAJOR_ZM04_EVIDENCE_BOUNDARY_2026_12_03.md) first, then inspect its candidate ledger and task gaps. Preserve its explicit no-culture / no-handling-unknown-samples boundary. Do not infer organisms, pathogen status, culture methods, taxonomy or current stock from generic item labels.

Do not repeat ZM-03's two method comparisons or re-add the same four candidates unless materially new evidence arrives.

## Other open work

- Physics ACT-B01 molten-wax cooling curve remains EXTERNAL_EVIDENCE_REQUIRED; IMPLEMENTATION_BLOCKED pending official RBSE source identity/detail, method/equipment, rights, qualified Physics and safety evidence. Do not reuse EXP-14 or invent readings.
- Physics KIT-052 remains PARTIAL_ANALOGUE, NOT_PROMOTED, zero operational task links; authenticated sample, tube fit, behaviour comparison, expert and safety review remain open.
- Biology ZN-01 exact microscope-kit original source remains blocked pending a materially new authorised route. Preserve its five candidate relationships; do not retry failed aliases or use substitutes.
- Existing Physics EXP-09/10/11 and ACT-A01–A07 are completed implementation checkpoints; do not repeat them.

## Fixed phase states

| Phase | State |
|---|---|
| Phase 1.1 — source/equipment evidence | IN PROGRESS |
| Phase 2 — scientific source/data pipeline | BLOCKED |
| Phase 3 — app/offline/performance | PARTIAL; automated CI is not physical Android acceptance |
| Phase 4 — bounded workspace navigation | DONE |
| Phase 4.1 — stockroom/equipment review | IN PROGRESS |
| Phase 5 — real 3D workbench | NOT STARTED |
| Phase 6 — advanced simulation/research | NOT STARTED |

## New-session resume protocol

1. Inspect the live main SHA and exact-head GitHub Actions.
2. Read this file, PHASE_STATE.md, ROADMAP.md, NEXT_WORK_REGISTER_2026_11_10.md, WORK_LOG.md and PRODUCT_VISION_STOCKROOM_AND_3D_WORKBENCH.md.
3. Resume at ZM-04; read its existing evidence report/ledger before changing anything.
4. Keep candidates provisional until method fit, rights, authenticated identity, physical stock, qualified domain and safety gates are supported.
5. After each real unit, update roadmap, phase state, work log, next-work register and this handoff with exact commit and CI status.

Passing code or CI is not physical stock, calibration, scientific approval, safety approval or source-reuse permission.
