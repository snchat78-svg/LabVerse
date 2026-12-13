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

- Tested implementation head: `1fddc5e00f4d312921d995df8e7b33b625114ea5`.
- GitHub Actions [#161](https://github.com/snchat78-svg/LabVerse/actions/runs/48228837503): **SUCCESS** on that exact app/test head.
- TypeScript typecheck, generated subject-data parity, production build, bundle budget, React browser smoke, static↔React parity and full item-level stockroom coverage all passed.
- The browser smoke explicitly passed all three notebook-specific groups: add timestamped subject/practical-linked raw observations; JSON/CSV export with practical provenance; delete/import validation, mobile layout and preserved NOT_MODELLED boundary.
- Static↔React parity: **16/16 groups PASS**. Stockroom coverage: **515 unique item IDs and 515 cabinet memberships PASS**.
- Subsequent commits only update this report and roadmap/backlog documentation; app source and tests are unchanged from the exact head verified by run #161.

## Phase state

- Phase 3 student workflow: observation notebook implemented and exact-head CI verified (run #161 SUCCESS).
- Phase 1.1: remains in progress; the exact Biology-with-microscope specification source/authentication gate is unchanged.
- Phase 2: remains blocked until method/source provenance, rights, hazard and expert gates are satisfied.
- Phase 4.1: remains in progress; four category recommendations still require qualified subject-expert decisions.
- Phase 5 real 3D assets and Phase 6 deterministic scientific runtime: not started.

## Next distinct work after verification

Add a reproducible analysis path that consumes recorded raw observations only after a specified experiment defines units, formula/model version, input bounds and uncertainty handling. Keep unsupported measurements and results explicitly unmodelled; do not infer a general-purpose solver from the notebook schema.
