# Phase 3 — Startup performance and offline fallback verification (2026-12-15)

## Delivered

**Observation Notebook startup code-splitting**
- `app/src/App.tsx` now declares `ObservationNotebook` as a React lazy import and renders it inside `Suspense` only in Scientific Analysis. The dashboard no longer downloads the Notebook chunk on initial load.
- `app/tests/pwa-offline.mjs` proves the Notebook chunk is absent from dashboard resources, is requested after entering Scientific Analysis, and that a fresh uncached offline navigation URL falls back to cached `index.html`.
- `app/tests/bundle-budget.mjs` requires one dedicated Notebook chunk, enforces a 12 KiB gzip ceiling, and accounts for it in the worst-case one-subject/one-task budget.
- The existing build-time precache generator still discovers and precaches all actual same-origin output chunks, so lazy Notebook capability remains available offline after a successful online installation.

## Exact-head CI

- Main implementation commit: [33fd837](https://github.com/snchat78-svg/LabVerse/commit/33fd83788b1753369721e9cb71f9138a263fe119).
- Additional uncached-navigation regression: [0e8c6a0](https://github.com/snchat78-svg/LabVerse/commit/0e8c6a0e36688542a388827f195c6c036e0a5cd5).
- Latest main verification head: [946fa83](https://github.com/snchat78-svg/LabVerse/commit/946fa8311a272fc70d00d3d85dff9894cc9cdd84).
- React app Actions [run #480](https://github.com/snchat78-svg/LabVerse/actions/runs/49463519628): **SUCCESS**, exact `head_sha=946fa8311a272fc70d00d3d85dff9894cc9cdd84`; all job steps successful.
- Scientific source-data integrity Actions [run #279](https://github.com/snchat78-svg/LabVerse/actions/runs/49463519660): **SUCCESS**, exact same head.

## Measured result

| Measure | Verified value |
|---|---:|
| Initial JavaScript entry gzip | 90,951 bytes |
| Previous verified baseline entry gzip | 94,583 bytes |
| Initial entry reduction | 3,632 bytes (~3.8%) |
| Separate Observation Notebook chunk | 4,599 bytes gzip |
| Largest subject chunk | 14,207 bytes gzip |
| Largest task/calculator chunk | 7,642 bytes gzip |
| Worst-case one-subject/one-task path including Notebook | 117,560 / 122,880 bytes gzip |

Exact-head browser acceptance: React smoke **83 groups passed**; static↔React parity **16 groups passed**; item-level stockroom **515/515 unique inventory IDs and 515/515 cabinet memberships passed**. The PWA test passed manifest, versioned precache, offline reload, all three subject catalogues, analysis-only Notebook loading, and uncached-navigation fallback.

## Scope boundaries

No curriculum source, source binary, task mapping, apparatus identity, method, scientific result, physical stock, procurement, rights, hazard, safety approval or subject taxonomy was changed. This is a Phase 3 startup/offline engineering slice only. It does not add an Android APK, cloud backup/sync, real 3D workbench, physical sensing, an executable experiment or a validated scientific runtime.

## Next work

Continue only the permitted Phase 3 fallback:
1. Inspect service-worker update lifecycle with a new deployment while a learner tab is already open.
2. Test precache failure/partial network behavior and old hashed lazy-chunk requests after an update.
3. Add regression tests before changing cache activation or cleanup policy.

Keep the Phase 1.1 ZN-01 gate unchanged: obtain the complete exact authorized `BIO-KIT-WITH-MICROSCOPE` original through a materially new authorized route; record full byte count and SHA-256; then inspect SPEC-047 PDF p.54 / printed p.59 and SPEC-125 PDF p.140 / printed p.145. Do not repeat route 12, request another upload, or substitute a related manual/mirror.

Keep the four Phase 4.1 category decisions pending qualified Physics/Biology review: `ALIGNMENT`, `LIQUID_TRANSFER`, `DATA_RECORDING`, `SAMPLE_CONTAINER`. Do not change taxonomy without reviewer evidence.

Fixed phase state remains: Phase 1.1 **IN PROGRESS**; Phase 2 **BLOCKED**; Phase 3 **PARTIAL**; bounded Phase 4 navigation **DONE**; Phase 4.1 **IN PROGRESS**; Phases 5–6 **NOT STARTED**.
