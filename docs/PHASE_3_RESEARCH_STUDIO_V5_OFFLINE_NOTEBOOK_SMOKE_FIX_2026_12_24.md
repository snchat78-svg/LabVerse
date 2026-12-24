# Phase 3 — Research Studio v5 offline and Notebook smoke-test alignment — 24 December 2026

## Verified sequence

- On exact code SHA `636eb2af44b55ed64970051dbb0f6dc172cfb17b`, app run #787 passed typecheck, Research Studio tests, production build and bundle-budget after separating the repeatability summary lazy chunk and trimming Notebook text. It later failed PWA offline acceptance because the test expected schema v4 while the app correctly wrote schema v5.
- Updated `app/tests/pwa-offline.mjs` on `a4d1e5ecad619ca34474103cc738465eaf1f0009` to expect schema v5 and assert all six X/Y instrument fields default to blank strings. Run #788 passed the PWA/offline and service-worker lifecycle steps, plus profiling and bundle checks.
- Run #788 then failed in `app/tests/smoke.mjs` because the Notebook boundary text had been shortened to “No method validation, instrument calibration, uncertainty estimate, prediction or practical approval”, while the test expected old longer wording. The concise copy preserves the same boundary.
- Updated the smoke assertion on SHA `83a498e20be0eb3a8aca5e9a3b08faa897b0932e` to check the existing concise boundary wording instead of restoring redundant text. Exact-head React app run #789 (`51574246514`) is IN_PROGRESS; steps 1–16 passed at last check. Browser smoke, parity and stockroom steps are still pending. Run URL: https://github.com/snchat78-svg/LabVerse/actions/runs/51574246514

## Limits retained

- No schema/data migration code changed for these test repairs; migration remains v1–v4 to v5 compatibility.
- Bundle limits remain unchanged. PWA schema v5 is accepted by the offline test, and the concise Notebook boundary preserves no-method-validation/no-calibration/no-approval meaning.
- Do not report React app CI successful until exact-head run #789 finishes.

## Next exact action

Check run #789 to conclusion. If it succeeds, retain the passing app code checkpoint. If it fails, repair only the exact failing assertion/behavior and rerun. In parallel, keep source-data validation separate; its own pending Boiling Tube + Cotton Roll fixes are documented in ACTIVE_HANDOFF/WORK_LOG.