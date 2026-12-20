const NUMERIC_TEXT = /^[+-]?(?:(?:\d+(?:\.\d*)?)|(?:\.\d+))(?:[eE][+-]?\d+)?$/;

function readFiniteNumber(value) {
  if (typeof value !== "string") return null;
  const text = value.trim();
  if (!text || !NUMERIC_TEXT.test(text)) return null;
  const number = Number(text);
  return Number.isFinite(number) ? (Object.is(number, -0) ? 0 : number) : null;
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

/**
 * Review paired numeric observations without mutating the source.
 * Repeated X values are kept as possible replicates; only exact numeric X–Y duplicates
 * are flagged as duplicate pairs. IQR findings are prompts for human review, not errors.
 */
export function reviewResearchDataset(dataset) {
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
  const outliers = [...xScreen.outliers, ...yScreen.outliers];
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

  const status = (incompleteRows.length || invalidRows.length)
    ? "ENTRY_ISSUES"
    : complete.length === 0
      ? "NO_DATA"
      : (duplicatePairs.length || outliers.length)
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
    warnings,
    notes
  };
}
