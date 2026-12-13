# Phase 3 — RBSE-XI-PHY-EXP-16 resonance-tube worksheet (2026-12-11)

## Implementation
Added a task-scoped lazy-loaded, student-input worksheet and deterministic calculation contract:
- `app/src/resonanceTube.ts` validates two distinct positive tuning-fork frequencies and two observation rows per fork.
- Each row records first and second resonance lengths separately while the water level is falling and rising. The calculator averages each pair of directional readings, derives `λ = 2(l₂ − l₁)`, and computes `v = νλ` with centimetre-to-metre conversion.
- The result reports each fork's mean speed, the mean of both fork results, their difference as a diagnostic, and start/end/mean room temperature. It does not apply an unvalidated temperature correction or invent an uncertainty/pass threshold.
- `app/src/ResonanceTubeCalculator.tsx` includes source/least-count fields, six setup/review confirmations, result table and three-record local Observation Notebook transfer.
- App integration is lazy-loaded only for Physics task `RBSE-XI-PHY-EXP-16`; Notebook accepts the new transfer source. Browser regression covers valid synthetic fixture data, invalid second-resonance ordering, the two-fork calculation and raw reading transfer.

## Comparable method and provenance
Official NCERT 2025–26 Class XI Physics Laboratory Manual, Experiment 16, printed pp.114–117:
https://www.ncert.nic.in/pdf/publication/sciencelaboratorymanuals/classXI/physics/kelm107.pdf

The manual's observation table records two known fork frequencies and two observations per fork, with falling/rising water-level readings for both first and second resonance positions. It derives wavelength from the separation of resonance lengths, so the common end correction cancels. This is comparable NCERT method evidence, **not RBSE method approval**.

## Evidence and limitations retained
- Existing candidate IDs remain unchanged and NOT_PROMOTED: resonance tube NCERT-PHY-KIT-033, tuning-fork set 028, thermometer 031, stopwatch 009 and stand assembly 007. No physical stock, procurement or calibration is asserted.
- The NCERT source register describes the tube as about 60 cm long, while the manual's procedure describes an apparatus about a metre long; this source-description discrepancy is not resolved here. No tube dimensions are hard-coded or used by the calculation.
- Actual tube geometry, frequency markings/verification, scale and thermometer calibration, water-column condition, end-correction model beyond cancellation in the difference, source rights, safety and qualified Physics/RBSE review remain open.
- Temperature is recorded as context only. The worksheet does not simulate resonance, sense a tube, predict sound speed from a live physical model or claim a 3D apparatus.
- Phase 1.1 remains IN PROGRESS; Phase 2 BLOCKED; Phase 3 PARTIAL; Phase 4 bounded navigation DONE; Phase 4.1 IN PROGRESS; Phase 5/6 NOT STARTED.

## Verification
- Implementation and browser regression are committed; exact-head CI is pending until GitHub Actions reports the final commit SHA. The browser fixture is explicitly synthetic and is not an experimental result.
- Task traceability is recorded as `CALCULATOR_IMPLEMENTED; STUDENT_INPUT_ONLY; DOMAIN_REVIEW_PENDING; TESTS_PENDING` until exact-head CI passes.
