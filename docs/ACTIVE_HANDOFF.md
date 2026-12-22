# LabVerse — Active Handoff

Repository: https://github.com/snchat78-svg/LabVerse  
Branch: `main`  
Last verified source-data implementation head: `c2f829f0e19bf1a94bf4217130622ad8ce16dc3c` (ZM-02 candidate-only method comparator; exact-head source-data and dashboard checks both passed). Read the live `main` head before every new session.

## Latest work

## 2026-12-22 — ZM-02 NCERT method comparator: SPEC-045 candidate-only link

- Added the official NCERT Class XII Biology Laboratory Manual Exercise 16 (printed p.60) as a method comparator: it lists a pestle and mortar and describes grinding dried soil into fine powder for the water-holding-capacity method. This is NCERT comparator evidence only; the RBSE ZM-02 source still lacks an authenticated detailed method.
- Existing item `NCERT-BIO-WM-SPEC-045` is now a `POSSIBLE_ROLE_OR_VARIANT` candidate for ZM-02, not an exact match or approved apparatus. The same stable ID remains in ZM-01: one-to-many candidate relationships are preserved.
- ZM-02 has 10 candidate IDs: 0 direct, 8 possible role/variant, 2 no-verified-equivalent; six requirement gaps remain open. The uploaded glass mortar/pestle identity, rights, physical stock, safe handling and expert approval remain unverified; no operational method, stock, asset or runtime behavior was approved.
- Updated the ZM-02 adjudication CSV, Biology gap register, Class XII traceability and consolidated traceability, dashboard candidate read-model, RBSE practical crosswalk, metadata-coverage CSV, and their existing validators. Metadata audit now reconciles 515 records, 1,285 task-reference occurrences, 288 unique linked IDs and zero dangling references. Total Biology practical candidate references: 384.
- Source report: `docs/PHASE_4_1_BIOLOGY_ZM02_WATER_HOLDING_CAPACITY_METHOD_COMPARATOR_2026_12_22.md`.
- Commit trail: [d4eb279](https://github.com/snchat78-svg/LabVerse/commit/d4eb27993ba97862c73d0666ffee4816e09a56f9) adds the source-backed candidate/report/validator; [f3b08d9](https://github.com/snchat78-svg/LabVerse/commit/f3b08d9fb6056b2c931bbba0e876af8ff3dadc1e), [b5d6c3c](https://github.com/snchat78-svg/LabVerse/commit/b5d6c3ced67be64562625acb8dc1cf65e9739802), [720a35a](https://github.com/snchat78-svg/LabVerse/commit/720a35ac282cd4438394d1fff1e2eb074cc8218b), [4bd1e5a](https://github.com/snchat78-svg/LabVerse/commit/4bd1e5a9317ac981dfe2729ef8c67c44c3507b9e), [f780846](https://github.com/snchat78-svg/LabVerse/commit/f7808465f49346f7a8d441cf10429d26bb1134d2), [b1e3a3b](https://github.com/snchat78-svg/LabVerse/commit/b1e3a3b71147e0e5f61b321272be85ab5cc9f788) and [c2f829f](https://github.com/snchat78-svg/LabVerse/commit/c2f829f0e19bf1a94bf4217130622ad8ce16dc3c) synchronize the task links, counts, metadata audit and validator boundaries.
- Exact-head CI on `c2f829f0e19bf1a94bf4217130622ad8ce16dc3c`: [scientific source-data integrity #50973215677](https://github.com/snchat78-svg/LabVerse/actions/runs/50973215677) **SUCCESS**; [dashboard integrity #50973215703](https://github.com/snchat78-svg/LabVerse/actions/runs/50973215703) **SUCCESS**. The source-data log includes ZM-02 PASS (10 IDs; 0 direct, 8 possible, 2 no-equivalent; six gaps) and metadata-coverage PASS. No workflow artifacts were produced. Earlier attempts failed on crosswalk/count synchronization; the final exact-head run passed after correction.
- Phase states unchanged: Phase 1.1 IN PROGRESS; Phase 2 BLOCKED; Phase 3 PARTIAL; Phase 4 DONE; Phase 4.1 IN PROGRESS; Phases 5–6 NOT STARTED.
- **Next precise task:** continue canonical Zoology Major order with `RBSE-XII-BIO-ZM-03` (pH of water/soil samples): inspect its existing candidate adjudication and gaps, then use source-backed method evidence without promoting generic item labels. Keep ZM-02's six gaps and all review gates open.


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

## Parallel Phase 4.1 task — ZM-03

Next distinct evidence-ready Phase 4.1 task after ZM-02 is `RBSE-XII-BIO-ZM-03` — pH of water/soil samples. Inspect its existing adjudication CSV/report and the task-level gap register before changing any candidate. Preserve all one-to-many task relationships and all candidate-only / possible / no-verified-equivalent distinctions. Do not invent reagent identity, concentration, quantities, calibration, readings or safety approvals.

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
3. Keep ACT-B01 blocked unless materially new authorised evidence arrives. The latest completed Phase 4.1 unit is ZM-02; next resume ZM-03 after reading its existing adjudication and gaps. Do not repeat ZM-02 or retry blocked routes.
4. After every real work unit, update roadmap, phase state, work log, next-work register and this handoff with exact commit and exact-head CI status.
5. Never mark a physical, source, rights, scientific, safety or device field gate complete from code generation or CI alone.

For the full cross-phase decision, see [ROADMAP_RECONCILIATION_2026_12_22.md](ROADMAP_RECONCILIATION_2026_12_22.md).
