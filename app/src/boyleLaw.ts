export type BoyleObservation = {
  addedLoadKg: number;
  loadingRimHeightCm: number;
  unloadingRimHeightCm: number;
  settlingTimeSeconds: number;
};

export type BoyleInput = {
  syringeAreaM2: number;
  ancillaryDeadVolumeM3: number;
  pistonMassKg: number;
  discMassKg: number;
  atmosphericPressurePa: number;
  localGravityMps2: number;
  initialAirColumnHeightCm: number;
  teacherApprovedMaxAddedLoadKg: number;
  observations: BoyleObservation[];
};

export type BoyleObservationResult = BoyleObservation & {
  meanRimHeightCm: number;
  compressionCm: number;
  volumeM3: number;
  inverseVolumePerM3: number;
  absolutePressurePa: number;
  pressureVolumePaM3: number;
};

export type BoyleResult = {
  rows: BoyleObservationResult[];
  initialPressurePa: number;
  initialVolumeM3: number;
  meanPressureVolumePaM3: number;
  maximumPvDeviationPercent: number;
  pvSampleStandardDeviationPaM3: number;
  inverseVolumeFitSlopePaM3: number;
  inverseVolumeFitInterceptPa: number;
  inverseVolumeFitRSquared: number | null;
  pressureVolumeProductVariationPercent: number;
};

export type BoyleCalculation =
  | { valid: true; result: BoyleResult }
  | { valid: false; error: string };

function fitPressureAgainstInverseVolume(points: Array<{x:number;y:number}>): {
  slope:number; intercept:number; rSquared:number|null
} | null {
  if(points.length<3 || !points.every(point=>Number.isFinite(point.x)&&Number.isFinite(point.y))) return null;
  const meanX=points.reduce((sum,p)=>sum+p.x,0)/points.length;
  const meanY=points.reduce((sum,p)=>sum+p.y,0)/points.length;
  const spread=points.reduce((sum,p)=>sum+(p.x-meanX)**2,0);
  if(!Number.isFinite(spread)||spread<=Number.EPSILON) return null;
  const covariance=points.reduce((sum,p)=>sum+(p.x-meanX)*(p.y-meanY),0);
  const slope=covariance/spread;
  const intercept=meanY-slope*meanX;
  const total=points.reduce((sum,p)=>sum+(p.y-meanY)**2,0);
  const residual=points.reduce((sum,p)=>{
    const error=p.y-(intercept+slope*p.x);
    return sum+error*error;
  },0);
  const rSquared=total<=Number.EPSILON?null:Math.max(0,Math.min(1,1-residual/total));
  if(!Number.isFinite(slope)||slope<=0||!Number.isFinite(intercept)||(rSquared!==null&&!Number.isFinite(rSquared)))return null;
  return {slope,intercept,rSquared};
}

function sampleStandardDeviation(values:number[]):number {
  if(values.length<2)return 0;
  const mean=values.reduce((sum,v)=>sum+v,0)/values.length;
  return Math.sqrt(values.reduce((sum,v)=>sum+(v-mean)**2,0)/(values.length-1));
}

export function calculateBoyleLaw(input:BoyleInput):BoyleCalculation {
  const common=[
    input.syringeAreaM2,input.ancillaryDeadVolumeM3,input.pistonMassKg,input.discMassKg,input.atmosphericPressurePa,
    input.localGravityMps2,input.initialAirColumnHeightCm,input.teacherApprovedMaxAddedLoadKg
  ];
  if(!common.every(Number.isFinite)||
    input.syringeAreaM2<=0||input.ancillaryDeadVolumeM3<0||input.pistonMassKg<0||input.discMassKg<0||
    input.atmosphericPressurePa<=0||input.localGravityMps2<=0||
    input.initialAirColumnHeightCm<=0||input.teacherApprovedMaxAddedLoadKg<=0){
    return {valid:false,error:"Enter a known positive syringe area, atmospheric pressure, local g, initial air-column height and approved load limit. Piston and disc masses may be zero only when that is the measured apparatus value."};
  }
  if(!Array.isArray(input.observations)||input.observations.length<3||input.observations.length>8){
    return {valid:false,error:"Enter 3 to 8 measured load observations, each with loading and unloading piston-rim readings."};
  }
  const initialHeightM=input.initialAirColumnHeightCm/100;
  const initialVolumeM3=input.syringeAreaM2*initialHeightM+input.ancillaryDeadVolumeM3;
  const initialPressurePa=input.atmosphericPressurePa+
    ((input.pistonMassKg+input.discMassKg)*input.localGravityMps2)/input.syringeAreaM2;
  if(!Number.isFinite(initialVolumeM3)||initialVolumeM3<=0||!Number.isFinite(initialPressurePa)||initialPressurePa<=0){
    return {valid:false,error:"The baseline pressure or volume is not finite and positive."};
  }

  let previousLoad=0;
  const rows:BoyleObservationResult[]=[];
  for(const [index,row] of input.observations.entries()){
    const number=index+1;
    if(![row.addedLoadKg,row.loadingRimHeightCm,row.unloadingRimHeightCm,row.settlingTimeSeconds].every(Number.isFinite)||
      row.addedLoadKg<=previousLoad||row.loadingRimHeightCm<=0||row.unloadingRimHeightCm<=0||row.settlingTimeSeconds<0){
      return {valid:false,error:"Row "+number+" needs an increasing positive added load, positive rim positions and a non-negative settling time."};
    }
    if(row.addedLoadKg>input.teacherApprovedMaxAddedLoadKg){
      return {valid:false,error:"Added load in row "+number+" exceeds the teacher-approved maximum. Do not exceed the limit for the actual syringe, piston and stand."};
    }
    const meanRimHeightCm=(row.loadingRimHeightCm+row.unloadingRimHeightCm)/2;
    if(!Number.isFinite(meanRimHeightCm)||meanRimHeightCm>=input.initialAirColumnHeightCm){
      return {valid:false,error:"Mean piston-rim position in row "+number+" must be below the initial no-added-load air-column height."};
    }
    const compressionCm=input.initialAirColumnHeightCm-meanRimHeightCm;
    const volumeM3=input.syringeAreaM2*(meanRimHeightCm/100)+input.ancillaryDeadVolumeM3;
    const absolutePressurePa=input.atmosphericPressurePa+
      ((input.pistonMassKg+input.discMassKg+row.addedLoadKg)*input.localGravityMps2)/input.syringeAreaM2;
    const inverseVolumePerM3=1/volumeM3;
    const pressureVolumePaM3=absolutePressurePa*volumeM3;
    if(![compressionCm,volumeM3,absolutePressurePa,inverseVolumePerM3,pressureVolumePaM3].every(Number.isFinite)||
      compressionCm<=0||volumeM3<=0||absolutePressurePa<=0||inverseVolumePerM3<=0||pressureVolumePaM3<=0){
      return {valid:false,error:"Row "+number+" does not produce finite positive pressure, volume and PV values."};
    }
    rows.push({...row,meanRimHeightCm,compressionCm,volumeM3,inverseVolumePerM3,absolutePressurePa,pressureVolumePaM3});
    previousLoad=row.addedLoadKg;
  }

  for(let i=1;i<rows.length;i++){
    if(rows[i].meanRimHeightCm>=rows[i-1].meanRimHeightCm){
      return {valid:false,error:"Mean piston position should decrease as added load increases. Recheck the increasing/decreasing readings and mass order."};
    }
  }
  const fit=fitPressureAgainstInverseVolume(rows.map(row=>({x:row.inverseVolumePerM3,y:row.absolutePressurePa})));
  if(!fit)return {valid:false,error:"The measured pressure versus inverse-volume points do not produce a positive finite straight-line fit."};
  const products=rows.map(row=>row.pressureVolumePaM3);
  const meanPressureVolumePaM3=products.reduce((sum,value)=>sum+value,0)/products.length;
  const maximumPvDeviationPercent=Math.max(...products.map(value=>Math.abs(value-meanPressureVolumePaM3)/meanPressureVolumePaM3*100));
  const pvSampleStandardDeviationPaM3=sampleStandardDeviation(products);
  const pressureVolumeProductVariationPercent=(Math.max(...products)-Math.min(...products))/meanPressureVolumePaM3*100;
  if(![meanPressureVolumePaM3,maximumPvDeviationPercent,pvSampleStandardDeviationPaM3,pressureVolumeProductVariationPercent].every(Number.isFinite)){
    return {valid:false,error:"The PV consistency statistics are not finite."};
  }
  return {valid:true,result:{
    rows,initialPressurePa,initialVolumeM3,meanPressureVolumePaM3,maximumPvDeviationPercent,
    pvSampleStandardDeviationPaM3,inverseVolumeFitSlopePaM3:fit.slope,
    inverseVolumeFitInterceptPa:fit.intercept,inverseVolumeFitRSquared:fit.rSquared,
    pressureVolumeProductVariationPercent
  }};
}

export function formatBoyleValue(value:number,decimals=6):string{
  return Number.isFinite(value)?value.toFixed(decimals):"—";
}
