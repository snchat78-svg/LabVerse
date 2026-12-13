# Phase 3 Physics — ACT-A07 implementation and exact-head verification (2026-12-12)

## Result

Implemented the task-scoped, student-input-only worksheet for `RBSE-XI-PHY-ACT-A07` (Study energy dissipation of a simple pendulum over time). The application implementation first landed in [commit 1741738249d358b0970e2ff8ce5abe31aafd45a4](https://github.com/snchat78-svg/LabVerse/commit/1741738249d358b0970e2ff8ce5abe31aafd45a4); TypeScript and browser-test corrections are in [`bbe2b982f2652e8d354db1c067f3a411bbbefe5d`](https://github.com/snchat78-svg/LabVerse/commit/bbe2b982f2652e8d354db1c067f3a411bbbefe5d), [`9312dd6d1926cf2ba4125091e03124e1fc07a56a`](https://github.com/snchat78-svg/LabVerse/commit/9312dd6d1926cf2ba4125091e03124e1fc07a56a), [`89f203250b4b56f40092cd087bc7cfbbf7df80cd`](https://github.com/snchat78-svg/LabVerse/commit/89f203250b4b56f40092cd087bc7cfbbf7df80cd), [`bafe00b736b24d276c5ed02baaccbc2da4774b34`](https://github.com/snchat78-svg/LabVerse/commit/bafe00b736b24d276c5ed02baaccbc2da4774b34). The final code/test HEAD is `bafe00b736b24d276c5ed02baaccbc2da4774b34`.

GitHub Actions [React app checks run #401](https://github.com/snchat78-svg/LabVerse/actions/runs/48932005214) completed **SUCCESS** with `head_sha=bafe00b736b24d276c5ed02baaccbc2da4774b34`, matching the live `main` HEAD at verification. This run passed all steps: TypeScript typecheck; generated subject-data validation; Chromium install; production build; production bundle budget; React preview startup; static dashboard preview startup; browser smoke tests; static-dashboard-to-React parity; and complete item-level stockroom coverage. No Actions artifact was published.

The separate Dashboard checks run #294 passed at the earlier `1741738249d358b0970e2ff8ce5abe31aafd45a4` head. No Dashboard workflow run was found for final head `bafe00b736b24d276c5ed02baaccbc2da4774b34`; run #294 is therefore not exact-head evidence for this final checkpoint.

## Implemented files and behaviour

- `app/src/pendulumEnergyDissipation.ts`: typed learner-input model and validation. The release baseline is represented as a time origin `t=0` and `n=0`, not as a stopwatch observation. Later observations keep actual elapsed seconds, completed whole oscillations and measured amplitude as separate values. Elapsed time and cycle counts must each increase; amplitudes are not forced to decrease. A maximum of ten later rows is accepted.
- `app/src/PendulumEnergyDissipationActivity.tsx`: A07-only worksheet with empty measured inputs, instrument/source and least-count recording, four observation-record checks, graphing and optional small-angle estimate. It has no prefilled measured readings.
- `app/src/App.tsx`: task-scoped lazy route for `RBSE-XI-PHY-ACT-A07`; other task routes remain unchanged.
- `app/src/instrumentTransfer.ts` and `app/src/ObservationNotebook.tsx`: allow the new A07 transfer source and label it in the existing local Observation Notebook. The worksheet sends three bounded records: amplitude/energy summary, raw observations, and instrument/geometry/provenance information.
- `app/tests/smoke.mjs`: browser regression covers blank-by-default behaviour, validation of separate seconds and cycle count, both separately labelled graphs, optional energy gating, signed loss output, confirmation checks, and the three Notebook records. Synthetic values in this test are browser fixtures only; they are not example readings or prefilled learner data.
- `data/catalogues/rbse_xi_physics_activity_traceability.csv`: only the A07 implementation status/evidence note is advanced to CI browser-tested. All candidate source IDs, proposed asset/model/test IDs, candidate-match state, safety and rights fields are retained.

The primary graph is A² against the learner's actual elapsed seconds. The optional comparison graph is separately labelled A² against completed oscillation count n; the worksheet does not convert cycle count into time, fit a decay curve, interpolate readings, or estimate a damping coefficient.

The optional energy estimate is withheld until the learner records the required amplitude, mass, effective-length, instrument, least-count and local-gravity provenance inputs plus a measured initial angle no greater than 15°. It uses the explicitly bounded small-angle estimate:

**Eₙ ≈ ½(mg/L)Aₙ², where L = l + r.**

Here l is measured from the suspension point to the top of the bob, and r is the measured bob radius, using SI conversions. The worksheet shows signed change Eₙ−E₀ and positive-loss definition E₀−Eₙ; if measured amplitude increases, a negative value is retained and not clipped to zero.

## Verification detail

Exact-head React app run #401: https://github.com/snchat78-svg/LabVerse/actions/runs/48932005214

- TypeScript typecheck: PASS.
- Generated subject data against canonical inventory: PASS.
- Production build: PASS.
- Bundle budget: PASS. The A07 lazy chunk was 26.18 kB raw / 7.646 kB gzip. The worst-case one-subject/one-task path was 116,339 / 122,880 gzip bytes.
- React browser smoke: PASS, including the A07 Notebook round trip and regression assertions.
- Static dashboard to React parity: PASS.
- Complete item-level stockroom coverage: PASS.
- Workflow conclusion: SUCCESS; exact `head_sha` matches current `main`; no workflow artifact available.

## Source boundary and unresolved gates

The uploaded RBSE 2026–27 syllabus copy confirms the A07 title on its page 118 only; its official PDF byte identity/revision remains unverified. NCERT Manual 13164 Activity 7 (printed pp.79–81) is comparable source material, not RBSE method approval. Its observation/plotting method is amplitude-squared against cycle count, not elapsed seconds; its printed Eₙ−E₀ dissipation header has the opposite sign to positive energy loss. See the [source/method audit](PHASE_3_PENDULUM_ENERGY_DISSIPATION_ACTIVITY_A07_SOURCE_AUDIT_2026_12_12.md).

Open gates remain: official RBSE source identity/revision and method provenance; Physics-subject expert review of the method, geometry and small-angle approximation; NCERT/manual-content rights review; apparatus equivalence and item suitability; procurement evidence and real physical stock; calibration evidence; and a documented hazard/safety review/approval. The A07 candidate source item IDs `007, 009, 021, 024, 040, 041, 071` remain unverified candidates and NOT_PROMOTED. In particular, the stopwatch is only a possible elapsed-time adaptation and is not named in the comparable NCERT A07 apparatus list. No physical experiment approval, stock confirmation, procurement, calibrated equipment, measured results, real-time sensor behaviour, 3D apparatus or damping runtime/model is claimed.

Phase status is unchanged: Phase 1.1 IN PROGRESS; Phase 2 BLOCKED; Phase 3 PARTIAL; bounded Phase 4 DONE; Phase 4.1 IN PROGRESS; Phases 5–6 NOT STARTED.

## Next precise task

Start the source/method/equipment audit for `RBSE-XI-PHY-ACT-B01` — observe state change and plot a cooling curve for molten wax. First verify the current source registry, official-source identity, actual method and item-level candidates; preserve exact versus possible matches and existing one-to-many links. Do not implement the practical or invent wax type, mass, temperatures, timings, hazards or approvals before its provenance, rights and safety gates are evaluated. ACT-A01–A07 are complete for their current bounded checkpoints and must not be repeated. The current canonical Physics Activity crosswalk proceeds from ACT-A07 to ACT-B01; no ACT-A08 row is present.