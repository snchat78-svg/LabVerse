# LabVerse — active handoff (2026-12-15)

## Latest verified checkpoint

- Repository: [snchat78-svg/LabVerse](https://github.com/snchat78-svg/LabVerse); branch `main` only.
- Latest exact code/test head: https://github.com/snchat78-svg/LabVerse/commit/0d86d69e4f3b0700259afe62fbd09252d8914595.
- Exact-head React CI [Actions #516 — SUCCESS](https://github.com/snchat78-svg/LabVerse/actions/runs/49559159320); matching head SHA `0d86d69e4f3b0700259afe62fbd09252d8914595`.
- Latest detailed report: [Cross-subject Analysis and Notebook isolation report](docs/PHASE_3_CROSS_SUBJECT_ANALYSIS_AND_NOTEBOOK_ISOLATION_2026_12_15.md).
- Physics Scientific Analysis now mounts only the calculator for the selected EXP-01…EXP-16 practical. No Physics calculator loads while no task is selected.
- The shared Observation Notebook loads intentionally in Physics, Chemistry and Biology Analysis. All three request the same 13,177-byte lazy Notebook chunk; Chemistry/Biology do not request Physics calculator chunks.
- Notebook persistence is subject-isolated and tested in one browser session: Physics → Chemistry → Biology → Physics; each subject restores only its own raw notes. Wrong-subject JSON imports (Physics→Chemistry and Chemistry→Biology) are rejected without overwriting data.

## Current verified evidence

- Actions #514 and #516: same seven-scenario synthetic mobile profile (360×800, DPR 2.625, 4× CPU, Fast 3G, cache disabled, 3 fresh contexts per scenario). Physics/Chemistry/Biology Analysis median timings varied between runs; see report for both samples and limits.
- Stable load pattern: each first Analysis view requests the shared ObservationNotebook only (13,177 Resource Timing bytes). Selecting Vernier adds its 13,030-byte calculator chunk and 168-byte transfer helper; no unselected Physics calculator chunk is requested.
- Actions #516: TypeScript, canonical generated data, production build/bundle budget, PWA/offline shell, startup and mobile baselines, service-worker lifecycle all PASS; React smoke **85 groups**, static↔React parity **16 groups**, stockroom **515/515 unique IDs + 515/515 cabinet memberships**.
- CSS gzip is **11,221 / 11,264 bytes**. Do not grow global CSS without a fresh bundle-budget check.
- All performance data is synthetic Chromium, not a physical Android device or APK benchmark. The repeat run showed timing variance and Long Tasks attribution was empty; no responsible script is inferred.

## Fixed phase state

- Phase 1.1 — **IN PROGRESS**
- Phase 2 — **BLOCKED**
- Phase 3 — **PARTIAL**
- Bounded Phase 4 navigation — **DONE**
- Phase 4.1 — **IN PROGRESS**
- Phase 5 — **NOT STARTED**
- Phase 6 — **NOT STARTED**

## Next exact task

Add feature-detected Long Animation Frames (`long-animation-frame`) script attribution to the existing mobile interaction benchmark. When the browser supports it, capture each frame's `duration` and `blockingDuration` and the contributing script fields `sourceURL`, `sourceFunctionName`, `invoker`, `invokerType` and duration. Explicitly record support availability and retain Long Tasks API fallback. Use the result to identify actual >50 ms catalogue/Physics Analysis work before choosing an optimization; do not infer a cause from an empty Long Tasks attribution array or create arbitrary budgets.

Official API references: [Chrome for Developers — Long Animation Frames](https://developer.chrome.com/docs/web-platform/long-animation-frames) and [MDN — Long animation frame timing](https://developer.mozilla.org/en-US/docs/Web/API/Performance_API/Long_animation_frame_timing).

## Open external evidence gates

1. **Phase 1.1 / ZN-01:** recover the exact complete `BIO-KIT-WITH-MICROSCOPE` original through a materially new authorized route; record full byte count and SHA-256 before inspecting SPEC-047 PDF p.54 / printed p.59 and SPEC-125 PDF p.140 / printed p.145. Do not repeat ZN-01 route 12, request another upload, or substitute a mirror/related manual/kit.
2. **Phase 4.1:** qualified Physics/Biology decisions remain pending for `ALIGNMENT`, `LIQUID_TRANSFER`, `DATA_RECORDING` and `SAMPLE_CONTAINER`. Keep provisional UI alternatives/disclosures.

Do not start blocked Phase 2 or Phases 5–6 while prerequisites remain open. No scientific source, curriculum, experiment method, hazard, rights, approval, physical-stock identity, quantity or 3D asset changed in this slice. No APK, cloud sync, real 3D environment or validated scientific runtime is claimed.