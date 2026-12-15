# Phase 3 — Selective Physics worksheet loading

**Date:** 15 December 2026  
**Verified main head:** [48ebe626220a2d6b04c15f525b7a0334efa7e8fb](https://github.com/snchat78-svg/LabVerse/commit/48ebe626220a2d6b04c15f525b7a0334efa7e8fb)  
**Exact-head React app CI:** [Actions #508 — SUCCESS](https://github.com/snchat78-svg/LabVerse/actions/runs/49556002296)

## Change delivered

Before this change, all 16 Physics experiment calculator branches EXP-01 through EXP-16 accepted `selectedTaskId === null`. Entering Scientific Analysis with no selected practical therefore mounted every one of those lazy components instead of waiting for the learner to choose the worksheet they needed.

The Analysis view now displays an accessible Physics practical/activity selector backed by the existing `activeData.tasks` catalogue. The 16 calculator branches now render only when their own task ID is selected. Clearing the selection leaves the Observation Notebook and Analysis readiness boundary available but mounts no calculator. Selecting another practical unmounts the previous worksheet and mounts only the newly selected one.

All existing practicals, activities, calculator modules, task IDs and task-to-worksheet mappings are retained. This is deferred loading, not deletion or a reduction in curriculum coverage. The Observation Notebook remains a separate lazy-loaded Analysis feature. Its raw-observation/no-calculation boundary is unchanged.

## Mobile measurement

Three fresh Chromium contexts per scenario, 360×800 CSS px viewport, DPR 2.625, 4× CPU throttling, Fast 3G (150 ms latency, 1.6 Mbps down / 750 Kbps up), browser cache disabled. Tap-to-ready is measured from the tap to the stated view-ready marker. Long Tasks API entries are main-thread tasks longer than 50 ms, observed until 500 ms after the view is ready. JavaScript sizes below are Resource Timing encoded-body bytes, not gzip sizes.

| Scenario | Tap-to-ready median | Long tasks (median) | JavaScript requests and bytes |
|---|---:|---:|---:|
| Physics catalogue | 245.2 ms | 1 / 51 ms | 1 · 75,131 bytes |
| Chemistry catalogue | 176.9 ms | 0 | 1 · 94,175 bytes |
| Biology catalogue | 204.4 ms | 1 / 51 ms | 1 · 170,133 bytes |
| Physics Scientific Analysis, no worksheet selected | 425.1 ms | 0 | 1 · 13,177 bytes (ObservationNotebook only) |
| Select Vernier Caliper worksheet | 362.7 ms | 0 | 2 · 13,198 bytes (Vernier 13,030 + shared transfer 168) |

The first Analysis view requests only `ObservationNotebook-CKgL3uqt.js`; it does not request a Physics calculator chunk. After the learner selects EXP-01, the browser requests only the Vernier calculator and its small shared transfer module. The other unselected calculator modules are not fetched on that Analysis entry path.

The earlier interaction baseline measured 649.6 ms while waiting for both the Vernier calculator and Observation Notebook. The new 425.1 ms marker intentionally waits for the Notebook and Analysis shell only; the selected Vernier load is measured separately at 362.7 ms after selection. These are different readiness definitions and must not be presented as a like-for-like speedup. The important verified change is that calculator loading is deferred until the learner chooses one.

These numbers are synthetic Chromium emulation, not a physical Android-device benchmark, native APK measurement or real-device resume test.

## Regression and CI evidence

- React smoke: **84 groups passed**, including clearing the task selection (zero calculator panels), selecting EXP-01 (one Vernier panel), switching to EXP-02 (Screw Gauge replaces Vernier), switching back to EXP-01, and verifying the Observation Notebook remains linked to EXP-01.
- Static dashboard ↔ React parity: **16 groups passed**.
- Item-level stockroom coverage: **515/515 unique IDs** and **515/515 cabinet-route memberships** checked.
- TypeScript, canonical generated subject-data validation, production build, bundle budget, PWA/offline-shell checks, mobile cold-start/offline-resume measurement, mobile interaction measurement and service-worker lifecycle tests: **PASS**.
- Production budget measurements: initial JS entry **91,378 gzip bytes**; worst-case one-subject/one-task path **117,993 / 122,880 gzip bytes**; CSS **11,221 / 11,264 gzip bytes**. CSS has only 43 bytes of headroom, so avoid adding global CSS without another bundle check.

## Implementation and test commits

- [a6c94c7](https://github.com/snchat78-svg/LabVerse/commit/a6c94c7de069b4721bf1926c3f8691e1d0b9b307) — mount EXP-01…EXP-16 only when the matching Physics practical is selected; add selector.
- [4811b29](https://github.com/snchat78-svg/LabVerse/commit/4811b29a26318deaaed43e803fbfe74b10207ef6) — keep selector styling in the component so the global CSS gzip budget is not increased.
- [44d06e4](https://github.com/snchat78-svg/LabVerse/commit/44d06e4898180eda0a97ff0d238eb9f8dcfa4623) and [035afba](https://github.com/snchat78-svg/LabVerse/commit/035afba659c60cdde449e4e0d7c92c2565dfa64b) — extend the mobile baseline with JS resource timing, task attribution and a separate selected-worksheet scenario.
- [48ebe62](https://github.com/snchat78-svg/LabVerse/commit/48ebe626220a2d6b04c15f525b7a0334efa7e8fb) — exact-head regression selectors and final CI head.

## Fixed roadmap state and next step

Phase states are unchanged: Phase 1.1 **IN PROGRESS**; Phase 2 **BLOCKED**; Phase 3 **PARTIAL**; bounded Phase 4 navigation **DONE**; Phase 4.1 **IN PROGRESS**; Phases 5–6 **NOT STARTED**.

Next permitted Phase 3 task: extend this same three-sample mobile interaction measurement to the first Chemistry and Biology Scientific Analysis views. Record which chunks they request and whether their current shared Observation Notebook load is appropriate for those subject flows. Preserve the NOT_MODELLED/no-results boundary; make no new feature or scientific-model claim without the relevant evidence.

External gates remain open: exact authorized recovery of the complete `BIO-KIT-WITH-MICROSCOPE` original for Phase 1.1, and qualified Physics/Biology decisions for `ALIGNMENT`, `LIQUID_TRANSFER`, `DATA_RECORDING` and `SAMPLE_CONTAINER` for Phase 4.1. Do not repeat failed ZN-01 route 12 or enter blocked Phase 2, Phase 5 or Phase 6.

No curriculum source, experiment method, hazard, rights, scientific result, approved physical stock, task identity, expert approval, 3D model or APK claim was changed or created in this performance slice.