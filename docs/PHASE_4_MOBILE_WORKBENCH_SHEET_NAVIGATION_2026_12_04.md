# Phase 4 — Mobile workbench sheet navigation regression fix (2026-12-04)

## Scope

This is a bounded Phase 4 / Phase 4.1 mobile usability maintenance unit. The product brief and `docs/UI_UX_SPEC.md` require the workbench to remain primary on phones while inventory and selected-item analysis are available as collapsible bottom sheets.

## Baseline inspected

The live React app already contained mutually exclusive inventory and analysis bottom sheets, CSS that anchors them to the lower viewport, and a 390×844 touch-emulated browser smoke path. Re-implementing that existing feature would have repeated completed work.

A navigation-state gap remained: `goHome`, `selectWorkspace` and `openSubject` did not clear the transient open-sheet state. A sheet opened on a phone could therefore remain selected after changing workspace/subject through wider-layout navigation and returning to a phone-sized viewport.

## Changes committed on main

1. `app/src/App.tsx`: clear the transient mobile sheet state when returning home, selecting a workspace, or opening a subject. Existing inventory, workbench, research draft and science-model behaviour is unchanged.
   - [Code commit 4652cb0](https://github.com/snchat78-svg/LabVerse/commit/4652cb083f084379ef283306744b3ad3e6af4899)
2. `app/tests/smoke.mjs`: extend the existing touch test to assert explicit closing hides each sheet's content, and verify navigation across a 1024px viewport followed by return to 390px does not resurrect a stale sheet.
   - [Regression-test commit 580eec3](https://github.com/snchat78-svg/LabVerse/commit/580eec37eb4dbc9d74550cf113f415f6256ab877)
3. `app/README.md`: remove the stale statement that collapsible mobile sheets were still unimplemented; state the actual implemented scope and physical-device limitation.
   - [README commit 24b7bcf](https://github.com/snchat78-svg/LabVerse/commit/24b7bcf78959b502ced4e020a2933eec098dc75a)

## Verification and limitations

- The source, regression test and README writes were committed on `main`.
- GitHub Actions completed successfully for both the code commit and regression-test commit: [React app checks run #126](https://github.com/snchat78-svg/LabVerse/actions/runs/47265859688) and [run #127](https://github.com/snchat78-svg/LabVerse/actions/runs/47265866302). Both runs passed TypeScript typecheck, production build, React browser smoke tests, static-dashboard parity tests and complete 515-item stockroom coverage. The job-step records show all steps successful. These are CI browser checks, not physical Android-device certification; no physical-device test is claimed.
- The test path is Chromium touch emulation at 390×844 and a responsive-width transition, not physical-device certification.
- The bottom-sheet feature and this navigation reset do not create a 3D scene, scientific solver, practical execution or measured result. The workbench remains a 2D catalogue-candidate placeholder; Scientific Analysis remains `NOT_MODELLED`.

## Phase gates remain unchanged

- Phase 1.1: **IN PROGRESS** — current exact pointer remains source recovery for `RBSE-XII-BIO-ZN-01`; the Biology-with-microscope specification bytes and visual checks for SPEC-047 PDF page 54 and SPEC-125 PDF page 140 are still outstanding.
- Phase 2: **BLOCKED** — source/method/rights/hazard and qualified subject-review prerequisites are not waived.
- Phase 4.1: **IN PROGRESS** — this mobile navigation subtask is done; four qualified subject-review conflicts and broader acceptance checks remain.
- Phase 5: real 3D assets **NOT STARTED**.
- Phase 6: deterministic scientific runtime **NOT STARTED**.

## Next work

Resume the unchanged Phase 1.1 pointer: recover the already-registered Biology-with-microscope PDF through an accessible existing route, compute and record its SHA-256, then visually inspect PDF pages 54 and 140 before any ZN-01 candidate adjudication. Do not ask for a duplicate upload and do not infer a biological specimen or result from index labels.
