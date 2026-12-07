# Phase 3 — Reproducible React app dependencies and clean CI install (2026-12-07)

## Decision and scope

Completed a bounded Phase 3 codebase-foundation work-unit: the React application now has a committed npm lockfile, a supported Node/npm range, a repeatable lock-refresh workflow, and a normal app CI path that installs from that lockfile. This is a build/reproducibility improvement only; no learner-facing behavior, curriculum item, source evidence, scientific model or experiment result changed.

## Previous gap

The app CI used `npm install --no-package-lock` and the repository did not contain `app/package-lock.json`. Direct packages were version-pinned in `app/package.json`, but transitive dependency versions could still resolve differently between clean builds.

## Implementation

- Added `app/package-lock.json` (npm lockfile version 3; 79 package entries) and committed it to `main`.
- Declared supported runtime versions in `app/package.json`: Node.js `>=22.12.0 <25`; npm `>=10 <12`.
- Added `.github/workflows/labverse-app-lockfile.yml`. On app dependency-manifest changes (or manual dispatch), it generates the lockfile on Node 24, runs `npm ci`, typecheck, production build, Chromium browser smoke, static-to-React parity and complete stockroom coverage, and pushes the refreshed lockfile to `main` only after all checks pass and the branch is still at the triggering commit.
- Updated `.github/workflows/labverse-app-check.yml` to use `npm ci` and cache dependencies against `app/package-lock.json`.
- Updated `app/README.md` with the clean-install command and supported runtime range.

## Verification

### Lockfile generation workflow

[GitHub Actions #1](https://github.com/snchat78-svg/LabVerse/actions/runs/47785023154) — **SUCCESS**, workflow head `0598d4e8af31f3c40ca4ef434f8a49df7d1dfa28`.

- Lockfile generation: PASS.
- Clean `npm ci`: PASS.
- Strict TypeScript typecheck: PASS.
- Chromium install: PASS.
- Vite production build and both preview servers: PASS.
- React browser smoke: **42/42 groups PASS**.
- Static dashboard ↔ React parity: **16/16 groups PASS**.
- Complete stockroom coverage: **515/515 unique All-stock IDs and 515/515 cabinet memberships PASS**.
- Verified lockfile commit: [`6e45da2`](https://github.com/snchat78-svg/LabVerse/commit/6e45da253105be785825eeb43a0dc75614dc20c6).

### Standard app workflow using the lockfile

[GitHub Actions #145](https://github.com/snchat78-svg/LabVerse/actions/runs/47785214370) — **SUCCESS**, exact head `3c32676ba2db42721d5108f754853b5aee8cfe73`. This run exercised the revised standard app workflow after it had been changed to `npm ci`; TypeScript, production build, React browser smoke, static/React parity and stockroom coverage all passed.

## Boundaries and phase status

- Phase 3 remains **PARTIAL**. This closes the reproducible dependency-install subtask only; broader architecture hardening and release-structure acceptance remain open.
- Phase 1.1 remains **IN PROGRESS**. The registered Biology-with-microscope source remains unauthenticated; SPEC-047 PDF p.54 / printed p.59 and SPEC-125 PDF p.140 / printed p.145 remain uninspected.
- Phase 2 scientific models remain **BLOCKED** by Phase 1 source, method, rights and safety gates.
- Phase 4 dashboard/navigation remains **DONE** at its documented bounded prototype scope; Phase 4.1 still has four qualified category-review conflicts.
- Phase 5 real 3D assets and Phase 6 deterministic scientific runtime remain **NOT STARTED**.

No task/item IDs, source classifications, candidate promotions, procedures, quantities, hazards, permissions, scientific observations/results or model readiness states changed.

## Next exact primary action

Resume the existing Phase 1.1 ZN-01 pointer only when an existing authorized route yields the complete registered `BIO-KIT-WITH-MICROSCOPE` original. Record filename, complete byte count and SHA-256; then inspect the two queued item-detail pages and adjudicate only the existing five candidate IDs. Do not repeat an identical failed download path, request a repeat upload or substitute the related manual/a mirror.


The app setup-documentation update was also checked by [standard app Actions #146](https://github.com/snchat78-svg/LabVerse/actions/runs/47785231296) — **SUCCESS**, exact head `544ddb378794062ba581c03aa2833e`; **42/42** React browser groups, **16/16** parity groups, and **515/515** All-stock IDs plus **515/515** cabinet memberships passed.
