# Phase 3 — Candidate empirical pattern discovery

**Implementation commit:** 0682d123e9645e9cfc6bc45f59b556fb4dc6360b
**Performance/on-demand refinement:** 3f614600f164275c119a9a0318a114e2db78cb8a

## Outcome

Research Studio now includes an optional Candidate rule discovery tool. A learner can enter raw readings from a Class XI/XII practical or a supervised research investigation, inspect data-quality warnings, and compare simple candidate empirical descriptions without implying that the app has proved a new law.

## Current model scope

- Constant baseline, linear relationship and quadratic relationship.
- Minimum 6 complete finite X–Y pairs and 4 distinct X values.
- Leave-one-out cross-validation RMSE.
- An internal 10% relative-improvement screen before showing a linear/quadratic candidate.
- Centred/scaled X values for fitting; equation and observed X domain are surfaced.
- Invalid/incomplete rows are excluded from this calculation only and are listed; raw saved observations are not changed.
- Statuses: NEEDS_MORE_DATA, NUMERIC_LIMIT, NO_CLEAR_PATTERN, CANDIDATE_NEEDS_CONFIRMATION.

The optional module is loaded only after the learner opens Candidate rule discovery. The normal Research Studio path retains the pre-existing 120 KiB gzip budget; optional report/model chunks have their own caps. The bundle limit was not raised.

## Scientific governance

Internal leave-one-out validation is not an independent experiment. The result remains a candidate empirical relationship, not a law, causal claim, novelty claim, or validated physical model. A later promotion requires independent data, a documented protocol and controls, instrument/uncertainty metadata, alternative explanations, prior-art search, and suitable domain/expert review. Simulation-only observations remain distinct from physical measurements. Null and contradictory results must remain preserved.

The current model family is intentionally limited; it cannot detect every possible relationship and should not be interpreted as a universal law-discovery engine.

## Follow-on work

1. Version a distinct validation dataset and immutable provenance record, separated from the discovery observations.
2. Evaluate the frozen candidate equation against validation observations without refitting on them.
3. Add domain-appropriate validation criteria only when a cited method supports those criteria; do not invent universal tolerance limits.
4. Preserve model versions, failed/negative results, alternative explanations and review history.
5. Keep any formal scientific recognition beyond automated app permissions.

**Verification:** exact-head CI is recorded in the current roadmap, work log and active handoff after the workflows complete.