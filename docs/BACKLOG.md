## 2026-12-09 — Phase 3: subject-linked raw observation notebook — implemented; exact-head CI verified

[Implementation and verification report](docs/PHASE_3_RAW_OBSERVATION_NOTEBOOK_2026_12_09.md) · Component: `app/src/ObservationNotebook.tsx` · Browser coverage: `app/tests/smoke.mjs`.

- Added a local-first observation notebook to the React Scientific Analysis workspace for Physics, Chemistry and Biology. Students can record manually observed raw qualitative data or measured values, units, trial number, notes/conditions and timestamp, linked to an existing Class XI/XII practical.
- Added per-subject browser persistence and reload restore, individual deletion, subject-matched versioned JSON import, JSON backup export and spreadsheet-ready CSV export. Import schema, field sizes, record counts and record IDs are validated; formula-like CSV text is guarded.
- The notebook is a raw-data recorder only. The existing NOT_MODELLED state remains. No solver, predicted result, executable method, safety approval, cloud sync or physical-stock claim is added.
- Exact app/test head `1fddc5e00f4d312921d995df8e7b33b625114ea5`: GitHub Actions [#161](https://github.com/snchat78-svg/LabVerse/actions/runs/48228837503) **SUCCESS**. Typecheck, generated subject-data parity, production build, bundle budget, React browser smoke, static↔React parity and complete item-level stockroom coverage all passed.
- Notebook-specific browser checks: capture + practical provenance + timestamp; JSON/CSV export; delete/import validation + mobile layout + preservation of NOT_MODELLED all passed. Static↔React parity **16/16 groups PASS**; stockroom coverage **515/515 IDs and 515/515 cabinet memberships PASS**.
- Phase 3 raw notebook slice: **DONE / CI VERIFIED**. This does not complete all of Phase 3 or start the scientific execution engine.
- Phase 1.1 remains IN PROGRESS; Phase 2 BLOCKED; Phase 4.1 IN PROGRESS with four qualified expert decisions pending; Phase 5/6 NOT STARTED.

---


# Backlog and Future Enhancements

## Required before first useful release

- [ ] Full RBSE Class 11/12 Physics practical coverage.
- [ ] Full RBSE Class 11/12 Chemistry practical coverage.
- [ ] Full RBSE Class 11/12 Biology practical coverage.
- [ ] Real 3D assets for required apparatus/material categories.
- [ ] One end-to-end scientifically verified practical per subject for pilot.
- [ ] Chemistry visual reaction outcomes from reviewed rules.
- [ ] Physics instrument readings and calculations.
- [ ] Biology microscope/specimen interactions.
- [ ] Guided/free/exam modes and observation notebook.
- [ ] Offline operation and low-end Android performance.

## Later

- [ ] Teacher/classroom mode.
- [ ] Optional cloud backup and multi-device sync.
- [ ] Exportable practical journal/PDF.
- [ ] More 3D assets and validated phenomena.
- [ ] Optional AI assistance for explaining already-computed results, strictly grounded in structured evidence and never authoritative over the domain engine.
- [ ] Additional boards as separately versioned curriculum packs.
