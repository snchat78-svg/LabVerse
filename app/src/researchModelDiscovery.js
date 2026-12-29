const NUMERIC_TEXT = /^[+-]?(?:(?:\d+(?:\.\d*)?)|(?:\.\d+))(?:[eE][+-]?\d+)?$/;
const MINIMUM_PAIRS = 6;
const MINIMUM_UNIQUE_X = 4;
const MINIMUM_RELATIVE_IMPROVEMENT = 0.1;

function readFiniteNumber(value) {
  if (typeof value !== "string") return null;
  const text = value.trim();
  if (!text || !NUMERIC_TEXT.test(text)) return null;
  const number = Number(text);
  return Number.isFinite(number) ? (Object.is(number, -0) ? 0 : number) : null;
}
function completePairs(dataset) {
  const rows = [], excludedRows = [];
  (Array.isArray(dataset?.pairs) ? dataset.pairs : []).forEach((pair, index) => {
    const x = readFiniteNumber(pair?.x), y = readFiniteNumber(pair?.y);
    if (x === null || y === null) excludedRows.push(index + 1);
    else rows.push({row:index + 1, x, y});
  });
  return {rows, excludedRows};
}
function solveLinearSystem(matrix, vector) {
  const size = vector.length;
  const augmented = matrix.map((row, index) => [...row, vector[index]]);
  for (let column = 0; column < size; column++) {
    let pivot = column;
    for (let row = column + 1; row < size; row++) {
      if (Math.abs(augmented[row][column]) > Math.abs(augmented[pivot][column])) pivot = row;
    }
    if (!Number.isFinite(augmented[pivot][column]) || Math.abs(augmented[pivot][column]) < 1e-12) return null;
    [augmented[column], augmented[pivot]] = [augmented[pivot], augmented[column]];
    const divisor = augmented[column][column];
    for (let entry = column; entry <= size; entry++) augmented[column][entry] /= divisor;
    for (let row = 0; row < size; row++) {
      if (row === column) continue;
      const factor = augmented[row][column];
      for (let entry = column; entry <= size; entry++) augmented[row][entry] -= factor * augmented[column][entry];
    }
  }
  const solution = augmented.map(row => row[size]);
  return solution.every(Number.isFinite) ? solution : null;
}
function fitPolynomial(rows, degree) {
  if (degree === 0) {
    const mean = rows.reduce((sum, row) => sum + row.y, 0) / rows.length;
    return Number.isFinite(mean) ? {coefficients:[mean], center:0, scale:1} : null;
  }
  const uniqueX = new Set(rows.map(row => row.x)), terms = degree + 1;
  if (uniqueX.size < terms) return null;
  const center = rows.reduce((sum, row) => sum + row.x, 0) / rows.length;
  const scale = Math.max(...rows.map(row => Math.abs(row.x - center)));
  if (!Number.isFinite(center) || !Number.isFinite(scale) || scale <= 0) return null;
  const matrix = Array.from({length:terms}, () => Array(terms).fill(0));
  const vector = Array(terms).fill(0);
  for (const row of rows) {
    const z = (row.x - center) / scale;
    const powers = Array(terms * 2 - 1).fill(1);
    for (let power = 1; power < powers.length; power++) powers[power] = powers[power - 1] * z;
    if (!powers.every(Number.isFinite)) return null;
    for (let left = 0; left < terms; left++) {
      vector[left] += row.y * powers[left];
      for (let right = 0; right < terms; right++) matrix[left][right] += powers[left + right];
    }
  }
  const coefficients = solveLinearSystem(matrix, vector);
  return coefficients && coefficients.every(Number.isFinite) ? {coefficients, center, scale} : null;
}
function predict(model, x) {
  const z = (x - model.center) / model.scale;
  let value = 0;
  for (let index = model.coefficients.length - 1; index >= 0; index--) value = value * z + model.coefficients[index];
  return Number.isFinite(value) ? value : null;
}
function crossValidatedRmse(rows, degree) {
  let squaredError = 0;
  for (let index = 0; index < rows.length; index++) {
    const training = rows.filter((_, candidateIndex) => candidateIndex !== index);
    const model = fitPolynomial(training, degree);
    if (!model) return null;
    const predicted = predict(model, rows[index].x);
    if (predicted === null) return null;
    const error = rows[index].y - predicted;
    squaredError += error * error;
    if (!Number.isFinite(squaredError)) return null;
  }
  const result = Math.sqrt(squaredError / rows.length);
  return Number.isFinite(result) ? result : null;
}
function displayNumber(value) {
  return Number(value.toPrecision(6)).toString();
}

/**
 * Compare constant, linear and quadratic empirical descriptions with leave-one-out
 * cross-validation. The result is a candidate for independent confirmation, never
 * a verified law, causal explanation or validated physical model.
 */
export function discoverCandidateEmpiricalModel(dataset) {
  const {rows, excludedRows} = completePairs(dataset);
  const uniqueX = new Set(rows.map(row => row.x));
  const notes = [
    "Leave-one-out validation reuses the entered dataset; it is an internal model-comparison check, not independent external validation.",
    "A candidate relationship is not a scientific law, proof of causation or an approved physical model.",
    "Keep all raw observations unchanged. Confirm the candidate on new, independently collected data before generalising."
  ];
  if (rows.length < MINIMUM_PAIRS || uniqueX.size < MINIMUM_UNIQUE_X) {
    return {
      status:"NEEDS_MORE_DATA", sampleCount:rows.length, uniqueXCount:uniqueX.size,
      excludedRows, comparisons:[], candidate:null,
      notes:["At least " + MINIMUM_PAIRS + " complete pairs and " + MINIMUM_UNIQUE_X + " distinct X values are required for this limited comparison.", ...notes]
    };
  }
  const baselineRmse = crossValidatedRmse(rows, 0);
  const linearRmse = crossValidatedRmse(rows, 1);
  const quadraticRmse = crossValidatedRmse(rows, 2);
  if ([baselineRmse, linearRmse, quadraticRmse].some(value => value === null)) {
    return {
      status:"NUMERIC_LIMIT", sampleCount:rows.length, uniqueXCount:uniqueX.size,
      excludedRows, comparisons:[], candidate:null,
      notes:["The entered values do not support a stable comparison of all candidate models.", ...notes]
    };
  }
  const comparisons = [
    {id:"constant", label:"Constant baseline", cvRmse:baselineRmse, parameterCount:1},
    {id:"linear", label:"Linear relationship", cvRmse:linearRmse, parameterCount:2},
    {id:"quadratic", label:"Curved (quadratic) relationship", cvRmse:quadraticRmse, parameterCount:3}
  ];
  const linearImproves = baselineRmse > 0 && linearRmse <= baselineRmse * (1 - MINIMUM_RELATIVE_IMPROVEMENT);
  const quadraticImproves = baselineRmse > 0 && quadraticRmse <= baselineRmse * (1 - MINIMUM_RELATIVE_IMPROVEMENT);
  let selectedId = null;
  if (quadraticImproves && (!linearImproves || quadraticRmse < linearRmse * (1 - MINIMUM_RELATIVE_IMPROVEMENT))) selectedId = "quadratic";
  else if (linearImproves) selectedId = "linear";
  if (!selectedId) {
    return {
      status:"NO_CLEAR_PATTERN", sampleCount:rows.length, uniqueXCount:uniqueX.size,
      excludedRows, comparisons, candidate:null,
      notes:["Neither relationship model improved leave-one-out RMSE over the constant baseline by the predeclared 10% threshold. This does not prove that no relationship exists.", ...notes]
    };
  }
  const degree = selectedId === "linear" ? 1 : 2;
  const fitted = fitPolynomial(rows, degree);
  if (!fitted) {
    return {
      status:"NUMERIC_LIMIT", sampleCount:rows.length, uniqueXCount:uniqueX.size,
      excludedRows, comparisons, candidate:null,
      notes:["The selected model could not be stably refitted on all complete rows.", ...notes]
    };
  }
  const formula = selectedId === "linear"
    ? "y = " + displayNumber(fitted.coefficients[0]) + " + " + displayNumber(fitted.coefficients[1]) + "·z"
    : "y = " + displayNumber(fitted.coefficients[0]) + " + " + displayNumber(fitted.coefficients[1]) + "·z + " + displayNumber(fitted.coefficients[2]) + "·z²";
  const candidate = {
    id:selectedId,
    label:selectedId === "linear" ? "Linear relationship candidate" : "Curved (quadratic) relationship candidate",
    coefficients:fitted.coefficients,
    xCenter:fitted.center,
    xScale:fitted.scale,
    minimumX:Math.min(...rows.map(row => row.x)),
    maximumX:Math.max(...rows.map(row => row.x)),
    equation:formula + "; z = (X − " + displayNumber(fitted.center) + ") / " + displayNumber(fitted.scale),
    cvRmse:selectedId === "linear" ? linearRmse : quadraticRmse
  };
  return {
    status:"CANDIDATE_NEEDS_CONFIRMATION", sampleCount:rows.length, uniqueXCount:uniqueX.size,
    excludedRows, comparisons, candidate,
    notes:[
      candidate.label + " cleared the internal 10% RMSE comparison threshold against the constant baseline.",
      "The equation is restricted to the observed X interval; it must not be extrapolated or treated as a universal rule.",
      ...notes
    ]
  };
}
