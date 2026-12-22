## 2026-12-22 — ZM-04 CI closeout

- Source-data integrity [#447](https://github.com/snchat78-svg/LabVerse/actions/runs/50986174278): **SUCCESS** on implementation main `0b8833eb9e900eddaefd03393fe083a77c378f2e`.
- Dashboard integrity [#355](https://github.com/snchat78-svg/LabVerse/actions/runs/50986174190): **SUCCESS** on the same exact implementation main.
- Dashboard browser smoke [#138](https://github.com/snchat78-svg/LabVerse/actions/runs/50985810863): **SUCCESS** on `fe0869e`; subsequent changes were validator/reconciliation/documentation-only; dashboard inventory payload stayed the same.
- React App checks [#683](https://github.com/snchat78-svg/LabVerse/actions/runs/50985810802): **SUCCESS (31/31)** on `fe0869e`. TypeScript, production build, 120 KiB worst-case path bundle budget, synthetic mobile cold-start/offline-resume, catalogue interactions, React Profiler diagnostics, service-worker lifecycle, Playwright app browser smoke, static dashboard parity and full item-level stockroom coverage passed.
- ZM-04 still has 14 support-only candidates, six open evidence gates and no RBSE method approval, physical stock, learner fixative handling, culture, live-observation claim, micrograph rights, asset or scientific/safety sign-off. No phase advances.
- Always inspect the live main ref before resuming.

## 2026-12-22 — ZM-04 exact-head verification and regression reconciliation

- Latest main evidence/reconciliation commit: `0b8833eb9e900eddaefd03393fe083a77c378f2e`.
- ZM-04 comparator work was introduced in [f31ed958](https://github.com/snchat78-svg/LabVerse/commit/f31ed95860fec32f4625f3f0d0a31b53630f3091); follow-up commits corrected the unlinked inventory set and reduced redundant task metadata: [fe0869e](https://github.com/snchat78-svg/LabVerse/commit/fe0869e300841cc03fc3f4dacea6d5c8bbd786de), [bbf222b](https://github.com/snchat78-svg/LabVerse/commit/bbf222b9773a2051c3e9a496faae31c913a1746b), [0b8833e](https://github.com/snchat78-svg/LabVerse/commit/0b8833eb9e900eddaefd03393fe083a77c378f2e).
- Source-data integrity [#447](https://github.com/snchat78-svg/LabVerse/actions/runs/50986174278): **SUCCESS on exact main SHA**. ZM-04 documentary candidate validator passed 141 checks; aggregate practical-register crosswalk passed (392 task-specific candidate references); stockroom metadata passed (515 records, 1,293 task-reference occurrences, 289 unique linked IDs, zero dangling references); unlinked reconciliation passed 44/44 (SPEC-051 now linked to ZM-04; 39 other rows remain unresolved in reviewed scope).
- Dashboard integrity [#355](https://github.com/snchat78-svg/LabVerse/actions/runs/50986174190): **SUCCESS on exact main SHA**.
- Dashboard browser smoke [#138](https://github.com/snchat78-svg/LabVerse/actions/runs/50985810863): **SUCCESS** on `fe0869e`; subsequent commits changed only validation scripts and the separate unlinked reconciliation CSV. The canonical dashboard inventory/data payload is unchanged after `fe0869e`.
- React App CI [#683](https://github.com/snchat78-svg/LabVerse/actions/runs/50985810802): **IN PROGRESS** on `fe0869e` at Playwright browser smoke tests (25/30 steps at last check; no failures recorded). TypeScript, production build, bundle budget, offline-shell verification, synthetic mobile cold-start/offline-resume, catalogue interaction, profiler diagnostics and service-worker lifecycle checks had passed. Recheck before marking complete.
- The bundle budget had been 128 gzip bytes over on `f31ed958`; redundant ZM-04 explanatory fields were removed from the canonical dashboard task object (method evidence remains in the report/CSV). The four real support-only item links remain. Rebuild on `fe0869e` passed the unchanged 120 KiB budget; the budget itself was not raised.
- Current unlinked inventory reconciliation CSV now excludes SPEC-051 because it has a ZM-04 support-only task link. Both independent reconciliation validators and the metadata coverage audit now agree on 44 unlinked inventory items and 26 unlinked Biology items.

## 2026-12-22 — ZM-04 NCERT water-observation comparators and fixed-specimen boundary

- Report: [PHASE_4_1_BIOLOGY_ZM04_NCERT_METHOD_AND_BIOSAFETY_BOUNDARY_2026_12_22.md](PHASE_4_1_BIOLOGY_ZM04_NCERT_METHOD_AND_BIOSAFETY_BOUNDARY_2026_12_22.md). Structured evidence: [data/catalogues/rbse_xii_biology_zm04_water_observation_method_comparator_2026_12_22.csv](data/catalogues/rbse_xii_biology_zm04_water_observation_method_comparator_2026_12_22.csv).
- Compared NCERT Class XII Biology Laboratory Manual Exercise 21 (about 1 L / one-litre cylinder) with the distinct 2018 Secondary Stage Biology Kit Manual Exercise 56 (about 200 mL / 250 mL beaker). Both name FAA fixation before sediment concentration and slide observation; this is fixed/preserved material, not live motility/viability. RBSE upload remains title-only; neither NCERT comparator is RBSE approval.
- Added four existing support-only IDs: SPEC-003 beaker, SPEC-008 measuring cylinder, SPEC-051 blotting paper, SPEC-063 watch glass. Original ten IDs and one-to-many links preserved; 14 total support-only references. SPEC-008 max 100 mL does not meet the one-litre method variant.
- FAA/Formalin is not in the existing reagent catalogue; glacial acetic acid is a separate reference, not a substitute. No FAA handling, unknown water sample collection, culture or learner sample handling is approved. NCERT annexure illustration rights and micrograph/ground-truth data rights are not documented.
- Six task-level gates remain open. Six detail pages are now visually checked; eight remain in the source-detail audit queue. No physical stock, scientific validation, method approval, micrograph asset or live-observation simulator has been created.
- Updated the candidate ledger, source/method evidence CSV, gap register, RBSE practical crosswalk, Class XII traceability, dashboard task read-model, stockroom metadata audit and strict validators. Expected aggregates: 515 catalogue records; 1,293 task-reference occurrences; 289 unique linked IDs; 392 task-specific Biology candidate references; zero dangling references.
- **Next exact task:** RBSE-XII-BIO-ZM-05 — Turbidity of water samples. Read its existing evidence and gaps first; preserve six original IDs. No turbidimeter/nephelometer or certified standards are established in the catalogue.
---

## 2026-12-22 — ZM-03 Biology pH comparator and candidate crosswalk updated

- Method report: [PHASE_4_1_BIOLOGY_ZM03_PH_METHOD_COMPARATOR_2026_12_22.md](PHASE_4_1_BIOLOGY_ZM03_PH_METHOD_COMPARATOR_2026_12_22.md). Machine-readable evidence: data/catalogues/rbse_xii_biology_zm03_ph_method_comparator_2026_12_22.csv.
- Compared NCERT Class XII Biology Laboratory Manual Exercise 19 (printed pp.67–69: 10 g soil + 50 mL distilled water, filtration, universal indicator and broad/narrow paper paths) and the distinct 2018 Secondary Stage Biology Kit Manual Exercise 54 (printed p.95: same preparation, two paper-strip paths; no universal indicator solution in that exercise). These are comparable methods only, not RBSE approval. Uploaded RBSE pages 145/147 confirm the title only; official byte identity remains NOT_VERIFIED.
- Added four existing catalogue items as candidate-only ZM-03 links: SPEC-014 possible role/variant; SPEC-020, SPEC-043 and SPEC-049 direct source-label candidates. Original nine IDs and their task relationships are preserved.
- ZM-03 now has 13 candidate IDs (5 direct source-label candidates, 8 possible role/variant, 0 no-verified-equivalent); six gaps remain open. No exact match, physical stock, pH calibration, method approval, safety sign-off, asset or calculator is claimed.
- Updated candidate/method ledgers, gap register, RBSE crosswalk, Class XII traceability, dashboard task metadata and stockroom metadata audit; extended strict validators. Expected totals: 515 records, 1,289 task-reference occurrences, 288 unique linked IDs, zero dangling references and 388 Biology candidate references.
- **Next exact task:** RBSE-XII-BIO-ZM-04 — living microorganisms in water samples. Read its existing evidence-boundary report before changing candidates; preserve no-culture/unknown-sample restrictions.
---

# LabVerse — roadmap reconciliation and next-work register

**Reconciliation date:** 22 December 2026  
**Repository:** [snchat78-svg/LabVerse](https://github.com/snchat78-svg/LabVerse)  
**Branch:** `main`  
**Baseline audited:** `1cdd46b44673fb981b58202eaf2065751eebe2d6`

## 1. Latest verified delivery

The EXP-07 limiting-friction expected-range audit is committed at `1cdd46b44673fb981b58202eaf2065751eebe2d6`. The audit is deliberately **not** a production numeric range: the source defines the trial ratio `μₗ = F_L/R` and graph-slope method, but does not define a universal lower/upper acceptable coefficient interval. The frozen production range registry therefore remains empty.

Exact-head workflows on `1cdd46b44673fb981b58202eaf2065751eebe2d6`:

| Workflow | Run | Result |
|---|---:|---|
| React App checks | [#675](https://github.com/snchat78-svg/LabVerse/actions/runs/50970474234) | **SUCCESS** — 31/31 steps |
| Scientific source-data integrity | [#429](https://github.com/snchat78-svg/LabVerse/actions/runs/50970474231) | **SUCCESS** |
| App dependency lock | [#14](https://github.com/snchat78-svg/LabVerse/actions/runs/50970474211) | **SUCCESS** |

React App checks include TypeScript, generated subject-data consistency, Research Studio quality tests, both existing and new expected-range audit tests, production build/bundle budget, offline app shell, Pages contract, synthetic mobile cold/offline and catalogue interaction checks, React Profiler diagnostics, service-worker lifecycle/recovery, browser smoke, static-dashboard parity and complete item-level stockroom coverage. These are CI/browser and synthetic mobile checks, not physical Android-handset acceptance.

## 2. Completed work found during reconciliation — do not repeat

Repository inspection corrected the previous EXP-07 audit's stale next-task pointer. These implementation checkpoints already exist on `main`:

- `RBSE-XI-PHY-EXP-09`: Searle's apparatus / Young's modulus student-input worksheet and calculator. It is implemented and browser-CI-tested. Actual apparatus/wire/comparator procurement, calibration and safe load, RBSE equivalence, reuse rights, qualified Physics and safety review remain open.
- `RBSE-XI-PHY-EXP-10`: helical-spring force-constant/effective-mass worksheet and T²–m graph. It is implemented and browser-CI-tested. The hanger/total-mass convention and physical apparatus/safety/domain gates remain open.
- `RBSE-XI-PHY-EXP-11`: Boyle's-law worksheet, P–V and P–1/V graphs. It is implemented and browser-CI-tested; this does not close the mercury-apparatus supervision/safety, procurement, source-rights, RBSE equivalence or expert-review gates.
- Physics activities `ACT-A01` through `ACT-A07` each have implementation/source-audit reports and prior exact-head browser-CI evidence. Do not recreate these activities.

The task-specific reports remain the detailed evidence records: `PHASE_3_SEARLE_YOUNGS_MODULUS_CALCULATOR_2026_12_10.md`, `PHASE_3_HELICAL_SPRING_CALCULATOR_2026_12_10.md`, `PHASE_3_BOYLE_LAW_CALCULATOR_2026_12_10.md`, and `PHASE_3_ACT_A07_IMPLEMENTATION_2026_12_12.md`.

## 3. Correct next sequential Phase 3 activity — ACT-B01, still blocked

The next not-yet-implemented sequential Physics activity after A01–A07 is:

**`RBSE-XI-PHY-ACT-B01` — observe state change and plot a cooling curve for molten wax.**

This is not ready for implementation. The B01 source audit and gate recheck are already recorded in:
- `PHASE_3_ACT_B01_MOLTEN_WAX_COOLING_CURVE_SOURCE_AUDIT_2026_12_12.md`
- `PHASE_3_ACT_B01_GATE_RECHECK_2026_12_13.md`

Current gate state: `EXTERNAL_EVIDENCE_REQUIRED; IMPLEMENTATION_BLOCKED`.

Open evidence gates:
1. Authenticated official RBSE 2026–27 syllabus PDF bytes/revision identity and page-level method (the uploaded `11_2027_copy.pdf` gives the task title, not a complete RBSE procedure).
2. A reliable, task-relevant cooling-curve method and exact wax/sample/heating/temperature measurement requirements; comparable NCERT Activity 8 is not RBSE approval.
3. Source-content reuse rights, qualified Physics/teacher method review, apparatus and calibration evidence, and a documented laboratory hazard/supervision decision.
4. No invented wax grade, mass, temperatures, timings, safe heating arrangement or acceptance thresholds.

The previously tried official RBSE URL/route is already documented as inaccessible. Do **not** repeat the same failed route or substitute a third-party copy as official authentication. Resume only when a materially new authorised route supplies the source bytes/revision or an authorised qualified review supplies the missing decisions.

Do not reuse the separate EXP-14 Newton-cooling calculator as a substitute for the molten-wax activity. Do not skip ahead to B02 or Phase 5.

## 4. Parallel Phase 4.1 boundary — KIT-052 remains candidate-only

The latest Phase 4.1 review is `PHASE_4_1_KIT_052_PINCH_CLIP_PINCH_COCK_BOUNDARY_2026_12_19.md`.

- `NCERT-PHY-KIT-052` remains `PARTIAL_ANALOGUE`, `NOT_PROMOTED`, and has zero operational task links.
- NCERT item-schedule and resonance-tube methods support a similar water-flow-control function, but do not prove identical jaw construction, spring behaviour, progressive adjustment or tube fit.
- Supplier leads are not authenticated NCERT samples. No physical sample or procurement has been verified; no supplier enquiry was sent.
- Next evidence requirement: standalone OEM/supplier spec and sample photo/drawing, exact compatible tube outside diameter **and** wall thickness (separate from clamp maximum jaw opening), closure/adjustment behaviour, physical sample comparison, then qualified Physics and laboratory-safety review.
- Do not promote a candidate item or create a 3D model from a catalogue photo.

## 5. Independent Phase 1.1 source blocker

The Biology-with-microscope original (`ZN-01`) remains blocked until a materially new authorised route provides the exact registered original. Preserve its five existing candidate relationships. Do not retry the already failed aliases or substitute distribution reports, other Biology manuals, MSCL, syllabus or Physics scans.

## 6. Fixed phase states

| Phase | State | Boundary |
|---|---|---|
| Phase 1.1 — source/equipment evidence | **IN PROGRESS** | ZN-01 original-source blocker and other source/authenticity/review gates remain |
| Phase 2 — scientific source/data pipeline | **BLOCKED** | Rights, method provenance, qualified domain and hazard gates |
| Phase 3 — app/offline/performance | **PARTIAL** | Automated CI passed on the EXP-07 audit head; owner-run Android/PWA field acceptance remains |
| Phase 4 — bounded workspace navigation | **DONE** | Existing bounded navigation only |
| Phase 4.1 — stockroom/equipment review | **IN PROGRESS** | KIT-052 and other expert/physical/procurement gates remain |
| Phase 5 — real 3D workbench | **NOT STARTED** | Do not bypass Phase 4.1 exit criteria |
| Phase 6 — advanced simulation/research | **NOT STARTED** | Requires reviewed deterministic scientific models |

## 7. Resume protocol for every conversation

1. Read the live `main` head first; do not assume this baseline remains newest.
2. Read `docs/ACTIVE_HANDOFF.md`, `docs/PHASE_STATE.md`, `docs/ROADMAP.md`, `docs/NEXT_WORK_REGISTER_2026_11_10.md`, `docs/WORK_LOG.md` and `docs/PRODUCT_VISION_STOCKROOM_AND_3D_WORKBENCH.md`.
3. Treat EXP-09/10/11 and ACT-A01–A07 as completed implementation checkpoints; do not rebuild or re-audit them without materially new evidence.
4. Take ACT-B01 only when its blocked external evidence changes. Until then, the next legitimate action is new authorised evidence acquisition/review, not writing a speculative calculator.
5. In parallel, resume KIT-052 only with authenticated sample/spec/fit evidence; otherwise choose the next **distinct** evidence-ready Phase 4.1 queue item after inspecting its existing reports.
6. Update this handoff and the roadmap/status files after each real work unit, with exact commit SHA and exact-head CI outcomes. Never mark a physical, scientific, safety or rights gate complete based on generated code or CI alone.

No new Phase state is advanced by this reconciliation. It corrects the next-work pointer and preserves the existing governance gates.
