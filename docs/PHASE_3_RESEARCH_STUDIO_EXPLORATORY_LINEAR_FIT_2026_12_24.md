# Phase 3 — Research Studio exploratory linear-fit analysis

**Date:** 24 December 2026  
**Implementation scope:** Research Studio paired-dataset analysis only  
**Decision:** Delivered as a descriptive exploratory statistic; **not** a validated scientific model, scientific-law verification or real-experiment approval.

## What changed

- Added `fitExploratoryLinearTrend()` to `app/src/researchDataQuality.js` with TypeScript declarations.
- The calculation uses ordinary least squares on complete, finite learner-entered X–Y pairs. It reports the slope, intercept, Pearson correlation coefficient (r), coefficient of determination (R²), root mean square error (RMSE), per-row fitted values and residuals.
- `ResearchDatasetQualityPanel.tsx` now displays an observed-pairs scatter plot, a least-squares line restricted to the observed X interval, a compact metric summary and an expandable residual table (first 50 rows).
- Incomplete/non-finite rows are identified and excluded only from the calculation; original entries are not changed or deleted. Duplicate X–Y pairs and IQR-flagged observations remain in the fit and stay visible in the separate quality review.
- At least three complete pairs and usable X variation are required. Constant-Y data leaves Pearson r and R² undefined. Numeric-limit cases return no fit rather than emitting an invalid result.
- Added unit and end-to-end browser tests for a perfect line, a noisy line, expected coefficients/R²/RMSE, duplicate retention, excluded-row reporting, insufficient data, no X variation, constant Y, residual visibility and non-mutation of raw observations.

## Scientific and data boundary

This is a **mathematical exploratory fit**, not an assertion that the observed relationship is causal, universal or governed by a verified scientific law. The feature does not:
- verify a scientific law or validate an experimental method;
- generate predictions beyond the observed X interval or recommend extrapolation;
- calculate confidence intervals, p-values or statistical significance;
- auto-remove duplicates/outliers, correct readings or reject a result;
- populate source-backed expected ranges or grant a domain/safety/rights approval.

The source-backed expected-range registry remains empty until source content, exact variable definition/unit, permitted use, method provenance, qualified domain review and hazard review are all documented. Existing Research Studio safety/protocol fields remain workflow notes, not certifications. The research draft remains local-first and uses its existing schema-v4 storage/export/import contract; no backend, account sync, paid API or cloud upload was introduced.

## Performance and exact-head verification

React app Actions [run #51519260546 — run #739](https://github.com/snchat78-svg/LabVerse/actions/runs/51519260546) completed **SUCCESS** on exact code/test SHA `1dc91a2f213ea799b65a17ac98bcd5bfcbb8e682`.

- TypeScript, generated subject data and research-data-quality tests: PASS.
- Production build and bundle budget: PASS.
- PWA install/offline shell, deployment contract, synthetic mobile startup/interaction profiles, React Profiler attribution and service-worker lifecycle: PASS.
- React browser smoke: PASS, including the new exploratory-fit graph/residual workflow and the no-law/no-causality disclosure.
- Static ↔ React parity: **16 groups PASS**.
- Item-level stockroom coverage: **515/515 unique IDs** and **515/515 cabinet memberships**.
- No failed job steps.

Measured production bundles at that exact build:
- Lazy Research Studio panel: **6,793 bytes gzip**, within its dedicated **8 KiB** cap.
- Research Studio route: **115,052 / 122,880 bytes gzip**.
- Worst one-subject/one-task route: **122,810 / 122,880 bytes gzip**.
- CSS: **11,221 / 11,264 bytes gzip**.

The Research Studio lazy-chunk cap was separated from the generic 4 KiB shared-chunk cap and set to 8 KiB for this isolated analysis workspace. The general task-path cap and CSS cap were not raised. Their remaining margins are narrow; avoid adding large modules or global CSS to the common learning path without a measured budget review.

## What this does not complete

Phase 3 remains **PARTIAL**. This does not implement an instrument-connected laboratory, physical or calibrated sensors, a 3D apparatus simulation, or a validated domain-specific model. Existing Physics worksheets remain student-input calculators/observation tools; Chemistry and Biology task models remain subject to their source/method/evidence gates. No real research finding or experimental result is claimed.

## Next exact work

1. Overall repository priority remains `RBSE-XII-BIO-BN-01`: recover and authenticate the registered Biology-with-microscope original through a materially new authorized official NCERT/GeM route; preserve both historic source fingerprints separately; inspect SPEC-007 (PDF p.16) and SPEC-009 (PDF p.18) only after full bytes/version are authenticated.
2. In Phase 3, build from this descriptive layer toward repeatability and measurement-uncertainty review only where instrument precision and data provenance are explicitly captured. Do not insert assumed least-count rules or generic physical acceptance ranges.
3. Add task-specific scientific models only after an authenticated method, operational variable definitions, units, source-backed parameters, uncertainty handling, rights, hazard review and qualified domain approval are in place.

Phase statuses remain unchanged: Phase 1.1 IN PROGRESS; Phase 2 BLOCKED; Phase 3 PARTIAL; Phase 4 DONE; Phase 4.1 IN PROGRESS; Phases 5–6 NOT STARTED.
