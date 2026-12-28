# Phase 3 — Research Studio declared instrument precision and repeatability (24 December 2026)

## Scope

This is a bounded Research Studio increment after the scheduled Biology-with-microscope source-gate attempt. It adds descriptive summaries of user-entered instrument declarations and repeated readings. It does **not** add a validated physical model, scientific-law verification, automatic experiment approval or real sensor integration.

## Implementation

- Research dataset schema is now version 5. It records, separately for X and Y: instrument/model name, the positive finite uncertainty explicitly stated by the user, and the instrument specification/calibration reference.
- Schema versions 1–4 migrate to version 5 with the six new instrument fields blank. Existing protocol fields and raw paired observations are retained.
- The new `summarizeResearchMeasurement()` helper displays the entered ± value unchanged and labels its status `RECORDED_NOT_VERIFIED`. A method/source reference, exact variable identity/definition/unit, instrument name and a specification/calibration reference are required for each axis.
- Repeated readings are grouped by equal numeric X. When both axes have complete declared instrument metadata and a method/source reference is recorded, the UI reports each group's count, mean Y, sample standard deviation and observed range.
- A same-X group is only a candidate repeated-reading set. The user must confirm independent readings under the same method and conditions. The reported instrument uncertainty and observed scatter remain separate; they are not combined.

## Explicit non-inferences

- No half-least-count assumption.
- No unit conversion or nearest-unit matching.
- No estimation of instrument accuracy from the observed spread.
- No automatic combination of instrument uncertainty with sample standard deviation, repeatability or other components.
- No authentication of user-entered instrument or method references.
- No modification, deletion or correction of raw observations.

## Files changed

- `app/src/researchDataQuality.js`
- `app/src/researchDataQuality.d.ts`
- `app/src/ResearchDatasetQualityPanel.tsx`
- `app/src/App.tsx`
- `app/tests/research-data-quality.mjs`
- `app/tests/smoke.mjs`

Focused tests cover explicitly entered uncertainty values, missing/invalid metadata blockers, repeated-X group statistics, non-combination of scatter and declared uncertainty, raw-data immutability, UI display, schema-v5 persistence and legacy schema migration. GitHub Actions verification status is recorded in the active handoff after the workflow result is available.

## Concurrent BN-01 source-gate result

The official NCERT DEK specification page separately lists the Biology Kit with Microscope and without Microscope. The current official page links the with-microscope PDF at:

`https://ncert.nic.in/division/dek/pdf/SSBK_with_Microscope.pdf`

The direct PDF could not be retrieved in this session: the browser reader returned an access error and the container-side download attempts failed during DNS resolution. No file bytes, byte count, page count, ETag or SHA-256 were obtained. This is an access limitation, not proof that the source or attachment is absent. The two historic 59,620,970-byte / 199-page fingerprints remain separate and unchanged:

- `c88112e9013d37028091214dc5473eb81af6bf6cc54e71b266aee779826517d2`
- `9df41c69800ae3e8da8cac3fae265b8a6c4a4035e4deec16325c32b225309dcb`

BN-01 remains open. SPEC-007 (PDF p.16) and SPEC-009 (PDF p.18) remain visually uninspected. Do not repeat the same refused GeM runner path, use tender mirrors, merge the historical hashes, or promote the pollen practical. Keep the 10 mg vs 10 g boric-acid discrepancy blocked pending authoritative source/corrigendum and qualified Botany review.

## 2026-12-28 follow-up — explicit repeated-reading confirmation gate

The schema-v5 implementation previously grouped same-X readings and displayed descriptive mean/sample-SD/range values with a note asking the learner to confirm independent repeats under the same method and conditions. The UI did not capture that confirmation. This follow-up adds an explicit opt-in, persisted in Research Studio schema v6, and distinguishes `CANDIDATE_REPEAT_GROUPS_NOT_CONFIRMED` from `USER_CONFIRMED_REPEAT_GROUPS_NOT_VERIFIED`. It still labels the confirmation as a user assertion, not independent evidence. Edits to observations, axis definitions/units, instrument declarations, source/method reference or relevant protocol conditions clear the confirmation. Schema-v1–v5 migrations default it to false; raw rows and existing metadata remain unchanged.

No uncertainty propagation, automatic repeat inference, expected range, scientific-method approval, sensor connection or experimental result is added.