# Phase 3 — EXP-11 Boyle's law worksheet verification

**Date:** 2026-12-10  
**Branch:** `main`  
**Task:** `RBSE-XI-PHY-EXP-11` — Boyle's law for air at constant temperature; P–V and P–1/V graphs.

## Implementation

The calculator follows the comparable NCERT 2025–26 Class XI Physics Laboratory Manual Experiment 11 (printed pp. 90–93): a controlled mercury U-tube connected to a Fortin barometer, with paired upper-meniscus readings X/Y. The calculation uses signed pressure difference `h = Y − X`, absolute trapped-air pressure `P = H + (Y − X)`, measured air length `l = P − X`, and corrected volume-proportional length `V* = l − r/3`. The rounded-end radius is measured as signed `r = P − Q` or derived from two perpendicular tube-diameter readings.

The worksheet now requires 6–8 distinct observations, checks pressures both above and below atmosphere, records room temperature and setup confirmations, computes the mean `P·V*` and variation, and draws the `P–V*` and `P–1/V*` plots with a linear fit. The observations and calculated results can be transferred to the local Physics Observation Notebook.

## Defects corrected

- Removed an unused helper that caused TypeScript `noUnusedLocals` failure.
- Removed absolute-value masking from the P–Q and P–X geometry. Reversed/invalid geometry is rejected.
- Increased the initial observation count and minimum to six, while retaining a maximum of eight.
- Added browser regression checks for invalid P/Q and X/P orientation, non-monotonic readings, both curved-end correction methods, and the full eight-observation notebook transfer.
- Compressed the transferred evidence without dropping the measured rows, keeping the eight-reading note within the notebook's 2,000-character field limit.

## Verification

- React app workflow [48519988637](https://github.com/snchat78-svg/LabVerse/actions/runs/48519988637) — **PASS**: TypeScript, generated subject data, production build, task-path bundle budget, React browser smoke (including eight readings and notebook save), static dashboard parity, and full 515-item stockroom coverage.
- React app workflow after canonical inventory update [48520256548](https://github.com/snchat78-svg/LabVerse/actions/runs/48520256548) — **PASS**.
- Scientific source-data integrity [48520256683](https://github.com/snchat78-svg/LabVerse/actions/runs/48520256683) — **PASS**.
- Dashboard checks [48520256476](https://github.com/snchat78-svg/LabVerse/actions/runs/48520256476) and [48520261961](https://github.com/snchat78-svg/LabVerse/actions/runs/48520261961) — **PASS**.
- Dashboard browser smoke [48520256480](https://github.com/snchat78-svg/LabVerse/actions/runs/48520256480) — **PASS**.

Canonical dashboard inventory and the RBSE Class XI Physics experiment traceability row now record `CI_BROWSER_TESTED`.

## Scope limits — not a phase exit

This is a student-entered calculation worksheet, not a live pressure/temperature sensor system, a physical mercury simulator, or a validated real-apparatus model. The NCERT method is comparable evidence only; RBSE method equivalence and qualified Physics subject-expert review are still pending. The mapped kit candidates remain alternate/unapproved and were not promoted to verified stock. Actual apparatus stock, mercury apparatus inspection/maintenance and safety approval, and source-content reuse rights remain open. Mercury must remain in a teacher-inspected controlled apparatus; students must not fill, pour, or clean it.

Phase 3 remains **PARTIAL**. Phase 1.1 remains **IN PROGRESS** (separate Biology ZN-01 evidence lane); Phase 2 remains **BLOCKED**; Phase 4.1 remains **IN PROGRESS**; real 3D assets and scientific runtime remain **NOT STARTED**.

## Next exact Phase 3 app task

`RBSE-XI-PHY-EXP-12` — surface tension of water by capillary rise. First audit the RBSE task wording, comparable NCERT method, equipment gaps, microscopy/measurement requirements, cleaning materials, and qualified-teacher safety controls. Keep candidate items provisional until source and expert review; do not begin by assuming physical stock or safe chemical handling.
