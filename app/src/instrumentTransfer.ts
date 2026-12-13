export type InstrumentTransferSource = "vernier-caliper" | "screw-gauge" | "spherometer" | "beam-balance" | "parallelogram-law" | "simple-pendulum" | "limiting-friction" | "inclined-plane" | "searle-youngs-modulus" | "helical-spring" | "boyle-law" | "capillary-rise" | "stokes-viscosity" | "cooling-curve" | "sonometer" | "resonance-tube" | "specific-heat-solid" | "paper-scale" | "moments-mass" | "activity-graph" | "rolling-friction" | "water-jet-range" | "rolling-ball-energy" | "pendulum-energy-dissipation";

export type InstrumentTransferObservation = {
  label: string;
  value: string;
  unit: string;
  notes: string;
};

export type InstrumentTransfer = {
  id: string;
  source: InstrumentTransferSource;
  taskId: string;
  observations: InstrumentTransferObservation[];
};

export type InstrumentTransferHandler = (transfer: InstrumentTransfer) => void;

export function createInstrumentTransfer(
  source: InstrumentTransferSource,
  taskId: string,
  observations: InstrumentTransferObservation[]
): InstrumentTransfer {
  const randomPart = Math.random().toString(36).slice(2, 10);
  return {
    id: "instrument-transfer-" + source + "-" + Date.now() + "-" + randomPart,
    source,
    taskId,
    observations
  };
}
