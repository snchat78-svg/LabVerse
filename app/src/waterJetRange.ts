export const WATER_JET_MIN_READINGS = 2;
export const WATER_JET_MAX_READINGS = 10;

export type WaterJetRangeDraft = {
  id: number;
  angleDegrees: string;
  rangeCm: string;
  centreConfirmed: boolean;
};

export type WaterJetRangeInput = {
  dataSource: string;
  pipeNozzle: string;
  waterSource: string;
  pressureControl: string;
  rangeInstrument: string;
  rangeLeastCountCm: string;
  rows: WaterJetRangeDraft[];
};

export type WaterJetRangeReading = {
  id: number;
  angleDegrees: number;
  rangeCm: number;
};

export type WaterJetRangeValidation = {
  ok: boolean;
  errors: string[];
  readings: WaterJetRangeReading[];
  maxObserved: WaterJetRangeReading | null;
  rangeLeastCountCm: number | null;
};

function parseFinite(value: string): number | null {
  if (value.trim() === "") return null;
  const parsed = Number(value);
  return Number.isFinite(parsed) ? parsed : null;
}

export function validateWaterJetRange(input: WaterJetRangeInput): WaterJetRangeValidation {
  const errors: string[] = [];
  const dataSource = input.dataSource.trim();
  const pipeNozzle = input.pipeNozzle.trim();
  const waterSource = input.waterSource.trim();
  const pressureControl = input.pressureControl.trim();
  const rangeInstrument = input.rangeInstrument.trim();
  const rangeLeastCountCm = parseFinite(input.rangeLeastCountCm);

  if (!dataSource || dataSource.length > 180) errors.push("Record the practical record or teacher-provided source of the observations (maximum 180 characters).");
  if (!pipeNozzle || pipeNozzle.length > 140) errors.push("Describe the pipe and nozzle actually used (maximum 140 characters).");
  if (!waterSource || waterSource.length > 100) errors.push("Describe the water source actually used (maximum 100 characters).");
  if (!pressureControl || pressureControl.length > 180) errors.push("Record how the water pressure was kept steady or describe its variation (maximum 180 characters).");
  if (!rangeInstrument || rangeInstrument.length > 100) errors.push("Enter the instrument used to measure horizontal range.");
  if (rangeLeastCountCm === null || rangeLeastCountCm <= 0 || rangeLeastCountCm > 100) {
    errors.push("Enter the positive measured least count of the range instrument in cm (maximum 100 cm).");
  }

  if (input.rows.length < WATER_JET_MIN_READINGS) errors.push("Enter at least two angle-range observations.");
  if (input.rows.length > WATER_JET_MAX_READINGS) errors.push("A maximum of ten angle-range observations can be saved.");

  const readings: WaterJetRangeReading[] = [];
  for (const [index, row] of input.rows.entries()) {
    const number = index + 1;
    const angleDegrees = parseFinite(row.angleDegrees);
    const rangeCm = parseFinite(row.rangeCm);
    if (angleDegrees === null || angleDegrees <= 0 || angleDegrees >= 90) {
      errors.push("Reading " + number + " needs a projection angle greater than 0° and less than 90°.");
      continue;
    }
    if (rangeCm === null || rangeCm <= 0) {
      errors.push("Reading " + number + " needs a positive measured horizontal range in cm.");
      continue;
    }
    if (!row.centreConfirmed) {
      errors.push("Reading " + number + " must confirm that range ends at the centre of the impact area.");
    }
    readings.push({id: row.id, angleDegrees, rangeCm});
  }

  if (readings.length === input.rows.length) {
    const angles = readings.map(reading => reading.angleDegrees);
    if (new Set(angles).size !== angles.length) errors.push("Each observation must use a different projection angle.");
    for (let index = 1; index < angles.length; index += 1) {
      if (angles[index] <= angles[index - 1]) {
        errors.push("Enter projection angles in strictly increasing order.");
        break;
      }
    }
  }

  const maxObserved = readings.length > 0
    ? readings.reduce((maximum, reading) => reading.rangeCm > maximum.rangeCm ? reading : maximum, readings[0])
    : null;

  return {
    ok: errors.length === 0 && readings.length === input.rows.length &&
      input.rows.length >= WATER_JET_MIN_READINGS && input.rows.length <= WATER_JET_MAX_READINGS,
    errors,
    readings,
    maxObserved,
    rangeLeastCountCm
  };
}

export function formatWaterJetRangeNumber(value: number): string {
  if (Object.is(value, -0)) return "0";
  return Number(value.toPrecision(6)).toString();
}
