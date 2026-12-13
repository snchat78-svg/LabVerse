# Phase 3 — RBSE Class XI Physics ACT-A06 rolling-ball energy worksheet

Date: 2026-12-11  
Task: RBSE-XI-PHY-ACT-A06 — Study energy conservation of a ball on a double-inclined plane.  
Implementation state: WORKSHEET_IMPLEMENTED / STUDENT_INPUT_ONLY / DOMAIN_REVIEW_PENDING / CI_BROWSER_TESTED.

## Source scope

The repository's RBSE Class XI 2026–27 source-page adjudication confirms the ACT-A06 identity and title on the uploaded syllabus copy, PDF page 118. That page does not provide a detailed method or a verified apparatus schedule for this activity. The live official RBSE syllabus index is maintained at https://rajeduboard.rajasthan.gov.in/anudeshika-etc/anudeshika-syllabus.htm; this implementation relies on the repository's recorded uploaded-copy adjudication rather than claiming fresh authentication of the PDF bytes against the official server.

Comparable method evidence: NCERT, Class XI Physics Laboratory Manual 2025–26, Activity 6, printed pages 144–147:
https://ncert.nic.in/pdf/publication/sciencelaboratorymanuals/classXI/physics/kelm109.pdf

The comparable activity describes a ball rolling on a double-inclined track, recording a release height and the highest return height on the opposite arm, repeating observations after changing the opposite-arm condition, and discussing non-ideal losses. This source is comparative teaching guidance only; it is not an RBSE method approval or an authority to promote inventory candidates. The PDF text was inspected. Page-image screenshot retrieval was attempted but failed, so no screenshot-based visual confirmation is claimed. The implementation does not reproduce the manual's figures, dataset or extended prose.

## Equipment and provenance audit

- Existing manual-register candidates remain unchanged and NOT_PROMOTED: NCERT-PHY-KIT-010 inclined plane; NCERT-PHY-KIT-011 steel roller; NCERT-PHY-KIT-012 aluminium roller; NCERT-PHY-KIT-018 steel balls (its register context is terminal velocity / viscosity); and NCERT-PHY-KIT-071 folding metre scale (listed in an optical-bench context).
- NCERT-PHY-KIT-007 laboratory stand and NCERT-PHY-KIT-038 spirit level are gap-review candidates, not automatically required, task-linked or verified stock.
- The existing gap review calls out a curved channel / transparent flexible tube and unresolved item relevance. No matched double-inclined setup, ball choice, purchasing source, physical school stock, calibration, source reuse rights, safety approval or expert approval has been established.
- No inventory link or candidate status was promoted by this implementation.

## Implemented learner workflow

- Added app/src/rollingBallEnergy.ts with deterministic validation, three-repeat means, release-minus-return height difference and the endpoint height ratio.
- Added app/src/RollingBallEnergyActivity.tsx, lazy-loaded only for RBSE-XI-PHY-ACT-A06 in the Class XI Physics Scientific Analysis workspace.
- The learner records the actual data source, track/channel, ball, height instrument, least count, release mark, opposite-arm condition, initial vertical height and three individual maximum-return-height observations for each configuration.
- No measurement is prefilled. The worksheet validates finite, non-negative return heights and a positive release height; it does not reject a return height that exceeds the entered release height.
- A plot compares the entered release height with the mean return height and shows an equal-height reference line only. No fitted curve, interpolation, velocity, kinetic energy, joule value or friction-loss estimate is generated.
- Five explicit setup/provenance confirmations gate saving three local Observation Notebook records: endpoint comparison, repeated raw observations, and apparatus/measurement/source details.

## Scientific boundaries

For a rolling body while it moves, a complete mechanical-energy expression can include gravitational potential energy, translational kinetic energy and rotational kinetic energy:
\[
E = mgh + \frac{1}{2}mv^2 + \frac{1}{2}I\omega^2.
\]
This worksheet does not contain the mass, speed, moment of inertia or angular-speed measurements needed to calculate those terms. It therefore does not claim a complete energy balance. It reports only a height-based endpoint comparison. The percentage mean return height / release height × 100 is a gravitational-potential-energy ratio proxy only when the same ball is at rest at both observed endpoints, the same height datum is used and g is unchanged. The height difference is not labelled as measured frictional energy loss; it may include measurement error and several non-ideal effects.

The worksheet is not a real-time ball simulation, does not sense the physical setup and is not a safety or method approval. Any use of physical equipment remains subject to the school's supervised laboratory procedure.

## Regression coverage

ACT-A06 is covered in app/tests/smoke.mjs: empty-data save rejection; default readings remain blank; two synthetic test configurations; three repeated returns per setting; mean, height-difference and endpoint-ratio display; graph points; setup-gated transfer; and persistence of exactly three source-bound local Notebook records. The synthetic fixture is explicitly labelled and is not a scientific observation.

## Exact-head CI verification

- GitHub Actions run #387: SUCCESS — https://github.com/snchat78-svg/LabVerse/actions/runs/48776645708
- Exact implementation and browser-test head: 8bba36997579a0f222e8b1465d62c93e10ccc3f7.
- TypeScript typecheck, canonical generated subject-data validation, production build and production bundle-budget checks: PASS.
- ACT-A06 task-scoped chunk: 18.84 kB raw / 5.66 kB gzip. Worst-case one-subject/one-task path: 115,660 / 122,880 gzip bytes.
- React browser smoke: 82 groups passed, including ACT-A06. Static-to-React parity: 16 groups passed. Stockroom coverage: 515 unique item IDs and all 515 cabinet memberships across 3 subjects passed.

## Verification state and next work

Exact-head CI is verified by run #387 at 8bba36997579a0f222e8b1465d62c93e10ccc3f7. The complete required app pipeline and ACT-A06 browser regression passed; the traceability row is now marked CI_BROWSER_TESTED. Qualified Physics/teacher review and all source/equipment/safety boundaries remain open.

After exact-head success, synchronize this report, docs/PHASE_STATE.md, docs/ROADMAP.md, docs/WORK_LOG.md, docs/NEXT_WORK_REGISTER_2026_11_10.md, README and the canonical traceability status. The next source-order activity is RBSE-XI-PHY-ACT-A07 — study energy dissipation of a simple pendulum over time — beginning with a fresh source/method audit. Do not repeat ACT-A01–A06 or begin A07 before A06's exact-head CI is verified.
