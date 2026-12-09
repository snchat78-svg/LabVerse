## 2026-12-09 — Phase 3: subject-linked raw observation notebook — implemented; exact-head CI running

[Implementation report](docs/PHASE_3_RAW_OBSERVATION_NOTEBOOK_2026_12_09.md) · Component: `app/src/ObservationNotebook.tsx` · Browser coverage: `app/tests/smoke.mjs`.

- Added a local-first observation notebook to the React Scientific Analysis workspace for Physics, Chemistry and Biology.
- Students can manually record raw qualitative observations or measured values, units, trial number, notes/conditions and timestamp; entries can be linked to an existing Class XI/XII practical.
- Added per-subject browser persistence, reload restore, individual delete, subject-matched versioned JSON import, JSON backup export and spreadsheet-ready CSV export.
- Added strict validation and bounded record/import/field sizes. CSV export guards formula-like user text.
- The notebook is deliberately a raw-data recorder only. The existing NOT_MODELLED state remains; no solver, predicted result, executable method, real-world safety approval, cloud sync or physical-stock claim is added.
- Exact implementation head: `cb4d86edd6747d84e46bd5c47f6d2301d41e0cfc`. GitHub Actions [#160](https://github.com/snchat78-svg/LabVerse/actions/runs/48228596350): TypeScript typecheck and generated subject-data parity PASS; production build, bundle budget, browser smoke, static↔React parity and full stockroom coverage were still running when this note was committed.
- Do not mark the workflow fully verified until the exact-head Actions run concludes successfully. Any later documentation-only commit does not change the tested app source.
- Phase 1.1 remains IN PROGRESS; Phase 2 BLOCKED; Phase 4.1 IN PROGRESS with four expert decisions pending; Phase 5/6 NOT STARTED.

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
