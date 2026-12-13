export type MeasurementUnit = "mm" | "cm";
export type ZeroErrorDirection = "none" | "positive" | "negative";

export type VernierConfiguration = {
  mainScaleDivision: number;
  vernierDivisionCount: number;
  zeroErrorDirection: ZeroErrorDirection;
  zeroErrorCoincidence: number;
};

export type VernierReadingInput = {
  mainScaleReading: number;
  vernierCoincidence: number;
};

export type VernierReadingResult =
  | {
      ok: true;
      leastCount: number;
      vernierScaleReading: number;
      observedReading: number;
      zeroError: number;
      correctedReading: number;
    }
  | { ok: false; error: string };

const EPSILON = 1e-8;

function clean(value: number): number {
  return Math.round((value + Number.EPSILON) * 1_000_000_000) / 1_000_000_000;
}

export function calculateLeastCount(
  mainScaleDivision: number,
  vernierDivisionCount: number
): number | null {
  if (!Number.isFinite(mainScaleDivision) || mainScaleDivision <= 0) return null;
  if (!Number.isInteger(vernierDivisionCount) ||
      vernierDivisionCount < 2 ||
      vernierDivisionCount > 1000) return null;
  return clean(mainScaleDivision / vernierDivisionCount);
}

export function calculateSignedZeroError(
  leastCount: number,
  direction: ZeroErrorDirection,
  coincidingDivision: number,
  vernierDivisionCount: number
): number | null {
  if (!Number.isFinite(leastCount) || leastCount <= 0) return null;
  if (!Number.isInteger(vernierDivisionCount) ||
      vernierDivisionCount < 2 ||
      vernierDivisionCount > 1000) return null;
  if (!Number.isInteger(coincidingDivision) ||
      coincidingDivision < 0 ||
      coincidingDivision >= vernierDivisionCount) return null;
  if (direction === "none") return 0;
  if (direction !== "positive" && direction !== "negative") return null;
  const sign = direction === "positive" ? 1 : -1;
  return clean(sign * coincidingDivision * leastCount);
}

export function calculateVernierReading(
  configuration: VernierConfiguration,
  input: VernierReadingInput
): VernierReadingResult {
  const leastCount = calculateLeastCount(
    configuration.mainScaleDivision,
    configuration.vernierDivisionCount
  );
  if (leastCount === null) {
    return { ok: false, error: "Enter a positive main-scale division and 2–1,000 vernier divisions." };
  }
  if (!Number.isFinite(input.mainScaleReading) || input.mainScaleReading < 0) {
    return { ok: false, error: "Main-scale reading must be zero or a positive number." };
  }
  const mainScaleSteps = input.mainScaleReading / configuration.mainScaleDivision;
  if (Math.abs(mainScaleSteps - Math.round(mainScaleSteps)) > EPSILON) {
    return {
      ok: false,
      error: "Main-scale reading must fall on a main-scale division. Check the unit and scale value."
    };
  }
  if (!Number.isInteger(input.vernierCoincidence) ||
      input.vernierCoincidence < 0 ||
      input.vernierCoincidence >= configuration.vernierDivisionCount) {
    return {
      ok: false,
      error: `Vernier coincidence must be an integer from 0 to ${configuration.vernierDivisionCount - 1}.`
    };
  }
  const zeroError = calculateSignedZeroError(
    leastCount,
    configuration.zeroErrorDirection,
    configuration.zeroErrorCoincidence,
    configuration.vernierDivisionCount
  );
  if (zeroError === null) {
    return {
      ok: false,
      error: "Check the zero-error direction and its coinciding vernier division."
    };
  }

  const vernierScaleReading = clean(input.vernierCoincidence * leastCount);
  const observedReading = clean(input.mainScaleReading + vernierScaleReading);
  const correctedReading = clean(observedReading - zeroError);
  if (correctedReading < -EPSILON) {
    return {
      ok: false,
      error: "Zero correction makes this dimension negative. Recheck the readings and zero-error sign."
    };
  }

  return {
    ok: true,
    leastCount,
    vernierScaleReading,
    observedReading,
    zeroError,
    correctedReading: Math.max(0, correctedReading)
  };
}

export function meanCorrectedReading(values: number[]): number | null {
  if (values.length < 3 || values.some(value => !Number.isFinite(value) || value < 0)) {
    return null;
  }
  return clean(values.reduce((sum, value) => sum + value, 0) / values.length);
}

export function formatMeasurement(value: number): string {
  if (!Number.isFinite(value)) return "—";
  return Number(clean(value).toFixed(9)).toString();
}

export function convertMeasurementUnit(
  value: number,
  from: MeasurementUnit,
  to: MeasurementUnit
): number {
  if (from === to) return value;
  return clean(from === "mm" ? value / 10 : value * 10);
}

export function convertMeasurementText(
  value: string,
  from: MeasurementUnit,
  to: MeasurementUnit
): string {
  if (value.trim() === "") return "";
  const parsed = Number(value);
  if (!Number.isFinite(parsed)) return value;
  return formatMeasurement(convertMeasurementUnit(parsed, from, to));
}
