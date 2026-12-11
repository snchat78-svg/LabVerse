export type PaperScaleLeastCount = "0.2" | "0.5";

export type PaperScaleSpec = {
  leastCountCm: number;
  subdivisionsPerCm: number;
  expectedSubdivisionsAcrossFiveCm: number;
  guideLineCount: number;
  guideDistancesCm: number[];
};

export function getPaperScaleSpec(kind: PaperScaleLeastCount): PaperScaleSpec {
  if (kind === "0.2") {
    return {
      leastCountCm: 0.2,
      subdivisionsPerCm: 5,
      expectedSubdivisionsAcrossFiveCm: 25,
      guideLineCount: 5,
      guideDistancesCm: [1, 2, 3, 4, 5]
    };
  }
  return {
    leastCountCm: 0.5,
    subdivisionsPerCm: 2,
    expectedSubdivisionsAcrossFiveCm: 10,
    guideLineCount: 2,
    guideDistancesCm: [1, 2]
  };
}

export function calculatePaperScaleReading(
  kind: PaperScaleLeastCount,
  wholeCentimetresRaw: string,
  fractionalDivisionsRaw: string
): number | null {
  if (!/^\\d+$/.test(wholeCentimetresRaw.trim()) || !/^\\d+$/.test(fractionalDivisionsRaw.trim())) return null;
  const wholeCentimetres = Number(wholeCentimetresRaw);
  const fractionalDivisions = Number(fractionalDivisionsRaw);
  const spec = getPaperScaleSpec(kind);
  if (!Number.isSafeInteger(wholeCentimetres) || wholeCentimetres < 0 || wholeCentimetres > 10000) return null;
  if (!Number.isSafeInteger(fractionalDivisions) || fractionalDivisions < 0 || fractionalDivisions >= spec.subdivisionsPerCm) return null;
  const result = wholeCentimetres + fractionalDivisions * spec.leastCountCm;
  return Number.isFinite(result) ? Number(result.toFixed(4)) : null;
}

export type PaperScaleSegmentCheck = {
  complete: boolean;
  countMatches: boolean;
  observedDivisions: number | null;
  expectedDivisions: number;
  measuredSpanCm: number | null;
  referenceLeastCountCm: number | null;
  meanDivisionCm: number | null;
  meanDivisionDeviationPercent: number | null;
  error?: string;
};

export function evaluatePaperScaleSegment(
  kind: PaperScaleLeastCount,
  observedDivisionsRaw: string,
  measuredSpanCmRaw: string,
  referenceLeastCountCmRaw: string
): PaperScaleSegmentCheck {
  const spec = getPaperScaleSpec(kind);
  const observedDivisions = /^\\d+$/.test(observedDivisionsRaw.trim()) ? Number(observedDivisionsRaw) : Number.NaN;
  const measuredSpanCm = measuredSpanCmRaw.trim() === "" ? Number.NaN : Number(measuredSpanCmRaw);
  const referenceLeastCountCm = referenceLeastCountCmRaw.trim() === "" ? Number.NaN : Number(referenceLeastCountCmRaw);
  const countValid = Number.isSafeInteger(observedDivisions) && observedDivisions > 0 && observedDivisions <= 5000;
  const spanValid = Number.isFinite(measuredSpanCm) && measuredSpanCm > 0 && measuredSpanCm <= 100;
  const referenceValid = Number.isFinite(referenceLeastCountCm) && referenceLeastCountCm > 0 && referenceLeastCountCm <= 10;
  const complete = countValid && spanValid && referenceValid;
  const meanDivisionCm = countValid && spanValid ? measuredSpanCm / observedDivisions : null;
  const meanDivisionDeviationPercent = meanDivisionCm === null
    ? null
    : ((meanDivisionCm - spec.leastCountCm) / spec.leastCountCm) * 100;
  return {
    complete,
    countMatches: countValid && observedDivisions === spec.expectedSubdivisionsAcrossFiveCm,
    observedDivisions: countValid ? observedDivisions : null,
    expectedDivisions: spec.expectedSubdivisionsAcrossFiveCm,
    measuredSpanCm: spanValid ? measuredSpanCm : null,
    referenceLeastCountCm: referenceValid ? referenceLeastCountCm : null,
    meanDivisionCm: meanDivisionCm === null ? null : Number(meanDivisionCm.toFixed(4)),
    meanDivisionDeviationPercent: meanDivisionDeviationPercent === null ? null : Number(meanDivisionDeviationPercent.toFixed(2)),
    error: !countValid ? "Enter a positive whole-number count of fine intervals across the marked 5 cm paper segment."
      : !spanValid ? "Enter the measured paper segment length in centimetres, using the separate reference ruler."
      : !referenceValid ? "Enter the known positive least count of the separate reference ruler in centimetres."
      : undefined
  };
}
