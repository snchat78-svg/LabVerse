# LabVerse — active handoff (2026-12-15)

## Latest checkpoint — Phase 3 mobile startup/offline-resume baseline

- Current work: add measurement-only instrumentation for three synthetic mobile cold starts and one cached-app-shell offline reopen/navigation.
- Report and exact measurement definition: [docs/PHASE_3_MOBILE_STARTUP_BASELINE_2026_12_15.md](PHASE_3_MOBILE_STARTUP_BASELINE_2026_12_15.md).
- Current status at this commit: implementation committed; exact-head CI result and measurements **PENDING**. Do not report performance as passed until the run head and measurement step are checked.
- Next exact action: inspect the new mobile-baseline step on the exact main-head Actions run, record its samples and offline-resume values, then select evidence-based optimization only.
- Fixed phase state remains: Phase 1.1 IN PROGRESS; Phase 2 BLOCKED; Phase 3 PARTIAL; bounded Phase 4 navigation DONE; Phase 4.1 IN PROGRESS; Phases 5–6 NOT STARTED.


- Repository: [snchat78-svg/LabVerse](https://github.com/snchat78-svg/LabVerse)
- Working branch: `main`
- Latest verified main head: `946fa8311a272fc70d00d3d85dff9894cc9cdd84`
- Latest React app check: [Actions #480 — SUCCESS](https://github.com/snchat78-svg/LabVerse/actions/runs/49463519628)
- Latest source-data integrity check: [Actions #279 — SUCCESS](https://github.com/snchat78-svg/LabVerse/actions/runs/49463519660)
- Detailed report: [Phase 3 startup performance and offline fallback](PHASE_3_STARTUP_PERFORMANCE_2026_12_15.md)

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

Continue the permitted Phase 3 fallback: test service-worker update lifecycle with an already-open tab, precache failure behavior, and old hashed lazy-chunk requests after deployment. Add focused regression tests before changing activation or cache cleanup policy.

Do not repeat the PWA shell or Notebook code-splitting work already verified. Do not enter blocked Phase 2 or start Phase 5/6 without prerequisite gates.

## External evidence gates remain open

1. **Phase 1.1 / ZN-01:** recover the exact complete `BIO-KIT-WITH-MICROSCOPE` original through a materially new authorized route; record full byte count and SHA-256; then inspect SPEC-047 PDF p.54 / printed p.59 and SPEC-125 PDF p.140 / printed p.145. Do not repeat ZN-01 route 12, request another upload, or substitute another manual/mirror/kit variant.
2. **Phase 4.1:** qualified Physics/Biology decisions remain pending for `ALIGNMENT`, `LIQUID_TRANSFER`, `DATA_RECORDING` and `SAMPLE_CONTAINER`. Keep the existing UI alternatives/disclosures.

No source/method/inventory/safety/rights/physical-stock/procurement/scientific approval field changed in the latest engineering slice. No APK, cloud sync, real 3D environment or validated experiment runtime is claimed.
