import {
  fitExploratoryLinearTrend,
  reviewResearchDataset,
  summarizeResearchMeasurement
} from "./researchDataQuality.js";
import {discoverCandidateEmpiricalModel} from "./researchModelDiscovery.js";
import {evaluateFrozenCandidate} from "./researchModelValidation.js";

function safeText(value) {
  return typeof value === "string" && value.trim() ? value.trim() : "Not recorded";
}
function markdownCell(value) {
  return String(value ?? "").replace(/\|/g, "\\|").replace(/\r?\n/g, " ");
}
function numberText(value) {
  return Number.isFinite(value) ? Number(value.toPrecision(6)).toString() : "Not available";
}
function listOrNone(values) {
  return Array.isArray(values) && values.length ? values.join(", ") : "None";
}
function instrumentSection(label, item, enteredUncertainty) {
  const lines = [
    "- Status: " + item.status,
    "- Instrument: " + safeText(item.instrumentName),
    "- User-entered uncertainty: " + safeText(enteredUncertainty) + " " + (item.unit || ""),
    "- Specification/calibration reference: " + safeText(item.instrumentReference)
  ];
  if (item.blockers?.length) lines.push("- Blockers: " + item.blockers.join("; "));
  if (item.status === "RECORDED_NOT_VERIFIED") lines.push("- Boundary: declaration was entered by the learner and has not been independently authenticated.");
  return ["### " + label, ...lines].join("\n");
}

/**
 * Export a reproducible descriptive record from learner-entered observations.
 * Raw strings are retained; calculations are labelled exploratory and never
 * presented as validation, prediction or law testing.
 */
export function buildResearchAnalysisReport(dataset, generatedAt = new Date().toISOString(), validationContext = null) {
  const input = dataset && typeof dataset === "object" ? dataset : {};
  const quality = reviewResearchDataset(input);
  const trend = fitExploratoryLinearTrend(input);
  const measurement = summarizeResearchMeasurement(input);
  const modelDiscovery = discoverCandidateEmpiricalModel(input);
  const independentValidation = validationContext && typeof validationContext === "object"
    ? evaluateFrozenCandidate(
      validationContext.frozenCandidate ?? null,
      validationContext.validationDataset,
      validationContext.validationDatasetId,
      validationContext.validationIndependenceConfirmed === true
    ) : null;
  const pairs = Array.isArray(input.pairs) ? input.pairs : [];
  const lines = [
    "# LabVerse Research Studio — analysis report",
    "",
    "- Generated: " + safeText(generatedAt),
    "- Dataset origin: " + safeText(input.origin),
    "- Method/source reference: " + safeText(input.sourceMethodReference),
    "- Provenance status: " + safeText(input.provenanceStatus),
    "",
    "> Exploratory learner record only. This file does not validate a method, establish causation, verify a scientific law, or grant safety approval.",
    "",
    "## Research variables",
    "",
    "| Axis | Variable | Operational definition | Unit |",
    "|---|---|---|---|",
    "| X | " + markdownCell(safeText(input.xVariableName)) + " | " + markdownCell(safeText(input.xVariableDefinition)) + " | " + markdownCell(safeText(input.xUnit)) + " |",
    "| Y | " + markdownCell(safeText(input.yVariableName)) + " | " + markdownCell(safeText(input.yVariableDefinition)) + " | " + markdownCell(safeText(input.yUnit)) + " |",
    "",
    "## Raw paired observations",
    "",
    "All entered rows are retained below, including blank, incomplete or invalid entries. Display formatting does not modify the saved dataset.",
    "",
    "| Row | X (as entered) | Y (as entered) |",
    "|---:|---|---|"
  ];
  if (pairs.length) pairs.forEach((pair, index) => {
    lines.push("| " + (index + 1) + " | " + markdownCell(pair?.x ?? "") + " | " + markdownCell(pair?.y ?? "") + " |");
  });
  else lines.push("| — | — | — |");
  lines.push(
    "",
    "## Data quality review",
    "",
    "- Status: " + quality.status,
    "- Complete pairs: " + quality.completePairCount + " / " + quality.rowCount,
    "- Blank rows: " + listOrNone(quality.emptyRows),
    "- Incomplete rows: " + listOrNone(quality.incompleteRows),
    "- Invalid numeric rows: " + listOrNone(quality.invalidRows),
    "- Duplicate numeric pairs: " + (quality.duplicatePairs?.length ?? 0),
    "- Potential statistical outliers: " + (quality.outliers?.length ?? 0)
  );
  if (quality.duplicatePairs?.length) {
    lines.push("", "Duplicate pair flags:");
    quality.duplicatePairs.forEach(item => lines.push("- Rows " + item.firstRow + " and " + item.duplicateRow + ": X=" + numberText(item.x) + ", Y=" + numberText(item.y) + ". Check whether this is accidental or a deliberate repeated record."));
  }
  if (quality.outliers?.length) {
    lines.push("", "Potential statistical outlier flags (not automatic errors):");
    quality.outliers.forEach(item => lines.push("- " + item.axis.toUpperCase() + " row " + item.row + ": " + numberText(item.value) + "; generic 1.5×IQR fence " + numberText(item.lowerFence) + " to " + numberText(item.upperFence) + "."));
  }
  if (quality.warnings?.length) lines.push("", "Warnings:", ...quality.warnings.map(item => "- " + item));
  if (quality.notes?.length) lines.push("", "Review notes:", ...quality.notes.map(item => "- " + item));
  lines.push("", "## Exploratory linear-fit analysis", "");
  if (trend.status === "READY") {
    lines.push(
      "- Status: READY — EXPLORATORY FIT ONLY",
      "- Complete pairs included: " + trend.sampleCount,
      "- Slope: " + numberText(trend.slope),
      "- Intercept: " + numberText(trend.intercept),
      "- Pearson r: " + (trend.pearsonR === null ? "Undefined — Y has no variation" : numberText(trend.pearsonR)),
      "- R²: " + (trend.rSquared === null ? "Undefined — Y has no variation" : numberText(trend.rSquared)),
      "- RMSE: " + numberText(trend.rmse) + " " + (input.yUnit || ""),
      "- Rows excluded from fit (raw rows remain above): " + listOrNone(trend.excludedRows),
      "",
      "Residuals (observed Y − fitted Y):",
      "",
      "| Row | X | Observed Y | Fitted Y | Residual |",
      "|---:|---:|---:|---:|---:|",
      ...trend.points.map(point => "| " + point.row + " | " + numberText(point.x) + " | " + numberText(point.y) + " | " + numberText(point.predictedY) + " | " + numberText(point.residual) + " |")
    );
  } else {
    lines.push("- Status: " + trend.status, "- No fit was produced.", ...(trend.notes || []).map(note => "- " + note));
  }
  lines.push("", "## Candidate empirical pattern discovery", "");
  lines.push("- Status: " + modelDiscovery.status);
  lines.push("- Complete pairs: " + modelDiscovery.sampleCount + "; distinct X values: " + modelDiscovery.uniqueXCount);
  if (modelDiscovery.candidate) {
    lines.push(
      "- Candidate: " + modelDiscovery.candidate.label + " — independent confirmation required.",
      "- Candidate equation: " + modelDiscovery.candidate.equation,
      "- Observed X domain: " + numberText(modelDiscovery.candidate.minimumX) + " to " + numberText(modelDiscovery.candidate.maximumX),
      "- Leave-one-out RMSE: " + numberText(modelDiscovery.candidate.cvRmse),
      "- No extrapolation, causal claim or law verification."
    );
  }
  for (const model of modelDiscovery.comparisons || []) lines.push("- " + model.label + " — leave-one-out RMSE: " + numberText(model.cvRmse));
  if (modelDiscovery.excludedRows?.length) lines.push("- Invalid/incomplete rows excluded from model calculations only: " + listOrNone(modelDiscovery.excludedRows));
  for (const note of modelDiscovery.notes || []) lines.push("- " + note);
  if (independentValidation) {
    lines.push("", "## Independent frozen-candidate validation", "");
    lines.push("- Validation dataset ID: " + safeText(validationContext.validationDatasetId));
    lines.push("- Status: " + independentValidation.status);
    lines.push("- In-domain readings evaluated: " + independentValidation.inDomainCount);
    if (independentValidation.blockers?.length) {
      lines.push(...independentValidation.blockers.map(item => "- Blocker: " + item));
    }
    if (independentValidation.metrics) {
      lines.push(
        "- Validation RMSE: " + numberText(independentValidation.metrics.rmse),
        "- Mean absolute error: " + numberText(independentValidation.metrics.meanAbsoluteError),
        "- Mean residual (observed − predicted): " + numberText(independentValidation.metrics.meanResidual),
        "- Maximum absolute residual: " + numberText(independentValidation.metrics.maximumAbsoluteResidual),
        "",
        "| Row | X | Observed Y | Frozen prediction | Residual |",
        "|---:|---:|---:|---:|---:|",
        ...independentValidation.rows.map(row => "| " + row.row + " | " + numberText(row.x) + " | " + numberText(row.observedY) + " | " + numberText(row.predictedY) + " | " + numberText(row.residual) + " |")
      );
    }
    if (independentValidation.outOfDomainRows?.length) {
      lines.push("- Rows outside frozen X domain; not evaluated: " + listOrNone(independentValidation.outOfDomainRows));
    }
    for (const note of independentValidation.notes || []) lines.push("- " + note);
    lines.push("- Dataset independence is a learner declaration, not external authentication; no universal pass/fail threshold is applied.");
  }
  lines.push("", "## Declared instrument metadata",
    "",
    instrumentSection("X instrument", measurement.xInstrument, input.xInstrumentUncertainty),
    "",
    instrumentSection("Y instrument", measurement.yInstrument, input.yInstrumentUncertainty),
    "",
    "## Repeated-reading summary",
    "",
    "- Status: " + measurement.repeatability.status
  );
  if (measurement.repeatability.groups?.length) {
    measurement.repeatability.groups.forEach(group => lines.push("- X=" + numberText(group.x) + ": rows " + group.rows.join(", ") + "; n=" + group.count + "; mean Y=" + numberText(group.meanY) + "; sample SD=" + numberText(group.sampleStandardDeviation) + "; observed range=" + numberText(group.range) + " " + (input.yUnit || "")));
  }
  if (measurement.repeatability.blockers?.length) lines.push(...measurement.repeatability.blockers.map(item => "- Blocker: " + item));
  if (measurement.repeatability.notes?.length) lines.push(...measurement.repeatability.notes.map(item => "- " + item));
  lines.push("", "## Expected-range review", "");
  for (const axis of ["x", "y"]) {
    const range = quality.expectedRanges[axis];
    lines.push("### " + axis.toUpperCase() + " — " + range.status);
    for (const match of range.exactMatches || []) lines.push("- " + match.sourceTitle + ": " + (match.eligible ? "eligible metadata match; rows outside registered range: " + listOrNone(match.outOfRangeRows) : "not applied; blockers: " + (match.blockers || []).join("; ")) + " (" + match.sourceCitation + "; " + match.sourceLocator + ")");
    for (const match of range.possibleMatches || []) lines.push("- Possible only — " + match.sourceTitle + ": " + (match.mismatchReasons || []).join("; "));
    if (!(range.exactMatches?.length || range.possibleMatches?.length)) lines.push("- No exact source-backed reference applied.");
    lines.push("");
  }
  lines.push(
    "## Interpretation and safety boundary",
    "",
    "- This is a descriptive summary of learner-entered values, not an experimental result or proof of a scientific law.",
    "- The observed association does not prove causation; treat fitted relationships as exploratory only.",
    "- No causal conclusion, prediction, extrapolation, confidence interval or significance test is produced.",
    "- Instrument declarations and source references are user-entered and not authenticated; uncertainty is not inferred, converted or combined with observed scatter.",
    "- Statistical flags require human context review. Raw values are not removed or automatically corrected.",
    "- Safety, rights, method and domain-expert review remain separate requirements before physical work.",
    "",
    "End of report."
  );
  return lines.join("\n");
}
