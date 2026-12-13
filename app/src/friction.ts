export type LimitingFrictionTrial = {
  blockLoadG: number;
  panLoadG: number;
  normalReactionN: number;
  limitingFrictionN: number;
  coefficient: number;
};

export type LimitingFrictionFit = {
  slope: number;
  intercept: number;
  rSquared: number | null;
};

export function calculateLimitingFrictionTrial(
  blockMassG: number, panMassG: number, blockLoadG: number, panLoadG: number, localGravity: number
): LimitingFrictionTrial | null {
  const values = [blockMassG, panMassG, blockLoadG, panLoadG, localGravity];
  if (!values.every(Number.isFinite) || blockMassG <= 0 || panMassG <= 0 ||
      blockLoadG < 0 || panLoadG < 0 || localGravity <= 0) return null;
  const normalReactionN = ((blockMassG + blockLoadG) / 1000) * localGravity;
  const limitingFrictionN = ((panMassG + panLoadG) / 1000) * localGravity;
  if (![normalReactionN, limitingFrictionN].every(Number.isFinite) ||
      normalReactionN <= 0 || limitingFrictionN <= 0) return null;
  return {
    blockLoadG, panLoadG, normalReactionN, limitingFrictionN,
    coefficient: limitingFrictionN / normalReactionN
  };
}

export function fitLimitingFrictionLine(points: Array<{ x: number; y: number }>): LimitingFrictionFit | null {
  if (points.length < 2 || !points.every(point => Number.isFinite(point.x) && Number.isFinite(point.y))) return null;
  const meanX = points.reduce((sum, point) => sum + point.x, 0) / points.length;
  const meanY = points.reduce((sum, point) => sum + point.y, 0) / points.length;
  const spreadX = points.reduce((sum, point) => sum + (point.x - meanX) ** 2, 0);
  if (spreadX <= Number.EPSILON) return null;
  const covariance = points.reduce((sum, point) => sum + (point.x - meanX) * (point.y - meanY), 0);
  const slope = covariance / spreadX;
  const intercept = meanY - slope * meanX;
  const totalVariation = points.reduce((sum, point) => sum + (point.y - meanY) ** 2, 0);
  const residual = points.reduce((sum, point) => sum + (point.y - (intercept + slope * point.x)) ** 2, 0);
  const rSquared = totalVariation <= Number.EPSILON ? null : Math.max(0, Math.min(1, 1 - residual / totalVariation));
  if (![slope, intercept].every(Number.isFinite)) return null;
  return { slope, intercept, rSquared };
}

export function formatLimitingFriction(value: number, decimals = 3): string {
  return Number.isFinite(value) ? value.toFixed(decimals) : "—";
}
