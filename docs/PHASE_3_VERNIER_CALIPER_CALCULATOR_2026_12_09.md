# Class XI Physics — Vernier caliper calculation tool (2026-12-09)

## Scope

A bounded, educational calculation tool was added to the Physics Scientific Analysis workspace for the RBSE Class XI Vernier-caliper practical. This is not a 3D instrument simulation, calibration service, or experiment execution workflow.

## Source and task identity

- The repository's 2026–27 RBSE practical register identifies the Class XI Physics Vernier-caliper experiment: sphere/cylinder dimensions, regular-body dimensions/density, and a cylindrical vessel's internal diameter/depth/volume.
- The Class XI Physics source-page adjudication records the stable task identity `RBSE-XI-PHY-EXP-01` at RBSE source PDF page 117. Candidate apparatus IDs remain non-promoted and not expert-verified.
- The official NCERT Class XI Physics Laboratory Manual, Experiment 1 (2025–26), describes least count, the main-scale mark immediately to the left of the Vernier zero, coincident Vernier division, three sets of readings, mean corrected reading, and signed zero correction (printed pages 24–27).
- NCERT's worked example uses 1 mm as the smallest main-scale division and 10 Vernier divisions (LC 0.1 mm / 0.01 cm). This is an example configuration only; it is not treated as a universal school-instrument specification.
- The Physics metrology readiness record says actual Vernier-caliper range, resolution for the supplied unit, calibration traceability, zero-offset status and uncertainty budget are not established by the kit item schedule.

## Calculation contract

For a user-entered instrument configuration, the calculator explicitly assumes the **direct Vernier arrangement** described by the NCERT manual:

- n V.S.D. = (n − 1) M.S.D.
- Least count = smallest main-scale division / total Vernier divisions. Do not use this formula for a different Vernier scale relationship.
- Vernier contribution = coinciding Vernier division × least count.
- Observed reading = main-scale reading + Vernier contribution.
- Signed zero error = direction sign × zero-check coinciding division × least count.
- Corrected reading = observed reading − signed zero error.
- Unit switching between mm and cm converts the entered scale and readings, rather than silently reinterpreting the same number.
- The arithmetic mean is shown only after at least three complete, valid corrected readings.

The tool rejects invalid division counts, out-of-range coincidence indexes, main-scale readings that do not land on a marked main-scale division, incomplete rows, and negative corrected dimensions.

## Application changes

- `app/src/vernierCaliper.ts` — deterministic calculation, input validation, unit conversion and output formatting.
- `app/src/VernierCaliperCalculator.tsx` — Class XI data-entry table, least count, signed zero error, observed/corrected readings, mean and source/limitations disclosure.
- `app/src/App.tsx` — lazy-loaded calculator inside Physics Scientific Analysis, available when no practical is selected or the Vernier practical is selected; the calculator appears before the raw Observation Notebook so the corrected mean can be recorded next.
- `app/src/styles.css` — responsive calculator, inner horizontal table scrolling and mobile outer-page overflow containment.
- `app/tests/smoke.mjs` — browser checks for the 1 mm / 10-division example, three-reading mean, positive and negative zero error, mm↔cm conversion, invalid input rejection and phone layout.

## Boundaries

- The user must enter the divisions marked on their own instrument. The editable 1 mm / 10-division defaults are labelled as an NCERT example, not a measured device specification.
- No physical range, resolution tolerance, calibration, uncertainty budget, procurement status or expert approval is inferred.
- The calculator does not update or promote the catalogue's candidate item links, set the experiment's model to validated, create a physical setup, or claim a measured experimental result.
- Only short formula paraphrases and source URLs are used. No NCERT figures, tables or extended passages are copied; the manual's rights conditions are not treated as a reuse licence.

## Verification

- Exact app/test head: `5555c7f7343b2c576e6359ed5e81206674c71ccc`.
- GitHub Actions [#175](https://github.com/snchat78-svg/LabVerse/actions/runs/48258601068): **SUCCESS** for the exact head.
- TypeScript typecheck, canonical generated subject-data integrity, production build, bundle budget, React browser smoke (**52 groups**), static↔React parity (**16 groups**) and full item-level stockroom coverage all passed.
- Vernier-specific browser checks passed for the 1 mm / 10-division example, three-reading mean, positive and negative zero-error correction, mm↔cm conversion, invalid MSR/coincidence rejection and the 390px mobile viewport.
- Stockroom coverage: **515/515 unique item IDs and 515/515 cabinet memberships PASS**.
- The mobile table remains 760px wide inside its own horizontally scrollable 320px viewport; the outer 390px page no longer expands. The inner scroller and its outer page containment are covered by the browser smoke run.
- No candidate item or experiment task was promoted by this calculation tool.

## Phase state

- Vernier calculation-only student tool: **DONE / EXACT-HEAD CI VERIFIED** (Actions #175 SUCCESS).
- Phase 1.1 remains IN PROGRESS; the candidate apparatus is not expert-approved.
- Phase 2 remains BLOCKED for physical experiment execution pending source/method, rights, hazard and expert gates.
- Phase 4.1 remains IN PROGRESS; four category recommendations still need qualified subject-expert decisions.
- Real 3D assets and deterministic scientific runtime remain NOT STARTED.
