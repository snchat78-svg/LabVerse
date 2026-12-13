import { useMemo, useState } from "react";
import { calculateStokesViscosity, formatStokesValue, type StokesSphereObservation } from "./stokesViscosity";
import { createInstrumentTransfer, type InstrumentTransferHandler } from "./instrumentTransfer";

type CommonDraft = {
  liquidName:string; liquidDensity:string; liquidDensitySource:string;
  sphereMaterial:string; sphereDensity:string; sphereDensitySource:string;
  diameterMethod:string; diameterLeastCount:string; stopwatchLeastCount:string;
  temperatureStart:string; temperatureEnd:string; gravity:string;
  tubeBore:string; tubeLength:string; releaseToA:string; distanceAB:string; distanceBC:string;
};
type SphereDraft = {
  diameter:string;
  ab1:string; ab2:string; ab3:string;
  ac1:string; ac2:string; ac3:string;
};
type SetupChecks = {
  sameMaterial:boolean; tubeVerticalAndWide:boolean; terminalZone:boolean;
  terminalVelocityChecked:boolean; liquidStable:boolean; newtonianFluid:boolean; teacherApproval:boolean;
};

const blankCommon:CommonDraft = {
  liquidName:"",liquidDensity:"",liquidDensitySource:"",
  sphereMaterial:"",sphereDensity:"",sphereDensitySource:"",
  diameterMethod:"",diameterLeastCount:"",stopwatchLeastCount:"",
  temperatureStart:"",temperatureEnd:"",gravity:"",
  tubeBore:"",tubeLength:"",releaseToA:"",distanceAB:"",distanceBC:""
};
const blankSphere = ():SphereDraft => ({
  diameter:"",ab1:"",ab2:"",ab3:"",ac1:"",ac2:"",ac3:""
});
const initialChecks:SetupChecks = {
  sameMaterial:false,tubeVerticalAndWide:false,terminalZone:false,
  terminalVelocityChecked:false,liquidStable:false,newtonianFluid:false,teacherApproval:false
};
const numberOf = (value:string):number => value.trim()===""?Number.NaN:Number(value);

function Field({label,value,onChange,unit,type="number",hint}:{label:string;value:string;onChange:(value:string)=>void;unit?:string;type?:"number"|"text";hint?:string}){
  return <label>{label}<input aria-label={label} type={type} min={type==="number"?"0":undefined} step={type==="number"?"any":undefined} value={value} onChange={event=>onChange(event.target.value)} />{unit&&<small>{unit}</small>}{hint&&<small>{hint}</small>}</label>;
}

export default function StokesViscosityCalculator({onTransfer}:{onTransfer:InstrumentTransferHandler}){
  const [common,setCommon] = useState<CommonDraft>(blankCommon);
  const [spheres,setSpheres] = useState<SphereDraft[]>([blankSphere(),blankSphere(),blankSphere()]);
  const [checks,setChecks] = useState<SetupChecks>(initialChecks);
  const [transferStatus,setTransferStatus] = useState("");
  const setCommonField = (key:keyof CommonDraft,value:string) =>
    setCommon(current=>({...current,[key]:value}));
  const setSphereField = (row:number,key:keyof SphereDraft,value:string) =>
    setSpheres(current=>current.map((entry,index)=>index===row?{...entry,[key]:value}:entry));
  const setCheck = (key:keyof SetupChecks,value:boolean) =>
    setChecks(current=>({...current,[key]:value}));

  const parsed = useMemo(()=>{
    const commonValues = Object.values(common);
    const rowValues = spheres.flatMap(row=>Object.values(row));
    if([...commonValues,...rowValues].some(value=>value.trim()==="")){
      return {kind:"incomplete" as const};
    }
    const readings:StokesSphereObservation[] = spheres.map(row=>({
      diameterMm:numberOf(row.diameter),
      abTimesSeconds:[numberOf(row.ab1),numberOf(row.ab2),numberOf(row.ab3)],
      acTimesSeconds:[numberOf(row.ac1),numberOf(row.ac2),numberOf(row.ac3)]
    }));
    const calculation = calculateStokesViscosity({
      liquidName:common.liquidName.trim(),
      liquidDensityKgPerM3:numberOf(common.liquidDensity),
      liquidDensitySource:common.liquidDensitySource.trim(),
      sphereMaterial:common.sphereMaterial.trim(),
      sphereDensityKgPerM3:numberOf(common.sphereDensity),
      sphereDensitySource:common.sphereDensitySource.trim(),
      diameterMethod:common.diameterMethod.trim(),
      diameterLeastCountMm:numberOf(common.diameterLeastCount),
      stopwatchLeastCountSeconds:numberOf(common.stopwatchLeastCount),
      liquidTemperatureStartC:numberOf(common.temperatureStart),
      liquidTemperatureEndC:numberOf(common.temperatureEnd),
      gravitationalAccelerationMPerS2:numberOf(common.gravity),
      tubeInnerDiameterMm:numberOf(common.tubeBore),
      tubeUsableLengthCm:numberOf(common.tubeLength),
      releaseToACm:numberOf(common.releaseToA),
      distanceABCm:numberOf(common.distanceAB),
      distanceBCCm:numberOf(common.distanceBC),
      readings
    });
    return calculation.valid
      ? {kind:"valid" as const,result:calculation.result}
      : {kind:"invalid" as const,error:calculation.error};
  },[common,spheres]);

  const allChecks = Object.values(checks).every(Boolean);
  const result = parsed.kind==="valid"?parsed.result:null;
  const notes = result ? [
    "RBSE-XI-PHY-EXP-13; comparable NCERT 2025-26 Class XI Physics Laboratory Manual Experiment 13 pp.99-102; not RBSE method approval.",
    "Liquid="+common.liquidName+"; rho="+common.liquidDensity+" kg/m3 (source: "+common.liquidDensitySource+"); ball="+common.sphereMaterial+"; sigma="+common.sphereDensity+" kg/m3 (source: "+common.sphereDensitySource+").",
    "Mean liquid temperature="+formatStokesValue(result.meanTemperatureC,2)+" C; start/end="+common.temperatureStart+"/"+common.temperatureEnd+" C; g="+common.gravity+" m/s2; diameter method="+common.diameterMethod+"; diameter least count="+common.diameterLeastCount+" mm.",
    "Tube bore="+common.tubeBore+" mm; usable length="+common.tubeLength+" cm; release-to-A="+common.releaseToA+" cm; AB/BC="+common.distanceAB+"/"+common.distanceBC+" cm.",
    "Rows: diameter mm; raw AB times/AC times s; mean AB/AC/BC times s; vAB/vBC/mean terminal v m/s; r2 m2. "+
      result.points.map((p)=>[formatStokesValue(p.diameterMm,4),p.abTimesSeconds.join("/"),p.acTimesSeconds.join("/"),formatStokesValue(p.meanABTimeSeconds,4),formatStokesValue(p.meanACTimeSeconds,4),formatStokesValue(p.meanBCTimeSeconds,4),formatStokesValue(p.velocityABMPerS,7),formatStokesValue(p.velocityBCMPerS,7),formatStokesValue(p.terminalVelocityMPerS,7),formatStokesValue(p.radiusSquaredM2,10)].join("/")).join("; "),
    "Terminal-speed interval difference % by radius: "+result.points.map(p=>formatStokesValue(p.intervalVelocityDifferencePercent,2)).join(", ")+".",
    "v versus r2 slope through origin="+formatStokesValue(result.slopeMPerSPerM2,8)+" (1/(m s)); free-intercept diagnostic="+formatStokesValue(result.interceptMPerS,8)+" m/s; R2="+(result.rSquared===null?"not defined":formatStokesValue(result.rSquared,5))+".",
    "eta=2(sigma-rho)g/(9*slope)="+formatStokesValue(result.viscosityPaSeconds,6)+" Pa.s; Reynolds diagnostic per ball="+result.points.map(p=>formatStokesValue(p.reynoldsNumberDiagnostic,5)).join(", ")+".",
    "Setup review: Newtonian/Stokes-flow suitability confirmed="+(checks.newtonianFluid?"yes":"no")+"; teacher-approved apparatus="+(checks.teacherApproval?"yes":"no")+". Student-entered only; no live sensor, physical-stock verification, wall-correction model, uncertainty propagation or RBSE approval is claimed. Tube wall effects, terminal regime, actual material/liquid density, temperature correction, rights and qualified Physics review remain open."
  ].join("\n") : "";
  const canTransfer = Boolean(result) && allChecks && notes.length<=1900;

  const width=540,height=280,left=72,right=20,top=18,bottom=50;
  const points=result?.points??[];
  const maxX=Math.max(1e-14,...points.map(point=>point.radiusSquaredM2))*1.1;
  const maxY=Math.max(1e-9,...points.map(point=>point.terminalVelocityMPerS))*1.15;
  const x=(value:number)=>left+(value/maxX)*(width-left-right);
  const y=(value:number)=>top+(1-value/maxY)*(height-top-bottom);

  const save = ()=>{
    if(!result||!canTransfer)return;
    onTransfer(createInstrumentTransfer("stokes-viscosity","RBSE-XI-PHY-EXP-13",[
      {label:"Dynamic viscosity by Stokes' terminal-velocity method",value:formatStokesValue(result.viscosityPaSeconds,6),unit:"Pa·s",notes},
      {label:"Slope of terminal velocity versus radius squared through origin",value:formatStokesValue(result.slopeMPerSPerM2,8),unit:"1/(m·s)",notes},
      {label:"Graph linear-fit R-squared diagnostic",value:result.rSquared===null?"Not defined":formatStokesValue(result.rSquared,6),unit:"1",notes}
    ]));
    setTransferStatus("Calculated viscosity, graph and measurements saved locally in the Physics Observation Notebook.");
  };

  return (
    <section className="panel pendulum-calculator" aria-labelledby="stokes-title">
      <div className="screw-heading">
        <div>
          <div className="eyebrow">CLASS XI PHYSICS · RBSE-XI-PHY-EXP-13</div>
          <h2 id="stokes-title">Liquid Viscosity — Terminal Velocity of Spheres</h2>
          <p>Three measured sphere diameters, repeated band timings and a Stokes-law graph. Values are entered by the learner; no apparatus is sensed.</p>
        </div>
        <span className="screw-tool-tag">Observation + graph worksheet</span>
      </div>

      <div className="pendulum-principle">
        <strong>Principle and source method</strong>
        <p>At terminal speed, Stokes' law gives v = 2r²(σ−ρ)g / (9η). The gradient s of v versus r² through the origin gives η = 2(σ−ρ)g / (9s).</p>
        <small>Comparable source: NCERT 2025–26 Class XI Physics Laboratory Manual, Experiment 13, printed pp.99–102. Its example describes a wide-bore vertical tube, three bands A/B/C, times A–B and A–C, repeated ball drops, and the v–r² graph. Its sample dimensions are examples, not an apparatus specification for this school.</small>
      </div>

      <h3 className="searle-section-heading">Material, density and temperature data</h3>
      <div className="pendulum-common-inputs">
        <Field label="Teacher-approved viscous liquid identity" value={common.liquidName} onChange={v=>setCommonField("liquidName",v)} type="text" />
        <Field label="Liquid density kg/m³ at mean temperature" value={common.liquidDensity} onChange={v=>setCommonField("liquidDensity",v)} />
        <Field label="Liquid density source/reference" value={common.liquidDensitySource} onChange={v=>setCommonField("liquidDensitySource",v)} type="text" />
        <Field label="Sphere material / grade" value={common.sphereMaterial} onChange={v=>setCommonField("sphereMaterial",v)} type="text" />
        <Field label="Sphere material density kg/m³" value={common.sphereDensity} onChange={v=>setCommonField("sphereDensity",v)} />
        <Field label="Sphere density source/reference" value={common.sphereDensitySource} onChange={v=>setCommonField("sphereDensitySource",v)} type="text" />
        <Field label="Diameter measurement method / instrument" value={common.diameterMethod} onChange={v=>setCommonField("diameterMethod",v)} type="text" />
        <Field label="Diameter instrument least count mm" value={common.diameterLeastCount} onChange={v=>setCommonField("diameterLeastCount",v)} />
        <Field label="Stopwatch least count seconds" value={common.stopwatchLeastCount} onChange={v=>setCommonField("stopwatchLeastCount",v)} />
        <Field label="Liquid temperature before °C" value={common.temperatureStart} onChange={v=>setCommonField("temperatureStart",v)} />
        <Field label="Liquid temperature after °C" value={common.temperatureEnd} onChange={v=>setCommonField("temperatureEnd",v)} />
        <Field label="Local gravitational acceleration m/s²" value={common.gravity} onChange={v=>setCommonField("gravity",v)} />
      </div>

      <h3 className="searle-section-heading">Measured tube and band geometry</h3>
      <div className="pendulum-common-inputs">
        <Field label="Tube internal bore mm" value={common.tubeBore} onChange={v=>setCommonField("tubeBore",v)} />
        <Field label="Tube usable length cm" value={common.tubeLength} onChange={v=>setCommonField("tubeLength",v)} />
        <Field label="Release point to band A cm" value={common.releaseToA} onChange={v=>setCommonField("releaseToA",v)} />
        <Field label="Measured band distance A–B cm" value={common.distanceAB} onChange={v=>setCommonField("distanceAB",v)} />
        <Field label="Measured band distance B–C cm" value={common.distanceBC} onChange={v=>setCommonField("distanceBC",v)} />
      </div>
      <p className="pendulum-inline-warning">Do not copy nominal dimensions from a manual or kit list as if they were your apparatus measurements. Record the actual tube bore and band positions. The A–B and B–C intervals may differ; the worksheet uses their separately entered measured distances.</p>

      <h3 className="searle-section-heading">Sphere measurements and time observations</h3>
      <p className="screw-guidance">For each of three different sphere diameters, measure the actual diameter and time the same ball from A to B and from A to C on three separate drops. The B–C time is calculated as (A–C) minus (A–B); interval speeds are compared rather than assuming terminal velocity automatically.</p>
      <div className="stokes-sphere-grid">
        {spheres.map((row,index)=>(
          <section className="beam-object-card" key={index}>
            <div className="beam-object-heading"><h3>Sphere size {index+1}</h3><span className="screw-tool-tag">Three drops</span></div>
            <div className="pendulum-common-inputs">
              <Field label={"Sphere "+(index+1)+" measured diameter mm"} value={row.diameter} onChange={v=>setSphereField(index,"diameter",v)} />
            </div>
            <div className="screw-table-wrap">
              <table className="screw-reading-table stokes-time-table">
                <thead><tr><th>Drop</th><th>A–B elapsed time (s)</th><th>A–C elapsed time (s)</th></tr></thead>
                <tbody>
                  {[1,2,3].map((drop)=>(
                    <tr key={drop}><th>{drop}</th>
                      <td><input className="screw-reading-input" aria-label={"Sphere "+(index+1)+" drop "+drop+" A-B seconds"} type="number" min="0" step="any" value={row[("ab"+drop) as keyof SphereDraft]} onChange={event=>setSphereField(index,("ab"+drop) as keyof SphereDraft,event.target.value)} /></td>
                      <td><input className="screw-reading-input" aria-label={"Sphere "+(index+1)+" drop "+drop+" A-C seconds"} type="number" min="0" step="any" value={row[("ac"+drop) as keyof SphereDraft]} onChange={event=>setSphereField(index,("ac"+drop) as keyof SphereDraft,event.target.value)} /></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        ))}
      </div>

      {parsed.kind==="invalid"&&<p className="screw-alert" role="alert">{parsed.error}</p>}
      {result&&(
        <>
          <div className="pendulum-summary-results">
            <div><span>Dynamic viscosity η</span><strong>{formatStokesValue(result.viscosityPaSeconds,6)} Pa·s</strong><small>Stokes terminal-sphere estimate</small></div>
            <div><span>Graph slope through origin</span><strong>{formatStokesValue(result.slopeMPerSPerM2,7)}</strong><small>v/r² · 1/(m·s)</small></div>
            <div><span>Mean liquid temperature</span><strong>{formatStokesValue(result.meanTemperatureC,2)} °C</strong><small>Change: {formatStokesValue(result.temperatureChangeC,2)} °C</small></div>
          </div>
          <div className="screw-table-wrap">
            <table className="screw-reading-table stokes-result-table">
              <thead><tr><th>Diameter (mm)</th><th>Radius² (m²)</th><th>Mean tAB (s)</th><th>Mean tBC (s)</th><th>vAB (m/s)</th><th>vBC (m/s)</th><th>Mean v (m/s)</th><th>Speed difference (%)</th><th>Re diagnostic</th></tr></thead>
              <tbody>{result.points.map((point,index)=>(
                <tr key={index}><td>{formatStokesValue(point.diameterMm,4)}</td><td>{formatStokesValue(point.radiusSquaredM2,10)}</td><td>{formatStokesValue(point.meanABTimeSeconds,4)}</td><td>{formatStokesValue(point.meanBCTimeSeconds,4)}</td><td>{formatStokesValue(point.velocityABMPerS,6)}</td><td>{formatStokesValue(point.velocityBCMPerS,6)}</td><td>{formatStokesValue(point.terminalVelocityMPerS,6)}</td><td>{formatStokesValue(point.intervalVelocityDifferencePercent,2)}</td><td>{formatStokesValue(point.reynoldsNumberDiagnostic,5)}</td></tr>
              ))}</tbody>
            </table>
          </div>
          <div className="pendulum-graph-card stokes-graph-card">
            <h3>Terminal velocity v versus radius squared r²</h3>
            <svg className="pendulum-graph stokes-graph" viewBox={"0 0 "+width+" "+height} role="img" aria-label="Graph of terminal velocity against radius squared">
              {[0,0.5,1].map(f=><g key={f}><line x1={left} x2={width-right} y1={y(f*maxY)} y2={y(f*maxY)} stroke="#e7edf2" /><text x={left-8} y={y(f*maxY)+3} textAnchor="end" fill="#78899b" fontSize="9">{formatStokesValue(f*maxY,5)}</text></g>)}
              <line x1={left} x2={left} y1={top} y2={height-bottom} stroke="#8798aa" />
              <line x1={left} x2={width-right} y1={height-bottom} y2={height-bottom} stroke="#8798aa" />
              <line x1={x(0)} x2={x(maxX)} y1={y(0)} y2={y(result.slopeMPerSPerM2*maxX)} stroke="#168879" strokeWidth="2" />
              {result.points.map((point,index)=><circle key={index} cx={x(point.radiusSquaredM2)} cy={y(point.terminalVelocityMPerS)} r="5" fill="#df9c3f" />)}
              <text x={(left+width-right)/2} y={height-9} textAnchor="middle" fill="#647a90" fontSize="10">r² (m²)</text>
              <text transform={"translate(17 "+((top+height-bottom)/2)+") rotate(-90)"} textAnchor="middle" fill="#647a90" fontSize="10">v (m/s)</text>
            </svg>
            <small>Green line: origin-constrained physical model slope. Free-intercept OLS diagnostic R²: {result.rSquared===null?"not defined":formatStokesValue(result.rSquared,5)}. The fit quality and Reynolds values are diagnostics; no universal acceptance threshold is invented.</small>
          </div>
        </>
      )}
      {!result&&<div className="pendulum-summary-placeholder">Complete material data, measured apparatus geometry and all 18 timing entries to calculate terminal velocities and the v–r² graph.</div>}

      <div className="pendulum-setup-checks">
        <h3>Setup and evidence confirmations</h3>
        {([
          ["sameMaterial","All three measured sphere sizes are from the same documented material/grade; diameters and both densities have traceable measurement/reference sources."],
          ["tubeVerticalAndWide","The tube is vertical and sufficiently wide compared with the largest sphere; each sphere falls centrally without touching the tube wall."],
          ["terminalZone","Release position and tube length allow each sphere to reach terminal velocity before it crosses band A."],
          ["terminalVelocityChecked","For every sphere size, A–B and B–C interval speeds were compared using repeated drops; bands were adjusted and timings repeated where terminal motion was not established."],
          ["liquidStable","The liquid is homogeneous, free of visible bubbles/flow; its temperature was recorded before and after and density matches the mean temperature."],
          ["newtonianFluid","A qualified teacher has confirmed this liquid is suitable for the Newtonian-fluid/Stokes-law model; the Reynolds number is shown as a diagnostic, not an automatic pass threshold."],
          ["teacherApproval","A qualified teacher has approved this liquid, sphere material, apparatus condition and measurement plan; this checkbox is not a substitute for institutional safety review."]
        ] as const).map(([key,label])=>(
          <label key={key}><input type="checkbox" checked={checks[key]} onChange={event=>setCheck(key,event.target.checked)} />{label}</label>
        ))}
        <p>Confirmation records setup statements only; the app cannot inspect the apparatus or certify safety, method validity or material identity.</p>
      </div>
      {result&&result.points.some(point=>point.intervalVelocityDifferencePercent>0)&&(
        <p className="pendulum-inline-warning">Compare A–B and B–C speeds for each radius. A difference may indicate the sphere was still accelerating, band placement/timing error, wall effects or timing uncertainty. The worksheet displays the difference but does not invent a percentage pass limit.</p>
      )}
      <div className="pendulum-actions">
        <button type="button" disabled={!canTransfer} onClick={save}>Save viscosity, graph and readings to Observation Notebook</button>
        <small>Notebook transfer requires all six setup confirmations and stores raw/derived readings locally in this browser.</small>
        {transferStatus&&<p role="status">{transferStatus}</p>}
        {result&&notes.length>1900&&<p role="alert">Observation evidence exceeds the notebook limit; shorten material/source details so all measurements can be retained.</p>}
      </div>
    </section>
  );
}
