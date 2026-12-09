export type PendulumRegression = {
  slope: number;
  intercept: number;
  rSquared: number;
};

export type PendulumReading = {
  lengthMetres: number;
  periodSeconds: number;
  periodSquaredSeconds: number;
};

export type PendulumSummary = {
  regression: PendulumRegression;
  secondsPendulumLengthMetres: number;
  apparentGravity: number;
  withinMeasuredLengthRange: boolean;
};

function rounded(value: number): number {
  return Math.round((value + Number.EPSILON) * 1_000_000) / 1_000_000;
}

export function calculateEffectiveLengthCm(
  stringLengthCm: number,
  bobRadiusCm: number,
  hookLengthCm: number
): number | null {
  if (!Number.isFinite(stringLengthCm) || stringLengthCm <= 0 ||
      !Number.isFinite(bobRadiusCm) || bobRadiusCm <= 0 ||
      !Number.isFinite(hookLengthCm) || hookLengthCm <= 0) return null;
  const result = stringLengthCm + bobRadiusCm + hookLengthCm;
  return Number.isFinite(result) && result > 0 ? rounded(result) : null;
}

export function calculateMeanElapsedTime(repeatedTimes: number[]): number | null {
  if (repeatedTimes.length !== 3 ||
      repeatedTimes.some(time => !Number.isFinite(time) || time <= 0)) return null;
  return rounded(repeatedTimes.reduce((sum, time) => sum + time, 0) / repeatedTimes.length);
}

export function calculatePendulumPeriod(meanElapsedTime: number, oscillations: number): number | null {
  if (!Number.isFinite(meanElapsedTime) || meanElapsedTime <= 0 ||
      !Number.isInteger(oscillations) || oscillations <= 0) return null;
  const period = meanElapsedTime / oscillations;
  return Number.isFinite(period) && period > 0 ? rounded(period) : null;
}

export function fitLinearRelationship(
  xValues: number[],
  yValues: number[]
): PendulumRegression | null {
  if (xValues.length < 6 || xValues.length !== yValues.length ||
      xValues.some(value => !Number.isFinite(value)) ||
      yValues.some(value => !Number.isFinite(value))) return null;
  const meanX = xValues.reduce((sum, value) => sum + value, 0) / xValues.length;
  const meanY = yValues.reduce((sum, value) => sum + value, 0) / yValues.length;
  const sxx = xValues.reduce((sum, value) => sum + (value - meanX) ** 2, 0);
  if (!Number.isFinite(sxx) || sxx <= 0) return null;
  const sxy = xValues.reduce((sum, value, index) =>
    sum + (value - meanX) * (yValues[index] - meanY), 0);
  const slope = sxy / sxx;
  const intercept = meanY - slope * meanX;
  if (!Number.isFinite(slope) || slope <= 0 || !Number.isFinite(intercept)) return null;
  const totalSquares = yValues.reduce((sum, value) => sum + (value - meanY) ** 2, 0);
  const residualSquares = xValues.reduce((sum, value, index) => {
    const residual = yValues[index] - (intercept + slope * value);
    return sum + residual * residual;
  }, 0);
  const rSquared = totalSquares <= Number.EPSILON ? 1 : 1 - residualSquares / totalSquares;
  return {
    slope: rounded(slope),
    intercept: rounded(intercept),
    rSquared: rounded(Math.max(0, Math.min(1, rSquared)))
  };
}

export function summarizeSimplePendulum(readings: PendulumReading[]): PendulumSummary | null {
  if (readings.length < 6 ||
      readings.some(point => !Number.isFinite(point.lengthMetres) || point.lengthMetres <= 0 ||
        !Number.isFinite(point.periodSeconds) || point.periodSeconds <= 0 ||
        !Number.isFinite(point.periodSquaredSeconds) || point.periodSquaredSeconds <= 0)) return null;
  const regression = fitLinearRelationship(
    readings.map(point => point.lengthMetres),
    readings.map(point => point.periodSquaredSeconds)
  );
  if (!regression) return null;
  const secondsPendulumLengthMetres = (4 - regression.intercept) / regression.slope;
  const apparentGravity = 4 * Math.PI * Math.PI / regression.slope;
  if (!Number.isFinite(secondsPendulumLengthMetres) || secondsPendulumLengthMetres <= 0 ||
      !Number.isFinite(apparentGravity) || apparentGravity <= 0) return null;
  const lengths = readings.map(point => point.lengthMetres);
  const minLength = Math.min(...lengths);
  const maxLength = Math.max(...lengths);
  return {
    regression,
    secondsPendulumLengthMetres: rounded(secondsPendulumLengthMetres),
    apparentGravity: rounded(apparentGravity),
    withinMeasuredLengthRange: secondsPendulumLengthMetres >= minLength &&
      secondsPendulumLengthMetres <= maxLength
  };
}

export function formatPendulumValue(value: number, decimals = 6): string {
  if (!Number.isFinite(value)) return "—";
  return Number(rounded(value).toFixed(decimals)).toString();
}
