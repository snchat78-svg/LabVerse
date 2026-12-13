# Phase 4 — Subject-wise candidate workbench autosave and restore (2026-12-05)

## Purpose

Advance the student-facing Virtual Experiment Lab while the registered ZN-01 source binary remains blocked on an independent authorized route. The React workbench previously supported selecting, adding, copying, removing and clearing candidate catalogue items, but all selected items were held only in React memory. Reloading the page or returning to a subject lost the learner's candidate setup.

## Implementation

- Added a versioned, subject-keyed browser-local draft store: `labverse.virtual-workbench.v1.physics`, `...chemistry`, and `...biology`.
- Autosaves a version-1 envelope with subject key, timestamp, and candidate `sourceItemId` plus generated `instanceId`. Catalogue names, evidence, status, quantities and source descriptions are not copied into the draft.
- Restores equipment by looking up each stored ID in the currently selected subject's canonical `dashboard/data/inventory.json` read-model. A stale or unknown ID is rejected instead of synthesizing an item.
- Validates schema version, subject match, valid timestamp, entry array and a 250-entry maximum; every item ID must exist in that subject's catalogue; each instance ID must be uniquely shaped as `<sourceItemId>::<positive-safe-integer>`; duplicate instance IDs and malformed records are rejected.
- Reconciles the instance counter after reload so a new “Add copy” action cannot reuse a restored instance ID.
- Keeps the three subjects isolated. Returning to Physics restores Physics only; Chemistry does not inherit Physics items.
- Clear Workbench also removes that subject's local draft. A malformed/outdated draft is ignored and removed; storage failures are disclosed in the workbench status.
- Added a compact accessible save-status indicator. The status distinguishes saved-on-this-device, no saved setup, invalid saved data and unavailable local storage.

## Regression coverage

React browser smoke test now covers:
1. Build a Physics candidate setup and confirm versioned ID-only localStorage content.
2. Reload the browser, reopen Physics, and restore the exact catalogue row.
3. Open Chemistry and verify that its workbench remains independent/empty.
4. Return to Physics and restore its earlier setup again.
5. Clear the workbench and confirm the per-subject key is removed.
6. Inject malformed JSON and confirm it creates no item, is rejected, and is removed.

The existing React/static parity test was made deterministic by clearing its own Physics workbench before its Add/copy assertions. This preserves the persistence behaviour rather than disabling it to satisfy a stale empty-state assumption.

## Commits

- [Versioned subject-specific autosave/restore](https://github.com/snchat78-svg/LabVerse/commit/8a7c03ae088cd8d22d57a91cd27976e45cb70bd0)
- [Counter validation correction](https://github.com/snchat78-svg/LabVerse/commit/1542dc373ab483ff893e7afe89ae84e0c7616059)
- [Responsive save-status styling](https://github.com/snchat78-svg/LabVerse/commit/1547b3a2cb9bfeabfeb2ac1abb98324e2d3afe74)
- [Persistence regression tests](https://github.com/snchat78-svg/LabVerse/commit/3f81c2887c4f84a622bba41de3d5c9436c1fa9e9)
- [Parity test isolation](https://github.com/snchat78-svg/LabVerse/commit/6021f1f94ecd7e79c0ee7f29a5b728f614a934d2)

## Verification

GitHub Actions [React app run #139](https://github.com/snchat78-svg/LabVerse/actions/runs/47521922570): **SUCCESS**.

- TypeScript strict typecheck: PASS.
- Vite production build: PASS.
- React browser smoke: **40 groups passed**, including the new subject-wise autosave/restore, isolation, clear and invalid-draft rejection.
- React/static dashboard parity: **16 groups passed**.
- Complete stockroom coverage: **PASS** — all 515 source IDs checked exactly once in All stock and all 515 cabinet memberships checked.

The run #136/#138 parity failures were caused by an older parity test assuming a workbench is empty after returning to a subject. Since persistence correctly restores that subject's draft, the test now clears its own local state before checking Add idempotency. The final run #139 passed after that adjustment. No persistence capability was removed to make the test pass.

## Scope boundary

This is a browser-local candidate-set draft only. It is not cloud sync, a verified physical school inventory, a 3D scene, a validated apparatus connection, an executable practical, a scientific solver or a measured/predicted result. No item evidence state, source provenance, task mapping, taxonomy, permissions, rights, hazards, or approval flag was promoted.

## Phase gates and next work

- Phase 1.1: **IN PROGRESS** — primary execution pointer remains acquisition/authentication of the registered `BIO-KIT-WITH-MICROSCOPE` original from an existing authorized route; verify its bytes/SHA-256; inspect SPEC-047 PDF p.54 and SPEC-125 PDF p.140; then adjudicate only the five registered ZN-01 candidates.
- Phase 2: **BLOCKED** — source/method/provenance/rights/hazard/qualified-review prerequisites remain open.
- Phase 4/4.1: **IN PROGRESS** — this candidate-workbench continuity subtask is implemented; four category decisions still require qualified subject-expert review.
- Phase 5 real 3D assets: **NOT STARTED**.
- Phase 6 deterministic scientific runtime: **NOT STARTED**.

**Next app-development lane:** continue Phase 4 student workflow with per-practical saved/continue state and guided-mode readiness disclosures, while keeping all task instructions, measurement rules and results behind their existing source, method and safety acceptance gates. Do not start a 3D or scientific result engine by inventing input specifications.
