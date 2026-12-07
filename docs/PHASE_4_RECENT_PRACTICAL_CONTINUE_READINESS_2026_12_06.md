# Phase 4 — Learner recent-practical continuity and guided-mode readiness (2026-12-06)

## Purpose and roadmap position

The live Phase 1.1 primary pointer remains the registered `BIO-KIT-WITH-MICROSCOPE` source recovery and authentication task. That source/page evidence gate was not bypassed. This is the explicitly recorded parallel Phase 4 learner-workflow lane: student continuity and honest readiness information, without enabling an unverified procedure or result.

Canonical product brief: `docs/PRODUCT_VISION_STOCKROOM_AND_3D_WORKBENCH.md`. Learners must reach practicals from subject stockrooms while source, method, rights, hazard and model evidence remain distinct.

## Implementation — main branch

- [Feature implementation]( https://github.com/snchat78-svg/LabVerse/commit/04fed7483d1b0b5c8af0a8e85f1f2d54f9174dce )
- [Navigation/readiness test correction]( https://github.com/snchat78-svg/LabVerse/commit/56dbae56f90153f14060cc41e0c6d4ebceb99dc3 )

The feature commit added:
- Device-local, versioned recent-practical history. Each entry stores only canonical subject key, existing task ID, class and last-opened timestamp; catalogue names, source text and student scientific content are not copied into this history.
- Maximum five unique subject/task entries. On load, entries are checked against the current committed catalogue and class; unknown tasks, class mismatches, duplicates, malformed JSON and unsupported schema versions are rejected.
- Home-dashboard “Continue where you left off”, direct return to the exact subject/class/task, and explicit clear-history action. History is stored only in the current browser/device; this is not cloud sync.
- Task-level “Guided mode not ready” disclosure. Candidate item links are not approved physical setups. Guided steps/results stay unavailable until source/method provenance, applicable rights, hazard and qualified review, and a tested domain model pass.
- Browser smoke coverage for persistence, continuation, class/task restore, clearing, invalid-schema rejection and readiness disclosure.

The follow-up correction makes Continue always open the Learning Lab practical catalogue, even when a different workspace had previously been queued from the dashboard. Its regression test verifies that navigation. The smoke test now returns to the dashboard before testing the dashboard-only clear-history control.

## Source-backed readiness snapshot

At the implementation commit, the committed task catalogue contains 171 records. All 171 retain the exact status `DESIGN_ONLY; MODEL_NOT_IMPLEMENTED; TESTS_NOT_RUN`:
- Physics: 80/80
- Chemistry: 41/41
- Biology: 50/50

The UI therefore discloses Guided mode NOT READY for the current dataset. No task or inventory IDs were created, reclassified or promoted. No experiment method, quantities, concentrations, hazard controls, permissions, physical stock, 3D asset, measurement, observation or result was added.

## Verification

Changed files (read back from GitHub at the final code commit):
- `app/src/App.tsx`
- `app/src/styles.css`
- `app/tests/smoke.mjs`

First exact-HEAD run [#47638310768]( https://github.com/snchat78-svg/LabVerse/actions/runs/47638310768 ) failed in the new smoke test because it tried to find the home-dashboard clear-history button while the app was displaying the selected subject's Learning Lab. The subject view intentionally does not render that dashboard control. This was a test-flow assertion issue, not a failed typecheck or build. The test now navigates back to the dashboard before clearing history. The correction also added coverage for a previously queued Research Studio workspace.

Follow-up exact-HEAD GitHub Actions run [#47638512231]( https://github.com/snchat78-svg/LabVerse/actions/runs/47638512231 ) — **SUCCESS**, head SHA `56dbae56f90153f14060cc41e0c6d4ebceb99dc3`:
- TypeScript typecheck: **PASS**
- Production build: **PASS**
- React browser smoke: **42 groups PASS**
- Static dashboard ↔ React parity: **16 groups PASS**
- Complete stockroom coverage: **PASS** — **515/515** unique All-stock IDs and **515/515** cabinet memberships
- Final job/workflow conclusion: **SUCCESS**

The Vite build emits a bundle-size advisory (main JS bundle above 500 kB); it does not fail this build and remains a separate performance task.

## Phase status

- Phase 1.1: **IN PROGRESS** — ZN-01 registered source bytes/hash and detail-page inspection remain the primary blocker.
- Phase 2: **BLOCKED** — executable practical and scientific-runtime gates remain closed.
- Phase 4: **IN PROGRESS** — recent-practical continuation and readiness disclosure are implemented; this does not close Phase 4.
- Phase 4.1: **IN PROGRESS** — four qualified subject-category decisions remain.
- Phase 5 real 3D assets: **NOT STARTED**.
- Phase 6 deterministic scientific runtime: **NOT STARTED**.

## Next exact action

Return to the primary Phase 1.1 task: recover the already-registered `BIO-KIT-WITH-MICROSCOPE` original through an existing authorized route; verify filename, exact byte count and SHA-256; inspect SPEC-047 PDF p.54 / printed p.59 and SPEC-125 PDF p.140 / printed p.145; then adjudicate only the same five existing ZN-01 candidate IDs. Do not request a repeat upload and do not substitute another manual or an unauthenticated mirror.
