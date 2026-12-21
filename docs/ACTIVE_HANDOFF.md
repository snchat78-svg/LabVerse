# LabVerse — Active Handoff (2026-12-21)

## Repository state
- Repository: https://github.com/snchat78-svg/LabVerse
- Default branch: main
- Current code HEAD when this handoff was written: [87b6d4fc66a4799ce9bb21d88c7e15914b56b6da](https://github.com/snchat78-svg/LabVerse/commit/87b6d4fc66a4799ce9bb21d88c7e15914b56b6da)
- Latest React app check at code HEAD: [#652](https://github.com/snchat78-svg/LabVerse/actions/runs/50728526503), exact head_sha verified. TypeScript, canonical subject-data verification and Research Studio DQR/expected-range unit tests pass; Chromium install is in progress; later build, bundle, browser, parity and stockroom steps are pending. No failed steps or artifacts were present at last inspection.
- Previous baseline at parent HEAD 8182f01261b9beef4f5eb04eb717a5a6d1553f92: React App CI #651 and source-data CI #415 both passed. This is baseline only, not verification of the new code.

## Latest implementation
Commit 87b6d4f adds exact expected-range identity matching to the existing Research Studio DQR flow and upgrades the local draft to schema v4 with X/Y operational definitions. v1/v2 remain migratable; v3 migrates with blank definitions while preserving raw values and recorded-but-unverified provenance.

The production expected-range registry is intentionally empty. Exact matches require identical variable name, operational definition and unit; possible matches remain separate and are not applied. One-to-many exact source references are all retained. Applying any range also requires source content verified for this use, documented rights, verified method provenance, approved domain review and passed/reviewed-not-applicable hazard review. Out-of-range observations are prompts only; raw observations are never auto-rejected or altered. Test fixtures use example.invalid and are explicitly synthetic, not scientific evidence.

## Fixed phase gates — do not change without evidence
| Phase | State |
|---|---|
| Phase 1.1 — source/equipment evidence | IN PROGRESS |
| Phase 2 — scientific source/data pipeline | BLOCKED |
| Phase 3 — app engineering, offline and performance | PARTIAL |
| Bounded Phase 4 — workspace navigation | DONE |
| Phase 4.1 — stockroom/equipment review | IN PROGRESS |
| Phase 5 — real 3D workbench | NOT STARTED |
| Phase 6 — advanced simulation/research | NOT STARTED |

## Open gates
- No production expected-range record has passed source/method provenance, rights, applicability, domain and hazard gates. Do not populate a plausible-looking range from a general source listing.
- Android PWA acceptance remains a physical owner-run test; Chromium CI is not a handset test.
- KIT-052 physical construction/tube fit, qualified Physics decision and independent lab-safety review remain open.

## Next exact software action
1. Inspect completion of React App CI #652 on exact code HEAD 87b6d4f; if any step fails, inspect failed step/log and fix only that issue.
2. Then select one real measurement variable from an already source-grounded practical and audit its primary source/method at range-record level. Populate the production registry only when every gate is proven; otherwise record the missing evidence and keep it empty.
3. At the beginning of every session, re-read live main, docs/PHASE_STATE.md, docs/ROADMAP.md, docs/NEXT_WORK_REGISTER_2026_11_10.md, docs/WORK_LOG.md and the canonical docs/PRODUCT_VISION_STOCKROOM_AND_3D_WORKBENCH.md.

