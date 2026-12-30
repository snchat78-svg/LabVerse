const NUMERIC_TEXT = /^[+-]?(?:(?:\d+(?:\.\d*)?)|(?:\.\d+))(?:[eE][+-]?\d+)?$/;

function finiteNumber(value) {
  if (typeof value !== "string" || !value.trim() || !NUMERIC_TEXT.test(value.trim())) return null;
  const parsed = Number(value.trim());
  return Number.isFinite(parsed) ? parsed : null;
}

function sameVariableIdentity(training, validation) {
  return ["xVariableName", "xVariableDefinition", "xUnit", "yVariableName", "yVariableDefinition", "yUnit"]
    .every(key => typeof training?.[key] === "string" &&
      training[key].trim() &&
      training[key] === validation?.[key]);
}

function sameRawRows(left, right) {
  if (!Array.isArray(left) || !Array.isArray(right) || left.length !== right.length) return false;
  return left.every((pair, index) => pair?.x === right[index]?.x && pair?.y === right[index]?.y);
}

/**
 * Evaluate a frozen candidate model against a separately declared dataset.
 * No coefficients are refitted. No universal acceptance threshold is inferred.
 */
export function evaluateFrozenCandidate(frozen, validationDataset, validationDatasetId, independenceConfirmed) {
  const notes = [
    "The candidate coefficients are frozen from the saved discovery dataset; the validation readings are never used to refit the model.",
    "The independence checkbox and dataset ID are learner declarations, not external authentication.",
    "Residual metrics describe agreement on supplied in-domain readings only. No universal pass/fail threshold is applied.",
    "This calculation does not establish causation, scientific law, novelty, or independent reproducibility."
  ];
  if (!frozen || typeof frozen !== "object" || !frozen.candidate || !frozen.discoveryDataset) {
    return {status:"NO_FROZEN_CANDIDATE", sampleCount:0, inDomainCount:0, outOfDomainRows:[], rows:[], metrics:null, blockers:["Freeze a candidate model from the discovery dataset first."], notes};
  }
  if (typeof validationDatasetId !== "string" || !validationDatasetId.trim() || independenceConfirmed !== true) {
    return {status:"BLOCKED_INDEPENDENCE_NOT_DECLARED", sampleCount:0, inDomainCount:0, outOfDomainRows:[], rows:[], metrics:null,
      blockers:["Enter a distinct validation dataset ID and explicitly confirm that these are independently collected observations not used to fit the candidate."], notes};
  }
  if (!validationDataset || typeof validationDataset !== "object" ||
      typeof validationDataset.sourceMethodReference !== "string" ||
      !validationDataset.sourceMethodReference.trim() ||
      validationDataset.provenanceStatus !== "REFERENCE_RECORDED_NOT_VERIFIED") {
    return {status:"BLOCKED_VALIDATION_PROVENANCE", sampleCount:0, inDomainCount:0, outOfDomainRows:[], rows:[], metrics:null,
      blockers:["A validation-specific method/source reference must be recorded. It remains unverified until checked independently."], notes};
  }
  if (!sameVariableIdentity(frozen.discoveryDataset, validationDataset)) {
    return {status:"BLOCKED_VARIABLE_IDENTITY_MISMATCH", sampleCount:0, inDomainCount:0, outOfDomainRows:[], rows:[], metrics:null,
      blockers:["X and Y names, operational definitions and exact units must match the frozen discovery dataset exactly. Unit conversion is not attempted."], notes};
  }
  const discoveryPairs = Array.isArray(frozen.discoveryDataset.pairs) ? frozen.discoveryDataset.pairs : [];
  const validationPairs = Array.isArray(validationDataset.pairs) ? validationDataset.pairs : [];
  if (sameRawRows(discoveryPairs, validationPairs)) {
    return {status:"REVIEW_IDENTICAL_RAW_ROWS", sampleCount:0, inDomainCount:0, outOfDomainRows:[], rows:[], metrics:null,
      blockers:["The validation rows are an exact copy of the discovery rows. Record a genuinely separate acquisition or resolve the duplicate-data concern before evaluating."], notes};
  }
  const candidate = frozen.candidate;
  const expectedTerms = candidate?.id === "linear" ? 2 : candidate?.id === "quadratic" ? 3 : 0;
  if (!expectedTerms || !Array.isArray(candidate.coefficients) || candidate.coefficients.length !== expectedTerms ||
      !candidate.coefficients.every(Number.isFinite) || !Number.isFinite(candidate.xCenter) ||
      !Number.isFinite(candidate.xScale) || candidate.xScale <= 0 ||
      !Number.isFinite(candidate.minimumX) || !Number.isFinite(candidate.maximumX) ||
      candidate.minimumX > candidate.maximumX) {
    return {status:"BLOCKED_INVALID_FROZEN_MODEL", sampleCount:0, inDomainCount:0, outOfDomainRows:[], rows:[], metrics:null,
      blockers:["The frozen model record is incomplete or invalid; freeze a valid discovery candidate again."], notes};
  }

  const calculated = [];
  const outOfDomainRows = [];
  const invalidRows = [];
  validationPairs.forEach((pair, index) => {
    const x = finiteNumber(pair?.x), y = finiteNumber(pair?.y);
    if (x === null || y === null) {
      if (typeof pair?.x === "string" && pair.x.trim() && typeof pair?.y === "string" && pair.y.trim()) invalidRows.push(index + 1);
      return;
    }
    if (x < candidate.minimumX || x > candidate.maximumX) {
      outOfDomainRows.push(index + 1);
      return;
    }
    const z = (x - candidate.xCenter) / candidate.xScale;
    let predictedY = 0;
    for (let coefficient = candidate.coefficients.length - 1; coefficient >= 0; coefficient--) {
      predictedY = predictedY * z + candidate.coefficients[coefficient];
    }
    if (!Number.isFinite(predictedY)) {
      invalidRows.push(index + 1);
      return;
    }
    const residual = y - predictedY;
    calculated.push({row:index + 1, x, observedY:y, predictedY, residual, absoluteError:Math.abs(residual)});
  });
  if (invalidRows.length) {
    return {status:"BLOCKED_INVALID_VALIDATION_ROWS", sampleCount:calculated.length, inDomainCount:calculated.length,
      outOfDomainRows, invalidRows, rows:calculated, metrics:null,
      blockers:["One or more populated validation rows are not finite numeric X–Y pairs. Correct the source entry; raw text must remain traceable."], notes};
  }
  if (!calculated.length) {
    return {status:outOfDomainRows.length ? "NO_IN_DOMAIN_READINGS" : "NO_VALIDATION_READINGS",
      sampleCount:0, inDomainCount:0, outOfDomainRows, invalidRows:[], rows:[], metrics:null,
      blockers:[outOfDomainRows.length
        ? "Every complete validation reading lies outside the frozen model's observed X interval; extrapolation is withheld."
        : "Enter at least one complete validation X–Y pair."], notes};
  }
  const squaredError = calculated.reduce((sum, row) => sum + row.residual * row.residual, 0);
  const absoluteError = calculated.reduce((sum, row) => sum + row.absoluteError, 0);
  const residualSum = calculated.reduce((sum, row) => sum + row.residual, 0);
  const metrics = {
    rmse:Math.sqrt(squaredError / calculated.length),
    meanAbsoluteError:absoluteError / calculated.length,
    meanResidual:residualSum / calculated.length,
    maximumAbsoluteResidual:Math.max(...calculated.map(row => row.absoluteError))
  };
  if (!Object.values(metrics).every(Number.isFinite)) {
    return {status:"NUMERIC_LIMIT", sampleCount:calculated.length, inDomainCount:calculated.length,
      outOfDomainRows, invalidRows:[], rows:calculated, metrics:null,
      blockers:["Validation residual summary exceeded finite numeric limits."], notes};
  }
  return {
    status:outOfDomainRows.length ? "EVALUATED_WITH_OUT_OF_DOMAIN_ROWS" : "EVALUATED_NOT_VERIFIED",
    sampleCount:calculated.length,
    inDomainCount:calculated.length,
    outOfDomainRows,
    invalidRows:[],
    rows:calculated,
    metrics,
    blockers:[],
    notes:[...(outOfDomainRows.length ? ["Rows outside the frozen discovery X interval were not evaluated; no extrapolation was performed."] : []), ...notes]
  };
}
