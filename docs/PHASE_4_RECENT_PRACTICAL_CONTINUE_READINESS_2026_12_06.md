# Phase 4 — Learner recent-practical continuity and guided-mode readiness (2026-12-06)

## Purpose and roadmap position

The live Phase 1.1 primary pointer remains the registered `BIO-KIT-WITH-MICROSCOPE` source recovery and authentication task. That source/page evidence gate was not bypassed. This is the explicitly recorded parallel Phase 4 learner-workflow lane from the previous work unit; it adds continuity and truthful readiness information without enabling a procedure or scientific result.

Canonical product brief: `docs/PRODUCT_VISION_STOCKROOM_AND_3D_WORKBENCH.md`. The brief requires learners to reach practicals from subject stockrooms while keeping source, method, rights, hazard and model evidence distinct.

## Implementation — main branch

[Implementation commit](https://github.com/snchat78-svg/LabVerse/commit/04fed7483d1b0b5c8af0a8e85f1f2d54f9174dce)

- Added a device-local, versioned recent-practical history. Each entry stores only canonical subject key, existing task ID, class and last-opened timestamp; it does not copy titles, item names, source text or scientific content into local storage.
- History is capped at five unique subject/task pairs. On load, each entry is checked against the current committed catalogue and its class. Unknown tasks, mismatched class values, duplicate entries, malformed JSON and unsupported schema versions are rejected.
- Added a home-dashboard “Continue where you left off” panel, direct return to the same subject/class/task, and an explicit clear-history action. History is local to the current device/browser; no cloud-sync claim is made.
- Added task-level “Guided mode not ready” disclosure. It displays the current source catalogue status and explains that candidate item links are not an approved setup. Guided execution/results remain unavailable until source/method provenance, applicable rights, hazard and qualified review, and tested model gates are satisfied.
- Added browser smoke coverage for save, reload-visible recent entry, direct continue, class/task restoration, clear-history and invalid-schema rejection.

## Source-backed readiness snapshot

At the implementation commit, the committed task catalogue contains 171 task records. All 171 retain the exact status `DESIGN_ONLY; MODEL_NOT_IMPLEMENTED; TESTS_NOT_RUN`:
- Physics: 80/80
- Chemistry: 41/41
- Biology: 50/50

The UI therefore discloses “Guided mode not ready” for the current dataset. No task or inventory IDs were created, reclassified or promoted. No experiment method, quantities, concentrations, hazard controls, permissions, physical stock, 3D asset, measurement, observation or result was added.

## Verification

- GitHub read-back at implementation commit confirmed the changed files and expected implementation/test markers:
  - `app/src/App.tsx`
  - `app/src/styles.css`
  - `app/tests/smoke.mjs`
- Exact-HEAD GitHub Actions run: [React app checks #47638310768](https://github.com/snchat78-svg/LabVerse/actions/runs/47638310768).
- At the time this report was written, the run had started and was still `in_progress`; no TypeScript, build, browser-smoke, parity, stockroom-coverage or CI PASS is claimed until the run concludes.
- This work does not change the Phase 1.1 crosswalk, source recovery ledger, task IDs, inventory links, Phase 2 gates, or real-3D/runtime status.

## Phase status

- Phase 1.1: **IN PROGRESS** — ZN-01 registered source bytes/hash and detail-page inspection remain the primary blocker.
- Phase 2: **BLOCKED** — executable practical and scientific runtime gates remain closed.
- Phase 4: **IN PROGRESS** — recent-practical continuation and readiness disclosure are implemented; this does not close Phase 4.
- Phase 4.1: **IN PROGRESS** — four qualified subject-category decisions remain.
- Phase 5 real 3D assets: **NOT STARTED**.
- Phase 6 deterministic scientific runtime: **NOT STARTED**.

## Next exact action

Return to the primary Phase 1.1 task: recover the already-registered `BIO-KIT-WITH-MICROSCOPE` original through an existing authorized route; verify filename, exact byte count and SHA-256; inspect SPEC-047 PDF p.54 / printed p.59 and SPEC-125 PDF p.140 / printed p.145; then adjudicate only the same five existing ZN-01 candidate IDs. Do not request a repeat upload and do not substitute another manual or an unauthenticated mirror.
