# LabVerse — active handoff (2026-12-15)

## Latest checkpoint — Phase 3 mobile startup/offline-resume baseline VERIFIED

- Implementation/test commit: [3c3429a](https://github.com/snchat78-svg/LabVerse/commit/3c3429a0f4756cf6080fa561c3dbd17d34644007).
- Exact-head React app [Actions #495 SUCCESS](https://github.com/snchat78-svg/LabVerse/actions/runs/49538452413); source-data [#283 SUCCESS](https://github.com/snchat78-svg/LabVerse/actions/runs/49538453106); dependency lock [#7 SUCCESS](https://github.com/snchat78-svg/LabVerse/actions/runs/49538452503). All three `head_sha` values match commit 3c3429a.
- Cold-start median under the synthetic 360×800 / DPR 2.625 / 4× CPU / Fast 3G profile: UI-ready 1,236 ms; FCP/LCP 1,028 ms; DOMContentLoaded 902 ms. Samples: 1,250 / 1,236 / 1,226 ms.
- Offline app-shell reopen: UI-ready 315 ms; FCP/LCP 108 ms; HTTP 200; 36 cache entries including 31 JS. Synthetic browser measurement only—not a physical Android benchmark or native process-resume result.
- Report: [docs/PHASE_3_MOBILE_STARTUP_BASELINE_2026_12_15.md](PHASE_3_MOBILE_STARTUP_BASELINE_2026_12_15.md).
- Full React suite passed exact head: PWA, mobile baseline, service-worker lifecycle, smoke 83 groups, parity 16 groups and stockroom 515/515 IDs + memberships.
- Next exact action: build a measurement-only mobile interaction/long-task baseline for each subject catalogue and first Scientific Analysis view. Do not set performance budgets until those measurements are available.
- Fixed phase state remains: Phase 1.1 IN PROGRESS; Phase 2 BLOCKED; Phase 3 PARTIAL; bounded Phase 4 navigation DONE; Phase 4.1 IN PROGRESS; Phases 5–6 NOT STARTED.

- Repository: [snchat78-svg/LabVerse](https://github.com/snchat78-svg/LabVerse)
- Working branch: `main`
- Latest verified implementation/test head: `3c3429a0f4756cf6080fa561c3dbd17d34644007`
- Latest React app check for this engineering slice: [Actions #495 — SUCCESS](https://github.com/snchat78-svg/LabVerse/actions/runs/49538452413)
- Latest source-data integrity check for this engineering slice: [Actions #283 — SUCCESS](https://github.com/snchat78-svg/LabVerse/actions/runs/49538453106)
- Detailed report: [Phase 3 synthetic mobile startup/offline-resume baseline](PHASE_3_MOBILE_STARTUP_BASELINE_2026_12_15.md)

## Latest completed engineering work

The Observation Notebook is loaded only when Scientific Analysis opens. The dashboard no longer requests it on initial load. The separate Notebook chunk is 4,599 gzip bytes. Initial JavaScript entry is 90,951 gzip bytes compared with a 94,583-byte baseline, a reduction of 3,632 bytes (~3.8%). Worst-case one-subject/one-task path, including Notebook, is 117,560 / 122,880 bytes.

The exact latest main head passed all React app checks: TypeScript, generated subject-data integrity, production build, bundle budget, PWA acceptance, 83 browser smoke groups, 16 UI parity groups, and 515/515 stockroom IDs plus 515/515 cabinet memberships. The offline-navigation regression also proves that a fresh uncached query URL resolves to the cached app shell while offline.

## Fixed phase status

- Phase 1.1 — **IN PROGRESS**
- Phase 2 — **BLOCKED**
- Phase 3 — **PARTIAL**
- Bounded Phase 4 navigation — **DONE**
- Phase 4.1 — **IN PROGRESS**
- Phase 5 — **NOT STARTED**
- Phase 6 — **NOT STARTED**

## Next exact task

Continue the permitted Phase 3 engineering track with mobile interaction responsiveness measurements: record tap-to-view-ready timing and main-thread long tasks for Physics, Chemistry, Biology catalogue entry and the first Scientific Analysis view under the same synthetic mobile profile. Do not set arbitrary budgets before observing results.

Do not repeat the completed PWA shell, service-worker lifecycle or mobile startup/offline-resume baseline. Do not enter blocked Phase 2 or start Phase 5/6 without their prerequisite gates.

## External evidence gates remain open

1. **Phase 1.1 / ZN-01:** recover the exact complete `BIO-KIT-WITH-MICROSCOPE` original through a materially new authorized route; record full byte count and SHA-256; then inspect SPEC-047 PDF p.54 / printed p.59 and SPEC-125 PDF p.140 / printed p.145. Do not repeat ZN-01 route 12, request another upload, or substitute another manual/mirror/kit variant.
2. **Phase 4.1:** qualified Physics/Biology decisions remain pending for `ALIGNMENT`, `LIQUID_TRANSFER`, `DATA_RECORDING` and `SAMPLE_CONTAINER`. Keep the existing UI alternatives/disclosures.

No source/method/inventory/safety/rights/physical-stock/procurement/scientific approval field changed in the latest engineering slice. No APK, cloud sync, real 3D environment or validated experiment runtime is claimed.
