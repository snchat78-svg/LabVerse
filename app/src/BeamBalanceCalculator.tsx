import { useMemo, useState } from "react";
import { createInstrumentTransfer, type InstrumentTransferHandler } from "./instrumentTransfer";
import {
  calculateBeamBalanceMass,
  calculateEqualArmObjectMass,
  formatBeamBalanceMass,
  meanBeamBalanceMass
} from "./beamBalance";

type ReadingDraft = {id:number; grams:string; milligrams:string};
type ReadingState =
  | {kind:"empty"}
  | {kind:"incomplete";error:string}
  | {kind:"invalid";error:string}
  | {kind:"valid";gramMass:number;milligramMass:number;totalGrams:number};

type ObjectReadingSet = {name:string;rows:ReadingDraft[];nextId:number};
type SetupChecks = {
  unloadedHorizontal:boolean;
  equalArms:boolean;
  weightBoxChecked:boolean;
  forcepsAndPlacement:boolean;
};

function makeRows(count=3):ReadingDraft[] {
  return Array.from({length:count},(_,index)=>({id:index+1,grams:"",milligrams:""}));
}

function evaluateReading(row:ReadingDraft):ReadingState {
  if (row.grams.trim()==="" && row.milligrams.trim()==="") return {kind:"empty"};
  if (row.grams.trim()==="" || row.milligrams.trim()==="") {
    return {kind:"incomplete",error:"Enter both gram and milligram standard-mass totals."};
  }
  const result=calculateBeamBalanceMass(Number(row.grams),Number(row.milligrams));
  if (!result.ok) return {kind:"invalid",error:result.error};
  const equalArmMass=calculateEqualArmObjectMass(result.totalGrams);
  if (equalArmMass===null) return {kind:"invalid",error:"Check the standard-mass total."};
  return {kind:"valid",gramMass:result.gramMass,milligramMass:result.milligramMass,totalGrams:equalArmMass};
}

function notesForObject(
  name:string,
  rows:ReadingDraft[],
  states:ReadingState[],
  mean:number,
  checks:SetupChecks
):string {
  const checkNotes=[
    "Unloaded beam horizontal: "+(checks.unloadedHorizontal?"confirmed":"not confirmed"),
    "Equal pan distances from fulcrum: "+(checks.equalArms?"confirmed":"not confirmed"),
    "Gram/milligram standard-mass box checked: "+(checks.weightBoxChecked?"confirmed":"not confirmed"),
    "Forceps, descending mass order and central pan placement: "+(checks.forcepsAndPlacement?"confirmed":"not confirmed")
  ];
  const trialNotes=states.flatMap((state,index)=>state.kind==="valid"?[
    "Trial "+(index+1)+": gram standard masses="+formatBeamBalanceMass(state.gramMass)+" g; milligram standard masses="+state.milligramMass+
    " mg; total standard mass="+formatBeamBalanceMass(state.totalGrams)+" g; equal-arm object mass="+
    formatBeamBalanceMass(state.totalGrams)+" g"
  ]:[]);
  return [
    "Instrument: two-pan equal-arm beam balance; practical: RBSE-XI-PHY-EXP-04",
    "Object: "+name,
    "Method: m g x₁ = m₁ g x₂; equal arms (x₁=x₂) give m=m₁.",
    "Measured object mass = gram standard masses + milligram standard masses / 1000.",
    ...checkNotes,
    "Entered observations:",
    ...trialNotes,
    "Mean of "+states.filter(state=>state.kind==="valid").length+" readings: "+formatBeamBalanceMass(mean)+" g"
  ].join("\n");
}

export default function BeamBalanceCalculator({onTransfer}:{onTransfer:InstrumentTransferHandler}) {
  const [first,setFirst]=useState<ObjectReadingSet>({name:"Object 1",rows:makeRows(),nextId:4});
  const [second,setSecond]=useState<ObjectReadingSet>({name:"Object 2",rows:makeRows(),nextId:4});
  const [checks,setChecks]=useState<SetupChecks>({
    unloadedHorizontal:false,equalArms:false,weightBoxChecked:false,forcepsAndPlacement:false
  });

  const firstStates=useMemo(()=>first.rows.map(evaluateReading),[first.rows]);
  const secondStates=useMemo(()=>second.rows.map(evaluateReading),[second.rows]);
  const getMean=(states:ReadingState[])=>{
    if(states.length<3 || states.some(state=>state.kind!=="valid")) return null;
    return meanBeamBalanceMass(states.flatMap(state=>state.kind==="valid"?[state.totalGrams]:[]),3);
  };
  const firstMean=getMean(firstStates);
  const secondMean=getMean(secondStates);
  const checksReady=Object.values(checks).every(Boolean);
  const firstNotes=firstMean===null?"":notesForObject(first.name,first.rows,firstStates,firstMean,checks);
  const secondNotes=secondMean===null?"":notesForObject(second.name,second.rows,secondStates,secondMean,checks);
  const canTransfer=checksReady && firstMean!==null && secondMean!==null &&
    first.name.trim().length>0 && second.name.trim().length>0 &&
    first.name.trim().length<=80 && second.name.trim().length<=80 &&
    first.name.trim().length+ "Mean mass of ".length + 20 <= 120 &&
    second.name.trim().length+ "Mean mass of ".length + 20 <= 120 &&
    firstNotes.length<=1970 && secondNotes.length<=1970;

  const updateObject=(which:"first"|"second",updater:(current:ObjectReadingSet)=>ObjectReadingSet)=>{
    (which==="first"?setFirst:setSecond)(updater);
  };
  const updateName=(which:"first"|"second",value:string)=>{
    updateObject(which,current=>({...current,name:value}));
  };
  const updateReading=(which:"first"|"second",id:number,field:"grams"|"milligrams",value:string)=>{
    updateObject(which,current=>({...current,rows:current.rows.map(row=>row.id===id?{...row,[field]:value}:row)}));
  };
  const addReading=(which:"first"|"second")=>{
    updateObject(which,current=>current.rows.length>=20?current:{
      ...current,
      rows:[...current.rows,{id:current.nextId,grams:"",milligrams:""}],
      nextId:current.nextId+1
    });
  };
  const removeReading=(which:"first"|"second",id:number)=>{
    updateObject(which,current=>current.rows.length<=3?current:{...current,rows:current.rows.filter(row=>row.id!==id)});
  };
  const updateCheck=(key:keyof SetupChecks,value:boolean)=>{
    setChecks(current=>({...current,[key]:value}));
  };
  const saveToNotebook=()=>{
    if(!canTransfer || firstMean===null || secondMean===null) return;
    onTransfer(createInstrumentTransfer("beam-balance","RBSE-XI-PHY-EXP-04",[
      {label:"Mean mass of "+first.name.trim(),value:formatBeamBalanceMass(firstMean),unit:"g",notes:firstNotes},
      {label:"Mean mass of "+second.name.trim(),value:formatBeamBalanceMass(secondMean),unit:"g",notes:secondNotes}
    ]));
  };

  const objectCard=(which:"first"|"second",object:ObjectReadingSet,states:ReadingState[],mean:number|null,heading:string)=>(
    <section className="beam-object-card" aria-label={heading}>
      <div className="beam-object-heading">
        <h3>{heading}</h3>
        <label htmlFor={"beam-object-"+which+"-name"}>Object name
          <input id={"beam-object-"+which+"-name"} type="text" maxLength={80} value={object.name}
            onChange={event=>updateName(which,event.target.value)} />
        </label>
      </div>
      <div className="beam-table-wrap">
        <table className="beam-reading-table">
          <thead><tr><th scope="col">Trial</th><th scope="col">Gram masses (g)</th><th scope="col">Milligram masses (mg)</th><th scope="col">Object mass (g)</th><th scope="col">Action</th></tr></thead>
          <tbody>
            {object.rows.map((row,index)=>{
              const state=states[index];
              return <tr key={row.id}>
                <th scope="row">{index+1}</th>
                <td><input className="beam-reading-input" type="number" min="0" step="any"
                  aria-label={heading+" gram standard masses trial "+(index+1)} value={row.grams}
                  onChange={event=>updateReading(which,row.id,"grams",event.target.value)} /></td>
                <td><input className="beam-reading-input" type="number" min="0" step="1"
                  aria-label={heading+" milligram standard masses trial "+(index+1)} value={row.milligrams}
                  onChange={event=>updateReading(which,row.id,"milligrams",event.target.value)} /></td>
                <td className={state.kind==="valid"?"beam-mass-valid":""}>
                  {state.kind==="valid"?formatBeamBalanceMass(state.totalGrams):"—"}
                  {state.kind==="incomplete"||state.kind==="invalid"?<small className="beam-row-error">{state.error}</small>:null}
                </td>
                <td><button type="button" className="screw-remove-row" aria-label={"Remove "+heading+" trial "+(index+1)}
                  disabled={object.rows.length<=3} onClick={()=>removeReading(which,row.id)}>×</button></td>
              </tr>;
            })}
          </tbody>
        </table>
      </div>
      <div className="beam-object-actions">
        <button type="button" onClick={()=>addReading(which)} disabled={object.rows.length>=20}>Add measurement</button>
      </div>
      <div className="beam-object-result" aria-live="polite">
        <span>Mean mass of {object.name.trim()||"this object"}</span>
        <strong id={"beam-object-"+which+"-mean"}>{mean===null?"At least 3 complete valid readings required":formatBeamBalanceMass(mean)+" g"}</strong>
        <small>{states.filter(state=>state.kind==="valid").length} valid of {states.length} entered trials</small>
      </div>
    </section>
  );

  return (
    <section className="panel beam-balance-calculator" aria-labelledby="beam-balance-title">
      <div className="screw-heading">
        <div>
          <div className="eyebrow">CLASS XI PHYSICS · RBSE-XI-PHY-EXP-04</div>
          <h2 id="beam-balance-title">Beam Balance — Mass of Two Objects</h2>
          <p>Enter the standard gram and milligram masses used to bring each object into balance. Take at least three readings per object.</p>
        </div>
        <span className="screw-tool-tag">Observation calculator</span>
      </div>

      <div className="beam-balance-principle">
        <strong>Principle of moments</strong>
        <p>m g x₁ = m₁ g x₂. For a verified equal-arm balance, x₁ = x₂, so the object's mass equals the total standard mass on the opposite pan.</p>
        <small>Gram and milligram readings are combined as: mass (g) = gram masses + milligram masses ÷ 1000.</small>
      </div>

      <div className="beam-setup-checks">
        <h3>Before measuring — confirm the physical setup</h3>
        <label><input type="checkbox" checked={checks.unloadedHorizontal}
          onChange={event=>updateCheck("unloadedHorizontal",event.target.checked)} />Unloaded beam is horizontal.</label>
        <label><input type="checkbox" checked={checks.equalArms}
          onChange={event=>updateCheck("equalArms",event.target.checked)} />The two pans are at equal distances from the fulcrum.</label>
        <label><input type="checkbox" checked={checks.weightBoxChecked}
          onChange={event=>updateCheck("weightBoxChecked",event.target.checked)} />Gram and milligram standard-mass sets have been checked.</label>
        <label><input type="checkbox" checked={checks.forcepsAndPlacement}
          onChange={event=>updateCheck("forcepsAndPlacement",event.target.checked)} />Standard masses are handled with forceps, added largest first, and placed at the pan centre.</label>
        {!checksReady&&<p role="status">Confirm all four setup checks before saving results to the Observation Notebook.</p>}
      </div>

      <div className="beam-object-grid">
        {objectCard("first",first,firstStates,firstMean,"Object 1")}
        {objectCard("second",second,secondStates,secondMean,"Object 2")}
      </div>

      <div className="screw-formula-panel">
        <strong>Procedure and precautions</strong>
        <p>Place the object in one pan and suitable standard masses in the other; adjust the masses until the unloaded reference condition and horizontal beam return to balance.</p>
        <p>Record each gram and milligram standard-mass total separately. Repeat at least three times for each object and calculate the mean.</p>
        <p>Do not exceed the capacity stated on the actual balance. The NCERT manual says many physical balances are usually designed up to 250 g; this is not a universal capacity.</p>
        <p>Do not weigh hot or cold objects, chemicals, liquids or powders directly on the pan.</p>
      </div>

      <div className="beam-transfer">
        <button type="button" className="setup-button instrument-transfer-button" onClick={saveToNotebook} disabled={!canTransfer}>
          Save both object masses to Observation Notebook
        </button>
        <small>Both mean masses and all trial readings are saved together, linked to the Class XI practical.</small>
      </div>

      <div className="screw-source-note">
        Method basis: NCERT Manual of Secondary Stage Physics Laboratory Kit, Experiment 4, printed pages 16–17.
        <a href="https://ncert.nic.in/division/dek/pdf/Manual_Secondary_Stage_Physics_Laboratory_Kit-11%2612_EN.pdf" target="_blank" rel="noreferrer"> Open official manual</a>
      </div>
      <p className="screw-boundary">
        This tool calculates entered standard-mass totals under the stated equal-arm assumption. It does not sense beam tilt, verify physical balance, determine instrument sensitivity or capacity, simulate inertia/friction, or provide a calibration certificate. Candidate apparatus and scientific approval remain pending.
      </p>
    </section>
  );
}
