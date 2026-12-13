export type ParallelogramResult =
  | { ok: true; forceP: number; forceQ: number; angleDegrees: number; resultant: number }
  | { ok: false; error: string };

function clean(value: number): number {
  return Math.round((value + Number.EPSILON) * 100_000_000) / 100_000_000;
}

export function calculateParallelogramResultant(
  forceP: number,
  forceQ: number,
  angleDegrees: number
): ParallelogramResult {
  if (!Number.isFinite(forceP) || forceP <= 0) return { ok: false, error: "Force P must be a positive value in newtons." };
  if (!Number.isFinite(forceQ) || forceQ <= 0) return { ok: false, error: "Force Q must be a positive value in newtons." };
  if (!Number.isFinite(angleDegrees) || angleDegrees < 0 || angleDegrees > 180) {
    return { ok: false, error: "The angle between P and Q must be from 0° to 180°." };
  }
  const angleRadians = angleDegrees * Math.PI / 180;
  const square = forceP * forceP + forceQ * forceQ + 2 * forceP * forceQ * Math.cos(angleRadians);
  if (!Number.isFinite(square) || square <= 0) {
    return { ok: false, error: "These forces produce no positive resultant; check the readings and angle." };
  }
  const resultant = clean(Math.sqrt(square));
  if (!Number.isFinite(resultant) || resultant <= 0) {
    return { ok: false, error: "The resultant could not be calculated from these readings." };
  }
  return { ok: true, forceP: clean(forceP), forceQ: clean(forceQ), angleDegrees: clean(angleDegrees), resultant };
}

export function calculateGraphicalWeight(diagonalCentimetres: number, newtonsPerCentimetre: number): number | null {
  if (!Number.isFinite(diagonalCentimetres) || diagonalCentimetres <= 0 ||
      !Number.isFinite(newtonsPerCentimetre) || newtonsPerCentimetre <= 0) return null;
  const value = clean(diagonalCentimetres * newtonsPerCentimetre);
  return Number.isFinite(value) && value > 0 ? value : null;
}

export function meanParallelogramValue(values: number[], minimumCount = 2): number | null {
  if (!Number.isInteger(minimumCount) || minimumCount < 1 ||
      values.length < minimumCount ||
      values.some(value => !Number.isFinite(value) || value < 0)) return null;
  return clean(values.reduce((sum, value) => sum + value, 0) / values.length);
}

export function formatParallelogramForce(value: number): string {
  if (!Number.isFinite(value)) return "—";
  return Number(clean(value).toFixed(6)).toString();
}
