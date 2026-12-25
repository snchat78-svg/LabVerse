# LabVerse — Single-Command, Parallel Execution Protocol

**Effective date:** 25 December 2026  
**Repository:** `snchat78-svg/LabVerse`  
**Execution branch:** `main`  
**Primary user command:** “LabVerse ka next process start kare roadmap ke according.”

## 1. One command is the complete session trigger

When the user sends the primary command, or an equivalent “next process / roadmap ke according / jahan chhuta tha vahin se” instruction:

1. Start from the live GitHub `main` branch, never from an assumed chat-memory checkpoint.
2. Read this protocol, `docs/PHASE_WORKFLOW.md`, `docs/ACTIVE_HANDOFF.md`, `docs/PHASE_STATE.md`, `docs/ROADMAP.md`, and `docs/WORK_LOG.md`.
3. Inspect the latest commits, relevant task queues/reports, and current GitHub Actions results.
4. Reconcile stale or contradictory next-work pointers against the actual committed source, tests, ledgers and queue rows. Repository evidence wins over an old handoff sentence.
5. Select all useful tasks whose dependencies are satisfied and whose files/contracts do not conflict. Execute the maximum safe, useful amount in the current session; do not stop after a status summary.
6. Validate the work, commit verified changes to `main`, and write a restart-ready checkpoint before ending.

The user should not need to repeat project requirements, upload a source already available in the repository/library, select the next phase, or explain where the previous session stopped.

## 2. Parallel work lanes

Run independent lanes in parallel when the available tools permit it. Otherwise execute them in the same session in a dependency-safe order. Never pretend a background worker or unfinished job has completed.

### Lane A — Phase 1.1: official source and equipment evidence
- Continue registered source authentication, official syllabus/manual/specification reconciliation, rights/provenance and page-level evidence.
- For the Biology-with-microscope BN-01 gate, use only a materially new authorised official NCERT/GeM retrieval route. Do not repeat a refused endpoint, substitute a different manual/tender mirror, merge historical upload hashes, or ask for an already supplied upload again.
- Keep unauthenticated user-upload fingerprints explicitly separate from official-source identity.

### Lane B — Phase 4.1: task, specimen and stockroom reconciliation
- Continue the first genuinely unfinished queue item in the current source register after checking its report, validator, tests, and previous decisions.
- Work item-by-item with its own evidence ledger, task/modality decision, deterministic validator, focused regression tests and source-data CI wiring.
- Preserve candidate-only / support-only / NOT_PROMOTED boundaries unless the exact evidence and qualified review justify a change.
- Do not repeat completed audits merely because an old handoff still points to them.

### Lane C — Phase 3: independent app, PWA and learner-experience engineering
- In parallel, take the first roadmap-authorised unchecked app task that does not depend on blocked scientific approval: reliability, offline continuity, performance/bundle budget, accessibility, mobile interaction, Research Studio data integrity, notebook/export or test coverage.
- Preserve the working student dashboard and existing offline PWA; do not redesign working screens without a requirement.
- Keep the zero/low-cost and local-first direction. Do not introduce paid APIs, cloud sync or a new backend without explicit need and user approval.
- Verify React/browser/PWA behaviour and bundle constraints on the exact app code SHA.

### Lane D — continuity, integration and release evidence
- Maintain one authoritative restart point. Reconcile duplicate/stale pointers after all lanes finish.
- Run the appropriate source-data, dashboard and app checks; record the exact tested SHA and workflow URL/result.
- Do not report a Pages deployment as live unless the matching successful deployment is verified.

## 3. Strict roadmap gates — no phase skipping

The current recorded states must be checked live every session. A blocked phase remains blocked; parallel work does not waive its gate.

- Phase 1.1 source/equipment evidence must advance through authenticated sources, traceability, rights and review.
- Phase 2 scientific method/model, provenance, rights, hazard and qualified subject-review contracts remain prerequisites for executable scientific outcomes.
- Phase 3 app hardening may proceed only within already authorised, independent scope.
- Phase 4 is complete; do not rebuild finished navigation.
- Phase 4.1 evidence reconciliation continues in queue order.
- Phase 5 real 3D assets/workbench must not be marked started/complete or represented as production until its roadmap dependencies and asset provenance/rights gates are satisfied. A catalogue card or 2D placeholder is not a 3D model.
- Phase 6 and the Physics/Chemistry/Biology science engines require reviewed deterministic model/action contracts. An animation, exploratory statistic or calculator is not proof of a validated scientific simulation.
- Never infer physical stock, calibration, safety clearance, procurement, method approval, source authenticity, licence or scientific correctness from passing code/CI.

## 4. How to maximise parallel work without creating conflicts

- Parallelise only independent tasks: for example, Phase 4.1 source-data ledger work alongside Phase 3 PWA/performance work, while Phase 1.1 source recovery is checked separately.
- Do not edit the same shared tracker, generated file, task crosswalk or canonical data contract from two lanes simultaneously. Let each lane finish its isolated files first, then reconcile shared files once.
- Keep code, generated data, tests and reports from the same work unit internally consistent.
- Use small, verifiable work units with explicit acceptance checks. Prefer a real learner-facing or data-integrity improvement over status-only edits.
- If a source, tool permission, expert decision or external review blocks one lane, record the exact blocker and continue other eligible lanes.
- No duplicate retries of known failed source routes. A retry is allowed only when the route/input materially changes.
- Do not claim work was performed in parallel unless it actually was; do not leave promises for future/background completion.

## 5. Required checkpoint after each meaningful work unit/session

Update the continuity records on `main`:
- `docs/ACTIVE_HANDOFF.md` — newest exact restart point first.
- `docs/PHASE_STATE.md` — current status and evidence for each phase.
- `docs/ROADMAP.md` — completed milestone, acceptance results, blockers and next authorised item.
- `docs/WORK_LOG.md` — actual work performed, changed paths, tests and commits.
- `docs/PHASE_WORKFLOW.md` and this file — change only when the operating procedure changes.

Every checkpoint must state:
1. Date, branch and exact resulting main commit SHA.
2. Work actually completed in each lane; distinguish code/features from audit/report/test-only work.
3. Exact files changed and item/task IDs covered.
4. Tests/validators/build/browser checks and exact workflow run URLs, conclusion and tested SHA.
5. Current phase states, including unchanged blocked/not-started states.
6. Exact stopping point and first next task (queue ID/order/file), plus any independent next task.
7. External blockers and the route already tried, so it is not repeated.
8. What was deliberately not changed (e.g. candidate promotion, stock, safety, rights, method or scientific claims).

Before finishing, verify that these four trackers do not point to contradictory next tasks. If older history contains stale pointers, add a dated reconciliation note instead of deleting historical records.

## 6. Definition of done for one session

A session is not complete merely because a report was read or a plan was written. Complete as much eligible implementation/evidence work as the current tools allow, run relevant checks, commit it, and leave a precise continuation checkpoint. If a real blocker prevents implementation, make the blocked boundary explicit and advance a separate eligible lane.

The final reply should tell the user: the phase resumed, real work completed, what was tested and committed, what remains blocked, and the exact next work. Never exaggerate percentages or claim scientific/3D completion without acceptance evidence.
