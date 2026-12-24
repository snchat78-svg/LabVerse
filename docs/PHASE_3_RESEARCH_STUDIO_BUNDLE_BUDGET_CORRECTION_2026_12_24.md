# Phase 3 Research Studio bundle-budget correction — 2026-12-24

## Purpose

Close the bundle-budget regression discovered after adding explicit instrument declarations and repeated-reading summaries. Preserve existing hard limits and avoid transferring unnecessary bytes into the ordinary practical-learning route.

## Failure evidence

React app Actions run #773, exact prior head `f669593adaa702a48f6bc5dd7e26cf81b5934502`, failed the bundle-budget step after TypeScript, generated subject data, Research Studio paired-dataset unit tests, expected-range source audits and production build passed.

Measured failure:
- Research Studio lazy panel: 8,350 gzip bytes against the 8,192-byte cap.
- Worst-case initial + subject + task + notebook + shared path: 122,992 gzip bytes against the 122,880-byte cap.

## Changes pushed to main

1. `app/src/ResearchDatasetQualityPanel.tsx` now lazy-loads declared-precision/repeatability display separately.
2. New `app/src/ResearchMeasurementSummaryPanel.tsx` retains explicit instrument-value display, recorded/not-verified status, same-X count/mean/sample SD/range and explanatory caveats.
3. `app/tests/bundle-budget.mjs` includes the new summary chunk in the Research Studio lazy budget family.
4. `app/src/ObservationNotebook.tsx` removes repeated prose only. Local-only storage, raw record preservation, import/export protections and no-method-validation/no-calibration/no-approval boundaries remain.

Commits:
- `3aaf63c71d47674ff1e78386cbd123799a2eab49`
- `c3e3f0971c8ee3b74eafe8ba0c1e7a483c4ac5d6`
- `ec86729850c3c4555506145e27bf97bf7d199581`
- `de184e9faf9edd7ff4f2df1a50ae122187ba1b97`

No cap was increased.

## Verification status

Exact-head run #777 (`51540294769`) for `de184e9faf9edd7ff4f2df1a50ae122187ba1b97` was IN_PROGRESS at the time of this report. Steps 1–9 passed, including TypeScript, canonical subject data, Research Studio tests and source-range audits. Chromium installation was in progress. Production build, bundle budget, browser smoke, PWA, parity and stockroom checks are not yet confirmed. Do not change this status to PASS without checking exact-head run.

Run URL: https://github.com/snchat78-svg/LabVerse/actions/runs/51540294769

## Roadmap handoff

1. Check run #777 and fix any remaining exact-head failures without loosening budgets or safeguards.
2. After success, return to `RBSE-XII-BIO-BN-01 — Percentage pollen-germination` and continue official-source authentication only through a materially different authorized NCERT/GeM route returning the complete registered specification PDF.
3. NCERT DEK currently lists the Grade 11–12 Biology Kit with Microscope, but the direct attachment URL remains inaccessible in this pass: `https://ncert.nic.in/division/dek/pdf/SSBK_with_Microscope.pdf`. No file bytes/hash/page count recovered. Do not substitute the Biology kit manual.
4. Preserve the two historical 59,620,970-byte/199-page fingerprints separately. Do not repeat the refused GeM runner route, use tender mirrors or request a new upload.
5. Only after complete authenticated bytes: record exact size/SHA-256/page count/edition; reconcile cover and index; inspect SPEC-007 PDF p.16 and SPEC-009 PDF p.18. Keep 10 mg vs 10 g boric-acid discrepancy and live practical blocked pending authoritative correction and qualified Botany review.

Phase states: Phase 1.1 IN PROGRESS; Phase 2 BLOCKED; Phase 3 PARTIAL; Phase 4 DONE; Phase 4.1 IN PROGRESS; Phases 5–6 NOT STARTED.