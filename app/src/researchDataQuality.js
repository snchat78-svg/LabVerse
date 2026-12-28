import {SOURCE_BACKED_EXPECTED_RANGES} from "./expectedRangeRegistry.js";

const NUMERIC_TEXT = /^[+-]?(?:(?:\d+(?:\.\d*)?)|(?:\.\d+))(?:[eE][+-]?\d+)?$/;

function readFiniteNumber(value) {
  if (typeof value !== "string") return null;
  const text = value.trim();
  if (!text || !NUMERIC_TEXT.test(text)) return null;
  const number = Number(text);
  return Number.isFinite(number) ? (Object.is(number, -0) ? 0 : number) : null;
}

function summarizeInstrumentDeclaration(dataset, axis) {
  const prefix = axis === "x" ? "x" : "y";
  const instrumentName = typeof dataset?.[prefix + "InstrumentName"] === "string"
    ? dataset[prefix + "InstrumentName"].trim() : "";
  const uncertaintyText = typeof dataset?.[prefix + "InstrumentUncertainty"] === "string"
    ? dataset[prefix + "InstrumentUncertainty"].trim() : "";
  const instrumentReference = typeof dataset?.[prefix + "InstrumentReference"] === "string"
    ? dataset[prefix + "InstrumentReference"].trim() : "";
  const variableName = typeof dataset?.[prefix + "VariableName"] === "string"
    ? dataset[prefix + "VariableName"].trim() : "";
  const variableDefinition = typeof dataset?.[prefix + "VariableDefinition"] === "string"
    ? dataset[prefix + "VariableDefinition"].trim() : "";
  const unit = typeof dataset?.[prefix + "Unit"] === "string"
    ? dataset[prefix + "Unit"].trim() : "";
  const blockers = [];
  if (!variableName || !variableDefinition || !unit) blockers.push("exact variable name, operational definition and unit are required");
  const methodReference = typeof dataset?.sourceMethodReference === "string"
    ? dataset.sourceMethodReference.trim() : "";
  if (!methodReference || dataset?.provenanceStatus !== "REFERENCE_RECORDED_NOT_VERIFIED") {
    blockers.push("a method/source reference must be recorded; it remains unverified");
  }
  if (!instrumentName) blockers.push("instrument name/model is missing");
  if (!instrumentReference) blockers.push("instrument specification or calibration reference is missing");
  const uncertainty = readFiniteNumber(uncertaintyText);
  if (uncertaintyText && uncertainty === null) blockers.push("declared uncertainty is not a finite numeric value");
  else if (uncertainty !== null && uncertainty <= 0) blockers.push("declared uncertainty must be greater than zero");
  if (!uncertaintyText) blockers.push("declared instrument uncertainty is missing");
  return {
    axis,
    status: blockers.length ? "INCOMPLETE_OR_INVALID" : "RECORDED_NOT_VERIFIED",
    instrumentName,
    instrumentReference,
    uncertainty: blockers.length ? null : uncertainty,
    unit,
    blockers
  };
}

/**
 * Summarize only learner-entered instrument declarations and repeated-X groups.
 * This does not infer least-count/2, convert units, authenticate references, or
 * combine instrument declarations with observed scatter.
 */
export function summarizeResearchMeasurement(dataset) {
  const xInstrument = summarizeInstrumentDeclaration(dataset, "x");
  const yInstrument = summarizeInstrumentDeclaration(dataset, "y");
  const provenanceReady = Boolean(
    typeof dataset?.sourceMethodReference === "string" &&
    dataset.sourceMethodReference.trim() &&
    dataset.provenanceStatus === "REFERENCE_RECORDED_NOT_VERIFIED"
  );
  const repeatabilityBlockers = [];
  if (!provenanceReady) repeatabilityBlockers.push("record a method/source reference; its authenticity is not verified");
  if (xInstrument.status !== "RECORDED_NOT_VERIFIED") {
    repeatabilityBlockers.push("X instrument precision metadata is incomplete or invalid");
  }
  if (yInstrument.status !== "RECORDED_NOT_VERIFIED") {
    repeatabilityBlockers.push("Y instrument precision metadata is incomplete or invalid");
  }

  const rows = Array.isArray(dataset?.pairs) ? dataset.pairs : [];
  const groups = new Map();
  rows.forEach((pair, index) => {
    const x = readFiniteNumber(typeof pair?.x === "string" ? pair.x : "");
    const y = readFiniteNumber(typeof pair?.y === "string" ? pair.y : "");
    if (x === null || y === null) return;
    const group = groups.get(x) ?? [];
    group.push({row: index + 1, y});
    groups.set(x, group);
  });

  const repeatedGroups = [...groups.entries()]
    .filter(([, values]) => values.length >= 2)
    .map(([x, values]) => {
      let mean = 0;
      let sumSquares = 0;
      let minimum = Infinity;
      let maximum = -Infinity;
      values.forEach((entry, index) => {
        const delta = entry.y - mean;
        mean += delta / (index + 1);
        sumSquares += delta * (entry.y - mean);
        minimum = Math.min(minimum, entry.y);
        maximum = Math.max(maximum, entry.y);
      });
      const sampleStandardDeviation = values.length > 1
        ? Math.sqrt(Math.max(0, sumSquares / (values.length - 1))) : null;
      return {
        x, rows: values.map(entry => entry.row), count: values.length,
        meanY: mean, sampleStandardDeviation, range: maximum - minimum
      };
    });

  const userConfirmedRepeatability = dataset?.repeatabilityConditionsConfirmed === true;

  if (!repeatabilityBlockers.length && repeatedGroups.length === 0) {
    return {
      xInstrument, yInstrument,
      repeatability: {
        status: "NO_REPEATED_X_GROUPS",
        groups: [],
        blockers: [],
        notes: ["No X value has two or more complete paired readings."]
      }
    };
  }
  if (repeatabilityBlockers.length) {
    return {
      xInstrument, yInstrument,
      repeatability: {
        status: "BLOCKED_INCOMPLETE_METADATA",
        groups: [],
        blockers: repeatabilityBlockers,
        notes: ["Repeatability statistics are withheld until both axes have explicit instrument declarations and a recorded method/source reference."]
      }
    };
  }
  return {
    xInstrument, yInstrument,
    repeatability: {
      status: userConfirmedRepeatability
        ? "USER_CONFIRMED_REPEAT_GROUPS_NOT_VERIFIED"
        : "CANDIDATE_REPEAT_GROUPS_NOT_CONFIRMED",
      groups: repeatedGroups,
      blockers: [],
      notes: [
        userConfirmedRepeatability
          ? "The user confirms all currently displayed same-X groups are independent repeat readings made under the same method and conditions. This assertion is not independently verified."
          : "Same-X groups are candidates only, not confirmed independent repeats. Confirm all currently displayed groups before treating them as repeated readings under the same method and conditions.",
        "Sample standard deviation and observed range describe the entered Y readings only. Instrument-declared uncertainty is shown separately and is not combined with this scatter.",
        "Instrument declarations and method references are user-entered, recorded but not independently authenticated."
      ]
    }
  };
}

function quantile(sorted, probability) {
  const position = (sorted.length - 1) * probability;
  const lower = Math.floor(position);
  const upper = Math.ceil(position);
  if (lower === upper) return sorted[lower];
  const fraction = position - lower;
  return sorted[lower] + (sorted[upper] - sorted[lower]) * fraction;
}

function screenAxis(entries, axis) {
  const values = entries.map(entry => ({row: entry.row, value: entry[axis]}));
  if (values.length < 4) {
    return {outliers: [], note: "The " + axis.toUpperCase() + " distribution was not range-screened: at least four complete numeric pairs are needed."};
  }
  const sorted = values.map(entry => entry.value).sort((a, b) => a - b);
  const q1 = quantile(sorted, 0.25);
  const q3 = quantile(sorted, 0.75);
  const iqr = q3 - q1;
  if (iqr === 0) {
    return {outliers: [], note: "The " + axis.toUpperCase() + " distribution was not range-screened: its interquartile range is zero, so a generic outlier fence is not informative."};
  }
  const lowerFence = q1 - 1.5 * iqr;
  const upperFence = q3 + 1.5 * iqr;
  return {
    outliers: values.filter(entry => entry.value < lowerFence || entry.value > upperFence)
      .map(entry => ({axis, row: entry.row, value: entry.value, lowerFence, upperFence})),
    note: "The " + axis.toUpperCase() + " screen uses a statistical 1.5×IQR fence only; it is not a physical or domain-approved allowable range."
  };
}

function qualificationBlockers(record) {
  const blockers = [];
  const nonBlank = value => typeof value === "string" && value.trim().length > 0;
  if (!nonBlank(record?.recordId)) blockers.push("range record ID missing");
  if (!nonBlank(record?.variableName) || !nonBlank(record?.operationalDefinition) ||
      !nonBlank(record?.unit)) blockers.push("variable identity, operational definition or unit missing");
  if (!Number.isFinite(record?.lower) || !Number.isFinite(record?.upper) ||
      record.lower > record.upper) blockers.push("finite ordered lower/upper bounds missing");
  if (typeof record?.lowerInclusive !== "boolean" || typeof record?.upperInclusive !== "boolean") {
    blockers.push("bound inclusivity is not specified");
  }
  const source = record?.source;
  if (!nonBlank(source?.sourceId) || !nonBlank(source?.title) ||
      !nonBlank(source?.locator) || !nonBlank(source?.citation) ||
      !/^https?:\/\//i.test(source?.canonicalUrl || "")) {
    blockers.push("traceable source citation and locator incomplete");
  }
  if (source?.contentStatus !== "VERIFIED_FOR_USE") blockers.push("source content is not verified for this use");
  if (source?.rightsStatus !== "PERMITTED_FOR_THIS_USE") blockers.push("reuse rights are not documented for this use");
  if (!nonBlank(record?.method?.reference) || record?.method?.provenanceStatus !== "VERIFIED") {
    blockers.push("method provenance is not verified");
  }
  if (record?.review?.domainReviewStatus !== "APPROVED") blockers.push("qualified domain review is not approved");
  if (record?.review?.hazardReviewStatus !== "PASSED" &&
      record?.review?.hazardReviewStatus !== "REVIEWED_NOT_APPLICABLE") {
    blockers.push("hazard review is not passed or reviewed as not applicable");
  }
  if (!nonBlank(record?.review?.reviewerReference) ||
      !Number.isFinite(Date.parse(record?.review?.reviewedAt || ""))) {
    blockers.push("reviewer reference or review date is missing");
  }
  return blockers;
}

function isOutsideExpectedRange(value, record) {
  return (value < record.lower || (value === record.lower && !record.lowerInclusive)) ||
    (value > record.upper || (value === record.upper && !record.upperInclusive));
}

/**
 * Exact matching requires the variable name, operational definition and unit
 * strings to match exactly. Possible matches are retained as candidates only.
 * No unit conversion or nearest-record selection is performed.
 */
export function matchExpectedRanges(variable, observations = [], registry = SOURCE_BACKED_EXPECTED_RANGES) {
  const name = typeof variable?.variableName === "string" ? variable.variableName : "";
  const definition = typeof variable?.operationalDefinition === "string" ? variable.operationalDefinition : "";
  const unit = typeof variable?.unit === "string" ? variable.unit : "";
  const hasCompleteIdentity = Boolean(name.trim() && definition.trim() && unit.trim());
  const exactMatches = [];
  const possibleMatches = [];
  const records = Array.isArray(registry) ? registry : [];

  for (const record of records) {
    const recordName = typeof record?.variableName === "string" ? record.variableName : "";
    const recordDefinition = typeof record?.operationalDefinition === "string" ? record.operationalDefinition : "";
    const recordUnit = typeof record?.unit === "string" ? record.unit : "";
    const exact = hasCompleteIdentity && recordName === name &&
      recordDefinition === definition && recordUnit === unit;
    const sameName = Boolean(name.trim() && recordName.trim() &&
      name.trim().toLocaleLowerCase() === recordName.trim().toLocaleLowerCase());
    const sameDefinition = Boolean(definition.trim() && recordDefinition.trim() &&
      definition.trim() === recordDefinition.trim());
    if (!exact && !sameName && !sameDefinition) continue;

    const blockers = qualificationBlockers(record);
    const summary = {
      recordId: typeof record?.recordId === "string" ? record.recordId : "",
      variableName: recordName,
      operationalDefinition: recordDefinition,
      unit: recordUnit,
      sourceTitle: typeof record?.source?.title === "string" ? record.source.title : "",
      sourceCitation: typeof record?.source?.citation === "string" ? record.source.citation : "",
      sourceLocator: typeof record?.source?.locator === "string" ? record.source.locator : "",
      eligible: blockers.length === 0,
      blockers
    };
    if (exact) {
      const outOfRangeRows = summary.eligible
        ? observations.filter(entry => isOutsideExpectedRange(entry.value, record)).map(entry => entry.row)
        : [];
      exactMatches.push({
        ...summary,
        lower: Number.isFinite(record.lower) ? record.lower : null,
        upper: Number.isFinite(record.upper) ? record.upper : null,
        lowerInclusive: record.lowerInclusive === true,
        upperInclusive: record.upperInclusive === true,
        outOfRangeRows
      });
    } else {
      const mismatchReasons = [];
      if (recordName !== name) mismatchReasons.push("variable name is not an exact string match");
      if (recordDefinition !== definition) mismatchReasons.push("operational definition is not an exact match");
      if (recordUnit !== unit) mismatchReasons.push("unit string is not an exact match; conversion is not attempted");
      possibleMatches.push({...summary, mismatchReasons});
    }
  }

  let status = "NO_MATCH";
  if (exactMatches.length) {
    status = exactMatches.some(match => match.eligible) ? "EXACT_MATCH" : "EXACT_MATCH_UNQUALIFIED";
  } else if (possibleMatches.length) {
    status = "POSSIBLE_MATCH";
  } else if (!hasCompleteIdentity) {
    status = "INSUFFICIENT_METADATA";
  }
  return {status, exactMatches, possibleMatches};
}

/**
 * Review paired numeric observations without mutating the source.
 * Repeated X values are kept as possible replicates; only exact numeric X–Y duplicates
 * are flagged as duplicate pairs. IQR findings are prompts for human review, not errors.
 */
export function reviewResearchDataset(dataset, expectedRangeRegistry = SOURCE_BACKED_EXPECTED_RANGES) {
  const rows = Array.isArray(dataset?.pairs) ? dataset.pairs : [];
  const complete = [];
  const emptyRows = [];
  const incompleteRows = [];
  const invalidRows = [];

  rows.forEach((pair, index) => {
    const row = index + 1;
    const xText = typeof pair?.x === "string" ? pair.x : "";
    const yText = typeof pair?.y === "string" ? pair.y : "";
    const xBlank = xText.trim().length === 0;
    const yBlank = yText.trim().length === 0;
    if (xBlank && yBlank) {
      emptyRows.push(row);
      return;
    }
    if (xBlank !== yBlank) {
      incompleteRows.push(row);
      return;
    }
    const x = readFiniteNumber(xText);
    const y = readFiniteNumber(yText);
    if (x === null || y === null) {
      invalidRows.push(row);
      return;
    }
    complete.push({row, x, y});
  });

  const warnings = [];
  const notes = [];
  if (incompleteRows.length) {
    warnings.push("Incomplete X–Y pair at row(s) " + incompleteRows.join(", ") + ". Both values are required for a paired observation.");
  }
  if (invalidRows.length) {
    warnings.push("Non-numeric or non-finite value at row(s) " + invalidRows.join(", ") + ". Review the raw entry; it has not been changed.");
  }

  const seenPairs = new Map();
  const duplicatePairs = [];
  for (const entry of complete) {
    const key = String(entry.x) + "\u0000" + String(entry.y);
    const first = seenPairs.get(key);
    if (first) {
      duplicatePairs.push({firstRow: first.row, duplicateRow: entry.row, x: entry.x, y: entry.y});
      warnings.push("Rows " + first.row + " and " + entry.row + " contain the same numeric X–Y pair (" + entry.x + ", " + entry.y + "). Confirm whether this is an accidental duplicate or an intentional repeated record.");
    } else {
      seenPairs.set(key, entry);
    }
  }

  const xGroups = new Map();
  for (const entry of complete) {
    const group = xGroups.get(entry.x) ?? [];
    group.push(entry);
    xGroups.set(entry.x, group);
  }
  const repeatedXGroups = [...xGroups.entries()]
    .filter(([, group]) => group.length > 1 && new Set(group.map(entry => entry.y)).size > 1)
    .map(([x, group]) => ({x, rows: group.map(entry => entry.row), yValues: group.map(entry => entry.y)}));
  for (const group of repeatedXGroups) {
    notes.push("X=" + group.x + " is used in rows " + group.rows.join(", ") + " with different Y readings. This may be a valid repeated trial; it is not classified as a duplicate by itself.");
  }

  const xScreen = screenAxis(complete, "x");
  const yScreen = screenAxis(complete, "y");
  const expectedRanges = {
    x: matchExpectedRanges({
      variableName: dataset?.xVariableName,
      operationalDefinition: dataset?.xVariableDefinition,
      unit: dataset?.xUnit
    }, complete.map(entry => ({row: entry.row, value: entry.x})), expectedRangeRegistry),
    y: matchExpectedRanges({
      variableName: dataset?.yVariableName,
      operationalDefinition: dataset?.yVariableDefinition,
      unit: dataset?.yUnit
    }, complete.map(entry => ({row: entry.row, value: entry.y})), expectedRangeRegistry)
  };
  const outliers = [...xScreen.outliers, ...yScreen.outliers];
  for (const axis of ["x", "y"]) {
    const review = expectedRanges[axis];
    for (const match of review.exactMatches) {
      if (!match.eligible) {
        warnings.push("Exact expected-range metadata match for " + axis.toUpperCase() +
          " was not applied: " + match.blockers.join("; ") + ".");
      } else if (match.outOfRangeRows.length) {
        warnings.push("Source-backed expected-range review for " + axis.toUpperCase() +
          " (" + match.sourceTitle + ") flags row(s) " + match.outOfRangeRows.join(", ") +
          " for human review. Raw readings are retained; this is not automatic rejection.");
      }
    }
    if (review.possibleMatches.length) {
      notes.push(review.possibleMatches.length + " possible expected-range reference(s) for " +
        axis.toUpperCase() + " were retained but not applied because the variable definition or exact unit did not match.");
    }
    if (review.status === "INSUFFICIENT_METADATA") {
      notes.push("Expected-range matching for " + axis.toUpperCase() +
        " needs an exact variable name, operational definition and unit.");
    }
  }
  for (const entry of outliers) {
    warnings.push("Potential statistical outlier on " + entry.axis.toUpperCase() + " at row " + entry.row + ": " + entry.value + " is outside the generic 1.5×IQR fence (" + entry.lowerFence + " to " + entry.upperFence + "). Inspect context; this does not prove an error.");
  }

  if (emptyRows.length) {
    notes.push("Blank row(s) " + emptyRows.join(", ") + " contain no readings and are excluded from the numeric review.");
  }
  if (complete.length < 4) {
    notes.push("Distribution screening is limited with fewer than four complete numeric pairs.");
  }
  notes.push(xScreen.note, yScreen.note);
  notes.push("No source-backed physical/domain allowable range is configured. Units are kept separate as entered; no conversion, removal, correction or scientific approval is performed.");

  const hasSourceRangeReview = ["x", "y"].some(axis =>
    expectedRanges[axis].exactMatches.some(match => !match.eligible || match.outOfRangeRows.length));
  const status = (incompleteRows.length || invalidRows.length)
    ? "ENTRY_ISSUES"
    : complete.length === 0
      ? "NO_DATA"
      : (duplicatePairs.length || outliers.length || hasSourceRangeReview)
        ? "REVIEW_FLAGS"
        : "NO_AUTOMATIC_FLAGS";

  return {
    status,
    rowCount: rows.length,
    completePairCount: complete.length,
    emptyRows,
    incompleteRows,
    invalidRows,
    duplicatePairs,
    repeatedXGroups,
    outliers,
    expectedRanges,
    warnings,
    notes
  };
}


/**
 * Exploratory ordinary least-squares fit for learner-entered paired data.
 * All complete numeric pairs are retained, including duplicate and IQR-flagged
 * observations. This is descriptive mathematics, not a validated scientific
 * law, causal model, expected range, or basis for extrapolation.
 */
export function fitExploratoryLinearTrend(dataset) {
  const rows = Array.isArray(dataset?.pairs) ? dataset.pairs : [];
  const complete = [];
  const excludedRows = [];

  rows.forEach((pair, index) => {
    const x = readFiniteNumber(typeof pair?.x === "string" ? pair.x : "");
    const y = readFiniteNumber(typeof pair?.y === "string" ? pair.y : "");
    if (x === null || y === null) {
      excludedRows.push(index + 1);
      return;
    }
    complete.push({row: index + 1, x, y});
  });

  const base = {sampleCount: complete.length, excludedRows};
  if (complete.length < 3) {
    return {
      status: "INSUFFICIENT_DATA",
      ...base,
      notes: ["At least three complete finite X–Y pairs are required. No fit or prediction was produced."]
    };
  }

  const xScale = complete.reduce((maximum, entry) => Math.max(maximum, Math.abs(entry.x)), 0);
  const yMagnitude = complete.reduce((maximum, entry) => Math.max(maximum, Math.abs(entry.y)), 0);
  const yScale = yMagnitude || 1;
  if (xScale === 0) {
    return {
      status: "NO_X_VARIATION",
      ...base,
      notes: ["All complete X values are zero. A slope cannot be estimated without X variation."]
    };
  }

  // Normalize before sums/products to reduce overflow and cancellation risk.
  const xValues = complete.map(entry => entry.x / xScale);
  const yValues = complete.map(entry => entry.y / yScale);
  const meanX = xValues.reduce((sum, value) => sum + value, 0) / xValues.length;
  const meanY = yValues.reduce((sum, value) => sum + value, 0) / yValues.length;
  const centered = complete.map((entry, index) => ({
    ...entry,
    x: xValues[index],
    y: yValues[index],
    dx: xValues[index] - meanX,
    dy: yValues[index] - meanY
  }));
  const sxx = centered.reduce((sum, entry) => sum + entry.dx * entry.dx, 0);
  const sxy = centered.reduce((sum, entry) => sum + entry.dx * entry.dy, 0);
  const syy = centered.reduce((sum, entry) => sum + entry.dy * entry.dy, 0);

  if (!(sxx > 0) || !Number.isFinite(sxx)) {
    return {
      status: "NO_X_VARIATION",
      ...base,
      notes: ["The complete X values have no numerically usable variation. No fit was produced."]
    };
  }

  const normalizedSlope = sxy / sxx;
  const normalizedIntercept = meanY - normalizedSlope * meanX;
  const slope = normalizedSlope * (yScale / xScale);
  const intercept = normalizedIntercept * yScale;
  const pearsonR = syy > 0 ? sxy / Math.sqrt(sxx * syy) : null;
  const rSquared = pearsonR === null ? null : Math.max(0, Math.min(1, pearsonR * pearsonR));
  const predictedPoints = centered.map(entry => {
    const predictedNormalized = normalizedIntercept + normalizedSlope * entry.x;
    const predictedY = predictedNormalized * yScale;
    const residual = (entry.y - predictedNormalized) * yScale;
    return {row: entry.row, x: entry.x * xScale, y: entry.y * yScale, predictedY, residual};
  });
  const rmseNormalized = Math.sqrt(
    predictedPoints.reduce((sum, point) => sum + (point.residual / yScale) ** 2, 0) /
    predictedPoints.length
  );
  const rmse = rmseNormalized * yScale;
  const xMinimum = Math.min(...complete.map(entry => entry.x));
  const xMaximum = Math.max(...complete.map(entry => entry.x));
  const lineStartY = (normalizedIntercept + normalizedSlope * (xMinimum / xScale)) * yScale;
  const lineEndY = (normalizedIntercept + normalizedSlope * (xMaximum / xScale)) * yScale;
  const numericResults = [slope, intercept, rmse, lineStartY, lineEndY,
    ...predictedPoints.flatMap(point => [point.predictedY, point.residual])];
  if (!numericResults.every(Number.isFinite) ||
      (pearsonR !== null && !Number.isFinite(pearsonR))) {
    return {
      status: "NUMERIC_LIMIT",
      ...base,
      notes: ["The entered magnitudes exceed the stable numeric range for this exploratory fit. Raw readings were retained; no result was emitted."]
    };
  }

  const notes = [
    "Ordinary least-squares line fitted to all complete finite pairs in the observed X range only.",
    "Duplicate pairs and statistically flagged observations are retained in the fit; review their context before interpretation.",
    "This descriptive fit does not prove causation, verify a scientific law, validate a method, or authorize extrapolation.",
    "No confidence interval, significance test, physical allowable range, or scientific approval is calculated."
  ];
  if (excludedRows.length) {
    notes.push("Incomplete or non-finite pairs at row(s) " + excludedRows.join(", ") + " were excluded from the fit but not changed or deleted.");
  }
  if (pearsonR === null) {
    notes.push("Y has zero variation; Pearson r and R² are undefined for this dataset.");
  }

  return {
    status: "READY",
    ...base,
    slope,
    intercept,
    pearsonR,
    rSquared,
    rmse,
    points: predictedPoints,
    line: {x1: xMinimum, x2: xMaximum, y1: lineStartY, y2: lineEndY},
    notes
  };
}
