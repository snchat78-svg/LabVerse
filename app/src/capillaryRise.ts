export type CapillaryHeightObservation = {
  meniscusMainScaleCm: number;
  meniscusVernierDivision: number;
  surfaceMainScaleCm: number;
  surfaceVernierDivision: number;
};

export type CapillaryDiameterObservation = {
  x1Cm: number;
  x2Cm: number;
  y1Cm: number;
  y2Cm: number;
};

export type CapillaryRiseInput = {
  microscopeLeastCountMm: number;
  waterDensityKgPerM3: number;
  waterDensitySource: string;
  waterTemperatureStartC: number;
  waterTemperatureEndC: number;
  gravitationalAccelerationMPerS2: number;
  heightObservations: CapillaryHeightObservation[];
  diameterObservations: CapillaryDiameterObservation[];
};

export type CapillaryHeightRow = CapillaryHeightObservation & {
  meniscusReadingCm: number;
  waterSurfaceReadingCm: number;
  riseCm: number;
};

export type CapillaryDiameterRow = CapillaryDiameterObservation & {
  xDiameterCm: number;
  yDiameterCm: number;
  meanDiameterCm: number;
  radiusCm: number;
};

export type CapillaryRiseResult = {
  heightRows: CapillaryHeightRow[];
  diameterRows: CapillaryDiameterRow[];
  meanRiseCm: number;
  meanDiameterCm: number;
  meanRadiusCm: number;
  meanWaterTemperatureC: number;
  temperatureChangeC: number;
  approximateSurfaceTensionNm: number;
  correctedSurfaceTensionNm: number;
};

export type CapillaryRiseCalculation =
  | { valid: true; result: CapillaryRiseResult }
  | { valid: false; error: string };

const EPSILON = 1e-9;

function clean(value: number): number {
  return Math.round((value + Number.EPSILON) * 1e_000_000_000) / 1_000_000_000;
}

function isFinitePositive(value: number): boolean {
  return Number.isFinite(value) && value > 0;
}

export function calculateCapillaryRise(input: CapillaryRiseInput): CapillaryRiseCalculation {
  if (!isFinitePositive(input.microscopeLeastCountMm)) {
    return {valid:false,error:"Enter a positive, measured travelling-microscope least count in mm."};
  }
  if (!isFinitePositive(input.waterDensityKgPerM3)) {
    return {valid:false,error:"Enter a positive water density in kg/m³ for the measured mean water temperature."};
  }
  if (typeof input.waterDensitySource !== "string" ||
      input.waterDensitySource.trim().length === 0 ||
      input.waterDensitySource.length > 160) {
    return {valid:false,error:"Enter the reference/source for the water-density value (maximum 160 characters)."};
  }
  if (!Number.isFinite(input.waterTemperatureStartC) || !Number.isFinite(input.waterTemperatureEndC)) {
    return {valid:false,error:"Enter water temperature readings taken before and after the experiment."};
  }
  if (!isFinitePositive(input.gravitationalAccelerationMPerS2)) {
    return {valid:false,error:"Enter a positive gravitational acceleration in m/s²."};
  }
  if (!Array.isArray(input.heightObservations) || input.heightObservations.length !== 3) {
    return {valid:false,error:"Enter the three capillary-rise trials shown in the NCERT observation table."};
  }
  if (!Array.isArray(input.diameterObservations) || input.diameterObservations.length !== 3) {
    return {valid:false,error:"Enter three internal-diameter readings, each in two perpendicular directions."};
  }

  const leastCountCm = input.microscopeLeastCountMm / 10;
  const heightRows:CapillaryHeightRow[] = [];
  for (const [index,observation] of input.heightObservations.entries()) {
    const values = [
      observation.meniscusMainScaleCm, observation.meniscusVernierDivision,
      observation.surfaceMainScaleCm, observation.surfaceVernierDivision
    ];
    if (!values.every(Number.isFinite) ||
        observation.meniscusMainScaleCm < 0 || observation.surfaceMainScaleCm < 0 ||
        !Number.isInteger(observation.meniscusVernierDivision) ||
        !Number.isInteger(observation.surfaceVernierDivision) ||
        observation.meniscusVernierDivision < 0 || observation.surfaceVernierDivision < 0 ||
        observation.meniscusVernierDivision > 100_000 || observation.surfaceVernierDivision > 100_000) {
      return {valid:false,error:"Trial "+(index+1)+": microscope readings must be finite, non-negative; Vernier divisions must be whole numbers."};
    }
    const meniscusReadingCm = clean(observation.meniscusMainScaleCm + observation.meniscusVernierDivision * leastCountCm);
    const waterSurfaceReadingCm = clean(observation.surfaceMainScaleCm + observation.surfaceVernierDivision * leastCountCm);
    const riseCm = clean(meniscusReadingCm - waterSurfaceReadingCm);
    if (!(riseCm > EPSILON)) {
      return {valid:false,error:"Trial "+(index+1)+": the lowest meniscus reading must be above the pin-tip water-surface reading. Check the sign; do not use an absolute difference."};
    }
    heightRows.push({...observation,meniscusReadingCm,waterSurfaceReadingCm,riseCm});
  }

  const diameterRows:CapillaryDiameterRow[] = [];
  for (const [index,observation] of input.diameterObservations.entries()) {
    const values = [observation.x1Cm,observation.x2Cm,observation.y1Cm,observation.y2Cm];
    if (!values.every(Number.isFinite) || values.some(value => value < 0)) {
      return {valid:false,error:"Diameter reading "+(index+1)+": enter four finite, non-negative microscope readings in cm."};
    }
    const xDiameterCm = clean(observation.x2Cm - observation.x1Cm);
    const yDiameterCm = clean(observation.y2Cm - observation.y1Cm);
    if (!(xDiameterCm > EPSILON) || !(yDiameterCm > EPSILON)) {
      return {valid:false,error:"Diameter reading "+(index+1)+": the second edge reading must be greater than the first in both perpendicular directions."};
    }
    const meanDiameterCm = clean((xDiameterCm + yDiameterCm) / 2);
    diameterRows.push({
      ...observation,xDiameterCm,yDiameterCm,meanDiameterCm,radiusCm:clean(meanDiameterCm/2)
    });
  }

  const meanRiseCm = clean(heightRows.reduce((sum,row)=>sum+row.riseCm,0)/heightRows.length);
  const meanDiameterCm = clean(diameterRows.reduce((sum,row)=>sum+row.meanDiameterCm,0)/diameterRows.length);
  const meanRadiusCm = clean(meanDiameterCm/2);
  const meanWaterTemperatureC = clean((input.waterTemperatureStartC+input.waterTemperatureEndC)/2);
  const temperatureChangeC = clean(input.waterTemperatureEndC-input.waterTemperatureStartC);
  const hM = meanRiseCm/100;
  const rM = meanRadiusCm/100;
  const approximateSurfaceTensionNm = clean(input.waterDensityKgPerM3*input.gravitationalAccelerationMPerS2*rM*hM/2);
  // NCERT's more precise meniscus correction: T = (rho*g*r/2) * (h + r/3).
  const correctedSurfaceTensionNm = clean(
    input.waterDensityKgPerM3*input.gravitationalAccelerationMPerS2*rM/2*(hM+rM/3)
  );
  if (![meanRiseCm,meanDiameterCm,meanRadiusCm,meanWaterTemperatureC,
    approximateSurfaceTensionNm,correctedSurfaceTensionNm].every(Number.isFinite) ||
    !isFinitePositive(approximateSurfaceTensionNm) || !isFinitePositive(correctedSurfaceTensionNm)) {
    return {valid:false,error:"The readings do not produce a finite positive surface-tension result. Recheck units and instrument readings."};
  }

  return {valid:true,result:{
    heightRows,diameterRows,meanRiseCm,meanDiameterCm,meanRadiusCm,
    meanWaterTemperatureC,temperatureChangeC,approximateSurfaceTensionNm,correctedSurfaceTensionNm
  }};
}

export function formatCapillaryValue(value:number,decimals=4):string {
  return Number.isFinite(value)?value.toFixed(decimals):"—";
}
