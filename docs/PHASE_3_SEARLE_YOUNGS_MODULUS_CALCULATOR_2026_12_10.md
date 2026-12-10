# Phase 3 — RBSE-XI-PHY-EXP-09 Searle's Young's-modulus worksheet (2026-12-10)

## Delivered on main

The existing task-scoped React worksheet for **Young's modulus of a wire using Searle's apparatus** is now verified by the current app CI. It remains a student-entered worksheet; it is not a physical or sensor-driven apparatus simulation.

- Collects the experimental-wire material/grade and measured length, local gravitational acceleration, teacher-approved maximum load, screw-gauge and extension-micrometer pitch/divisions/zero error.
- Requires ten corrected diameter readings: five wire positions, each measured in two perpendicular directions.
- Requires eight increasing load observations, each with loading and unloading comparator readings. Each applied mass must stay within the teacher-approved maximum.
- Applies instrument least-count and signed zero-error corrections, averages the loading/unloading readings, and fits mean comparator reading against applied force.
- Calculates wire area from the mean measured diameter and calculates (Y=L/(A,|d\ell/dF|)), with slope converted from mm/N to m/N. It also reports the fitted intercept and (R^2).
- Five setup/safety confirmations gate transfer of the result and source/method caveats into the Observation Notebook.
- EXP-09 remains lazy-loaded only when the matching task is selected.

## Evidence and boundaries

- RBSE syllabus page 117 establishes the practical title only; it does not supply the full apparatus specification or approve the NCERT procedure as an RBSE-equivalent method.
- The comparable source recorded in the project evidence is NCERT Class XI Physics Laboratory Manual 2025–26, Experiment 9, printed pages 77–82. Its method description includes paired reference/experimental wires, Searle frames, a spirit-level crossbar, a micrometer comparator, diameter readings, loading/unloading observations and calculation/graph of (Y).
- The separate NCERT 13164 kit index does not list a dedicated complete Searle apparatus/comparator assembly. This is a kit-index gap; actual later procurement or school stock is unknown. Existing catalogue candidates remain **not promoted** and are not substitutes for the dedicated assembly.
- Actual wire length/diameter, material grade, comparator calibration and least count, load set, teacher-approved safe load, elastic-limit behaviour, RBSE equivalence, rights and qualified Physics review remain separate open gates.
- No live sensing, 3D apparatus model, automatic physical response, uncertainty propagation or safety certification is claimed. NCERT manual reuse rights remain to be reviewed; the worksheet paraphrases the method rather than reproducing manual pages.

## CI evidence

- React app workflow run [48474435004](https://github.com/snchat78-svg/LabVerse/actions/runs/48474435004) passed on commit `0b9ea39210a91ae6cca0a60bcba1940bf60ed1d2`: TypeScript, generated subject-data verification, production build, bundle budget, React browser smoke, static-dashboard parity and complete item-level stockroom coverage.
- Scientific source-data workflow run [48474447219](https://github.com/snchat78-svg/LabVerse/actions/runs/48474447219) passed on commit `eec42aa852ae852203f01666bcd5c47694e86f2e), including the corrected EXP-09 method-evidence validator.
- The bundle budget now reflects lazy-loaded student navigation paths instead of counting every unvisited task chunk as part of the initial screen. Measured gzip: initial entry 92,792 bytes; largest subject chunk 14,207 bytes; largest calculator chunk 6,251 bytes; largest shared chunk 161 bytes; worst-case one-subject/one-task path 113,411 / 122,880 bytes; CSS 10,577 / 11,264 bytes. Aggregate gzip for all JS chunks (168,163 bytes) is reported as informational because it includes chunks not loaded on one task path.

## Phase status and next work

Phase 3 remains **PARTIAL**. EXP-09 is calculator-implemented, student-input-only and browser-CI-tested; qualified Physics/domain review and the physical/3D simulation gate remain open. Phase 1.1 remains IN PROGRESS; Phase 2 remains BLOCKED; Phase 4.1 remains IN PROGRESS; real 3D and scientific runtime remain NOT STARTED.

**Next exact Physics calculator task:** `RBSE-XI-PHY-EXP-10` — helical-spring force constant and effective mass using oscillation and the (T^2\)-versus-mass graph. Begin with the existing RBSE page-117 task row and NCERT comparable Experiment 9 method evidence (printed page 33); inspect the existing method/equipment-gap rows before implementation. Keep candidate items provisional; do not invent spring rate, safe extension/load, effective-mass convention, or apparatus specifications.
