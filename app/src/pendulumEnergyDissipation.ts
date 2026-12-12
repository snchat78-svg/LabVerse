export const PENDULUM_DISSIPATION_MAX_OBSERVATIONS = 10;

export type PendulumDissipationObservationDraft = {
  id: number;
  elapsedSeconds: string;
  completedOscillations: string;
  amplitudeCm: string;
};

export type PendulumDissipationInput = {
  dataSource: string;
  initialAmplitudeCm: string;
  amplitudeInstrument: string;
  amplitudeLeastCountCm: string;
  timingInstrument: string;
  timingLeastCountSeconds: string;
  bobMassGrams: string;
  massInstrument: string;
  massLeastCountGrams: string;
  stringLengthCm: string;
  bobRadiusCm: string;
  lengthInstrument: string;
  lengthLeastCountCm: string;
  localGravity: string;
  gravitySource: string;
  initialAngleDegrees: string;
  observations: PendulumDissipationObservationDraft[];
};

export type PendulumDissipationReading = {
  id: number;
  elapsedSeconds: number;
  completedOscillations: number;
  amplitudeCm: number;
  amplitudeSquaredCm2: number;
};

export type PendulumDissipationEnergyReading = PendulumDissipationReading & {
  remainingEnergyJ: number;
  signedEnergyChangeJ: number;
  positiveEnergyDissipatedJ: number;
};

export type PendulumDissipationEnergy = {
  massKg: number;
  effectiveLengthMetres: number;
  localGravity: number;
  initialAngleDegrees: number;
  initialEnergyJ: number;
  readings: PendulumDissipationEnergyReading[];
};

export type PendulumDissipationValidation = {
  ok: boolean;
  errors: string[];
  initialAmplitudeCm: number | null;
  amplitudeLeastCountCm: number | null;
  timingLeastCountSeconds: number | null;
  observations: PendulumDissipationReading[];
  energyErrors: string[];
  energy: PendulumDissipationEnergy | null;
};

function finiteNumber(value: string): number | null {
  if (!value.trim()) return null;
  const parsed = Number(value);
  return Number.isFinite(parsed) ? parsed : null;
}

function positiveNumber(value: string): number | null {
  const parsed = finiteNumber(value);
  return parsed !== null && parsed > 0 ? parsed : null;
}

function roundForDisplay(value: number): number {
  return Number(value.toPrecision(12));
}

export function formatPendulumDissipationValue(value: number): string {
  if (!Number.isFinite(value)) return "—";
  if (Object.is(value, -0)) return "0";
  return Number(value.toPrecision(6)).toString();
}

export function validatePendulumDissipation(
  input: PendulumDissipationInput
): PendulumDissipationValidation {
  const errors: string[] = [];
  const observations: PendulumDissipationReading[] = [];
  const initialAmplitude = positiveNumber(input.initialAmplitudeCm);
  const amplitudeLeastCount = positiveNumber(input.amplitudeLeastCountCm);
  const timingLeastCount = positiveNumber(input.timingLeastCountSeconds);

  if (!input.dataSource.trim()) errors.push("Record the source or observation-record identifier.");
  if (!input.amplitudeInstrument.trim()) errors.push("Record the instrument actually used to read amplitude.");
  if (amplitudeLeastCount === null) errors.push("Enter a positive amplitude-instrument least count in cm.");
  if (!input.timingInstrument.trim()) errors.push("Record the instrument actually used to measure elapsed time.");
  if (timingLeastCount === null) errors.push("Enter a positive time-instrument least count in seconds.");
  if (initialAmplitude === null) errors.push("Enter a positive measured initial amplitude A₀ in cm.");
  if (input.observations.length < 1) errors.push("Enter at least one later amplitude observation.");
  if (input.observations.length > PENDULUM_DISSIPATION_MAX_OBSERVATIONS) {
    errors.push("Use no more than " + PENDULUM_DISSIPATION_MAX_OBSERVATIONS + " later observations.");
  }

  let lastTime = 0;
  let lastCycles = 0;
  for (const [index, draft] of input.observations.entries()) {
    const row = index + 1;
    const time = positiveNumber(draft.elapsedSeconds);
    const cyclesValue = finiteNumber(draft.completedOscillations);
    const amplitude = finiteNumber(draft.amplitudeCm);

    if (time === null) {
      errors.push("Enter a positive actual elapsed time in seconds for observation " + row + ".");
    } else if (time <= lastTime) {
      errors.push("Actual elapsed times must increase after the release baseline; check observation " + row + ".");
    }
    if (cyclesValue === null || !Number.isSafeInteger(cyclesValue) || cyclesValue <= 0) {
      errors.push("Enter a positive whole completed-cycle count for observation " + row + ".");
    } else if (cyclesValue <= lastCycles) {
      errors.push("Completed-cycle counts must increase independently of elapsed seconds; check observation " + row + ".");
    }
    if (amplitude === null || amplitude < 0) {
      errors.push("Enter a non-negative measured amplitude in cm for observation " + row + ".");
    }

    if (time !== null && cyclesValue !== null && Number.isSafeInteger(cyclesValue) &&
        cyclesValue > 0 && amplitude !== null && amplitude >= 0) {
      observations.push({
        id: draft.id,
        elapsedSeconds: time,
        completedOscillations: cyclesValue,
        amplitudeCm: amplitude,
        amplitudeSquaredCm2: roundForDisplay(amplitude * amplitude)
      });
      if (time > lastTime) lastTime = time;
      if (cyclesValue > lastCycles) lastCycles = cyclesValue;
    }
  }

  const ok = errors.length === 0 && observations.length === input.observations.length;
  const energyErrors: string[] = [];
  const energyInputsStarted = [
    input.bobMassGrams, input.massInstrument, input.massLeastCountGrams,
    input.stringLengthCm, input.bobRadiusCm, input.lengthInstrument,
    input.lengthLeastCountCm, input.localGravity, input.gravitySource,
    input.initialAngleDegrees
  ].some(value => value.trim().length > 0);

  let energy: PendulumDissipationEnergy | null = null;
  if (!energyInputsStarted) {
    energyErrors.push("Energy is not estimated until the measured bob mass, effective-length inputs, local g, their instrument/source details and a measured small starting angle are entered.");
  } else {
    const massGrams = positiveNumber(input.bobMassGrams);
    const massLeastCountGrams = positiveNumber(input.massLeastCountGrams);
    const stringLength = positiveNumber(input.stringLengthCm);
    const bobRadius = positiveNumber(input.bobRadiusCm);
    const lengthLeastCount = positiveNumber(input.lengthLeastCountCm);
    const gravity = positiveNumber(input.localGravity);
    const angle = positiveNumber(input.initialAngleDegrees);

    if (massGrams === null) energyErrors.push("Enter a positive bob mass in grams.");
    if (!input.massInstrument.trim()) energyErrors.push("Record the balance/spring-balance actually used for bob mass.");
    if (massLeastCountGrams === null) energyErrors.push("Enter the mass instrument least count in grams.");
    if (stringLength === null) energyErrors.push("Enter string length l in cm, measured from the suspension point to the top of the bob.");
    if (bobRadius === null) energyErrors.push("Enter the measured bob radius r in cm.");
    if (!input.lengthInstrument.trim()) energyErrors.push("Record the instrument used for l and r.");
    if (lengthLeastCount === null) energyErrors.push("Enter the length instrument least count in cm.");
    if (gravity === null) energyErrors.push("Enter a positive local g in m/s²; no default value is assumed.");
    if (!input.gravitySource.trim()) energyErrors.push("Record the source/version for the local g value.");
    if (angle === null || angle > 15) energyErrors.push("Enter the measured initial angular displacement in degrees, greater than 0 and no more than 15° for this small-angle approximation.");

    if (ok && initialAmplitude !== null && massGrams !== null &&
        massLeastCountGrams !== null && stringLength !== null && bobRadius !== null &&
        lengthLeastCount !== null && gravity !== null && angle !== null &&
        angle <= 15 && input.massInstrument.trim() && input.lengthInstrument.trim() &&
        input.gravitySource.trim()) {
      const effectiveLengthMetres = (stringLength + bobRadius) / 100;
      const massKg = massGrams / 1000;
      const energyAtAmplitude = (amplitudeCm: number) =>
        0.5 * massKg * gravity * ((amplitudeCm / 100) ** 2) / effectiveLengthMetres;
      const initialEnergyJ = energyAtAmplitude(initialAmplitude);
      if (Number.isFinite(effectiveLengthMetres) && effectiveLengthMetres > 0 &&
          Number.isFinite(initialEnergyJ) && initialEnergyJ >= 0) {
        const allRows = [
          {
            id: 0,
            elapsedSeconds: 0,
            completedOscillations: 0,
            amplitudeCm: initialAmplitude,
            amplitudeSquaredCm2: roundForDisplay(initialAmplitude * initialAmplitude)
          },
          ...observations
        ];
        energy = {
          massKg,
          effectiveLengthMetres,
          localGravity: gravity,
          initialAngleDegrees: angle,
          initialEnergyJ: roundForDisplay(initialEnergyJ),
          readings: allRows.map(reading => {
            const remainingEnergyJ = energyAtAmplitude(reading.amplitudeCm);
            return {
              ...reading,
              remainingEnergyJ: roundForDisplay(remainingEnergyJ),
              signedEnergyChangeJ: roundForDisplay(remainingEnergyJ - initialEnergyJ),
              positiveEnergyDissipatedJ: roundForDisplay(initialEnergyJ - remainingEnergyJ)
            };
          })
        };
      } else {
        energyErrors.push("The effective length or energy calculation is outside the finite positive numeric range.");
      }
    }
  }

  return {
    ok,
    errors,
    initialAmplitudeCm: initialAmplitude,
    amplitudeLeastCountCm: amplitudeLeastCount,
    timingLeastCountSeconds: timingLeastCount,
    observations,
    energyErrors,
    energy
  };
}
