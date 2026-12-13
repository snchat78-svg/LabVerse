export type SpherometerScaleDirection = "above" | "below";
export type SpherometerUnit = "mm" | "cm";

const EPSILON = 1e-9;

function clean(value: number): number {
  return Math.round((value + Number.EPSILON) * 1_000_000_000) / 1_000_000_000;
}

export function calculateSpherometerPitch(distanceMoved: number, completeRotations: number): number | null {
  if (!Number.isFinite(distanceMoved) || distanceMoved <= 0) return null;
  if (!Number.isInteger(completeRotations) || completeRotations < 1 || completeRotations > 10000) return null;
  return clean(distanceMoved / completeRotations);
}

export function calculateSpherometerLeastCount(pitch: number, circularDivisionCount: number): number | null {
  if (!Number.isFinite(pitch) || pitch <= 0) return null;
  if (!Number.isInteger(circularDivisionCount) || circularDivisionCount < 2 || circularDivisionCount > 10000) return null;
  return clean(pitch / circularDivisionCount);
}

/**
 * The circular scale may lie above or below the main-scale reference line.
 * Below-zero readings use the signed wrapped count (division - N).
 */
export function calculateSpherometerScaleReading(
  smallestMainDivision: number,
  mainScaleReading: number,
  circularScaleDivision: number,
  leastCount: number,
  circularDivisionCount: number,
  direction: SpherometerScaleDirection
): number | null {
  if (!Number.isFinite(smallestMainDivision) || smallestMainDivision <= 0) return null;
  if (!Number.isFinite(mainScaleReading) || mainScaleReading < 0) return null;
  const mainSteps = mainScaleReading / smallestMainDivision;
  if (Math.abs(mainSteps - Math.round(mainSteps)) > EPSILON) return null;
  if (!Number.isFinite(leastCount) || leastCount <= 0) return null;
  if (!Number.isInteger(circularDivisionCount) || circularDivisionCount < 2 || circularDivisionCount > 10000) return null;
  if (!Number.isInteger(circularScaleDivision) || circularScaleDivision < 0 || circularScaleDivision >= circularDivisionCount) return null;
  if (direction !== "above" && direction !== "below") return null;
  const signedDivisions = direction === "above"
    ? circularScaleDivision
    : circularScaleDivision - circularDivisionCount;
  const reading = clean(mainScaleReading + signedDivisions * leastCount);
  if (reading < -EPSILON) return null;
  return Math.max(0, reading);
}

export function calculateSpherometerSagitta(sphericalReading: number, planeReading: number): number | null {
  if (!Number.isFinite(sphericalReading) || sphericalReading < 0 ||
      !Number.isFinite(planeReading) || planeReading < 0) return null;
  const sagitta = clean(Math.abs(sphericalReading - planeReading));
  return sagitta > 0 ? sagitta : null;
}

export function meanSpherometerValue(values: number[], minimumCount: number): number | null {
  if (!Number.isInteger(minimumCount) || minimumCount < 1 ||
      values.length < minimumCount ||
      values.some(value => !Number.isFinite(value) || value <= 0)) return null;
  return clean(values.reduce((sum, value) => sum + value, 0) / values.length);
}

/** Exact spherical-cap radius relation; the h/2 term is deliberately retained. */
export function calculateSpherometerRadius(meanLegSpacing: number, meanSagitta: number): number | null {
  if (!Number.isFinite(meanLegSpacing) || meanLegSpacing <= 0 ||
      !Number.isFinite(meanSagitta) || meanSagitta <= 0) return null;
  return clean((meanLegSpacing * meanLegSpacing) / (6 * meanSagitta) + meanSagitta / 2);
}

export function formatSpherometerValue(value: number): string {
  if (!Number.isFinite(value)) return "—";
  return Number(clean(value).toFixed(9)).toString();
}

export function convertSpherometerLengthText(value: string, from: SpherometerUnit, to: SpherometerUnit): string {
  if (!value.trim()) return value;
  const parsed = Number(value);
  if (!Number.isFinite(parsed)) return value;
  const converted = from === "mm" && to === "cm" ? parsed / 10 : from === "cm" && to === "mm" ? parsed * 10 : parsed;
  return formatSpherometerValue(converted);
}
