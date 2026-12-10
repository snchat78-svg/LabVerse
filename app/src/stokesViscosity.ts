export type StokesSphereObservation = {
  diameterMm: number;
  abTimesSeconds: [number, number, number];
  acTimesSeconds: [number, number, number];
};

export type StokesViscosityInput = {
  liquidName: string;
  liquidDensityKgPerM3: number;
  liquidDensitySource: string;
  sphereMaterial: string;
  sphereDensityKgPerM3: number;
  sphereDensitySource: string;
  diameterMethod: string;
  diameterLeastCountMm: number;
  stopwatchLeastCountSeconds: number;
  liquidTemperatureStartC: number;
  liquidTemperatureEndC: number;
  gravitationalAccelerationMPerS2: number;
  tubeInnerDiameterMm: number;
  tubeUsableLengthCm: number;
  releaseToACm: number;
  distanceABCm: number;
  distanceBCCm: number;
  readings: StokesSphereObservation[];
};

export type StokesSphereResult = StokesSphereObservation & {
  radiusM: number;
  radiusSquaredM2: number;
  meanABTimeSeconds: number;
  meanACTimeSeconds: number;
  meanBCTimeSeconds: number;
  velocityABMPerS: number;
  velocityBCMPerS: number;
  terminalVelocityMPerS: number;
  intervalVelocityDifferencePercent: number;
  reynoldsNumberDiagnostic: number;
};

export type StokesViscosityResult = {
  points: StokesSphereResult[];
  meanTemperatureC: number;
  temperatureChangeC: number;
  tubeToLargestSphereDiameterRatio: number;
  slopeMPerSPerM2: number;
  interceptMPerS: number;
  rSquared: number | null;
  viscosityPaSeconds: number;
};

export type StokesViscosityCalculation =
  | { valid: true; result: StokesViscosityResult }
  | { valid: false; error: string };

function positive(value: number): boolean {
  return Number.isFinite(value) && value > 0;
}

function mean(values: number[]): number {
  return values.reduce((sum, value) => sum + value, 0) / values.length;
}

function fitWithIntercept(points: Array<{x:number;y:number}>): {
  slope:number; intercept:number; rSquared:number|null;
} | null {
  const meanX = mean(points.map(point => point.x));
  const meanY = mean(points.map(point => point.y));
  const spreadX = points.reduce((sum, point) => sum + (point.x-meanX)**2, 0);
  if (points.length < 3 || !Number.isFinite(spreadX) || spreadX <= Number.EPSILON) return null;
  const covariance = points.reduce((sum, point) => sum + (point.x-meanX)*(point.y-meanY), 0);
  const slope = covariance / spreadX;
  const intercept = meanY - slope*meanX;
  const total = points.reduce((sum, point) => sum + (point.y-meanY)**2, 0);
  const residual = points.reduce((sum, point) => sum + (point.y-(intercept+slope*point.x))**2, 0);
  const rSquared = total <= Number.EPSILON ? null : Math.max(0, Math.min(1, 1-residual/total));
  if (!Number.isFinite(slope) || !Number.isFinite(intercept) ||
      (rSquared !== null && !Number.isFinite(rSquared))) return null;
  return {slope,intercept,rSquared};
}

export function calculateStokesViscosity(input: StokesViscosityInput): StokesViscosityCalculation {
  const textFields = [input.liquidName,input.liquidDensitySource,input.sphereMaterial,
    input.sphereDensitySource,input.diameterMethod];
  if (textFields.some(value => typeof value !== "string" || !value.trim() || value.length > 180)) {
    return {valid:false,error:"Enter the liquid, ball material, diameter method and both density sources (maximum 180 characters each)."};
  }
  const positiveFields = [
    input.liquidDensityKgPerM3,input.sphereDensityKgPerM3,input.diameterLeastCountMm,
    input.stopwatchLeastCountSeconds,input.gravitationalAccelerationMPerS2,input.tubeInnerDiameterMm,input.tubeUsableLengthCm,
    input.releaseToACm,input.distanceABCm,input.distanceBCCm
  ];
  if (!positiveFields.every(positive)) {
    return {valid:false,error:"Densities, measured instrument least count, gravity and all measured tube/band dimensions must be positive."};
  }
  if (input.sphereDensityKgPerM3 <= input.liquidDensityKgPerM3) {
    return {valid:false,error:"The ball material density must be greater than the liquid density for a ball to sink under this method."};
  }
  if (![input.liquidTemperatureStartC,input.liquidTemperatureEndC].every(Number.isFinite)) {
    return {valid:false,error:"Enter the liquid temperature both before and after the observations."};
  }
  if (input.readings.length !== 3) {
    return {valid:false,error:"Enter exactly three distinct measured sphere diameters for the v-versus-r² graph."};
  }
  if (input.releaseToACm + input.distanceABCm + input.distanceBCCm >= input.tubeUsableLengthCm) {
    return {valid:false,error:"The release-to-A distance plus AB and BC intervals must fit inside the measured usable tube length."};
  }
  const tubeToLargestSphereDiameterRatio =
    input.tubeInnerDiameterMm / Math.max(...input.readings.map(row => row.diameterMm));
  if (!Number.isFinite(tubeToLargestSphereDiameterRatio) || tubeToLargestSphereDiameterRatio <= 1) {
    return {valid:false,error:"The measured tube bore must be wider than the largest ball; also verify the source's wide-bore/no-wall-contact condition."};
  }

  const diameters = input.readings.map(row => row.diameterMm);
  if (!diameters.every(positive) || new Set(diameters).size !== 3) {
    return {valid:false,error:"All three ball diameters must be positive, finite and distinct; enter measured diameters, not nominal catalogue values."};
  }
  if (diameters.some(diameter => input.diameterLeastCountMm >= diameter)) {
    return {valid:false,error:"The diameter instrument least count must be smaller than every measured sphere diameter."};
  }
  if (diameters.some(diameter => diameter > input.tubeInnerDiameterMm)) {
    return {valid:false,error:"A ball diameter cannot be as large as or larger than the measured tube bore."};
  }

  const points: StokesSphereResult[] = [];
  for (const [index,row] of input.readings.entries()) {
    const rowNo = index + 1;
    if (row.abTimesSeconds.length !== 3 || row.acTimesSeconds.length !== 3 ||
        !row.abTimesSeconds.every(time=>positive(time)&&time>input.stopwatchLeastCountSeconds) ||
        !row.acTimesSeconds.every(time=>positive(time)&&time>input.stopwatchLeastCountSeconds)) {
      return {valid:false,error:"Enter three positive A–B and A–C timing repeats, each greater than the stopwatch least count, for sphere row " + rowNo + "."};
    }
    const invalidPairIndex = row.acTimesSeconds.findIndex((time,index)=>time<=row.abTimesSeconds[index]);
    if (invalidPairIndex >= 0) {
      return {valid:false,error:"Each A–C elapsed time must be greater than its paired A–B time (sphere row " + rowNo + ", drop " + (invalidPairIndex+1) + ")."};
    }
    const meanABTimeSeconds = mean(row.abTimesSeconds);
    const meanACTimeSeconds = mean(row.acTimesSeconds);
    const meanBCTimeSeconds = meanACTimeSeconds - meanABTimeSeconds;
    if (!positive(meanBCTimeSeconds)) {
      return {valid:false,error:"The mean A–C time must be greater than the mean A–B time so the B–C interval is positive (row " + rowNo + ")."};
    }
    const velocityABMPerS = (input.distanceABCm/100) / meanABTimeSeconds;
    const velocityBCMPerS = (input.distanceBCCm/100) / meanBCTimeSeconds;
    const terminalVelocityMPerS = (velocityABMPerS + velocityBCMPerS) / 2;
    const intervalVelocityDifferencePercent = Math.abs(velocityABMPerS-velocityBCMPerS) /
      terminalVelocityMPerS * 100;
    const radiusM = row.diameterMm / 2000;
    const radiusSquaredM2 = radiusM * radiusM;
    const reynoldsNumberDiagnostic = 2 * input.liquidDensityKgPerM3 * radiusM *
      terminalVelocityMPerS;
    if (![velocityABMPerS,velocityBCMPerS,terminalVelocityMPerS,intervalVelocityDifferencePercent,
      radiusM,radiusSquaredM2,reynoldsNumberDiagnostic].every(Number.isFinite) ||
      terminalVelocityMPerS <= 0 || radiusSquaredM2 <= 0) {
      return {valid:false,error:"The measured readings do not produce finite positive velocity and radius-squared values (row " + rowNo + ")."};
    }
    points.push({
      ...row,
      radiusM,
      radiusSquaredM2,
      meanABTimeSeconds,
      meanACTimeSeconds,
      meanBCTimeSeconds,
      velocityABMPerS,
      velocityBCMPerS,
      terminalVelocityMPerS,
      intervalVelocityDifferencePercent,
      reynoldsNumberDiagnostic
    });
  }

  points.sort((a,b)=>a.radiusSquaredM2-b.radiusSquaredM2);
  const sumX2 = points.reduce((sum,point)=>sum+point.radiusSquaredM2**2,0);
  const sumXY = points.reduce((sum,point)=>sum+point.radiusSquaredM2*point.terminalVelocityMPerS,0);
  const slopeMPerSPerM2 = sumXY/sumX2;
  if (!positive(slopeMPerSPerM2)) {
    return {valid:false,error:"The v-versus-r² origin slope must be positive and finite."};
  }
  const fit = fitWithIntercept(points.map(point=>({x:point.radiusSquaredM2,y:point.terminalVelocityMPerS})));
  if (!fit) return {valid:false,error:"Three distinct radius-squared values are required for the graph fit."};
  const viscosityPaSeconds = 2 * (input.sphereDensityKgPerM3-input.liquidDensityKgPerM3) *
    input.gravitationalAccelerationMPerS2 / (9*slopeMPerSPerM2);
  if (!positive(viscosityPaSeconds)) {
    return {valid:false,error:"The Stokes-law viscosity calculation did not produce a finite positive result."};
  }
  const pointsWithReynolds = points.map(point => ({
    ...point,
    reynoldsNumberDiagnostic:2*input.liquidDensityKgPerM3*point.radiusM*
      point.terminalVelocityMPerS/viscosityPaSeconds
  }));
  if (!pointsWithReynolds.every(point=>positive(point.reynoldsNumberDiagnostic))) {
    return {valid:false,error:"The Reynolds-number diagnostic is not finite and positive."};
  }
  return {
    valid:true,
    result:{
      points:pointsWithReynolds,
      meanTemperatureC:(input.liquidTemperatureStartC+input.liquidTemperatureEndC)/2,
      temperatureChangeC:Math.abs(input.liquidTemperatureEndC-input.liquidTemperatureStartC),
      tubeToLargestSphereDiameterRatio,
      slopeMPerSPerM2,
      interceptMPerS:fit.intercept,
      rSquared:fit.rSquared,
      viscosityPaSeconds
    }
  };
}

export function formatStokesValue(value:number,decimals=6):string {
  return Number.isFinite(value)?value.toFixed(decimals):"—";
}
