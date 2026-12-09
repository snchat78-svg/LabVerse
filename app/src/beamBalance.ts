export type BeamBalanceMassResult =
  | {ok:true; gramMass:number; milligramMass:number; totalGrams:number}
  | {ok:false; error:string};

const EPSILON = 1e-9;

function clean(value:number):number {
  return Math.round((value + Number.EPSILON) * 1_000_000_000) / 1_000_000_000;
}

export function calculateBeamBalanceMass(gramMass:number, milligramMass:number):BeamBalanceMassResult {
  if (!Number.isFinite(gramMass) || gramMass < 0) {
    return {ok:false,error:"Gram standard mass must be zero or positive."};
  }
  if (!Number.isFinite(milligramMass) || !Number.isInteger(milligramMass) || milligramMass < 0) {
    return {ok:false,error:"Milligram standard mass must be a non-negative whole number."};
  }
  const totalGrams = clean(gramMass + milligramMass / 1000);
  if (totalGrams <= 0) return {ok:false,error:"The standard mass total must be greater than zero."};
  return {ok:true,gramMass:clean(gramMass),milligramMass,totalGrams};
}

export function meanBeamBalanceMass(values:number[],minimumCount=3):number|null {
  if (!Number.isInteger(minimumCount) || minimumCount < 1 ||
      values.length < minimumCount ||
      values.some(value => !Number.isFinite(value) || value <= 0)) return null;
  return clean(values.reduce((sum,value)=>sum+value,0)/values.length);
}

export function formatBeamBalanceMass(value:number):string {
  if (!Number.isFinite(value)) return "—";
  return Number(clean(value).toFixed(9)).toString();
}

/** Equal-arm balance contract: m g x = m₁ g x, therefore m = m₁. */
export function calculateEqualArmObjectMass(standardMassGrams:number):number|null {
  if (!Number.isFinite(standardMassGrams) || standardMassGrams <= 0) return null;
  return clean(standardMassGrams);
}
