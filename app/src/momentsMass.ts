export type UnknownMassSide = "left" | "right";

export type MomentTrialDraft = {
  id: number;
  knownMassG: string;
  knownArmCm: string;
  unknownArmCm: string;
};

export type MomentTrialState =
  | { kind: "empty" }
  | { kind: "incomplete"; error: string }
  | { kind: "invalid"; error: string }
  | {
      kind: "valid";
      knownMassG: number;
      knownArmCm: number;
      unknownArmCm: number;
      unknownMassG: number;
      knownMomentGcm: number;
    };

export const METRE_SCALE_LENGTH_CM = 100;
export const MINIMUM_MOMENT_TRIALS = 3;
export const MAXIMUM_MOMENT_TRIALS = 5;

function clean(value: number, digits = 6): number {
  return Number(value.toFixed(digits));
}

export function makeMomentTrial(id: number): MomentTrialDraft {
  return { id, knownMassG: "", knownArmCm: "", unknownArmCm: "" };
}

export function evaluateMomentTrial(
  trial: MomentTrialDraft,
  centreOfGravityCm: number,
  unknownSide: UnknownMassSide
): MomentTrialState {
  const raw = [trial.knownMassG, trial.knownArmCm, trial.unknownArmCm];
  if (raw.every(value => value.trim() === "")) return { kind: "empty" };
  if (raw.some(value => value.trim() === "")) {
    return { kind: "incomplete", error: "Enter the known suspended mass and both distances from the marked centre-of-gravity line." };
  }

  const knownMassG = Number(trial.knownMassG);
  const knownArmCm = Number(trial.knownArmCm);
  const unknownArmCm = Number(trial.unknownArmCm);
  if (!Number.isFinite(centreOfGravityCm) || centreOfGravityCm <= 0 || centreOfGravityCm >= METRE_SCALE_LENGTH_CM) {
    return { kind: "invalid", error: "Mark the metre-scale centre of gravity between 0 cm and 100 cm." };
  }
  if (!Number.isFinite(knownMassG) || knownMassG <= 0 || knownMassG > 1_000_000) {
    return { kind: "invalid", error: "Known suspended mass must be positive and no more than 1,000,000 g." };
  }
  if (!Number.isFinite(knownArmCm) || knownArmCm <= 0 || knownArmCm > METRE_SCALE_LENGTH_CM ||
      !Number.isFinite(unknownArmCm) || unknownArmCm <= 0 || unknownArmCm > METRE_SCALE_LENGTH_CM) {
    return { kind: "invalid", error: "Both lever arms must be positive distances no greater than 100 cm." };
  }

  const availableUnknownArm = unknownSide === "left"
    ? centreOfGravityCm
    : METRE_SCALE_LENGTH_CM - centreOfGravityCm;
  const availableKnownArm = unknownSide === "left"
    ? METRE_SCALE_LENGTH_CM - centreOfGravityCm
    : centreOfGravityCm;
  if (unknownArmCm > availableUnknownArm || knownArmCm > availableKnownArm) {
    return {
      kind: "invalid",
      error: "The entered loop position lies beyond the metre-scale end. Recheck the centre mark, unknown-mass side and both distances."
    };
  }

  const knownMomentGcm = knownMassG * knownArmCm;
  const unknownMassG = knownMomentGcm / unknownArmCm;
  if (!Number.isFinite(unknownMassG) || unknownMassG <= 0 || unknownMassG > 10_000_000) {
    return { kind: "invalid", error: "The calculated mass is outside the supported numeric range; recheck the entered measurements." };
  }
  return {
    kind: "valid",
    knownMassG: clean(knownMassG),
    knownArmCm: clean(knownArmCm),
    unknownArmCm: clean(unknownArmCm),
    knownMomentGcm: clean(knownMomentGcm),
    unknownMassG: clean(unknownMassG)
  };
}

export type MomentMassSummary =
  | { ok: false; error: string }
  | {
      ok: true;
      meanMassG: number;
      minimumMassG: number;
      maximumMassG: number;
      trialCount: number;
    };

export function calculateMomentMassMean(states: MomentTrialState[]): MomentMassSummary {
  if (states.length < MINIMUM_MOMENT_TRIALS || states.some(state => state.kind !== "valid")) {
    return { ok: false, error: "At least three complete, valid balanced readings are required." };
  }
  const valid = states as Extract<MomentTrialState, { kind: "valid" }>[];
  const uniqueKnownLoads = new Set(valid.map(state => state.knownMassG));
  if (uniqueKnownLoads.size < MINIMUM_MOMENT_TRIALS) {
    return { ok: false, error: "Use at least three different known suspended masses: one lighter, one near the unknown object, and one heavier." };
  }
  const values = valid.map(state => state.unknownMassG);
  const meanMassG = values.reduce((sum, value) => sum + value, 0) / values.length;
  return {
    ok: true,
    meanMassG: clean(meanMassG, 4),
    minimumMassG: clean(Math.min(...values), 4),
    maximumMassG: clean(Math.max(...values), 4),
    trialCount: values.length
  };
}

export function formatMomentMass(value: number, digits = 3): string {
  if (!Number.isFinite(value)) return "—";
  return Number(clean(value, digits).toFixed(digits)).toString();
}
