# Phase 3 — RBSE Class XI Physics ACT-A03 graph and error-bar worksheet

Date: 2026-12-11  
Task: `RBSE-XI-PHY-ACT-A03` — Plot data using a suitable scale and show error bars.

## Source and scope

The user-supplied RBSE Class XI 2026–27 syllabus copy, PDF page 118, lists the Activity A03 title. The source-page adjudication register confirms the task identity/page but marks apparatus relevance as not adjudicated and item promotion as not approved. The RBSE page does not provide a measured data table, uncertainty values, axis scale or detailed construction procedure.

Comparable educational method evidence is NCERT Class XI Physics Laboratory Manual 2025–26, Activity 3, printed pages 132–136:
https://ncert.nic.in/pdf/publication/sciencelaboratorymanuals/classXI/physics/kelm108.pdf

That activity describes graphing a supplied dataset, choosing axis scale to make measurement uncertainty visible, and drawing horizontal/vertical error bars corresponding to instrument precision. This is comparable method guidance only; it is not RBSE method approval. The application uses original code/UI and does not embed the manual's worked dataset or reproduce its illustrations.

## Implemented learner workflow

- Task-specific lazy-loaded worksheet in the Class XI Physics Scientific Analysis workspace.
- No pre-filled readings, least counts, axis limits, units or scales. Learner must enter a practical-record/teacher-supplied data source.
- Each axis requires quantity name, unit, measuring instrument and positive declared least count.
- Each of 2–20 paired readings requires central x/y values and explicit positive ±Δx / ±Δy intervals. The application does not infer uncertainty as half a least count.
- Each axis requires finite minimum/maximum, 2–10 complete major intervals, positive major-square step and 2–10 minor divisions per major square.
- Validation rejects missing/non-finite values, non-positive uncertainties, invalid axes and any uncertainty bar that extends outside its axis limits.
- Scale/precision warnings identify an uncertainty smaller than the smallest graph division or smaller than the declared instrument least count. A learner can refine the scale before saving.
- Original SVG plot displays central points, horizontal and vertical error bars, major/minor grid, tick labels, axis quantities and units.
- Three local Observation Notebook records retain the source boundary, instrument identities/least counts, each raw paired observation and uncertainty, graph bounds and scale configuration.
- The save action is gated by explicit checks of data provenance, precision sources, axis labels/units and scale choices.

## Deliberate scientific boundaries

- Only instrument-declared measurement intervals are shown. No statistical error, standard deviation, confidence interval, regression, slope, R-squared or automatic best-fit curve is calculated.
- The RBSE syllabus activity title is not evidence that NCERT's exact method is formally approved by RBSE.
- Synthetic values appear only in the automated browser regression fixture; they are labelled synthetic and are never seeded into the learner worksheet.
- Candidate kit IDs `NCERT-PHY-KIT-065/071/082/083` remain unchanged and unpromoted. The existence of catalogue rows does not prove school stock, graph-paper availability or metrology suitability.
- This is a student-entered plotting worksheet, not a physical paper graph, calibrated instrument, camera measurement or real-time sensor simulation. Qualified Physics/teacher review, procurement, stock confirmation and rights review remain outstanding.

## Verification status

- React app Actions [run #353](https://github.com/snchat78-svg/LabVerse/actions/runs/48756251714) succeeded at exact implementation/test head `c2ba81a130c3dfa06491b5db87d3986115c8ee38`.
- TypeScript typecheck, generated subject-data validation, production build and task/subject/entry bundle budgets passed. The ACT-A03 lazy worksheet chunk was 21,778 raw bytes / 6,503 gzip bytes; the worst-case one-subject/one-task path remained 115,348 / 122,880 gzip bytes.
- Browser smoke passed the ACT-A02 Notebook persistence regression and the ACT-A03 graph workflow: supplied-data provenance, x/y measurement intervals, scale warning, clipped-error rejection, graph preview and three-record Notebook transfer. Static-dashboard ↔ React parity passed all 16 groups. Full stockroom coverage passed all 515 cabinet-route memberships across three subjects.
- Canonical inventory and both Physics traceability records are now `CALCULATOR_IMPLEMENTED; STUDENT_INPUT_ONLY; DOMAIN_REVIEW_PENDING; CI_BROWSER_TESTED`. The follow-up React app/data workflow [run #357](https://github.com/snchat78-svg/LabVerse/actions/runs/48756653444) also succeeded at exact data head `25dbbda2cde952a7aa37795f382c667632704d01` after status synchronization; TypeScript, generated-data validation, production build, bundle budget, browser smoke, 16 parity groups and all 515 stockroom cabinet-route memberships passed.
- CI success does not close subject-expert/teacher approval, RBSE method equivalence, source reuse rights, actual physical graph-paper/instrument stock, calibration or any full 3D/real-time simulation gate.

## Next task

Continue to the next sequential activity only after the ACT-A03 exact-head CI succeeds and roadmap/phase-state records are synchronized. Preserve ACT-A01 and ACT-A02 as completed; do not repeat them.
