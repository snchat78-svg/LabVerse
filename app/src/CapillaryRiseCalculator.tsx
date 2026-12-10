import { useState } from "react";
import { calculateCapillaryRise, formatCapillaryValue, type CapillaryDiameterObservation, type CapillaryHeightObservation, type CapillaryRiseResult } from "./capillaryRise";
import { createInstrumentTransfer, type InstrumentTransferHandler } from "./instrumentTransfer";

type HeightDraft = {
  meniscusMain:string; meniscusVernier:string; surfaceMain:string; surfaceVernier:string;
};
type DiameterDraft = { x1:string; x2:string; y1:string; y2:string };
type SetupChecks = {
  apparatusCleanedByStaff:boolean;
  capillaryVerticalAndWet:boolean;
  plumbLineChecked:boolean;
  pinJustTouchesSurface:boolean;
  lowestMeniscusFocused:boolean;
  waterTemperatureMonitored:boolean;
  internalDiameterMeasuredByStaff:boolean;
  densityMatchesTemperature:boolean;
};

const blankHeight = ():HeightDraft => ({meniscusMain:"",meniscusVernier:"",surfaceMain:"",surfaceVernier:""});
const blankDiameter = ():DiameterDraft => ({x1:"",x2:"",y1:"",y2:""});
const numberOf = (value:string):number => value.trim()===""?Number.NaN:Number(value);
const checksInitial:SetupChecks = {
  apparatusCleanedByStaff:false,capillaryVerticalAndWet:false,plumbLineChecked:false,
  pinJustTouchesSurface:false,lowestMeniscusFocused:false,waterTemperatureMonitored:false,
  internalDiameterMeasuredByStaff:false,densityMatchesTemperature:false
};

export default function CapillaryRiseCalculator({onTransfer}:{onTransfer:InstrumentTransferHandler}){
  const [leastCountMm,setLeastCountMm]=useState("0.01");
  const [density,setDensity]=useState("");
  const [densitySource,setDensitySource]=useState("");
  const [temperatureStart,setTemperatureStart]=useState("");
  const [temperatureEnd,setTemperatureEnd]=useState("");
  const [gravity,setGravity]=useState("9.80665");
  const [apparatusNote,setApparatusNote]=useState("teacher-approved clean capillary tube and travelling microscope");
  const [heightRows,setHeightRows]=useState<HeightDraft[]>([blankHeight(),blankHeight(),blankHeight()]);
  const [diameterRows,setDiameterRows]=useState<DiameterDraft[]>([blankDiameter(),blankDiameter(),blankDiameter()]);
  const [checks,setChecks]=useState<SetupChecks>(checksInitial);

  const setupValues=[leastCountMm,density,densitySource,temperatureStart,temperatureEnd,gravity,apparatusNote];
  const heightValues=heightRows.flatMap(row=>Object.values(row));
  const diameterValues=diameterRows.flatMap(row=>Object.values(row));
  const allInputs=[...setupValues,...heightValues,...diameterValues];
  const hasAnyInput=allInputs.some(value=>value.trim()!=="");
  const allInputsComplete=allInputs.every(value=>value.trim()!=="");
  let result:CapillaryRiseResult|null=null;
  let calculationError="";
  if(allInputsComplete){
    const heights:CapillaryHeightObservation[]=heightRows.map(row=>({
      meniscusMainScaleCm:numberOf(row.meniscusMain),
      meniscusVernierDivision:numberOf(row.meniscusVernier),
      surfaceMainScaleCm:numberOf(row.surfaceMain),
      surfaceVernierDivision:numberOf(row.surfaceVernier)
    }));
    const diameters:CapillaryDiameterObservation[]=diameterRows.map(row=>({
      x1Cm:numberOf(row.x1),x2Cm:numberOf(row.x2),y1Cm:numberOf(row.y1),y2Cm:numberOf(row.y2)
    }));
    const calculation=calculateCapillaryRise({
      microscopeLeastCountMm:numberOf(leastCountMm),
      waterDensityKgPerM3:numberOf(density),
      waterDensitySource:densitySource,
      waterTemperatureStartC:numberOf(temperatureStart),
      waterTemperatureEndC:numberOf(temperatureEnd),
      gravitationalAccelerationMPerS2:numberOf(gravity),
      heightObservations:heights,diameterObservations:diameters
    });
    if(calculation.valid)result=calculation.result;
    else calculationError=calculation.error;
  }

  const updateHeight=(index:number,field:keyof HeightDraft,value:string)=>{
    setHeightRows(current=>current.map((row,i)=>i===index?{...row,[field]:value}:row));
  };
  const updateDiameter=(index:number,field:keyof DiameterDraft,value:string)=>{
    setDiameterRows(current=>current.map((row,i)=>i===index?{...row,[field]:value}:row));
  };
  const updateCheck=(key:keyof SetupChecks,value:boolean)=>setChecks(current=>({...current,[key]:value}));
  const checksReady=Object.values(checks).every(Boolean);

  const notes=result?[
    "RBSE-XI-PHY-EXP-12 student-entered calculation. Method: NCERT 2025-26 Class XI Physics Laboratory Manual Experiment 12 pp.95-97; comparable evidence, RBSE equivalence pending.",
    "Microscope LC="+leastCountMm+" mm; apparatus="+apparatusNote+"; h1=MSR+n*LC, h2=MSR'+n'*LC, h=h1-h2. Three h trials: "+result.heightRows.map(row=>formatCapillaryValue(row.riseCm,4)+" cm").join(", ")+".",
    "Internal diameter from two perpendicular directions: "+result.diameterRows.map(row=>formatCapillaryValue(row.xDiameterCm,4)+"×"+formatCapillaryValue(row.yDiameterCm,4)+" cm").join("; ")+". Mean d="+formatCapillaryValue(result.meanDiameterCm,4)+" cm; mean r="+formatCapillaryValue(result.meanRadiusCm,4)+" cm.",
    "Mean h="+formatCapillaryValue(result.meanRiseCm,4)+" cm; water temperature start/end="+temperatureStart+"/"+temperatureEnd+" °C (mean "+formatCapillaryValue(result.meanWaterTemperatureC,2)+" °C; change "+formatCapillaryValue(result.temperatureChangeC,2)+" °C); density="+density+" kg/m³; density reference="+densitySource+"; g="+gravity+" m/s².",
    "T approx = rho*g*r*h/2 = "+formatCapillaryValue(result.approximateSurfaceTensionNm,6)+" N/m. Meniscus-corrected T = rho*g*r/2*(h+r/3) = "+formatCapillaryValue(result.correctedSurfaceTensionNm,6)+" N/m. h and r converted to metres; correction is the NCERT more-precise expression.",
    "Formula follows the manual's water capillary-rise approximation (cos(contact angle) not separately measured). Values are manually entered, no sensor connection. Cleaning and glass cutting are staff-only; students do not handle caustic soda/nitric acid or cut glass. No RBSE method approval, verified physical stock, safety sign-off or 3D simulation is claimed."
  ].join("\n"):"";
  const canTransfer=Boolean(result)&&checksReady&&notes.length<=1900;
  const save=()=>{
    if(!result||!canTransfer)return;
    onTransfer(createInstrumentTransfer("capillary-rise","RBSE-XI-PHY-EXP-12",[{
      label:"Surface tension of water (capillary rise)",
      value:formatCapillaryValue(result.correctedSurfaceTensionNm,6),
      unit:"N/m",
      notes
    }]));
  };

  return (
    <section className="panel spherometer-calculator" aria-labelledby="capillary-rise-title">
      <div className="screw-heading">
        <div>
          <div className="eyebrow">CLASS XI PHYSICS · RBSE-XI-PHY-EXP-12</div>
          <h2 id="capillary-rise-title">Surface Tension — Capillary Rise</h2>
          <p>Enter three travelling-microscope readings for the rise and three two-direction internal-diameter readings.</p>
        </div>
        <span className="screw-tool-tag">Calculation tool</span>
      </div>

      <div className="screw-guidance">
        <strong>Method reference:</strong> NCERT 2025–26 Class XI Physics Laboratory Manual, Experiment 12, pp. 95–97. This is comparable method evidence, not RBSE approval.
      </div>

      <div className="screw-config-grid capillary-config-grid">
        <label htmlFor="capillary-least-count">Travelling microscope least count
          <span className="screw-input-with-unit"><input id="capillary-least-count" type="number" min="0.000001" step="any" value={leastCountMm} onChange={event=>setLeastCountMm(event.target.value)}/> mm</span>
        </label>
        <label htmlFor="capillary-density">Water density at mean temperature
          <span className="screw-input-with-unit"><input id="capillary-density" type="number" min="0.000001" step="any" value={density} onChange={event=>setDensity(event.target.value)}/> kg/m³</span>
        </label>
        <label htmlFor="capillary-density-source">Density reference/source
          <input id="capillary-density-source" maxLength={160} value={densitySource} onChange={event=>setDensitySource(event.target.value)} placeholder="Approved table/source at this temperature"/>
        </label>
        <label htmlFor="capillary-gravity">Gravitational acceleration
          <span className="screw-input-with-unit"><input id="capillary-gravity" type="number" min="0.000001" step="any" value={gravity} onChange={event=>setGravity(event.target.value)}/> m/s²</span>
        </label>
        <label htmlFor="capillary-temperature-start">Water temperature before
          <span className="screw-input-with-unit"><input id="capillary-temperature-start" type="number" step="any" value={temperatureStart} onChange={event=>setTemperatureStart(event.target.value)}/> °C</span>
        </label>
        <label htmlFor="capillary-temperature-end">Water temperature after
          <span className="screw-input-with-unit"><input id="capillary-temperature-end" type="number" step="any" value={temperatureEnd} onChange={event=>setTemperatureEnd(event.target.value)}/> °C</span>
        </label>
        <label htmlFor="capillary-apparatus-note">Apparatus identification
          <input id="capillary-apparatus-note" maxLength={120} value={apparatusNote} onChange={event=>setApparatusNote(event.target.value)}/>
        </label>
      </div>

      <div className="screw-guidance">
        <strong>Reading rule:</strong> h₁ is the microscope reading tangential to the lowest point of the concave meniscus; h₂ is the pin-tip reading at the water surface. Each is MSR + (Vernier divisions × least count). Use h = h₁ − h₂; do not enter an absolute difference.
      </div>

      <section className="spherometer-geometry" aria-labelledby="capillary-height-heading">
        <div className="screw-readings-heading">
          <div><h3 id="capillary-height-heading">A. Capillary rise — three trials</h3><p>Enter microscope main-scale reading (cm) and Vernier division number for both reference points.</p></div>
        </div>
        <div className="screw-table-wrap spherometer-table-wrap">
          <table className="screw-reading-table spherometer-reading-table">
            <thead><tr><th>Trial</th><th>Meniscus MSR (cm)</th><th>Meniscus VSR (n)</th><th>Pin/water MSR (cm)</th><th>Pin/water VSR (n′)</th><th>Calculated h (cm)</th></tr></thead>
            <tbody>
              {heightRows.map((row,index)=>{
                const lcCm=numberOf(leastCountMm)/10;
                const h1=numberOf(row.meniscusMain)+numberOf(row.meniscusVernier)*lcCm;
                const h2=numberOf(row.surfaceMain)+numberOf(row.surfaceVernier)*lcCm;
                const h=h1-h2;
                return <tr key={index}>
                  <th scope="row">{index+1}</th>
                  <td><input aria-label={"Capillary meniscus main scale "+(index+1)} className="screw-reading-input" type="number" step="any" value={row.meniscusMain} onChange={event=>updateHeight(index,"meniscusMain",event.target.value)}/></td>
                  <td><input aria-label={"Capillary meniscus Vernier division "+(index+1)} className="screw-reading-input" type="number" step="1" min="0" value={row.meniscusVernier} onChange={event=>updateHeight(index,"meniscusVernier",event.target.value)}/></td>
                  <td><input aria-label={"Capillary water-surface main scale "+(index+1)} className="screw-reading-input" type="number" step="any" value={row.surfaceMain} onChange={event=>updateHeight(index,"surfaceMain",event.target.value)}/></td>
                  <td><input aria-label={"Capillary water-surface Vernier division "+(index+1)} className="screw-reading-input" type="number" step="1" min="0" value={row.surfaceVernier} onChange={event=>updateHeight(index,"surfaceVernier",event.target.value)}/></td>
                  <td className="screw-corrected-value">{Number.isFinite(h)&&row.meniscusMain!==""&&row.meniscusVernier!==""&&row.surfaceMain!==""&&row.surfaceVernier!==""?formatCapillaryValue(h,4):"—"}</td>
                </tr>;
              })}
            </tbody>
          </table>
        </div>
      </section>

      <section className="spherometer-geometry" aria-labelledby="capillary-diameter-heading">
        <div className="screw-readings-heading">
          <div><h3 id="capillary-diameter-heading">B. Internal capillary diameter — two perpendicular directions</h3><p>After the capillary is removed and prepared by qualified staff, enter the two edge readings in X and Y directions. All scale readings are in cm.</p></div>
        </div>
        <div className="screw-table-wrap spherometer-table-wrap">
          <table className="screw-reading-table spherometer-reading-table">
            <thead><tr><th>Trial</th><th>X direction — first edge x₁ (cm)</th><th>X direction — second edge x₂ (cm)</th><th>Y direction — first edge y₁ (cm)</th><th>Y direction — second edge y₂ (cm)</th><th>d₁ (cm)</th><th>d₂ (cm)</th></tr></thead>
            <tbody>
              {diameterRows.map((row,index)=>{
                const d1=numberOf(row.x2)-numberOf(row.x1),d2=numberOf(row.y2)-numberOf(row.y1);
                return <tr key={index}>
                  <th scope="row">{index+1}</th>
                  <td><input aria-label={"Capillary diameter X first edge "+(index+1)} className="screw-reading-input" type="number" step="any" value={row.x1} onChange={event=>updateDiameter(index,"x1",event.target.value)}/></td>
                  <td><input aria-label={"Capillary diameter X second edge "+(index+1)} className="screw-reading-input" type="number" step="any" value={row.x2} onChange={event=>updateDiameter(index,"x2",event.target.value)}/></td>
                  <td><input aria-label={"Capillary diameter Y first edge "+(index+1)} className="screw-reading-input" type="number" step="any" value={row.y1} onChange={event=>updateDiameter(index,"y1",event.target.value)}/></td>
                  <td><input aria-label={"Capillary diameter Y second edge "+(index+1)} className="screw-reading-input" type="number" step="any" value={row.y2} onChange={event=>updateDiameter(index,"y2",event.target.value)}/></td>
                  <td className="screw-corrected-value">{Number.isFinite(d1)&&row.x1!==""&&row.x2!==""?formatCapillaryValue(d1,4):"—"}</td>
                  <td className="screw-corrected-value">{Number.isFinite(d2)&&row.y1!==""&&row.y2!==""?formatCapillaryValue(d2,4):"—"}</td>
                </tr>;
              })}
            </tbody>
          </table>
        </div>
      </section>

      {result&&<div className="pendulum-summary-results capillary-results" aria-live="polite">
        <div><span>Mean rise h</span><strong>{formatCapillaryValue(result.meanRiseCm,4)} cm</strong></div>
        <div><span>Mean internal diameter d</span><strong>{formatCapillaryValue(result.meanDiameterCm,4)} cm</strong></div>
        <div><span>Mean radius r</span><strong>{formatCapillaryValue(result.meanRadiusCm,4)} cm</strong></div>
        <div><span>Mean water temperature</span><strong>{formatCapillaryValue(result.meanWaterTemperatureC,2)} °C</strong><small>Change: {formatCapillaryValue(result.temperatureChangeC,2)} °C</small></div>
        <div><span>Approximate surface tension</span><strong>{formatCapillaryValue(result.approximateSurfaceTensionNm,6)} N/m</strong><small>T = ρgrh/2</small></div>
        <div><span>Meniscus-corrected surface tension</span><strong>{formatCapillaryValue(result.correctedSurfaceTensionNm,6)} N/m</strong><small>T = ρgr/2 × (h + r/3)</small></div>
      </div>}
      {!result&&hasAnyInput&&<p className="screw-alert capillary-alert" role="status">{calculationError||"Complete every instrument, temperature, density and three-trial reading field to calculate the result."}</p>}

      <div className="screw-guidance">
        <strong>Scientific limits:</strong> The manual's basic expression is approximate; its discussion gives the r/3 meniscus correction for a more precise value. The result assumes the manual's water-wetting approximation (contact angle is not separately measured). Density must be referenced to the measured mean temperature. The temperature change is displayed; the source does not specify a numeric pass/fail drift threshold.
      </div>

      <div className="beam-setup-checks capillary-safety-checks">
        <h3>Setup, measurement and safety confirmations</h3>
        <label><input type="checkbox" checked={checks.apparatusCleanedByStaff} onChange={event=>updateCheck("apparatusCleanedByStaff",event.target.checked)}/>The capillary tube and beaker were cleaned and rinsed by qualified staff; students did not handle caustic soda or nitric acid.</label>
        <label><input type="checkbox" checked={checks.capillaryVerticalAndWet} onChange={event=>updateCheck("capillaryVerticalAndWet",event.target.checked)}/>The capillary was wetted internally and held vertical while immersed.</label>
        <label><input type="checkbox" checked={checks.plumbLineChecked} onChange={event=>updateCheck("plumbLineChecked",event.target.checked)}/>Vertical alignment was checked with a plumb line.</label>
        <label><input type="checkbox" checked={checks.pinJustTouchesSurface} onChange={event=>updateCheck("pinJustTouchesSurface",event.target.checked)}/>The pin tip just touched the water surface and did not touch the capillary tube.</label>
        <label><input type="checkbox" checked={checks.lowestMeniscusFocused} onChange={event=>updateCheck("lowestMeniscusFocused",event.target.checked)}/>The microscope crosswire was tangential to the lowest point of the concave meniscus.</label>
        <label><input type="checkbox" checked={checks.waterTemperatureMonitored} onChange={event=>updateCheck("waterTemperatureMonitored",event.target.checked)}/>Water temperature was recorded both before and after the measurements.</label>
        <label><input type="checkbox" checked={checks.internalDiameterMeasuredByStaff} onChange={event=>updateCheck("internalDiameterMeasuredByStaff",event.target.checked)}/>Capillary removal, cutting at the marked level and internal-diameter measurement were completed only by qualified staff.</label>
        <label><input type="checkbox" checked={checks.densityMatchesTemperature} onChange={event=>updateCheck("densityMatchesTemperature",event.target.checked)}/>The entered water-density reference is appropriate for the mean measured temperature.</label>
      </div>

      <div className="pendulum-actions capillary-actions">
        <button type="button" onClick={save} disabled={!canTransfer}>Save surface-tension result and readings to Observation Notebook</button>
        {!checksReady&&<p>Complete all eight setup and safety confirmations before saving.</p>}
        {result&&notes.length>1900&&<p role="alert">The notebook record is over its safe text limit; shorten the apparatus note or density reference.</p>}
        {!result&&<p className="spring-save-hint">Use readings from a teacher-approved, pre-cleaned capillary setup. Students must not handle cleaning chemicals or cut glass.</p>}
      </div>
    </section>
  );
}
