# Research Studio — Question to Reproducible Result

## Purpose

Research Studio extends LabVerse beyond school practicals. It supports structured scientific inquiry in Physics, Chemistry and Biology, using source-backed knowledge, reviewed models, user datasets and reproducible analysis.

## Main workspace

1. Research project title and question.
2. Background/source library with citations.
3. Hypothesis and alternative explanations.
4. Experimental design and safety review.
5. Simulation or data collection/import.
6. Data quality and analysis.
7. Evidence-backed interpretation.
8. Reproducible report and next-test suggestions.

## Research question record

Each question contains:
- question text and research domain;
- rationale and source-linked background claims;
- scope, target population/material/system and boundary conditions;
- measurable variables and operational definitions;
- current evidence and known uncertainty;
- date, author and version.

## Hypothesis record

A hypothesis includes:
- testable statement;
- proposed mechanism or model;
- independent, dependent and controlled variables;
- quantitative/qualitative predictions;
- plausible alternative explanations;
- expected observations under each explanation;
- a falsification or discriminating test;
- assumptions, limitations and confidence label.

A hypothesis is not a fact. It remains CANDIDATE until suitable tests and review support or reject it.

## Experimental design

The protocol records:
- objective, method and model version;
- sample/material/specimen and inclusion criteria;
- controls, comparisons, sample size/rationale and repeats;
- instrument range, calibration and measurement units;
- independent/dependent/control variables;
- environment conditions and timing;
- planned analysis and stopping rules;
- safety/risk review and any required human supervision;
- deviations from the planned protocol.

The software must not invent a validated sample size or call a design safe merely because the workflow form is complete.

## Simulation and real data

Research projects can use:
- deterministic virtual experiments;
- a supported mathematical/domain model;
- user-recorded instrument readings;
- imported datasets from permitted sources;
- observations recorded in a supervised physical lab.

These data types must remain clearly distinguished. A simulation cannot be represented as a physical measurement.

## Raw paired dataset contract

Research Studio stores learner-entered or imported X–Y observations as explicit value pairs. Each axis has its own variable name and exact unit string. Preserve raw numeric text exactly; do not infer an axis from a timestamp or trial label, silently convert units, remove values or fit a model during data capture. Record origin as a user declaration and keep source/method provenance explicitly unverified until independently checked. A populated pair requires both finite numeric values and both variable names and units. Schema v1/v2 drafts migrate with an empty dataset; invalid imports must not overwrite the last valid draft.

## Data quality review

The paired-data screen identifies blank and incomplete entries, invalid numeric values, exact numeric duplicate pairs, repeated X settings and possible statistical outliers using a generic 1.5×IQR fence when at least four complete pairs are available and the IQR is non-zero. Repeated X values with different Y readings are treated as possible replicates, not duplicates. Outlier flags are prompts for human inspection, not errors; raw values are never deleted or corrected. No unit conversion or physical/domain-specific allowable range is inferred. A qualified, source-backed expected range may be added only with matching variable definitions and units.

## Evidence-linked analysis

Every important conclusion can link to:
- a raw observation or dataset;
- a transformation/calculation;
- an equation/model and its version;
- a primary/secondary source;
- a test or reviewer note.

Research summaries preserve disagreement and negative results. Do not discard null results simply because a hypothesis was expected.

## Research outputs

- project protocol;
- hypothesis and alternative hypotheses;
- raw and processed data tables;
- figures, units and statistical summaries;
- methods and model assumptions;
- evidence map and bibliography;
- interpretation, uncertainty and limitations;
- conclusion status: SUPPORTED, NOT_SUPPORTED, INCONCLUSIVE or NEEDS_REVIEW;
- candidate next experiments.

## AI and autonomy boundary

Optional AI may help search/summarise permitted literature, organise notes or propose candidate hypotheses. It may not fabricate papers, data, equations or results; override domain computations; claim novelty from a limited search; approve hazardous procedures; or label a discovery without independent validation. Researcher/teacher review remains essential.

## Source-backed expected-range registry

The Research Studio expected-range registry is versioned and starts empty. A source candidate can be an exact match only when the dataset axis variable name, its operational definition and the unit string all match exactly; a similar name, an alternate definition or a different unit remains a possible match and is never converted or applied. Multiple exact source records are retained independently; no source is silently selected over another.

A range is eligible for comparison only with an individual traceable source record whose content is VERIFIED_FOR_USE, whose rights are PERMITTED_FOR_THIS_USE, whose method provenance is VERIFIED, and whose qualified domain review and hazard review are recorded as APPROVED and PASSED/REVIEWED_NOT_APPLICABLE. A typed URL, a general source-registry listing or a browser fixture does not clear these gates. Out-of-range readings are review prompts only; raw data are immutable and are never auto-rejected. Until real range-level evidence passes every gate, the production registry remains empty and generic IQR prompts remain distinct from physical/domain limits.

## Candidate empirical pattern discovery — 2026-12-29 implementation

The Data Quality Review includes an optional, user-opened **Candidate rule discovery** extension. It is separate from the normal Research Studio route so learners who only need the ordinary practical workflow do not download or run the extra model-comparison code.

### Current implementation

- Reads only complete, finite numeric X–Y pairs; incomplete/invalid row numbers are reported for this calculation and the original entered text remains unchanged.
- Requires at least 6 complete pairs and 4 distinct X values.
- Compares a constant baseline, a linear model and a quadratic model.
- Uses leave-one-out cross-validation RMSE; a linear or quadratic candidate must meet the predeclared internal 10% improvement rule before it is shown.
- Fits with a centred/scaled X coordinate to reduce numerical conditioning problems. Shows the candidate equation, observed X interval and cross-validated RMSE.
- Reports NEEDS_MORE_DATA, NUMERIC_LIMIT, NO_CLEAR_PATTERN or CANDIDATE_NEEDS_CONFIRMATION.
- Includes the model comparison and limitations in the downloadable Research Studio report.

### Scientific interpretation boundary

The output is a **candidate empirical relationship**, not a newly established scientific law. Leave-one-out cross-validation reuses the same entered dataset; it is not independent validation. The linear/quadratic family is deliberately limited and can miss other relationships. The 10% threshold is an application screening rule, not a universal scientific significance threshold.

Before any candidate advances beyond CANDIDATE_FINDING, the researcher must preserve the raw dataset and protocol, examine confounders and alternative explanations, collect a separately identified independent dataset under documented controls, assess measurement uncertainty and model assumptions, compare relevant prior literature, and obtain appropriate domain/expert review. A candidate that fails replication or is contradicted remains recorded as such; it must not be silently promoted.

The current extension does not prove causation or novelty, verify a physical law, extrapolate outside the observed X interval, classify a virtual value as a physical observation, or certify a protocol, apparatus, safety or scientific result.

### Next research capability gates

1. Add a separately versioned independent-validation dataset linked to the candidate model, with immutable source, protocol, measurement and instrument provenance.
2. Compare candidate predictions against that independent dataset without refitting on validation observations; report residuals and pass/fail limits only when a domain method justifies those limits.
3. Preserve alternative models, negative/null results and the history of researcher/reviewer decisions.
4. Keep publication, peer-review and formal-recognition states outside automatic software promotion.
