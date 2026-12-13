export const ROLLING_FRICTION_MIN_READINGS = 4;
export const ROLLING_FRICTION_MAX_READINGS = 8;

export type RollingFrictionDraft = {
  id: number;
  addedBlockMassG: string;
  addedPanMassG: string;
  onsetConfirmed: boolean;
};

export type RollingFrictionInput = {
  dataSource: string;
  blockMassG: string;
  panMassG: string;
  gravity: string;
  massInstrument: string;
  massLeastCountG: string;
  rollingMedium: string;
  rollingMediumDetail: string;
  blockSurface: string;
  planeSurface: string;
  rows: RollingFrictionDraft[];
};

export type RollingFrictionReading = {
  id: number;
  addedBlockMassG: number;
  addedPanMassG: number;
  totalBlockMassG: number;
  totalPanMassG: number;
  normalReactionN: number;
  limitingRollingForceN: number;
};

export type RollingFrictionValidation = {
  ok: boolean;
  errors: string[];
  warnings: string[];
  readings: RollingFrictionReading[];
  blockMassG: number | null;
  panMassG: number | null;
  gravity: number | null;
  massLeastCountG: number | null;
};

function parseFinite(value: string): number | null {
  if (value.trim() === "") return null;
  const number = Number(value);
  return Number.isFinite(number) ? number : null;
}

export function calculateRollingFrictionReading(
  blockMassG: number,
  panMassG: number,
  addedBlockMassG: number,
  addedPanMassG: number,
  gravity: number,
  id: number
): RollingFrictionReading | null {
  const values = [blockMassG, panMassG, addedBlockMassG, addedPanMassG, gravity];
  if (!values.every(Number.isFinite) || blockMassG <= 0 || panMassG <= 0 ||
      addedBlockMassG < 0 || addedPanMassG < 0 || gravity <= 0) return null;

  const totalBlockMassG = blockMassG + addedBlockMassG;
  const totalPanMassG = panMassG + addedPanMassG;
  const normalReactionN = totalBlockMassG * gravity / 1000;
  const limitingRollingForceN = totalPanMassG * gravity / 1000;

  if (!Number.isFinite(normalReactionN) || !Number.isFinite(limitingRollingForceN) ||
      normalReactionN <= 0 || limitingRollingForceN <= 0) return null;

  return {
    id,
    addedBlockMassG,
    addedPanMassG,
    totalBlockMassG,
    totalPanMassG,
    normalReactionN,
    limitingRollingForceN
  };
}

export function validateRollingFriction(input: RollingFrictionInput): RollingFrictionValidation {
  const errors: string[] = [];
  const warnings: string[] = [];

  const dataSource = input.dataSource.trim();
  const massInstrument = input.massInstrument.trim();
  const rollingMedium = input.rollingMedium.trim();
  const rollingMediumDetail = input.rollingMediumDetail.trim();
  const blockSurface = input.blockSurface.trim();
  const planeSurface = input.planeSurface.trim();

  const blockMassG = parseFinite(input.blockMassG);
  const panMassG = parseFinite(input.panMassG);
  const gravity = parseFinite(input.gravity);
  const massLeastCountG = parseFinite(input.massLeastCountG);

  if (!dataSource || dataSource.length > 180) errors.push("Record the practical record or teacher-provided source of these observations (maximum 180 characters).");
  if (blockMassG === null || blockMassG <= 0) errors.push("Enter the positive measured mass of the wooden block in grams.");
  if (panMassG === null || panMassG <= 0) errors.push("Enter the positive measured mass of the empty hanging pan in grams.");
  if (gravity === null || gravity <= 0 || gravity > 20) errors.push("Enter a positive value of g in m/s² (maximum 20).");
  if (!massInstrument || massInstrument.length > 100) errors.push("Enter the instrument used to measure the block and pan masses.");
  if (massLeastCountG === null || massLeastCountG <= 0) errors.push("Enter the positive least count of the mass-measuring instrument in grams.");
  if (!rollingMedium || rollingMedium.length > 80) errors.push("Describe the rollers or rolling medium actually used.");
  if (rollingMedium === "Other" && (!rollingMediumDetail || rollingMediumDetail.length > 80)) {
    errors.push("Describe the other rolling medium (maximum 80 characters).");
  }
  if (!blockSurface || blockSurface.length > 80) errors.push("Enter the material or surface condition of the wooden block.");
  if (!planeSurface || planeSurface.length > 100) errors.push("Enter the horizontal plane/table surface and its condition.");

  if (input.rows.length < ROLLING_FRICTION_MIN_READINGS) {
    errors.push("Record at least four observations using different added loads on the block.");
  }
  if (input.rows.length > ROLLING_FRICTION_MAX_READINGS) {
    errors.push("A maximum of eight observations can be saved.");
  }

  const readings: RollingFrictionReading[] = [];
  const blockLoads: number[] = [];

  for (const [index, row] of input.rows.entries()) {
    const number = index + 1;
    const addedBlockMassG = parseFinite(row.addedBlockMassG);
    const addedPanMassG = parseFinite(row.addedPanMassG);

    if (addedBlockMassG === null || addedPanMassG === null ||
        addedBlockMassG < 0 || addedPanMassG < 0) {
      errors.push("Observation " + number + " needs both non-negative added masses in grams.");
      continue;
    }
    if (!row.onsetConfirmed) {
      errors.push("Observation " + number + " must confirm that the block just began to roll at the threshold.");
    }
    if (blockMassG === null || panMassG === null || gravity === null ||
        blockMassG <= 0 || panMassG <= 0 || gravity <= 0) continue;

    const reading = calculateRollingFrictionReading(
      blockMassG, panMassG, addedBlockMassG, addedPanMassG, gravity, row.id
    );
    if (!reading) {
      errors.push("Observation " + number + " does not produce finite positive normal reaction and pull force.");
      continue;
    }
    readings.push(reading);
    blockLoads.push(addedBlockMassG);
  }

  if (blockLoads.length === input.rows.length) {
    const distinctLoads = new Set(blockLoads);
    if (distinctLoads.size !== blockLoads.length) {
      errors.push("Each observation must use a different added mass on the block.");
    }
    for (let index = 1; index < blockLoads.length; index += 1) {
      if (blockLoads[index] <= blockLoads[index - 1]) {
        errors.push("Increase the added block load from one observation to the next, as in the activity procedure.");
        break;
      }
    }
  }

  if (gravity !== null && gravity > 0 && gravity < 8) {
    warnings.push("Check the entered g value and its units; it is unusually low for an Earth laboratory.");
  }

  return {
    ok: errors.length === 0 && readings.length === input.rows.length &&
      input.rows.length >= ROLLING_FRICTION_MIN_READINGS &&
      input.rows.length <= ROLLING_FRICTION_MAX_READINGS,
    errors,
    warnings,
    readings,
    blockMassG,
    panMassG,
    gravity,
    massLeastCountG
  };
}

export function formatRollingFrictionNumber(value: number, digits = 4): string {
  if (Object.is(value, -0)) return "0";
  return Number(value.toPrecision(digits)).toString();
}
