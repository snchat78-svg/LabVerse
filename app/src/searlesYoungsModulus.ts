export type SearleGaugeConfig = {
  pitchMm: number;
  circularDivisions: number;
  zeroErrorMm: number;
};

export type SearleDiameterReading = {
  position: number;
  direction: "A" | "B";
  mainScaleMm: number;
  circularDivision: number;
};

export type SearleLoadReading = {
  massKg: number;
  loadingMainScaleMm: number;
  loadingDivision: number;
  unloadingMainScaleMm: number;
  unloadingDivision: number;
};

export type SearleInput = {
  wireLengthM: number;
  localGravity: number;
  approvedMaxLoadKg: number;
  diameterGauge: SearleGaugeConfig;
  extensionMicrometer: SearleGaugeConfig;
  diameterReadings: SearleDiameterReading[];
  loadReadings: SearleLoadReading[];
};

export type SearlePoint = {
  massKg: number;
  forceN: number;
  loadingReadingMm: number;
  unloadingReadingMm: number;
  meanReadingMm: number;
};

export type SearleResult = {
  meanDiameterMm: number;
  radiusM: number;
  crossSectionAreaM2: number;
  diameterLeastCountMm: number;
  extensionLeastCountMm: number;
  correctedDiametersMm: number[];
  points: SearlePoint[];
  slopeMmPerN: number;
  interceptMm: number;
  extensionPerNewtonM: number;
  youngsModulusPa: number;
  rSquared: number | null;
  approvedMaxLoadKg: number;
};

export type SearleCalculation =
  | { valid: true; result: SearleResult }
  | { valid: false; error: string };

function validGauge(gauge: SearleGaugeConfig): boolean {
  return Number.isFinite(gauge.pitchMm) && gauge.pitchMm > 0 &&
    Number.isInteger(gauge.circularDivisions) && gauge.circularDivisions > 0 &&
    Number.isFinite(gauge.zeroErrorMm) &&
    Math.abs(gauge.zeroErrorMm) <= gauge.pitchMm;
}

function correctedReading(
  mainScaleMm: number,
  circularDivision: number,
  gauge: SearleGaugeConfig
): number | null {
  if (!Number.isFinite(mainScaleMm) || mainScaleMm < 0 ||
      !Number.isInteger(circularDivision) || circularDivision < 0 ||
      circularDivision >= gauge.circularDivisions) return null;
  const value = mainScaleMm +
    circularDivision * (gauge.pitchMm / gauge.circularDivisions) -
    gauge.zeroErrorMm;
  return Number.isFinite(value) ? value : null;
}

function fitLine(points: Array<{ x: number; y: number }>): {
  slope: number; intercept: number; rSquared: number | null;
} | null {
  if (points.length < 3 || !points.every(point => Number.isFinite(point.x) && Number.isFinite(point.y))) return null;
  const meanX = points.reduce((sum, point) => sum + point.x, 0) / points.length;
  const meanY = points.reduce((sum, point) => sum + point.y, 0) / points.length;
  const spreadX = points.reduce((sum, point) => sum + (point.x - meanX) ** 2, 0);
  if (!Number.isFinite(spreadX) || spreadX <= 1e-12) return null;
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

export function calculateSearleYoungsModulus(input: SearleInput): SearleCalculation {
  const { wireLengthM, localGravity, approvedMaxLoadKg, diameterGauge, extensionMicrometer } = input;
  if (![wireLengthM, localGravity, approvedMaxLoadKg].every(Number.isFinite) ||
      wireLengthM <= 0 || localGravity <= 0 || approvedMaxLoadKg <= 0) {
    return { valid: false, error: "Wire length, local gravity and the teacher-approved maximum load must all be positive." };
  }
  if (!validGauge(diameterGauge) || !validGauge(extensionMicrometer)) {
    return { valid: false, error: "Both instruments need a positive pitch, positive integer division count and a plausible signed zero error." };
  }
  if (input.diameterReadings.length !== 10) {
    return { valid: false, error: "Enter five wire positions, each measured in two mutually perpendicular directions (10 diameter readings)." };
  }
  const diameterKeys = new Set<string>();
  const correctedDiameters = input.diameterReadings.map(reading => {
    if (!Number.isInteger(reading.position) || reading.position < 1 || reading.position > 5 ||
        (reading.direction !== "A" && reading.direction !== "B")) return null;
    const key = reading.position + "-" + reading.direction;
    if (diameterKeys.has(key)) return null;
    diameterKeys.add(key);
    return correctedReading(reading.mainScaleMm, reading.circularDivision, diameterGauge);
  });
  if (correctedDiameters.some(value => value === null || value <= 0) || diameterKeys.size !== 10) {
    return { valid: false, error: "Each corrected wire diameter must be positive, finite and unique for its position/direction." };
  }
  const diameters = correctedDiameters as number[];
  const meanDiameterMm = diameters.reduce((sum, value) => sum + value, 0) / diameters.length;
  const radiusM = meanDiameterMm / 2000;
  const crossSectionAreaM2 = Math.PI * radiusM * radiusM;
  if (![meanDiameterMm, radiusM, crossSectionAreaM2].every(Number.isFinite) || crossSectionAreaM2 <= 0) {
    return { valid: false, error: "The measured diameter does not produce a valid wire cross-section." };
  }
  if (input.loadReadings.length !== 8) {
    return { valid: false, error: "Enter eight load observations, each with loading and unloading micrometer readings." };
  }
  let previousMass = 0;
  const points: SearlePoint[] = [];
  for (const [index, reading] of input.loadReadings.entries()) {
    if (!Number.isFinite(reading.massKg) || reading.massKg <= previousMass ||
        reading.massKg > approvedMaxLoadKg) {
      return { valid: false, error: "Load masses must increase strictly and remain at or below the teacher-approved maximum (row " + (index + 1) + ")." };
    }
    const loading = correctedReading(reading.loadingMainScaleMm, reading.loadingDivision, extensionMicrometer);
    const unloading = correctedReading(reading.unloadingMainScaleMm, reading.unloadingDivision, extensionMicrometer);
    if (loading === null || unloading === null) {
      return { valid: false, error: "Loading and unloading readings need valid main-scale values and circular divisions (row " + (index + 1) + ")." };
    }
    const meanReadingMm = (loading + unloading) / 2;
    if (!Number.isFinite(meanReadingMm)) {
      return { valid: false, error: "The mean micrometer reading is not finite (row " + (index + 1) + ")." };
    }
    points.push({
      massKg: reading.massKg,
      forceN: reading.massKg * localGravity,
      loadingReadingMm: loading,
      unloadingReadingMm: unloading,
      meanReadingMm
    });
    previousMass = reading.massKg;
  }
  const fit = fitLine(points.map(point => ({ x: point.forceN, y: point.meanReadingMm })));
  if (!fit || Math.abs(fit.slope) <= 1e-12) {
    return { valid: false, error: "The loading data do not produce a measurable non-zero extension-versus-force slope." };
  }
  const extensionPerNewtonM = Math.abs(fit.slope) / 1000;
  const youngsModulusPa = wireLengthM / (crossSectionAreaM2 * extensionPerNewtonM);
  if (![extensionPerNewtonM, youngsModulusPa].every(Number.isFinite) ||
      extensionPerNewtonM <= 0 || youngsModulusPa <= 0) {
    return { valid: false, error: "The calculated Young's modulus is outside the finite numeric range." };
  }
  return {
    valid: true,
    result: {
      meanDiameterMm,
      radiusM,
      crossSectionAreaM2,
      diameterLeastCountMm: diameterGauge.pitchMm / diameterGauge.circularDivisions,
      extensionLeastCountMm: extensionMicrometer.pitchMm / extensionMicrometer.circularDivisions,
      correctedDiametersMm: diameters,
      points,
      slopeMmPerN: fit.slope,
      interceptMm: fit.intercept,
      extensionPerNewtonM,
      youngsModulusPa,
      rSquared: fit.rSquared,
      approvedMaxLoadKg
    }
  };
}

export function formatSearleValue(value: number, decimals = 6): string {
  return Number.isFinite(value) ? value.toFixed(decimals) : "—";
}
