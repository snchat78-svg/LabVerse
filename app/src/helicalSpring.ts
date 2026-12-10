export type SpringOscillationReading = {
  totalSuspendedMassKg: number;
  meanPointerPositionCm: number;
  oscillationCount: number;
  timesSeconds: [number, number, number];
};

export type HelicalSpringInput = {
  stopwatchLeastCountSeconds: number;
  scaleLeastCountCm: number;
  teacherApprovedMaxTotalMassKg: number;
  readings: SpringOscillationReading[];
};

export type HelicalSpringPoint = SpringOscillationReading & {
  meanTimeSeconds: number;
  periodSeconds: number;
  periodSquaredSeconds2: number;
  timeSampleStandardDeviationSeconds: number;
  periodSampleStandardDeviationSeconds: number;
};

export type HelicalSpringPairResult = {
  firstMassKg: number;
  secondMassKg: number;
  firstPeriodSquaredSeconds2: number;
  secondPeriodSquaredSeconds2: number;
  forceConstantNPerM: number;
};

export type HelicalSpringResult = {
  points: HelicalSpringPoint[];
  minimumTimingSeconds: number;
  slopeSeconds2PerKg: number;
  interceptSeconds2: number;
  graphForceConstantNPerM: number;
  effectiveMassKg: number | null;
  negativeMassInterceptKg: number | null;
  rSquared: number | null;
  pairResults: HelicalSpringPairResult[];
  meanPairForceConstantNPerM: number;
  pairVsGraphDifferencePercent: number;
};

export type HelicalSpringCalculation =
  | { valid: true; result: HelicalSpringResult }
  | { valid: false; error: string };

const FOUR_PI_SQUARED = 4 * Math.PI * Math.PI;

function sampleStandardDeviation(values: number[]): number {
  if (values.length < 2) return 0;
  const mean = values.reduce((sum, value) => sum + value, 0) / values.length;
  const variance = values.reduce((sum, value) => sum + (value - mean) ** 2, 0) / (values.length - 1);
  return Math.sqrt(variance);
}

function fitLine(points: Array<{ x: number; y: number }>): {
  slope: number; intercept: number; rSquared: number | null;
} | null {
  if (points.length < 3 || !points.every(point => Number.isFinite(point.x) && Number.isFinite(point.y))) return null;
  const meanX = points.reduce((sum, point) => sum + point.x, 0) / points.length;
  const meanY = points.reduce((sum, point) => sum + point.y, 0) / points.length;
  const spreadX = points.reduce((sum, point) => sum + (point.x - meanX) ** 2, 0);
  if (!Number.isFinite(spreadX) || spreadX <= Number.EPSILON) return null;
  const covariance = points.reduce((sum, point) => sum + (point.x - meanX) * (point.y - meanY), 0);
  const slope = covariance / spreadX;
  const intercept = meanY - slope * meanX;
  const total = points.reduce((sum, point) => sum + (point.y - meanY) ** 2, 0);
  const residual = points.reduce((sum, point) => {
    const error = point.y - (intercept + slope * point.x);
    return sum + error * error;
  }, 0);
  const rSquared = total <= Number.EPSILON ? null : Math.max(0, Math.min(1, 1 - residual / total));
  if (!Number.isFinite(slope) || !Number.isFinite(intercept) ||
      (rSquared !== null && !Number.isFinite(rSquared))) return null;
  return { slope, intercept, rSquared };
}

export function calculateHelicalSpring(input: HelicalSpringInput): HelicalSpringCalculation {
  const { stopwatchLeastCountSeconds, scaleLeastCountCm, teacherApprovedMaxTotalMassKg } = input;
  if (![stopwatchLeastCountSeconds, scaleLeastCountCm, teacherApprovedMaxTotalMassKg].every(Number.isFinite) ||
      stopwatchLeastCountSeconds <= 0 || scaleLeastCountCm <= 0 || teacherApprovedMaxTotalMassKg <= 0) {
    return { valid: false, error: "Stopwatch least count, scale least count and teacher-approved maximum total suspended mass must all be positive." };
  }
  if (!Array.isArray(input.readings) || input.readings.length !== 3) {
    return { valid: false, error: "Enter three different total suspended masses, matching the three-load observation method." };
  }

  const minimumTimingSeconds = stopwatchLeastCountSeconds * 100;
  const points: HelicalSpringPoint[] = [];
  let previousMass = 0;
  for (const [index, reading] of input.readings.entries()) {
    const row = index + 1;
    if (![reading.totalSuspendedMassKg, reading.meanPointerPositionCm].every(Number.isFinite) ||
        reading.totalSuspendedMassKg <= previousMass || reading.meanPointerPositionCm <= 0) {
      return { valid: false, error: "Enter positive, increasing total suspended masses and positive mean pointer positions (row " + row + "). Include the hanger in the measured total mass." };
    }
    if (reading.totalSuspendedMassKg > teacherApprovedMaxTotalMassKg) {
      return { valid: false, error: "The total suspended mass in row " + row + " exceeds the teacher-approved maximum. Do not exceed the apparatus-specific limit." };
    }
    if (!Number.isInteger(reading.oscillationCount) || reading.oscillationCount < 1) {
      return { valid: false, error: "Number of complete oscillations must be a positive whole number (row " + row + ")." };
    }
    if (!Array.isArray(reading.timesSeconds) || reading.timesSeconds.length !== 3 ||
        !reading.timesSeconds.every(time => Number.isFinite(time) && time > minimumTimingSeconds)) {
      return { valid: false, error: "Each repeated time in row " + row + " must be greater than " +
        minimumTimingSeconds.toFixed(2) + " s for the entered stopwatch least count and the 1% timing target. Increase n and repeat the timing." };
    }
    const meanTimeSeconds = reading.timesSeconds.reduce((sum, time) => sum + time, 0) / 3;
    const periodSeconds = meanTimeSeconds / reading.oscillationCount;
    const timeSampleStandardDeviationSeconds = sampleStandardDeviation(reading.timesSeconds);
    const periodSquaredSeconds2 = periodSeconds * periodSeconds;
    if (![meanTimeSeconds, periodSeconds, periodSquaredSeconds2, timeSampleStandardDeviationSeconds].every(Number.isFinite) ||
        meanTimeSeconds <= 0 || periodSeconds <= 0) {
      return { valid: false, error: "The repeated timing values do not produce a finite period (row " + row + ")." };
    }
    points.push({
      ...reading,
      timesSeconds: [...reading.timesSeconds] as [number, number, number],
      meanTimeSeconds,
      periodSeconds,
      periodSquaredSeconds2,
      timeSampleStandardDeviationSeconds,
      periodSampleStandardDeviationSeconds: timeSampleStandardDeviationSeconds / reading.oscillationCount
    });
    previousMass = reading.totalSuspendedMassKg;
  }

  // The manual predicts increasing T² for increasing suspended mass. Reject a
  // non-monotonic sequence rather than hiding it behind a fitted line.
  for (let index = 1; index < points.length; index += 1) {
    if (points[index].periodSquaredSeconds2 <= points[index - 1].periodSquaredSeconds2) {
      return { valid: false, error: "T² must increase with the increasing suspended mass for this spring method. Recheck the mass, oscillation count and repeated times." };
    }
  }

  const fit = fitLine(points.map(point => ({
    x: point.totalSuspendedMassKg,
    y: point.periodSquaredSeconds2
  })));
  if (!fit || fit.slope <= 0) {
    return { valid: false, error: "The T²-versus-mass readings do not produce a positive finite straight-line slope." };
  }
  const graphForceConstantNPerM = FOUR_PI_SQUARED / fit.slope;
  const effectiveMassKg = fit.intercept > 0 ? fit.intercept / fit.slope : null;
  const negativeMassInterceptKg = fit.intercept > 0 ? -fit.intercept / fit.slope : null;
  if (!Number.isFinite(graphForceConstantNPerM) || graphForceConstantNPerM <= 0 ||
      (effectiveMassKg !== null && !Number.isFinite(effectiveMassKg))) {
    return { valid: false, error: "The fitted graph does not produce a finite positive spring constant." };
  }

  const pairResults: HelicalSpringPairResult[] = [];
  for (let first = 0; first < points.length; first += 1) {
    for (let second = first + 1; second < points.length; second += 1) {
      const deltaMass = points[second].totalSuspendedMassKg - points[first].totalSuspendedMassKg;
      const deltaPeriodSquared = points[second].periodSquaredSeconds2 - points[first].periodSquaredSeconds2;
      const forceConstantNPerM = FOUR_PI_SQUARED * deltaMass / deltaPeriodSquared;
      if (![deltaMass, deltaPeriodSquared, forceConstantNPerM].every(Number.isFinite) ||
          deltaMass <= 0 || deltaPeriodSquared <= 0 || forceConstantNPerM <= 0) {
        return { valid: false, error: "One or more pairwise loads do not yield a positive spring constant; inspect the observations." };
      }
      pairResults.push({
        firstMassKg: points[first].totalSuspendedMassKg,
        secondMassKg: points[second].totalSuspendedMassKg,
        firstPeriodSquaredSeconds2: points[first].periodSquaredSeconds2,
        secondPeriodSquaredSeconds2: points[second].periodSquaredSeconds2,
        forceConstantNPerM
      });
    }
  }
  const meanPairForceConstantNPerM = pairResults.reduce((sum, pair) => sum + pair.forceConstantNPerM, 0) / pairResults.length;
  const pairVsGraphDifferencePercent = ((meanPairForceConstantNPerM - graphForceConstantNPerM) /
    graphForceConstantNPerM) * 100;
  if (![meanPairForceConstantNPerM, pairVsGraphDifferencePercent].every(Number.isFinite)) {
    return { valid: false, error: "The pairwise spring-constant comparison is not finite." };
  }

  return {
    valid: true,
    result: {
      points,
      minimumTimingSeconds,
      slopeSeconds2PerKg: fit.slope,
      interceptSeconds2: fit.intercept,
      graphForceConstantNPerM,
      effectiveMassKg,
      negativeMassInterceptKg,
      rSquared: fit.rSquared,
      pairResults,
      meanPairForceConstantNPerM,
      pairVsGraphDifferencePercent
    }
  };
}

export function formatSpringValue(value: number, decimals = 6): string {
  return Number.isFinite(value) ? value.toFixed(decimals) : "—";
}
