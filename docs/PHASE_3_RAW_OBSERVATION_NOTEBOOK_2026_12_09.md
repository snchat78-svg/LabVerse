# Phase 3 — Subject-linked raw observation notebook (2026-12-09)

## Scope

Implemented the first reproducible raw-data capture workflow inside the React Scientific Analysis workspace. This is a new student-facing workflow, not a repeat of the 2026-12-08 stockroom category/source audit.

## Student workflow

- Select or retain a Class XI/XII practical from the current subject catalogue.
- Add a manually observed reading or qualitative observation with a label and value.
- Record an optional unit, trial number, and notes/conditions.
- Each entry receives a timestamp and stable record ID.
- Store entries locally, isolated by Physics, Chemistry and Biology.
- Restore entries after reload; delete individual records.
- Export JSON for structured backup and CSV for spreadsheet review.
- Import a subject-matched JSON backup with strict schema, field-size, record-count and ID checks. Invalid imports do not replace the current notebook.

## Data contract and limits

- Storage key: `labverse.observation-notebook.v1.<subject>`.
- Envelope schema: version 1; records are capped at 1,000.
- JSON import is capped at 2 MiB.
- Label, value, unit and notes have bounded lengths; trial is an optional whole number from 1 to 1,000.
- CSV cells are quoted and formula-like user text is guarded on export.
- The notebook stores user-entered raw observations; it does not derive readings or numerical conclusions.

## Files changed

- `app/src/ObservationNotebook.tsx` — component, validation, persistence, import/export.
- `app/src/App.tsx` — wired the notebook to the selected subject and current practical in Scientific Analysis.
- `app/src/styles.css` — responsive layout for desktop and phone widths.
- `app/tests/smoke.mjs` — browser checks for capture, practical provenance, restore, JSON/CSV export, delete/import validation and mobile overflow.

## Scientific-integrity boundary

The existing **NOT_MODELLED** panel remains in place. The notebook is not an experiment simulator, solver, safety approval or validation service. It does not create a measured value, infer a result, or convert catalogue candidates into approved equipment or methods. Notes remain in this browser/device and are not cloud-synced.

## Verification

- Exact implementation head: `cb4d86edd6747d84e46bd5c47f6d2301d41e0cfc`.
- GitHub Actions run [#160](https://github.com/snchat78-svg/LabVerse/actions/runs/48228596350) was triggered for that exact head.
- TypeScript typecheck and generated subject-data parity have passed in this run. Production build, bundle budget, browser smoke, static↔React parity and complete stockroom coverage are still running at the time of this note. Do not call this implementation fully verified until the exact-head run succeeds.

## Phase state

- Phase 3 student workflow: observation notebook implemented; exact-head CI verification pending.
- Phase 1.1: remains in progress; the exact Biology-with-microscope specification source/authentication gate is unchanged.
- Phase 2: remains blocked until method/source provenance, rights, hazard and expert gates are satisfied.
- Phase 4.1: remains in progress; four category recommendations still require qualified subject-expert decisions.
- Phase 5 real 3D assets and Phase 6 deterministic scientific runtime: not started.

## Next distinct work after verification

Add a reproducible analysis path that consumes recorded raw observations only after a specified experiment defines units, formula/model version, input bounds and uncertainty handling. Keep unsupported measurements and results explicitly unmodelled; do not infer a general-purpose solver from the notebook schema.
