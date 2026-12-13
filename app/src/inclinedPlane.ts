export type InclinedPlaneTrial = {
  angleDegrees: number;
  sinTheta: number;
  addedPanMassG: number;
  hangingTotalMassG: number;
  measuredTensionN: number;
  gravityComponentN: number;
  rollingResistanceDifferenceN: number;
};

export type InclinedPlaneFit = {
  slopeNPerSin: number;
  interceptN: number;
  rSquared: number | null;
};

export function calculateInclinedPlaneTrial(
  rollerMassG: number,
  emptyPanMassG: number,
  addedPanMassG: number,
  angleDegrees: number,
  localGravity: number
): InclinedPlaneTrial | null {
  const values = [rollerMassG, emptyPanMassG, addedPanMassG, angleDegrees, localGravity];
  if (!values.every(Number.isFinite) || rollerMassG <= 0 || emptyPanMassG <= 0 ||
      addedPanMassG < 0 || angleDegrees < 0 || angleDegrees > 90 || localGravity <= 0) return null;

  const sinTheta = Math.sin(angleDegrees * Math.PI / 180);
  const hangingTotalMassG = emptyPanMassG + addedPanMassG;
  const measuredTensionN = hangingTotalMassG / 1000 * localGravity;
  const gravityComponentN = rollerMassG / 1000 * localGravity * sinTheta;
  const rollingResistanceDifferenceN = gravityComponentN - measuredTensionN;
  if (![sinTheta, hangingTotalMassG, measuredTensionN, gravityComponentN, rollingResistanceDifferenceN]
    .every(Number.isFinite) || hangingTotalMassG <= 0 || measuredTensionN <= 0) return null;

  return {
    angleDegrees,
    sinTheta,
    addedPanMassG,
    hangingTotalMassG,
    measuredTensionN,
    gravityComponentN,
    rollingResistanceDifferenceN
  };
}

export function fitInclinedPlaneForceLine(
  points: Array<{ x: number; y: number }>
): InclinedPlaneFit | null {
  if (points.length < 3 || !points.every(point => Number.isFinite(point.x) && Number.isFinite(point.y))) return null;
  const meanX = points.reduce((sum, point) => sum + point.x, 0) / points.length;
  const meanY = points.reduce((sum, point) => sum + point.y, 0) / points.length;
  const spreadX = points.reduce((sum, point) => sum + (point.x - meanX) ** 2, 0);
  if (!Number.isFinite(spreadX) || spreadX <= 1e-12) return null;

  const covariance = points.reduce((sum, point) => sum + (point.x - meanX) * (point.y - meanY), 0);
  const slopeNPerSin = covariance / spreadX;
  const interceptN = meanY - slopeNPerSin * meanX;
  const totalVariation = points.reduce((sum, point) => sum + (point.y - meanY) ** 2, 0);
  const residual = points.reduce((sum, point) => {
    const error = point.y - (interceptN + slopeNPerSin * point.x);
    return sum + error * error;
  }, 0);
  const rSquared = totalVariation <= Number.EPSILON
    ? null
    : Math.max(0, Math.min(1, 1 - residual / totalVariation));

  if (![slopeNPerSin, interceptN].every(Number.isFinite) ||
      (rSquared !== null && !Number.isFinite(rSquared))) return null;
  return { slopeNPerSin, interceptN, rSquared };
}

export function formatInclinedPlaneValue(value: number, decimals = 5): string {
  return Number.isFinite(value) ? value.toFixed(decimals) : "—";
}
