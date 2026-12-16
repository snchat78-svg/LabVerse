# LabVerse — active handoff (2026-12-16)

## Current session checkpoint — LoAF attribution implementation committed; exact-head CI pending

- Repository/branch: `snchat78-svg/LabVerse`, `main` only.
- Implementation commit: [854dba1](https://github.com/snchat78-svg/LabVerse/commit/854dba180ad2d6fe77fa455bbb07acdedf4e6dcc) adds feature-detected Long Animation Frames observation to `app/tests/mobile-interaction-baseline.mjs`.
- Follow-up formatting commit: [7cd1268](https://github.com/snchat78-svg/LabVerse/commit/7cd1268305942de6bb1f186d656301dd8f13d7e2) aligns the GitHub step-summary table with the added metrics. A handoff-only documentation checkpoint was then committed as [fe81a27](https://github.com/snchat78-svg/LabVerse/commit/fe81a275c0361cbc212f59389d0d56ddad1f0bd2); app/test code remains at the tested 7cd1268 state.
- Exact-head CI: [React app Actions #523](https://github.com/snchat78-svg/LabVerse/actions/runs/49716855939), head `7cd1268305942de6bb1f186d656301dd8f13d7e2`. At this checkpoint it is in progress. Earlier [Actions #522](https://github.com/snchat78-svg/LabVerse/actions/runs/49716824349) is running the implementation commit before the summary-header-only follow-up.
- Checks completed on #522: dependency install, TypeScript typecheck, canonical generated subject-data verification, Chromium install, production build, bundle budget, preview startup, PWA/offline shell, synthetic mobile cold-start/offline-resume baseline, **mobile catalogue/Analysis interaction benchmark PASS**, and **service-worker lifecycle PASS**. React browser smoke was in progress at the latest check; #522 is the earlier implementation commit before the summary-header-only follow-up.
- Checks completed on #523 at the latest checkpoint: dependency install, TypeScript typecheck, canonical generated subject-data verification, Chromium install, production build, bundle budget, preview startup, PWA/offline shell, synthetic mobile cold-start/offline-resume baseline, **mobile catalogue/Analysis interaction benchmark PASS**, and **service-worker lifecycle PASS**. React browser smoke is in progress; static parity and stockroom coverage are still pending. Final full-suite result remains pending.
- New per-sample instrumentation records Long Tasks API support (required fallback), LoAF support availability, LoAF frame duration/blockingDuration, and script sourceURL/sourceFunctionName/invoker/invokerType/duration. It retains the existing seven mobile scenarios and the 500 ms post-ready observation window. Schema version is 4.
- No performance optimization has been selected yet. A missing LoAF entry or unsupported browser must not be interpreted as proof that there is no expensive work. Measurements remain synthetic Chromium, not physical Android/APK measurements.

### Exact continuation steps (do not repeat the implementation)

1. Inspect Actions #523 until completion and verify its head SHA exactly matches `7cd1268305942de6bb1f186d656301dd8f13d7e2`.
2. Read the job's synthetic mobile interaction baseline output (`LABVERSE_MOBILE_INTERACTION_BASELINE`) and Actions step summary. Verify LoAF support counts and inspect scenario-level `longAnimationFrameEntries`; confirm script attribution fields are present where supported. Do not infer attribution if the API is unsupported or no entries were observed.
3. Actions #523 has passed the new mobile interaction benchmark and service-worker lifecycle at the latest checkpoint. Continue checking the remaining React smoke, static parity and stockroom steps. If any fails, inspect the failed step/log, make the smallest targeted correction, commit to `main`, and rerun exact-head CI.
4. Once the remaining full-suite checks pass, update `docs/PHASE_STATE.md`, `docs/ACTIVE_HANDOFF.md` and `docs/WORK_LOG.md` with the actual LoAF support/result evidence, CI link/head, and next evidence-led Phase 3 task. Choose the next optimization only if attribution identifies a real source; otherwise record that the current benchmark did not establish a cause and select the next permitted measurement task.

---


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