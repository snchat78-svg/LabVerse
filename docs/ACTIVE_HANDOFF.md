# LabVerse — active handoff (2026-12-15)

## Latest checkpoint — Phase 3 mobile interaction baseline VERIFIED

- Repository: [snchat78-svg/LabVerse](https://github.com/snchat78-svg/LabVerse)
- Working branch: `main`
- Latest verified code/test head: [5a7b2edb6fb0588bbfd71385a7cc6d5993bb157f](https://github.com/snchat78-svg/LabVerse/commit/5a7b2edb6fb0588bbfd71385a7cc6d5993bb157f)
- Implementation/test commits: [ccdbaf5](https://github.com/snchat78-svg/LabVerse/commit/ccdbaf5661b4753548d0b40429cb4c43bb3ddb02) (interaction test + CI wiring); [5a7b2ed](https://github.com/snchat78-svg/LabVerse/commit/5a7b2edb6fb0588bbfd71385a7cc6d5993bb157f) (timer isolation correction).
- Exact-head React app [Actions #498 — SUCCESS](https://github.com/snchat78-svg/LabVerse/actions/runs/49546176058). It passed typecheck, canonical subject-data checks, build/bundle, PWA, startup/offline baseline, new interaction baseline, service-worker lifecycle, React smoke **83 groups**, UI parity **16 groups**, and stockroom **515/515 IDs + memberships**.
- Full report: [Phase 3 mobile interaction and long-task baseline](PHASE_3_MOBILE_INTERACTION_BASELINE_2026_12_15.md).

## Measured mobile interaction results

Synthetic profile only: 360×800 CSS px, DPR 2.625, 4× CPU throttle, Fast 3G (150 ms / 1.6 Mbps down / 750 Kbps up), cache disabled in each fresh context; three samples per view.

| View | Tap-to-ready median | Long-task median |
|---|---:|---:|
| Physics catalogue | 214.2 ms | 0 |
| Chemistry catalogue | 208.7 ms | 0 |
| Biology catalogue | 241.0 ms | 1 / 53 ms |
| First Physics Scientific Analysis | 649.6 ms | 2 / 272 ms total; max 204 ms |

The Long Tasks API counts main-thread tasks longer than 50 ms, observed until 500 ms after view-ready. This is synthetic Chromium evidence, not a physical Android benchmark, native resume result or APK test. The Analysis readiness marker waits for the first Vernier calculator and Observation Notebook, not every calculator view. No arbitrary performance budget exists.

## Fixed phase status

- Phase 1.1 — **IN PROGRESS**
- Phase 2 — **BLOCKED**
- Phase 3 — **PARTIAL**
- Bounded Phase 4 navigation — **DONE**
- Phase 4.1 — **IN PROGRESS**
- Phase 5 — **NOT STARTED**
- Phase 6 — **NOT STARTED**

## Next exact task — profile Scientific Analysis lazy loading

Inspect the first Physics Scientific Analysis view's lazy-module requests and main-thread long-task attribution. The current render conditions may mount several Physics calculators together when no practical is selected. Verify which chunks actually load and which scripts create the two long tasks, then make a minimal deferred/selection-based loading change only if all existing calculator access is preserved. Add a regression test and repeat the same mobile interaction baseline before introducing any budget.

Do not repeat the completed startup/offline baseline, PWA or service-worker lifecycle tests. Do not enter blocked Phase 2 or start Phase 5/6 without their prerequisite gates.

## External evidence gates remain open

1. **Phase 1.1 / ZN-01:** recover the exact complete `BIO-KIT-WITH-MICROSCOPE` original through a materially new authorized route; record the full byte count and SHA-256; then inspect SPEC-047 PDF p.54 / printed p.59 and SPEC-125 PDF p.140 / printed p.145. Do not repeat ZN-01 route 12, request another upload, or substitute a mirror/related manual/kit.
2. **Phase 4.1:** qualified Physics/Biology decisions remain pending for `ALIGNMENT`, `LIQUID_TRANSFER`, `DATA_RECORDING` and `SAMPLE_CONTAINER`. Keep provisional UI alternatives/disclosures.

No science source, curriculum, stockroom identity, quantity, method, safety, rights, expert approval or 3D asset was changed in this measurement slice. No APK, cloud sync, real 3D environment or validated experiment runtime is claimed.
