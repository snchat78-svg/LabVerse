# Phase 3 — Cross-subject Scientific Analysis profiling and Notebook isolation

**Date:** 15 December 2026  
**Latest verified test head:** [0d86d69](https://github.com/snchat78-svg/LabVerse/commit/0d86d69e4f3b0700259afe62fbd09252d8914595)  
**Exact-head React CI:** [Actions #516 — SUCCESS](https://github.com/snchat78-svg/LabVerse/actions/runs/49559159320)  
**Mobile profiling runs:** [#514](https://github.com/snchat78-svg/LabVerse/actions/runs/49557357740) and [#516](https://github.com/snchat78-svg/LabVerse/actions/runs/49559159320)

## 1. Chemistry and Biology Scientific Analysis

Both new subject scenarios were added to `app/tests/mobile-interaction-baseline.mjs`. Each opens a fresh subject route, enters Scientific Analysis, waits for the shared Observation Notebook and Analysis readiness marker, and asserts that Physics-only calculator panels and the Physics worksheet selector are absent.

Three fresh Chromium contexts were measured per scenario under the existing synthetic profile: 360×800 CSS px, DPR 2.625, 4× CPU throttling, Fast 3G (150 ms latency, 1.6 Mbps down / 750 Kbps up), cache disabled. Tap-to-ready ends at the visible Notebook + Analysis readiness marker. Long Tasks API entries are >50 ms and observed until 500 ms after readiness. JavaScript byte counts below are Resource Timing encoded-body sizes, not gzip sizes.

| Scenario | Actions #514 median | Actions #516 repeat median | JS request(s) on Analysis entry |
|---|---:|---:|---:|
| Physics catalogue | 185.5 ms | 293.1 ms | 1 · 75,131 bytes |
| Chemistry catalogue | 189.9 ms | 267.2 ms | 1 · 94,175 bytes |
| Biology catalogue | 228.3 ms | 300.5 ms | 1 · 170,133 bytes |
| Physics Analysis, no worksheet | 428.1 ms | 479.5 ms | 1 · 13,177 bytes |
| Chemistry Analysis | 415.1 ms | 464.4 ms | 1 · 13,177 bytes |
| Biology Analysis | 405.3 ms | 479.7 ms | 1 · 13,177 bytes |
| Select Physics Vernier worksheet | 369.8 ms | 392.0 ms | 2 · 13,198 bytes total |

On Physics, Chemistry and Biology Analysis entry, the single requested lazy module was `ObservationNotebook-CKgL3uqt.js` (13,177 bytes). Chemistry and Biology did not request a Physics calculator chunk and did not mount Physics calculator panels. On Physics, the selected Vernier path requests `VernierCaliperCalculator-C_KM06LD.js` (13,030 bytes) plus `instrumentTransfer-_1RuSXKz.js` (168 bytes); unselected calculator chunks are not requested on first Analysis entry.

**Conclusion:** the shared Notebook is used on all three subjects and remains appropriate as a common raw-observation tool. It should not be removed from Chemistry/Biology just to reduce chunk count. No calculated result, prediction or validated scientific model is introduced by this notebook.

### Measurement variance and limits

Run #514 showed no Long Tasks API entries on the three Analysis entry scenarios or Vernier selection. The repeat #516 varied: Physics Analysis recorded one 66 ms long task; Chemistry and Biology Analysis recorded none. Catalogue samples also varied between runs (for example Biology 53–56 ms in #514 and 76–86 ms in #516). The Long Tasks API attribution arrays were empty, so these timings do not identify a responsible JavaScript function. The repeated resource request pattern and byte sizes were stable; the tap/long-task timings are noisy synthetic emulation, not an apples-to-apples physical-device result or proof of a code regression.

## 2. Subject-specific Notebook persistence and import boundary

`ObservationNotebook.tsx` stores envelopes under `labverse.observation-notebook.v1.physics`, `.chemistry` and `.biology`, and validates the envelope `subject` before accepting an import. `App.tsx` clears the loaded subject data while navigating to another subject, which unmounts the prior Notebook before the new subject loads.

New React smoke coverage switches within one browser session Physics → Chemistry → Biology → Physics. It saves a separate student-entered raw note in each subject, confirms each subject opens with only its own note, then returns to Physics and verifies the original Physics reading is restored.

Additional negative import checks attempt to import a Physics JSON export into Chemistry and a Chemistry JSON export into Biology. Both imports are rejected, and the existing subject-local record remains intact. The production Notebook implementation required no change; the new regression tests lock its existing isolation behavior.

## 3. Exact-head CI

- Actions #514 on `21eaf3c210ad90db69672c6af2dd0dd9cf8a1831`: TypeScript, canonical generated subject-data check, production build, bundle budget, PWA/offline shell, startup/offline baseline, seven-scenario mobile interaction measurement, service-worker lifecycle, React smoke **84 groups**, static↔React parity **16 groups**, and stockroom **515/515 unique IDs + 515/515 cabinet-route memberships** all PASS.
- Actions #515 on `e76a71b4b60468887811bdb0f4de10429b0d8ed3`: React smoke **85 groups** including three-subject Notebook persistence and subject navigation; the full suite passed.
- Actions #516 on latest test head `0d86d69e4f3b0700259afe62fbd09252d8914595`: full exact-head CI **SUCCESS**. TypeScript, canonical subject-data check, build/bundle, PWA/offline shell, startup/offline baseline, seven-scenario profiling, service-worker lifecycle, React smoke **85 groups**, static↔React parity **16 groups**, and stockroom **515/515 unique IDs + 515/515 cabinet-route memberships** all PASS.
- Production CSS budget remains tight at **11,221 / 11,264 gzip bytes** (43 bytes headroom). Avoid global CSS growth without measuring the bundle again. Worst-case subject/task path is **117,993 / 122,880 gzip bytes**.

## 4. Fixed roadmap state and next exact task

Phase states are unchanged: Phase 1.1 **IN PROGRESS**; Phase 2 **BLOCKED**; Phase 3 **PARTIAL**; bounded Phase 4 navigation **DONE**; Phase 4.1 **IN PROGRESS**; Phases 5–6 **NOT STARTED**.

Next permitted Phase 3 task: feature-detect the Long Animation Frames (`long-animation-frame`) PerformanceObserver entry type in the existing mobile interaction baseline. Where supported, capture each long frame's `duration`, `blockingDuration` and script attribution (`sourceURL`, `sourceFunctionName`, `invoker`, `invokerType`, script duration); record unsupported browsers explicitly and keep Long Tasks fallback. Use the profile to identify the source of >50 ms catalog/Physics Analysis frames before choosing any code optimization. Do not infer a source from empty Long Tasks attribution or add arbitrary performance thresholds.

Open external gates remain unchanged: Phase 1.1 requires exact complete `BIO-KIT-WITH-MICROSCOPE` original recovery through a materially new authorized route, full byte count and SHA-256, then the queued specification-page inspection. Phase 4.1 still requires qualified Physics/Biology decisions for `ALIGNMENT`, `LIQUID_TRANSFER`, `DATA_RECORDING` and `SAMPLE_CONTAINER`. Do not repeat failed ZN-01 route 12 or enter blocked Phase 2, Phase 5 or Phase 6.

All performance figures are synthetic Chromium emulation, not physical Android hardware or APK performance. No curriculum source, experiment method, hazard, rights, scientific result, stockroom identity, quantity, expert approval or 3D asset was changed or created in this slice.
## Browser API reference for the next measurement

- [Chrome for Developers — Long Animation Frames API](https://developer.chrome.com/docs/web-platform/long-animation-frames): feature detection, 50 ms frame threshold and script attribution fields.
- [MDN — Long animation frame timing](https://developer.mozilla.org/en-US/docs/Web/API/Performance_API/Long_animation_frame_timing): observer usage and script timing properties. This API is not Baseline across browsers; the implementation must feature-detect it and retain the Long Tasks fallback.