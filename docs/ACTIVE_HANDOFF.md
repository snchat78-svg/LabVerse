# LabVerse — Active Handoff

Repository: https://github.com/snchat78-svg/LabVerse  
Branch: `main`  
Last verified implementation baseline: `1cdd46b44673fb981b58202eaf2065751eebe2d6` (EXP-07 audit; all three exact-head workflows passed). Read the live `main` head before every new session.

## Latest verified work

- [EXP-07 limiting-friction source audit](PHASE_3_EXPECTED_RANGE_AUDIT_RBXI_PHY_EXP07_2026_12_22.md): the source supports `μₗ=F_L/R` and the graph-slope method, but defines no universal numeric acceptance interval. No production range was created; registry remains empty.
- Structured evidence: `data/curriculum/expected_range_source_audit_2026_12_22.json`.
- Exact-head CI on `1cdd46b44673fb981b58202eaf2065751eebe2d6`:
  - [React App CI #675](https://github.com/snchat78-svg/LabVerse/actions/runs/50970474234): SUCCESS, 31/31 steps.
  - [Source-data CI #429](https://github.com/snchat78-svg/LabVerse/actions/runs/50970474231): SUCCESS.
  - [Dependency-lock CI #14](https://github.com/snchat78-svg/LabVerse/actions/runs/50970474211): SUCCESS.
- CI does not mean physical Android acceptance, scientific approval, calibration, procurement, safety approval or NCERT reuse permission. The device field checklist remains owner-run.

## Completed — do not repeat without new evidence

- `RBSE-XI-PHY-EXP-09`: Searle / Young's-modulus student-input worksheet, calculator and browser-CI test already exist. See `PHASE_3_SEARLE_YOUNGS_MODULUS_CALCULATOR_2026_12_10.md`.
- `RBSE-XI-PHY-EXP-10`: helical-spring force-constant/effective-mass worksheet and T²–m graph already exist. See `PHASE_3_HELICAL_SPRING_CALCULATOR_2026_12_10.md`. The total suspended mass/hanger convention still needs qualified Physics review.
- `RBSE-XI-PHY-EXP-11`: Boyle's-law student-input worksheet and P–V / P–1/V graphs already exist. See `PHASE_3_BOYLE_LAW_CALCULATOR_2026_12_10.md`. Mercury apparatus safety/supervision, source rights and RBSE equivalence remain open.
- Physics activities `ACT-A01`–`ACT-A07` already have implementation/audit reports and browser-CI evidence. ACT-A07 report: `PHASE_3_ACT_A07_IMPLEMENTATION_2026_12_12.md`.
- Previous audit's suggestion that EXP-09 was next is superseded by this repository reconciliation. Do not recreate EXP-09/10/11 or A01–A07.

## Correct next sequential task

**`RBSE-XI-PHY-ACT-B01` — observe state change and plot a cooling curve for molten wax.**

Status: `EXTERNAL_EVIDENCE_REQUIRED; IMPLEMENTATION_BLOCKED`.

Read before acting:
- `PHASE_3_ACT_B01_MOLTEN_WAX_COOLING_CURVE_SOURCE_AUDIT_2026_12_12.md`
- `PHASE_3_ACT_B01_GATE_RECHECK_2026_12_13.md`

The uploaded `11_2027_copy.pdf` gives the task title (page 118) but is not authenticated official RBSE bytes/revision and does not provide the full detailed method. Comparable NCERT Activity 8 is not RBSE approval. Still required: materially new authorised official source/revision or qualified written adjudication; method and exact wax/sample/heating/temperature-instrument requirements; reuse rights; actual apparatus/calibration evidence; qualified Physics/teacher review; documented lab hazard/supervision decision.

Do not repeat the already-failed official URL/download route. Do not invent wax type, mass, temperature, timing, heat source, safe load or numerical tolerance. Do not reuse the separate EXP-14 Newton-cooling worksheet as the molten-wax activity. Do not skip to B02 or Phase 5.

## Parallel Phase 4.1 task — KIT-052

Read `PHASE_4_1_KIT_052_PINCH_CLIP_PINCH_COCK_BOUNDARY_2026_12_19.md`.

- `NCERT-PHY-KIT-052` remains `PARTIAL_ANALOGUE`, `NOT_PROMOTED`, zero operational task links.
- The flow-control purpose is similar, but exact clip/cock mechanism, progressive adjustment, jaw construction and tube compatibility are not established.
- Next evidence required: authenticated standalone OEM/supplier specification and physical sample photo/drawing; actual compatible tube OD **and** wall thickness (separate from maximum clamp jaw opening); operating behaviour; compare sample with the NCERT visual/method; qualified Physics and laboratory safety review.
- Supplier leads are not authenticated stock or NCERT sample identity. No supplier enquiry has been sent. Do not promote or build a 3D asset from a photo.

## Independent blocker — Biology ZN-01

The registered Biology-with-microscope source remains blocked pending a materially new authorised route returning the exact original. Preserve its five existing candidate relationships; do not retry failed aliases or substitute distribution reports, related Biology manuals, MSCL, syllabus or Physics scans.

## Fixed phase states

| Phase | State |
|---|---|
| Phase 1.1 — source/equipment evidence | IN PROGRESS |
| Phase 2 — scientific source/data pipeline | BLOCKED |
| Phase 3 — app/offline/performance | PARTIAL; exact-head CI passed on baseline, owner-run Android/PWA field acceptance still open |
| Phase 4 — bounded workspace navigation | DONE |
| Phase 4.1 — stockroom/equipment review | IN PROGRESS |
| Phase 5 — real 3D workbench | NOT STARTED |
| Phase 6 — advanced simulation/research | NOT STARTED |

No physical school stock, calibration, scientific review, NCERT rights permission, certified safety or real 3D/live sensing is implied by the existing worksheets or passing CI.

## New-session resume protocol

1. Inspect live `main` SHA.
2. Read this file, then `PHASE_STATE.md`, `ROADMAP.md`, `NEXT_WORK_REGISTER_2026_11_10.md`, `WORK_LOG.md`, and `PRODUCT_VISION_STOCKROOM_AND_3D_WORKBENCH.md`.
3. Start at ACT-B01 only if its external evidence gate materially changes. Otherwise do not retry blocked routes or invent a worksheet; select the next distinct evidence-ready Phase 4.1 item after checking its existing report.
4. After every real work unit, update roadmap, phase state, work log, next-work register and this handoff with exact commit and exact-head CI status.
5. Never mark a physical, source, rights, scientific, safety or device field gate complete from code generation or CI alone.

For the full cross-phase decision, see [ROADMAP_RECONCILIATION_2026_12_22.md](ROADMAP_RECONCILIATION_2026_12_22.md).
