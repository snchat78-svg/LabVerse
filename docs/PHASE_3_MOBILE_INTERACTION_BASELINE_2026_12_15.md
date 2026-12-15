> **Follow-on checkpoint:** the measurement baseline below was taken before Physics Analysis stopped mounting all calculators by default. The verified selection-based follow-up is documented in [PHASE_3_SELECTIVE_PHYSICS_WORKSHEET_LOADING_2026_12_15.md](PHASE_3_SELECTIVE_PHYSICS_WORKSHEET_LOADING_2026_12_15.md), exact-head CI [#508](https://github.com/snchat78-svg/LabVerse/actions/runs/49556002296). Use the follow-on report for current Analysis loading behavior; retain this file as the original pre-change baseline.

# Phase 3 — Synthetic mobile interaction and main-thread long-task baseline

**Date:** 15 December 2026  
**Implementation/test head:** [5a7b2edb6fb0588bbfd71385a7cc6d5993bb157f](https://github.com/snchat78-svg/LabVerse/commit/5a7b2edb6fb0588bbfd71385a7cc6d5993bb157f)  
**Exact-head verification:** [React app Actions #498 — SUCCESS](https://github.com/snchat78-svg/LabVerse/actions/runs/49546176058)

## Purpose and method

This measurement-only Phase 3 slice records first-open responsiveness for the Physics, Chemistry and Biology catalogues and for the first Physics Scientific Analysis view. It does not modify application rendering, curriculum, catalogue data, experiment methods, safety status or scientific models.

Each scenario was measured in **three fresh Playwright browser contexts**. A dashboard was loaded first; the timer started immediately before the touch tap. Subject-catalogue readiness required the subject heading, a catalogue item control attached to the DOM, and workspace tabs. The Analysis sample was prepared by opening Physics before the timer; its timer covered only the tap on **Scientific Analysis** until the Analysis heading, Vernier Caliper calculator, Observation Notebook and model-readiness state were visible.

**Synthetic mobile profile:** 360×800 CSS px; device scale factor 2.625; Chromium CPU throttling 4×; Fast 3G emulation (150 ms latency, 1.6 Mbps download, 750 Kbps upload); browser cache disabled in each fresh measurement context.

The Long Tasks API records main-thread tasks longer than 50 ms. Its observation window began at the tap and continued through 500 ms after the target view became ready. Results are medians of three samples. No pass/fail performance budget was set.

## Results

| View | Tap-to-view-ready samples (ms) | Median (ms) | Median long-task count | Median long-task total (ms) | Median max long task (ms) |
|---|---:|---:|---:|---:|---:|
| Physics catalogue | 209.2 / 214.8 / 214.2 | **214.2** | 0 | 0 | 0 |
| Chemistry catalogue | 210.8 / 202.5 / 208.7 | **208.7** | 0 | 0 | 0 |
| Biology catalogue | 223.1 / 257.9 / 241.0 | **241.0** | 1 | 53 | 53 |
| First Scientific Analysis view (Physics) | 649.6 / 643.7 / 654.7 | **649.6** | 2 | 272 | 204 |

### Per-sample long-task detail

| View | Sample 1 | Sample 2 | Sample 3 |
|---|---:|---:|---:|
| Physics catalogue | 0 tasks / 0 ms | 0 / 0 ms | 0 / 0 ms |
| Chemistry catalogue | 0 tasks / 0 ms | 0 / 0 ms | 0 / 0 ms |
| Biology catalogue | 1 / 51 ms | 1 / 58 ms | 1 / 53 ms |
| Scientific Analysis (Physics) | 2 / 274 ms; max 207 ms | 2 / 272 ms; max 202 ms | 2 / 271 ms; max 204 ms |

## Interpretation and limits

- Subject catalogues became ready in approximately 209–241 ms median under this synthetic profile. Biology was the only catalogue with a recurring observed long task: one 51–58 ms task in each sample.
- The first Physics Scientific Analysis view took approximately 650 ms median and showed two long tasks per sample, with a median combined duration of 272 ms and median maximum task of 204 ms. This is the strongest observed follow-up target.
- The Analysis readiness marker intentionally waits for the first Vernier calculator and Observation Notebook, not every Physics calculator or every deferred view. The 500 ms post-ready observation captures nearby work but does not claim that all future Analysis work has finished.
- In the current app, multiple Physics calculator branches can render when no practical is selected. The next task is to profile which lazy modules mount/fetch and which code creates the two long tasks, then design a bounded loading improvement with UI behavior preserved.
- This is **synthetic Chromium emulation**, not a physical Android device, Android APK, native app-resume or real network measurement. Actual hardware may differ.
- No arbitrary performance budget has been introduced. A before/after comparison must repeat this same profile after any optimization.

## Exact-head verification

React app Actions #498 completed SUCCESS at the exact measured head `5a7b2edb6fb0588bbfd71385a7cc6d5993bb157f`. The workflow passed pinned dependency installation, TypeScript, generated subject-data validation, Chromium installation, production build, bundle budget, preview startup, PWA/offline acceptance, the existing startup/offline baseline, this new interaction baseline, service-worker lifecycle, React browser smoke (83 groups), static↔React parity (16 groups), and complete stockroom coverage (515/515 IDs and 515/515 cabinet memberships).

## Scope boundary and next action

This work changed only measurement/test automation and its CI wiring. No Physics/Chemistry/Biology source record, practical mapping, stockroom ID, quantity, method, concentration, hazard, physical-stock claim, procurement state, rights status, expert approval, experiment outcome or 3D model was altered.

**Next exact task:** profile the first Scientific Analysis view's lazy-module requests and main-thread long-task attribution. Determine whether non-selected Physics calculators are mounted together, then make a minimal defer/selection change only if all existing calculator access and UI tests can be preserved. Re-run this same measurement before setting any budget. Keep Phase 1.1 and 4.1 evidence gates open; do not enter blocked Phase 2 or start Phases 5–6.
