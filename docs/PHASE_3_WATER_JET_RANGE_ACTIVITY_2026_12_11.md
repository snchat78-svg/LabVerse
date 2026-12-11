# Phase 3 — RBSE-XI-PHY-ACT-A05 water-jet range worksheet

Date: 2026-12-11  
Task: `RBSE-XI-PHY-ACT-A05` — Study water-jet range versus projection angle.

## Source audit and method boundary

The RBSE Class XI Physics 2026–27 syllabus copy, page 118, supplies the activity title but not an operating method, water-pressure/head value, nozzle dimensions, launch-height arrangement, or measured dataset. Those details remain unknown and are not invented here.

Comparable educational method evidence is the official NCERT Class XI Physics Laboratory Manual 2025–26, Activity 5:
https://ncert.nic.in/pdf/publication/sciencelaboratorymanuals/classXI/physics/kelm108.pdf

The comparable activity varies projection angle, records horizontal range from the nozzle-origin reference to the centre of the impact area, and emphasises steady water pressure, no leakage and suitable jet visibility. Its suggested 15°–75° angle series is offered as an editable worksheet template only; it is not represented as RBSE approval. The worksheet records the actual pipe/nozzle, water source, pressure-control observation, range instrument and its entered least count.

The PDF text extraction contains a possible inconsistency between the printed projectile-range relation and the parsed figure description for maximum range. The PDF page-image screenshot could not be retrieved in this session, so the figure label is not used as a result or coding assumption. No launch speed, pressure, range value, reservoir specification or theoretical fitted curve is inferred.

## Implemented learner workflow

- Student-input worksheet for ACT-A05, loaded only when the Class XI Physics activity is selected in Scientific Analysis.
- Starts with editable comparison angles 15°, 30°, 45°, 60° and 75°; measured ranges remain blank. Learners may enter 2–10 distinct increasing angles.
- Requires a named practical-record/teacher data source, actual pipe/nozzle description, actual water source, a note on pressure stability, range instrument and positive measured least count.
- Requires positive measured horizontal range for each angle and an explicit confirmation that the measurement ends at the centre of the impact area.
- Validates angle range, finite positive ranges, unique/increasing angles, required source/instrument/setup details and complete impact-centre confirmation.
- Draws a scatter graph of measured range against measured angle. It does not draw an interpolated curve, fit a regression or derive launch speed.
- Reports only the largest range among the entered observation points; this is not presented as the global continuous optimum.
- Saves a summary, raw angle/range pairs and apparatus/setup/source notes into three local Observation Notebook records.

## Scientific and evidence limits

This is learner-entered observation and graphing, not a live water simulation, pressure sensor, calibrated apparatus, source-authenticated procedure or RBSE method approval. The same-height and steady-pressure checks are recorded assumptions/observations, not independently verified by the app. The current candidate inventory IDs remain unpromoted; physical stock, nozzle/reservoir equivalence, rights, safety and qualified Physics/teacher review remain open.

## Verification

Tests and exact-head GitHub Actions status are pending at implementation checkpoint. Keep the inventory/traceability status at `CALCULATOR_IMPLEMENTED; STUDENT_INPUT_ONLY; DOMAIN_REVIEW_PENDING; TESTS_PENDING` until TypeScript, generated-data, build, bundle-budget, browser smoke, parity and stockroom coverage all pass at the exact implementation/test head.

## Next action

After ACT-A05 exact-head CI and roadmap synchronisation, proceed to the next sequential task in the Physics activity register. Do not infer pressure, nozzle dimensions, equipment stock, launch speed or method approval.
