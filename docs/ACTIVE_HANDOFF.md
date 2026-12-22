# LabVerse — Active Handoff (2026-12-22)

Repository: https://github.com/snchat78-svg/LabVerse  
Branch: `main`  
Verified base at the start of this continuation: `ca48d02bd4f059636175d1521da3584ea3e87fe5`. Read the live `main` ref at the start of every new session; this handoff is updated in the latest continuation commit.

## Latest completed work

- Completed the source-backed expected-range audit for `RBSE-XI-PHY-EXP-07`, variable `Coefficient of limiting friction (μₗ)`.
- Audit report: [PHASE_3_EXPECTED_RANGE_AUDIT_RBXI_PHY_EXP07_2026_12_22.md](PHASE_3_EXPECTED_RANGE_AUDIT_RBXI_PHY_EXP07_2026_12_22.md).
- Structured record: [expected_range_source_audit_2026_12_22.json](../data/curriculum/expected_range_source_audit_2026_12_22.json).
- NCERT Class XI Physics Laboratory Manual (2025–26) defines `μₗ = F_L/R` and the graph slope as the estimate for the tested surface pair. It does **not** define a universal numeric lower/upper acceptance interval. The five-observation note is graph data guidance, not a coefficient bound; its relative-error expression does not provide a tolerance.
- The production expected-range registry remains intentionally empty. No threshold, runtime behavior, learner value, calibration or equipment approval was added.
- NCERT copyright/reuse permission, RBSE procedural approval, and qualified domain/hazard review remain open. The PDF text layer was reviewed; page screenshot retrieval failed, so visual page inspection is not claimed.

## Predecessor CI evidence

- React App CI [#674](https://github.com/snchat78-svg/LabVerse/actions/runs/50770152902) and source-data CI [#428](https://github.com/snchat78-svg/LabVerse/actions/runs/50770152748) both succeeded on exact predecessor SHA `ca48d02bd4f059636175d1521da3584ea3e87fe5`.
- Those runs verify the prior EXP-06/audit baseline, not this new EXP-07 audit commit. Inspect the React App and source-data workflow runs matching the latest live `main` `head_sha` before calling this continuation CI-accepted.

## Phase states

| Phase | State |
|---|---|
| Phase 1.1 — source/equipment evidence | IN PROGRESS |
| Phase 2 — scientific source/data pipeline | BLOCKED |
| Phase 3 — app/offline/performance | PARTIAL; automated CI accepted on predecessor, physical Android acceptance remains owner-run |
| Phase 4 — bounded workspace navigation | DONE |
| Phase 4.1 — stockroom/equipment review | IN PROGRESS |
| Phase 5 — real 3D workbench | NOT STARTED |
| Phase 6 — advanced simulation/research | NOT STARTED |

## Next exact task — do not repeat earlier work

Begin the Phase 3 source/method evidence gate for **`RBSE-XI-PHY-EXP-09` — Young's modulus using Searle's apparatus**.

1. Inspect the actual RBSE Class XI Physics syllabus pages 114–119 for the stated measurement and procedure requirements.
2. Find and verify an authoritative method for Searle's apparatus; keep an NCERT comparable method separate from RBSE approval.
3. Establish the exact apparatus, wire/specimen, extension comparator type/range/least count, loading and safety requirements from reliable procurement/method evidence. Existing candidate IDs are not verified stock.
4. Update the evidence ledger/report and strict regression check. Keep the scientific model blocked until the method, equipment, rights, qualified Physics and safety gates are evidenced. Do not create a calculator or invent wire dimensions, loads, comparator resolution or results.

## Independent open blockers

- Biology-with-microscope source identity remains blocked until a materially new authorized route returns the exact registered original; preserve the existing five candidate relationships and do not retry failed URL aliases or substitute supply reports, the Biology manual, MSCL, syllabus or Physics scans.
- Phase 3 physical Android acceptance remains an owner-run check. Do not describe automated CI as physical-device acceptance.
- Phase 4.1 KIT-052 physical/domain/hazard review and other outstanding stockroom review gates remain open; do not promote candidate assets without evidence.
- No real 3D workbench or instrument-sensing simulation is claimed for Phases 5–6.

## Session resume rule

At every new session, inspect the live `main` head and read, in this order: `docs/ACTIVE_HANDOFF.md`, `docs/PHASE_STATE.md`, `docs/ROADMAP.md`, `docs/NEXT_WORK_REGISTER_2026_11_10.md`, `docs/WORK_LOG.md`, and `docs/PRODUCT_VISION_STOCKROOM_AND_3D_WORKBENCH.md`. Resume the first unfinished exact task above; do not repeat a completed audit or change the roadmap order without recorded dependency evidence.
