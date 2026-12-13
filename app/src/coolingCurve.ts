export type CoolingCurveObservation = { timeSeconds:number; temperatureC:number };
export type CoolingCurveInput = {
  enclosureTemperatureStartC:number;
  enclosureTemperatureEndC:number;
  hotThermometerLeastCountC:number;
  enclosureThermometerLeastCountC:number;
  stopwatchLeastCountSeconds:number;
  readings:CoolingCurveObservation[];
};
export type CoolingCurvePoint = CoolingCurveObservation & {
  excessTemperatureC:number;
  log10ExcessTemperature:number;
};
export type CoolingCurveResult = {
  ambientTemperatureC:number;
  enclosureTemperatureDriftC:number;
  points:CoolingCurvePoint[];
  log10SlopePerSecond:number;
  log10Intercept:number;
  rSquared:number|null;
  coolingConstantPerSecond:number;
  initialExcessTemperatureC:number;
  finalExcessTemperatureC:number;
  nonMonotonicReadingNumbers:number[];
};
export type CoolingCurveCalculation =
  | {valid:true;result:CoolingCurveResult}
  | {valid:false;error:string};

function positive(value:number):boolean {
  return Number.isFinite(value)&&value>0;
}
function fitLine(points:Array<{x:number;y:number}>):{slope:number;intercept:number;rSquared:number|null}|null {
  const meanX=points.reduce((sum,p)=>sum+p.x,0)/points.length;
  const meanY=points.reduce((sum,p)=>sum+p.y,0)/points.length;
  const spreadX=points.reduce((sum,p)=>sum+(p.x-meanX)**2,0);
  if(points.length<2||!Number.isFinite(spreadX)||spreadX<=Number.EPSILON)return null;
  const covariance=points.reduce((sum,p)=>sum+(p.x-meanX)*(p.y-meanY),0);
  const slope=covariance/spreadX;
  const intercept=meanY-slope*meanX;
  const total=points.reduce((sum,p)=>sum+(p.y-meanY)**2,0);
  const residual=points.reduce((sum,p)=>sum+(p.y-(intercept+slope*p.x))**2,0);
  const rSquared=total<=Number.EPSILON?null:Math.max(0,Math.min(1,1-residual/total));
  if(!Number.isFinite(slope)||!Number.isFinite(intercept)||(rSquared!==null&&!Number.isFinite(rSquared)))return null;
  return {slope,intercept,rSquared};
}

/** Deterministic calculation from measured time-temperature observations and measured enclosure temperatures. */
export function calculateCoolingCurve(input:CoolingCurveInput):CoolingCurveCalculation {
  if(![input.enclosureTemperatureStartC,input.enclosureTemperatureEndC].every(Number.isFinite))
    return {valid:false,error:"Enter the enclosure-water temperature at both the start and end of the observation."};
  if(![input.hotThermometerLeastCountC,input.enclosureThermometerLeastCountC,input.stopwatchLeastCountSeconds].every(positive))
    return {valid:false,error:"Both measured thermometer least counts and the stopwatch least count must be positive."};
  if(!Array.isArray(input.readings)||input.readings.length<5||input.readings.length>20)
    return {valid:false,error:"Enter between 5 and 20 time–temperature readings before fitting the cooling curve."};
  const ambientTemperatureC=(input.enclosureTemperatureStartC+input.enclosureTemperatureEndC)/2;
  const points:CoolingCurvePoint[]=[];
  for(let index=0;index<input.readings.length;index++){
    const row=input.readings[index];
    if(!Number.isFinite(row.timeSeconds)||row.timeSeconds<0||!Number.isFinite(row.temperatureC))
      return {valid:false,error:"Reading "+(index+1)+" needs a finite non-negative time and a finite measured temperature."};
    if(index>0){
      const previous=input.readings[index-1];
      if(row.timeSeconds<=previous.timeSeconds)
        return {valid:false,error:"Elapsed times must increase strictly; check reading "+(index+1)+"."};
      if(row.timeSeconds-previous.timeSeconds<=input.stopwatchLeastCountSeconds)
        return {valid:false,error:"The time gap between readings must exceed the measured stopwatch least count."};
    }
    const excessTemperatureC=row.temperatureC-ambientTemperatureC;
    if(!positive(excessTemperatureC))
      return {valid:false,error:"Every hot-body reading must be above the calculated mean enclosure temperature so log10(θ−θ₀) is defined."};
    points.push({...row,excessTemperatureC,log10ExcessTemperature:Math.log10(excessTemperatureC)});
  }
  const fit=fitLine(points.map(point=>({x:point.timeSeconds,y:point.log10ExcessTemperature})));
  if(!fit)return {valid:false,error:"The time readings do not provide a usable straight-line fit."};
  if(!Number.isFinite(fit.slope)||fit.slope>=0)
    return {valid:false,error:"The fitted log10(excess temperature) slope is not negative. Check whether the entered readings show cooling."};
  const coolingConstantPerSecond=-Math.LN10*fit.slope;
  if(!positive(coolingConstantPerSecond))
    return {valid:false,error:"The derived cooling constant is not finite and positive."};
  const nonMonotonicReadingNumbers:number[]=[];
  for(let index=1;index<points.length;index++){
    if(points[index].temperatureC>points[index-1].temperatureC+input.hotThermometerLeastCountC)
      nonMonotonicReadingNumbers.push(index+1);
  }
  return {valid:true,result:{
    ambientTemperatureC,
    enclosureTemperatureDriftC:input.enclosureTemperatureEndC-input.enclosureTemperatureStartC,
    points,log10SlopePerSecond:fit.slope,log10Intercept:fit.intercept,rSquared:fit.rSquared,
    coolingConstantPerSecond,
    initialExcessTemperatureC:points[0].excessTemperatureC,
    finalExcessTemperatureC:points[points.length-1].excessTemperatureC,
    nonMonotonicReadingNumbers
  }};
}
export function formatCoolingValue(value:number,decimals=3):string {
  return Number.isFinite(value)?value.toFixed(decimals):"—";
}
