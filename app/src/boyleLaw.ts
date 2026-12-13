export type BoyleHgObservation = {
  closedTubeLevelXcm: number;
  openTubeLevelYcm: number;
};

export type BoyleHgInput = {
  atmosphericPressureCmHg: number;
  closedTubeTopPReadingCm: number;
  curvedEndReferenceQReadingCm?: number;
  closedTubeDiameterReading1Cm?: number;
  closedTubeDiameterReading2Cm?: number;
  curvedCorrectionMethod: "PQ" | "DIAMETER";
  metreScaleLeastCountCm: number;
  vernierLeastCountCm: number;
  roomTemperatureC: number;
  observations: BoyleHgObservation[];
};

export type BoyleHgRow = BoyleHgObservation & {
  pressureDifferenceCmHg: number;
  absolutePressureCmHg: number;
  measuredAirLengthCm: number;
  correctedAirLengthCm: number;
  inverseCorrectedLengthPerCm: number;
  pressureLengthProductCmHgCm: number;
};

export type BoyleHgResult = {
  curvedEndRadiusCm: number;
  curvedEndCorrectionCm: number;
  rows: BoyleHgRow[];
  meanPressureLengthProductCmHgCm: number;
  maximumProductDeviationPercent: number;
  productRangePercent: number;
  pressureVsInverseLengthSlopeCmHgCm: number;
  pressureVsInverseLengthInterceptCmHg: number;
  pressureVsInverseLengthRSquared: number | null;
  pressureAboveAtmosphereCount: number;
  pressureBelowAtmosphereCount: number;
};

export type BoyleHgCalculation =
  | { valid: true; result: BoyleHgResult }
  | { valid: false; error: string };

function fitLine(points:Array<{x:number;y:number}>):{slope:number;intercept:number;rSquared:number|null}|null{
  if(points.length<3||!points.every(point=>Number.isFinite(point.x)&&Number.isFinite(point.y)))return null;
  const meanX=points.reduce((sum,point)=>sum+point.x,0)/points.length;
  const meanY=points.reduce((sum,point)=>sum+point.y,0)/points.length;
  const spread=points.reduce((sum,point)=>sum+(point.x-meanX)**2,0);
  if(!Number.isFinite(spread)||spread<=Number.EPSILON)return null;
  const covariance=points.reduce((sum,point)=>sum+(point.x-meanX)*(point.y-meanY),0);
  const slope=covariance/spread;
  const intercept=meanY-slope*meanX;
  const total=points.reduce((sum,point)=>sum+(point.y-meanY)**2,0);
  const residual=points.reduce((sum,point)=>{
    const error=point.y-(intercept+slope*point.x);
    return sum+error*error;
  },0);
  const rSquared=total<=Number.EPSILON?null:Math.max(0,Math.min(1,1-residual/total));
  if(!Number.isFinite(slope)||slope<=0||!Number.isFinite(intercept)||(rSquared!==null&&!Number.isFinite(rSquared)))return null;
  return {slope,intercept,rSquared};
}

export function calculateBoyleHg(input:BoyleHgInput):BoyleHgCalculation{
  if(![
    input.atmosphericPressureCmHg,input.closedTubeTopPReadingCm,
    input.metreScaleLeastCountCm,input.vernierLeastCountCm,input.roomTemperatureC
  ].every(Number.isFinite)||input.atmosphericPressureCmHg<=0||
    input.metreScaleLeastCountCm<=0||input.vernierLeastCountCm<=0||input.roomTemperatureC<=-273.15){
    return {valid:false,error:"Enter positive Fortin-barometer pressure and instrument least counts; room temperature must be above absolute zero."};
  }

  let curvedEndRadiusCm:number;
  if(input.curvedCorrectionMethod==="PQ"){
    const q=input.curvedEndReferenceQReadingCm;
    if(!Number.isFinite(q)){
      return {valid:false,error:"Enter the scale reading Q where the curved closed end becomes uniform."};
    }
    curvedEndRadiusCm=input.closedTubeTopPReadingCm-(q as number);
    if(!Number.isFinite(curvedEndRadiusCm)||curvedEndRadiusCm<=0){
      return {valid:false,error:"The closed-tube top reading P must be greater than Q, where the rounded end becomes uniform (P − Q = r)."};
    }
  }else{
    const d1=input.closedTubeDiameterReading1Cm,d2=input.closedTubeDiameterReading2Cm;
    if(!Number.isFinite(d1)||!Number.isFinite(d2)||(d1 as number)<=0||(d2 as number)<=0){
      return {valid:false,error:"Enter two positive perpendicular diameter readings from the closed tube."};
    }
    curvedEndRadiusCm=((d1 as number)+(d2 as number))/4;
  }
  const curvedEndCorrectionCm=curvedEndRadiusCm/3;
  if(!Number.isFinite(curvedEndCorrectionCm)||curvedEndCorrectionCm<=0){
    return {valid:false,error:"The curved-end correction must be a finite positive measured value."};
  }
  if(!Array.isArray(input.observations)||input.observations.length<6||input.observations.length>8){
    return {valid:false,error:"Enter 6 to 8 pairs of mercury levels X and Y, including readings both above and below atmospheric pressure."};
  }

  const rows:BoyleHgRow[]=[];
  for(const [index,observation] of input.observations.entries()){
    const row=index+1;
    const x=observation.closedTubeLevelXcm;
    const y=observation.openTubeLevelYcm;
    if(!Number.isFinite(x)||!Number.isFinite(y)||x<0||y<0){
      return {valid:false,error:"Enter valid non-negative closed/open mercury level readings X and Y (row "+row+")."};
    }
    const pressureDifferenceCmHg=y-x;
    const absolutePressureCmHg=input.atmosphericPressureCmHg+pressureDifferenceCmHg;
    const measuredAirLengthCm=input.closedTubeTopPReadingCm-x;
    const correctedAirLengthCm=measuredAirLengthCm-curvedEndCorrectionCm;
    const inverseCorrectedLengthPerCm=1/correctedAirLengthCm;
    const pressureLengthProductCmHgCm=absolutePressureCmHg*correctedAirLengthCm;
    if(![
      pressureDifferenceCmHg,absolutePressureCmHg,measuredAirLengthCm,
      correctedAirLengthCm,inverseCorrectedLengthPerCm,pressureLengthProductCmHgCm
    ].every(Number.isFinite)||absolutePressureCmHg<=0||measuredAirLengthCm<=0||correctedAirLengthCm<=0){
      return {valid:false,error:"Row "+row+" produces non-positive absolute pressure or corrected trapped-air length; the trapped-air meniscus X must be below the closed-tube top reference P. Recheck H, X, Y, P and the curved-end correction."};
    }
    rows.push({...observation,pressureDifferenceCmHg,absolutePressureCmHg,measuredAirLengthCm,
      correctedAirLengthCm,inverseCorrectedLengthPerCm,pressureLengthProductCmHgCm});
  }

  const sorted=[...rows].sort((a,b)=>a.absolutePressureCmHg-b.absolutePressureCmHg);
  for(let index=1;index<sorted.length;index++){
    if(sorted[index].absolutePressureCmHg<=sorted[index-1].absolutePressureCmHg){
      return {valid:false,error:"Each observation must produce a distinct pressure. Recheck X and Y readings."};
    }
    if(sorted[index].correctedAirLengthCm>=sorted[index-1].correctedAirLengthCm){
      return {valid:false,error:"Corrected trapped-air length must decrease as pressure increases. Recheck scale direction and meniscus readings."};
    }
  }
  const pressureAboveAtmosphereCount=rows.filter(row=>row.absolutePressureCmHg>input.atmosphericPressureCmHg).length;
  const pressureBelowAtmosphereCount=rows.filter(row=>row.absolutePressureCmHg<input.atmosphericPressureCmHg).length;
  if(pressureAboveAtmosphereCount===0||pressureBelowAtmosphereCount===0){
    return {valid:false,error:"Include readings above and below atmospheric pressure, as described in the manual, by moving the open tube slowly in both directions."};
  }

  const products=rows.map(row=>row.pressureLengthProductCmHgCm);
  const meanPressureLengthProductCmHgCm=products.reduce((sum,value)=>sum+value,0)/products.length;
  const maximumProductDeviationPercent=Math.max(...products.map(value=>
    Math.abs(value-meanPressureLengthProductCmHgCm)/meanPressureLengthProductCmHgCm*100));
  const productRangePercent=(Math.max(...products)-Math.min(...products))/meanPressureLengthProductCmHgCm*100;
  const fit=fitLine(rows.map(row=>({x:row.inverseCorrectedLengthPerCm,y:row.absolutePressureCmHg})));
  if(!fit||![meanPressureLengthProductCmHgCm,maximumProductDeviationPercent,productRangePercent].every(Number.isFinite)){
    return {valid:false,error:"The pressure versus inverse corrected air length points do not produce a valid positive linear fit."};
  }

  return {valid:true,result:{
    curvedEndRadiusCm,curvedEndCorrectionCm,rows,meanPressureLengthProductCmHgCm,
    maximumProductDeviationPercent,productRangePercent,
    pressureVsInverseLengthSlopeCmHgCm:fit.slope,
    pressureVsInverseLengthInterceptCmHg:fit.intercept,
    pressureVsInverseLengthRSquared:fit.rSquared,
    pressureAboveAtmosphereCount,pressureBelowAtmosphereCount
  }};
}

export function formatBoyleHgValue(value:number,decimals=4):string{
  return Number.isFinite(value)?value.toFixed(decimals):"—";
}
