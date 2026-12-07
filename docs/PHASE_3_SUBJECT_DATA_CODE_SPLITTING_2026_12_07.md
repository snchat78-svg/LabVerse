# Phase 3 — Subject catalogue code splitting and production bundle guard (2026-12-07)

## Goal and implementation

Reduce the JavaScript that must download before the learner can see the LabVerse dashboard, without duplicating or changing the canonical catalogue.

- Added `app/scripts/generate-subject-data.mjs`. It reads the single maintained `dashboard/data/inventory.json` and generates an ignored lightweight summary plus separate Physics, Chemistry and Biology JSON modules.
- The React app imports only summary counts, traceability metadata and a compact recent-task index at startup. Full inventory, reagent and task rows are loaded using subject-specific dynamic imports after the learner opens that subject.
- The subject loading state is explicit and has a retry path. Stale async responses are discarded; saved candidate workbench entries are restored only after the matching subject catalogue has loaded, preventing one subject's previous state from being written under another subject.
- `dev`, `typecheck` and `build` regenerate the derived data before use. Generated subject data is ignored by Git; no second maintained inventory copy was created.
- Added `app/tests/subject-data.mjs` and `npm run test:subject-data`; CI regenerates the derived files and deep-compares all Physics/Chemistry/Biology inventory, reagent and task payloads plus summary task rows/counts against the canonical inventory. Added `app/tests/bundle-budget.mjs` and a CI step with limits: total JavaScript gzip <= 135 KiB, largest JavaScript chunk gzip <= 96 KiB, and total CSS gzip <= 10 KiB.
- Extended browser smoke coverage to prove no subject chunk is required for the dashboard and opening Physics fetches a new JS chunk.

## Measured result

- Before splitting, the dashboard's initial JavaScript entry was **117.65 kB gzip**.
- After splitting, the initial entry is **89.72 kB gzip**, about **23.7% lower**.
- Deferred subject chunks (Vite-reported gzip): Physics **8.37 kB**, Chemistry **8.66 kB**, Biology **14.52 kB**.
- Exact-head production measurement: four JavaScript chunks, **119,664 total gzip bytes** if all are downloaded, largest chunk **88,683 gzip bytes**, CSS **5,910 gzip bytes**. All bundle budgets passed.

## Exact-head verification

[GitHub Actions #153](https://github.com/snchat78-svg/LabVerse/actions/runs/47793321473) — **SUCCESS**, exact `head_sha=b60f3c49da1863e3641fb9feb314fe060be9eafb`.

- Clean pinned `npm ci`: PASS.
- Strict TypeScript typecheck: PASS.
- Vite production build: PASS.
- Generated subject-data integrity: **PASS** — all **171 task IDs** and **515 inventory/reagent records** match the canonical inventory exactly.
- Production bundle budgets: PASS.
- React browser smoke: **44/44 groups PASS**, including lazy subject loading, saved-workbench restore and mobile/keyboard flows.
- Static dashboard ↔ React parity: **16/16 groups PASS**.
- Item-level stockroom coverage: **515/515 unique All-stock IDs and 515/515 cabinet memberships PASS**.

## Boundaries and phase status

- Phase 3 remains **PARTIAL**; code splitting and a bundle budget are bounded foundation improvements, not full release acceptance.
- The inventory remains source data only. No method, quantity, item/task ID, source classification, rights, hazard, physical-use permission, 3D asset, scientific model or result was added or approved.
- This is not PWA installation or Android packaging. Phase 22 remains **NOT STARTED**.
- Phase 1.1 remains **IN PROGRESS** on the exact Biology Kit with Microscope source-recovery gate. Phase 2 scientific models remain **BLOCKED**. Phase 4 bounded dashboard/navigation is **DONE**; Phase 4.1 has four qualified cabinet decisions pending. Real 3D Phase 5 and runtime Phase 6 remain **NOT STARTED**.

## Next exact primary action

Continue Phase 1.1 ZN-01 only when an existing authorized route provides the complete registered `BIO-KIT-WITH-MICROSCOPE` original. Verify full byte count and SHA-256, inspect SPEC-047 PDF p.54 and SPEC-125 PDF p.140, then adjudicate only the same five candidate IDs. Do not repeat identical failed retrieval routes or substitute a related manual/mirror.
