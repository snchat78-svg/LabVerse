export const ROLLING_BALL_MAX_SETTINGS = 4;
export const ROLLING_BALL_TRIALS = 3;

export type RollingBallEnergySettingDraft = {
  id: number;
  releaseMark: string;
  oppositeSlopeCondition: string;
  initialHeightCm: string;
  returnHeight1Cm: string;
  returnHeight2Cm: string;
  returnHeight3Cm: string;
};

export type RollingBallEnergyInput = {
  dataSource: string;
  trackDescription: string;
  ballDescription: string;
  heightInstrument: string;
  heightLeastCountCm: string;
  settings: RollingBallEnergySettingDraft[];
};

export type RollingBallEnergyReading = {
  id: number;
  releaseMark: string;
  oppositeSlopeCondition: string;
  initialHeightCm: number;
  returnHeightsCm: [number, number, number];
  meanReturnHeightCm: number;
  heightDeficitCm: number;
  endpointHeightRatioPercent: number;
};

export type RollingBallEnergyValidation = {
  ok: boolean;
  errors: string[];
  readings: RollingBallEnergyReading[];
  heightLeastCountCm: number | null;
};

function finiteNumber(value: string): number | null {
  if (!value.trim()) return null;
  const parsed = Number(value);
  return Number.isFinite(parsed) ? parsed : null;
}

export function formatRollingBallEnergyNumber(value: number): string {
  if (Object.is(value, -0)) return "0";
  return Number(value.toPrecision(6)).toString();
}

export function validateRollingBallEnergy(
  input: RollingBallEnergyInput
): RollingBallEnergyValidation {
  const errors: string[] = [];
  const readings: RollingBallEnergyReading[] = [];
  const leastCount = finiteNumber(input.heightLeastCountCm);

  if (!input.dataSource.trim()) errors.push("Record the source of the height observations.");
  if (!input.trackDescription.trim()) errors.push("Describe the double-inclined track actually used.");
  if (!input.ballDescription.trim()) errors.push("Describe the ball actually used.");
  if (!input.heightInstrument.trim()) errors.push("Record the instrument used to measure vertical height.");
  if (leastCount === null || leastCount <= 0) {
    errors.push("Enter a positive height-instrument least count in centimetres.");
  }
  if (input.settings.length < 1) errors.push("Enter at least one track configuration.");
  if (input.settings.length > ROLLING_BALL_MAX_SETTINGS) {
    errors.push("Use no more than " + ROLLING_BALL_MAX_SETTINGS + " track configurations.");
  }

  for (const [index, setting] of input.settings.entries()) {
    const number = index + 1;
    const initial = finiteNumber(setting.initialHeightCm);
    const returns = [
      finiteNumber(setting.returnHeight1Cm),
      finiteNumber(setting.returnHeight2Cm),
      finiteNumber(setting.returnHeight3Cm)
    ];

    if (!setting.releaseMark.trim()) {
      errors.push("Record the release mark or position for configuration " + number + ".");
    }
    if (!setting.oppositeSlopeCondition.trim()) {
      errors.push("Describe the opposite-arm slope condition for configuration " + number + ".");
    }
    if (initial === null || initial <= 0) {
      errors.push("Enter a positive initial vertical height for configuration " + number + ".");
    }
    returns.forEach((height, trialIndex) => {
      if (height === null || height < 0) {
        errors.push("Enter a non-negative return height for configuration " + number + ", repeat " + (trialIndex + 1) + ".");
      }
    });

    if (initial !== null && initial > 0 &&
        returns[0] !== null && returns[0] >= 0 &&
        returns[1] !== null && returns[1] >= 0 &&
        returns[2] !== null && returns[2] >= 0) {
      const typedReturns: [number, number, number] = [returns[0], returns[1], returns[2]];
      const mean = typedReturns.reduce((sum, height) => sum + height, 0) / ROLLING_BALL_TRIALS;
      readings.push({
        id: setting.id,
        releaseMark: setting.releaseMark.trim(),
        oppositeSlopeCondition: setting.oppositeSlopeCondition.trim(),
        initialHeightCm: initial,
        returnHeightsCm: typedReturns,
        meanReturnHeightCm: mean,
        heightDeficitCm: initial - mean,
        endpointHeightRatioPercent: (mean / initial) * 100
      });
    }
  }

  return {
    ok: errors.length === 0 && readings.length === input.settings.length,
    errors,
    readings,
    heightLeastCountCm: leastCount !== null && leastCount > 0 ? leastCount : null
  };
}
