export type SonometerFrequencyObservation={frequencyHz:number;resonantLengthsCm:[number,number,number]};
export type SonometerTensionObservation={slottedLoadMassKg:number;resonantLengthsCm:[number,number,number]};
export type SonometerInput={wireIdentity:string;wireMaterial:string;wireEvidenceSource:string;lengthLeastCountMm:number;hangerMassKg:number;gravitationalAccelerationMPerS2:number;fixedSlottedLoadMassKg:number;frequencyObservations:SonometerFrequencyObservation[];tensionForkFrequencyHz:number;tensionObservations:SonometerTensionObservation[]};
export type SonometerFrequencyRow=SonometerFrequencyObservation&{meanResonantLengthCm:number;reciprocalLengthPerCm:number;frequencyLengthProductHzCm:number};
export type SonometerTensionRow=SonometerTensionObservation&{totalSuspendedMassKg:number;tensionN:number;meanResonantLengthCm:number;lengthSquaredCm2:number;tensionPerLengthSquaredNPerCm2:number;loadStepKg:number|null};
export type SonometerResult={fixedTensionN:number;frequencyRows:SonometerFrequencyRow[];meanFrequencyLengthProductHzCm:number;frequencyLengthSpreadHzCm:number;frequencyGraphSlopePerHz:number;frequencyGraphInterceptPerHzCm:number;frequencyGraphRSquared:number|null;tensionRows:SonometerTensionRow[];tensionGraphSlopeCm2PerN:number;tensionGraphInterceptCm2:number;tensionGraphRSquared:number|null;meanTensionPerLengthSquaredNPerCm2:number;effectiveLinearDensityKgPerM:number};
export type SonometerCalculation={valid:true;result:SonometerResult}|{valid:false;error:string};
const positive=(v:number)=>Number.isFinite(v)&&v>0;
const mean=(a:number[])=>a.reduce((s,v)=>s+v,0)/a.length;
function fit(points:Array<{x:number;y:number}>):{slope:number;intercept:number;rSquared:number|null}|null{
 const mx=mean(points.map(p=>p.x)),my=mean(points.map(p=>p.y)),sx=points.reduce((s,p)=>s+(p.x-mx)**2,0);
 if(points.length<3||!Number.isFinite(sx)||sx<=Number.EPSILON)return null;
 const slope=points.reduce((s,p)=>s+(p.x-mx)*(p.y-my),0)/sx,intercept=my-slope*mx;
 const total=points.reduce((s,p)=>s+(p.y-my)**2,0),res=points.reduce((s,p)=>s+(p.y-(intercept+slope*p.x))**2,0);
 const rSquared=total<=Number.EPSILON?null:Math.max(0,Math.min(1,1-res/total));
 if(!Number.isFinite(slope)||!Number.isFinite(intercept)||(rSquared!==null&&!Number.isFinite(rSquared)))return null;
 return {slope,intercept,rSquared};
}
const triplet=(a:number[],lc:number)=>a.length===3&&a.every(v=>positive(v)&&v>lc);
export function calculateSonometer(input:SonometerInput):SonometerCalculation{
 if([input.wireIdentity,input.wireMaterial,input.wireEvidenceSource].some(v=>typeof v!=="string"||!v.trim()||v.length>180))return {valid:false,error:"Enter wire identity, material and source/reference (maximum 180 characters each)."};
 if(![input.lengthLeastCountMm,input.hangerMassKg,input.gravitationalAccelerationMPerS2,input.fixedSlottedLoadMassKg,input.tensionForkFrequencyHz].every(positive))return {valid:false,error:"Measured length least count, hanger/load masses, gravity and selected fork frequency must be positive."};
 if(input.frequencyObservations.length!==6)return {valid:false,error:"Enter six distinct tuning-fork frequencies for the fixed-tension relation."};
 const frequencies=input.frequencyObservations.map(r=>r.frequencyHz);
 if(!frequencies.every(positive)||new Set(frequencies).size!==6)return {valid:false,error:"All six known fork frequencies must be positive, finite and distinct."};
 const lc=input.lengthLeastCountMm/10,frequencyRows:SonometerFrequencyRow[]=[];
 for(let i=0;i<6;i++){const r=input.frequencyObservations[i];if(!triplet(r.resonantLengthsCm,lc))return {valid:false,error:"Enter three positive resonance-length readings above the metre-scale least count for fork "+(i+1)+"."};const l=mean(r.resonantLengthsCm);frequencyRows.push({...r,meanResonantLengthCm:l,reciprocalLengthPerCm:1/l,frequencyLengthProductHzCm:r.frequencyHz*l});}
 const fixedTensionN=(input.hangerMassKg+input.fixedSlottedLoadMassKg)*input.gravitationalAccelerationMPerS2,ffit=fit(frequencyRows.map(r=>({x:r.frequencyHz,y:r.reciprocalLengthPerCm})));
 if(!positive(fixedTensionN)||!ffit||!positive(ffit.slope))return {valid:false,error:"Fixed tension or reciprocal-length versus frequency fit is not finite and positive."};
 const products=frequencyRows.map(r=>r.frequencyLengthProductHzCm),meanFrequencyLengthProductHzCm=mean(products),frequencyLengthSpreadHzCm=Math.max(...products)-Math.min(...products);
 if(input.tensionObservations.length<4||input.tensionObservations.length>8)return {valid:false,error:"Enter at least four and at most eight load observations for constant frequency."};
 const loads=input.tensionObservations.map(r=>r.slottedLoadMassKg);
 if(!loads.every(positive))return {valid:false,error:"Each slotted-load mass must be positive and measured in kg."};
 for(let i=1;i<loads.length;i++)if(loads[i]<=loads[i-1])return {valid:false,error:"Slotted-load masses must increase strictly; include hanger mass only once."};
 const tensionRows:SonometerTensionRow[]=[];
 for(let i=0;i<input.tensionObservations.length;i++){const r=input.tensionObservations[i];if(!triplet(r.resonantLengthsCm,lc))return {valid:false,error:"Enter three positive resonance-length readings above the metre-scale least count for load "+(i+1)+"."};const l=mean(r.resonantLengthsCm),totalSuspendedMassKg=input.hangerMassKg+r.slottedLoadMassKg,tensionN=totalSuspendedMassKg*input.gravitationalAccelerationMPerS2,lengthSquaredCm2=l*l;if(![tensionN,lengthSquaredCm2].every(positive))return {valid:false,error:"Load and length readings must produce positive tension and length squared."};tensionRows.push({...r,totalSuspendedMassKg,tensionN,meanResonantLengthCm:l,lengthSquaredCm2,tensionPerLengthSquaredNPerCm2:tensionN/lengthSquaredCm2,loadStepKg:i===0?null:loads[i]-loads[i-1]});}
 const tfit=fit(tensionRows.map(r=>({x:r.tensionN,y:r.lengthSquaredCm2})));
 if(!tfit||!positive(tfit.slope))return {valid:false,error:"The l²-versus-tension data do not produce a positive finite fit slope."};
 const meanTensionPerLengthSquaredNPerCm2=mean(tensionRows.map(r=>r.tensionPerLengthSquaredNPerCm2)),effectiveLinearDensityKgPerM=1/(4*input.tensionForkFrequencyHz**2*(tfit.slope/10000));
 if(!positive(effectiveLinearDensityKgPerM))return {valid:false,error:"The effective linear density derived from the tension graph is not finite and positive."};
 return {valid:true,result:{fixedTensionN,frequencyRows,meanFrequencyLengthProductHzCm,frequencyLengthSpreadHzCm,frequencyGraphSlopePerHz:ffit.slope,frequencyGraphInterceptPerHzCm:ffit.intercept,frequencyGraphRSquared:ffit.rSquared,tensionRows,tensionGraphSlopeCm2PerN:tfit.slope,tensionGraphInterceptCm2:tfit.intercept,tensionGraphRSquared:tfit.rSquared,meanTensionPerLengthSquaredNPerCm2,effectiveLinearDensityKgPerM}};
}
export function formatSonometerValue(v:number,d=3){return Number.isFinite(v)?v.toFixed(d):"—"}
