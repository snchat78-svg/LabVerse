export type ResonanceReading = {
  firstFallingCm: number;
  firstRisingCm: number;
  secondFallingCm: number;
  secondRisingCm: number;
};
export type ResonanceForkInput = {
  frequencyHz: number;
  repeats: [ResonanceReading, ResonanceReading];
};
export type ResonanceTubeInput = {
  temperatureStartC: number;
  temperatureEndC: number;
  lengthScaleLeastCountMm: number;
  frequencySource: string;
  forks: [ResonanceForkInput, ResonanceForkInput];
};
export type ResonanceForkResult = {
  frequencyHz: number;
  readings: Array<ResonanceReading & {
    firstMeanCm: number;
    secondMeanCm: number;
    wavelengthCm: number;
    speedMPerS: number;
  }>;
  meanFirstResonanceCm: number;
  meanSecondResonanceCm: number;
  meanWavelengthCm: number;
  speedMPerS: number;
};
export type ResonanceTubeResult = {
  meanTemperatureC: number;
  temperatureDriftC: number;
  forks: [ResonanceForkResult, ResonanceForkResult];
  meanSpeedMPerS: number;
  speedDifferenceMPerS: number;
};
export type ResonanceTubeCalculation =
  | {valid: true; result: ResonanceTubeResult}
  | {valid: false; error: string};

function positive(value: number): boolean {
  return Number.isFinite(value) && value > 0;
}

/**
 * Calculates sound speed from learner-entered first/second closed-pipe
 * resonance lengths. The end correction cancels in l2-l1; no tube radius
 * or unverified apparatus dimension is assumed.
 */
export function calculateResonanceTube(input: ResonanceTubeInput): ResonanceTubeCalculation {
  if (!Number.isFinite(input.temperatureStartC) || !Number.isFinite(input.temperatureEndC))
    return {valid: false, error: "Enter measured room/air-column temperature at the start and end."};
  if (!positive(input.lengthScaleLeastCountMm))
    return {valid: false, error: "Enter the measured positive least count of the length scale in mm."};
  if (!input.frequencySource.trim())
    return {valid: false, error: "Record where the two tuning-fork frequencies were read or verified."};
  if (!Array.isArray(input.forks) || input.forks.length !== 2)
    return {valid: false, error: "Enter two tuning-fork observations, as in the manual's observation table."};
  const [a, b] = input.forks;
  if (!positive(a.frequencyHz) || !positive(b.frequencyHz))
    return {valid: false, error: "Both measured tuning-fork frequencies must be positive."};
  if (a.frequencyHz === b.frequencyHz)
    return {valid: false, error: "Use two distinct known tuning-fork frequencies."};
  const forks: ResonanceForkResult[] = [];
  for (let index = 0; index < input.forks.length; index++) {
    const fork = input.forks[index];
    if (!Array.isArray(fork.repeats) || fork.repeats.length !== 2)
      return {valid: false, error: "Fork " + (index + 1) + " needs both observation rows."};
    const readings: ResonanceForkResult["readings"] = [];
    for (let row = 0; row < fork.repeats.length; row++) {
      const reading = fork.repeats[row];
      const values = [reading.firstFallingCm, reading.firstRisingCm, reading.secondFallingCm, reading.secondRisingCm];
      if (!values.every(Number.isFinite) || values.some(value => value <= 0))
        return {valid: false, error: "Fork " + (index + 1) + ", observation " + (row + 1) + " needs four positive measured resonance lengths in cm."};
      const firstMeanCm = (reading.firstFallingCm + reading.firstRisingCm) / 2;
      const secondMeanCm = (reading.secondFallingCm + reading.secondRisingCm) / 2;
      if (secondMeanCm <= firstMeanCm)
        return {valid: false, error: "The second resonance length must exceed the first for fork " + (index + 1) + ", observation " + (row + 1) + "."};
      const wavelengthCm = 2 * (secondMeanCm - firstMeanCm);
      readings.push({...reading, firstMeanCm, secondMeanCm, wavelengthCm, speedMPerS: fork.frequencyHz * wavelengthCm / 100});
    }
    const meanFirstResonanceCm = readings.reduce((sum, row) => sum + row.firstMeanCm, 0) / readings.length;
    const meanSecondResonanceCm = readings.reduce((sum, row) => sum + row.secondMeanCm, 0) / readings.length;
    const meanWavelengthCm = readings.reduce((sum, row) => sum + row.wavelengthCm, 0) / readings.length;
    const speedMPerS = readings.reduce((sum, row) => sum + row.speedMPerS, 0) / readings.length;
    forks.push({frequencyHz: fork.frequencyHz, readings, meanFirstResonanceCm, meanSecondResonanceCm, meanWavelengthCm, speedMPerS});
  }
  return {valid: true, result: {
    meanTemperatureC: (input.temperatureStartC + input.temperatureEndC) / 2,
    temperatureDriftC: input.temperatureEndC - input.temperatureStartC,
    forks: forks as [ResonanceForkResult, ResonanceForkResult],
    meanSpeedMPerS: (forks[0].speedMPerS + forks[1].speedMPerS) / 2,
    speedDifferenceMPerS: Math.abs(forks[0].speedMPerS - forks[1].speedMPerS)
  }};
}

export function formatResonanceValue(value: number, digits = 3): string {
  return Number.isFinite(value) ? value.toFixed(digits) : "—";
}
