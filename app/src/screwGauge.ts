export type ScrewMeasurementUnit = "mm" | "cm";
export type ScrewZeroDirection = "none" | "positive" | "negative";

export type ScrewGaugeReadingInput = {
  linearScaleReading: number;
  circularScaleDivision: number;
};

export type ScrewGaugeReadingResult =
  | {
      ok: true;
      circularScaleReading: number;
      observedReading: number;
      zeroError: number;
      correctedReading: number;
    }
  | { ok: false; error: string };

const EPSILON = 1e-9;

function clean(value: number): number {
  return Math.round((value + Number.EPSILON) * 1_000_000_000) / 1_000_000_000;
}

export function calculatePitch(distanceMoved: number, completeRotations: number): number | null {
  if (!Number.isFinite(distanceMoved) || distanceMoved <= 0) return null;
  if (!Number.isInteger(completeRotations) || completeRotations < 1 || completeRotations > 10000) return null;
  return clean(distanceMoved / completeRotations);
}

export function calculateLeastCount(pitch: number, circularDivisionCount: number): number | null {
  if (!Number.isFinite(pitch) || pitch <= 0) return null;
  if (!Number.isInteger(circularDivisionCount) || circularDivisionCount < 2 || circularDivisionCount > 10000) return null;
  return clean(pitch / circularDivisionCount);
}

/** Negative screw-gauge zero error uses the wrapped count: N minus the aligned division. */
export function calculateSignedZeroError(
  leastCount: number,
  direction: ScrewZeroDirection,
  alignedDivision: number,
  circularDivisionCount: number
): number | null {
  if (!Number.isFinite(leastCount) || leastCount <= 0) return null;
  if (!Number.isInteger(circularDivisionCount) || circularDivisionCount < 2 || circularDivisionCount > 10000) return null;
  if (!Number.isInteger(alignedDivision) || alignedDivision < 0 || alignedDivision >= circularDivisionCount) return null;
  if (direction === "none") return 0;
  if (direction !== "positive" && direction !== "negative") return null;
  if (alignedDivision === 0) return null;
  const signedDivisions = direction === "positive"
    ? alignedDivision
    : -(circularDivisionCount - alignedDivision);
  return clean(signedDivisions * leastCount);
}

export function calculateScrewGaugeReading(
  linearScaleDivision: number,
  leastCount: number,
  zeroError: number,
  circularDivisionCount: number,
  input: ScrewGaugeReadingInput
): ScrewGaugeReadingResult {
  if (!Number.isFinite(linearScaleDivision) || linearScaleDivision <= 0) {
    return { ok: false, error: "Smallest linear-scale division must be positive." };
  }
  if (!Number.isFinite(leastCount) || leastCount <= 0 || !Number.isFinite(zeroError)) {
    return { ok: false, error: "Check the pitch, circular divisions and zero check first." };
  }
  if (!Number.isInteger(circularDivisionCount) || circularDivisionCount < 2 || circularDivisionCount > 10000) {
    return { ok: false, error: "Circular-scale divisions must be an integer from 2 to 10,000." };
  }
  if (!Number.isFinite(input.linearScaleReading) || input.linearScaleReading < 0) {
    return { ok: false, error: "Linear-scale reading must be zero or positive." };
  }
  const linearSteps = input.linearScaleReading / linearScaleDivision;
  if (Math.abs(linearSteps - Math.round(linearSteps)) > EPSILON) {
    return { ok: false, error: "Linear-scale reading must fall on a marked linear-scale division." };
  }
  if (!Number.isInteger(input.circularScaleDivision) ||
      input.circularScaleDivision < 0 ||
      input.circularScaleDivision >= circularDivisionCount) {
    return {
      ok: false,
      error: "Circular division must be an integer from 0 to " + (circularDivisionCount - 1) + "."
    };
  }

  const circularScaleReading = clean(input.circularScaleDivision * leastCount);
  const observedReading = clean(input.linearScaleReading + circularScaleReading);
  const correctedReading = clean(observedReading - zeroError);
  if (correctedReading < -EPSILON) {
    return { ok: false, error: "Zero correction would make this dimension negative; check the zero-error entry." };
  }
  return {
    ok: true,
    circularScaleReading,
    observedReading,
    zeroError: clean(zeroError),
    correctedReading: Math.max(0, correctedReading)
  };
}

export function meanMeasurement(values: number[], minimumCount: number): number | null {
  if (!Number.isInteger(minimumCount) || minimumCount < 1 ||
      values.length < minimumCount ||
      values.some(value => !Number.isFinite(value) || value < 0)) return null;
  return clean(values.reduce((sum, value) => sum + value, 0) / values.length);
}

export function formatScrewMeasurement(value: number): string {
  if (!Number.isFinite(value)) return "—";
  return Number(clean(value).toFixed(9)).toString();
}

export function convertScrewMeasurementText(
  value: string,
  from: ScrewMeasurementUnit,
  to: ScrewMeasurementUnit
): string {
  if (value.trim() === "" || from === to) return value;
  const parsed = Number(value);
  if (!Number.isFinite(parsed)) return value;
  return formatScrewMeasurement(from === "mm" ? parsed / 10 : parsed * 10);
}

export function convertScrewAreaText(
  value: string,
  from: ScrewMeasurementUnit,
  to: ScrewMeasurementUnit
): string {
  if (value.trim() === "" || from === to) return value;
  const parsed = Number(value);
  if (!Number.isFinite(parsed)) return value;
  return formatScrewMeasurement(from === "mm" ? parsed / 100 : parsed * 100);
}
