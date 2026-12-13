export type SpecificHeatSolidInput = {
  solidMassG: number;
  waterMassG: number;
  initialWaterTemperatureC: number;
  hotBathTemperatureC: number;
  finalMixtureTemperatureC: number;
  waterSpecificHeatJPerGPerK: number;
  calorimeterHeatCapacityJPerK: number;
};

export type SpecificHeatSolidResult = {
  waterTemperatureRiseC: number;
  sampleCoolingProxyC: number;
  waterHeatGainJ: number;
  calorimeterHeatGainJ: number;
  totalHeatGainJ: number;
  solidSpecificHeatJPerGPerK: number;
};

export type SpecificHeatSolidCalculation =
  | { valid: true; result: SpecificHeatSolidResult }
  | { valid: false; error: string };

function positive(value: number): boolean {
  return Number.isFinite(value) && value > 0;
}

/**
 * Student-input energy-balance calculation for the solid-sample branch only.
 * C_cal must be an independently measured/source-supported effective heat
 * capacity for the declared calorimeter assembly; it is never inferred from
 * the calorimeter's mass. t2 is the measured hot-bath temperature proxy.
 */
export function calculateSpecificHeatSolid(input: SpecificHeatSolidInput): SpecificHeatSolidCalculation {
  if (!positive(input.solidMassG)) {
    return { valid: false, error: "Enter a positive measured mass for the solid sample." };
  }
  if (!positive(input.waterMassG)) {
    return { valid: false, error: "Enter a positive measured mass for the water in the calorimeter." };
  }
  if (!positive(input.waterSpecificHeatJPerGPerK)) {
    return { valid: false, error: "Enter a positive water specific-heat value with its source." };
  }
  if (!positive(input.calorimeterHeatCapacityJPerK)) {
    return { valid: false, error: "A positive measured/source-supported effective calorimeter heat capacity C_cal is required; output remains blocked without it." };
  }
  const temperatures = [
    input.initialWaterTemperatureC,
    input.hotBathTemperatureC,
    input.finalMixtureTemperatureC
  ];
  if (!temperatures.every(Number.isFinite)) {
    return { valid: false, error: "Enter all three measured temperatures t1, t2 and t3." };
  }
  if (input.hotBathTemperatureC <= input.finalMixtureTemperatureC) {
    return { valid: false, error: "The measured hot-bath temperature t2 must exceed the final mixture temperature t3." };
  }
  if (input.finalMixtureTemperatureC <= input.initialWaterTemperatureC) {
    return { valid: false, error: "The final mixture temperature t3 must exceed the initial water temperature t1." };
  }

  const waterTemperatureRiseC = input.finalMixtureTemperatureC - input.initialWaterTemperatureC;
  const sampleCoolingProxyC = input.hotBathTemperatureC - input.finalMixtureTemperatureC;
  const waterHeatGainJ = input.waterMassG * input.waterSpecificHeatJPerGPerK * waterTemperatureRiseC;
  const calorimeterHeatGainJ = input.calorimeterHeatCapacityJPerK * waterTemperatureRiseC;
  const totalHeatGainJ = waterHeatGainJ + calorimeterHeatGainJ;
  const denominator = input.solidMassG * sampleCoolingProxyC;
  const solidSpecificHeatJPerGPerK = totalHeatGainJ / denominator;

  if (![waterHeatGainJ, calorimeterHeatGainJ, totalHeatGainJ, solidSpecificHeatJPerGPerK].every(positive)) {
    return { valid: false, error: "The entered measurements do not produce a finite positive energy-balance result." };
  }
  return {
    valid: true,
    result: {
      waterTemperatureRiseC,
      sampleCoolingProxyC,
      waterHeatGainJ,
      calorimeterHeatGainJ,
      totalHeatGainJ,
      solidSpecificHeatJPerGPerK
    }
  };
}

export function formatSpecificHeatValue(value: number, digits = 4): string {
  return Number.isFinite(value) ? value.toFixed(digits) : "—";
}
