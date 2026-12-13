import { useMemo, useState } from "react";
import {
  calculateSpecificHeatSolid,
  formatSpecificHeatValue
} from "./specificHeatSolid";
import { createInstrumentTransfer, type InstrumentTransferHandler } from "./instrumentTransfer";

type SetupChecks = {
  balance: boolean;
  thermometer: boolean;
  capacity: boolean;
  proxy: boolean;
};

const initialChecks: SetupChecks = {
  balance: false,
  thermometer: false,
  capacity: false,
  proxy: false
};

const numberOf = (value: string): number => value.trim() === "" ? Number.NaN : Number(value);

const styles = ".specific-heat-solid{display:grid;gap:14px}.sh-heading{display:grid;gap:5px}.sh-kicker{font-size:8px;font-weight:900;letter-spacing:1px;color:#718398}.sh-heading h2{margin:0;color:#263f5b;font-size:18px}.sh-heading p,.sh-note,.sh-small{font-size:9px;line-height:1.55;color:#718398}.sh-note{padding:11px;border-left:3px solid #6687a6;background:#f6f9fc}.sh-note strong{color:#405b76}.sh-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:9px}.sh-grid label{display:grid;gap:4px;min-width:0;color:#718398;font-size:8px;font-weight:800}.sh-grid input{width:100%;min-width:0;box-sizing:border-box;border:1px solid #dfe7ee;border-radius:7px;padding:8px;color:#334a64;background:#fff;font:inherit;font-size:10px}.sh-grid small{color:#8493a3;font-size:8px;font-weight:500}.sh-section{display:grid;gap:9px}.sh-section h3{margin:0;color:#304a64;font-size:12px}.sh-results{display:grid;gap:9px}.sh-summary{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px}.sh-summary>div{display:grid;gap:5px;padding:10px;border:1px solid #e3eaf0;border-radius:8px;background:#fbfcfe}.sh-summary span{font-size:8px;color:#7b8da0}.sh-summary strong{font-size:12px;color:#304a64;overflow-wrap:anywhere}.sh-equation{padding:10px;border:1px solid #e3eaf0;border-radius:8px;color:#526a83;background:#fbfcfe;font-size:10px;line-height:1.7}.sh-checks{display:grid;gap:8px}.sh-checks label{display:flex;gap:7px;color:#60758a;font-size:9px;line-height:1.5}.sh-checks input{margin-top:2px}.sh-alert{padding:10px;border:1px solid #efd8bc;border-radius:8px;background:#fffaf4;color:#8c5b2c;font-size:9px;line-height:1.5}.sh-placeholder{padding:11px;border:1px dashed #d5e0e9;border-radius:8px;color:#75889c;font-size:9px;line-height:1.5}.sh-save{display:flex;gap:9px;flex-wrap:wrap;align-items:center}.sh-save button{border:0;border-radius:8px;padding:10px 13px;background:#355f83;color:#fff;font-size:9px;font-weight:800}.sh-save button:disabled{opacity:.45;cursor:not-allowed}.sh-save p{font-size:8px;color:#8795a4;line-height:1.5;margin:0}@media(max-width:760px){.sh-grid{grid-template-columns:repeat(2,minmax(0,1fr))}.sh-summary{grid-template-columns:1fr 1fr}}@media(max-width:420px){.sh-grid{grid-template-columns:1fr}}";

function Field({ label, value, onChange, unit, type = "number", hint }: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  unit?: string;
  type?: "number" | "text";
  hint?: string;
}) {
  return <label>{label}<input aria-label={label} type={type} min={type === "number" ? undefined : undefined}
    step={type === "number" ? "any" : undefined} value={value}
    onChange={event => onChange(event.target.value)} />
    {unit && <small>{unit}</small>}{hint && <small>{hint}</small>}
  </label>;
}

const checkLabels: Record<keyof SetupChecks, string> = {
  balance: "The sample and water masses were read from the actual balance; its least count is recorded above.",
  thermometer: "The thermometer used for t1/t3 and the hot bath has an identified range and recorded least count.",
  capacity: "The effective calorimeter heat-capacity value, its evidence source and the exact included assembly are documented above.",
  proxy: "I understand t2 is the measured hot-bath temperature used as a sample-temperature proxy; the sample temperature is not directly sensed and thermal equilibrium is assumed."
};

export default function SpecificHeatSolidCalculator({ onTransfer }: { onTransfer: InstrumentTransferHandler }) {
  const [sampleIdentity, setSampleIdentity] = useState("");
  const [solidMass, setSolidMass] = useState("");
  const [waterMass, setWaterMass] = useState("");
  const [initialWaterTemperature, setInitialWaterTemperature] = useState("");
  const [hotBathTemperature, setHotBathTemperature] = useState("");
  const [finalMixtureTemperature, setFinalMixtureTemperature] = useState("");
  const [waterSpecificHeat, setWaterSpecificHeat] = useState("");
  const [waterSpecificHeatEvidence, setWaterSpecificHeatEvidence] = useState("");
  const [calorimeterHeatCapacity, setCalorimeterHeatCapacity] = useState("");
  const [calorimeterCapacityEvidence, setCalorimeterCapacityEvidence] = useState("");
  const [calorimeterAssemblyBoundary, setCalorimeterAssemblyBoundary] = useState("");
  const [thermometerLeastCount, setThermometerLeastCount] = useState("");
  const [balanceLeastCount, setBalanceLeastCount] = useState("");
  const [checks, setChecks] = useState<SetupChecks>(initialChecks);
  const [transferStatus, setTransferStatus] = useState("");

  const parsed = useMemo(() => {
    const requiredText = [
      sampleIdentity,
      waterSpecificHeatEvidence,
      calorimeterCapacityEvidence,
      calorimeterAssemblyBoundary
    ];
    const requiredValues = [
      solidMass, waterMass, initialWaterTemperature, hotBathTemperature,
      finalMixtureTemperature, waterSpecificHeat, calorimeterHeatCapacity,
      thermometerLeastCount, balanceLeastCount
    ];
    if (requiredText.some(value => value.trim() === "") || requiredValues.some(value => value.trim() === "")) {
      return { kind: "incomplete" as const };
    }
    if (!checks.proxy) {
      return { kind: "blocked" as const, message: "Acknowledge the hot-bath t2 proxy and thermal-equilibrium assumption before displaying the calculated result." };
    }
    const leastCounts = [numberOf(thermometerLeastCount), numberOf(balanceLeastCount)];
    if (!leastCounts.every(value => Number.isFinite(value) && value > 0)) {
      return { kind: "invalid" as const, error: "Both the measured thermometer and balance least counts must be positive." };
    }
    const calculation = calculateSpecificHeatSolid({
      solidMassG: numberOf(solidMass),
      waterMassG: numberOf(waterMass),
      initialWaterTemperatureC: numberOf(initialWaterTemperature),
      hotBathTemperatureC: numberOf(hotBathTemperature),
      finalMixtureTemperatureC: numberOf(finalMixtureTemperature),
      waterSpecificHeatJPerGPerK: numberOf(waterSpecificHeat),
      calorimeterHeatCapacityJPerK: numberOf(calorimeterHeatCapacity)
    });
    return calculation.valid
      ? { kind: "valid" as const, result: calculation.result }
      : { kind: "invalid" as const, error: calculation.error };
  }, [
    sampleIdentity, solidMass, waterMass, initialWaterTemperature, hotBathTemperature,
    finalMixtureTemperature, waterSpecificHeat, waterSpecificHeatEvidence,
    calorimeterHeatCapacity, calorimeterCapacityEvidence, calorimeterAssemblyBoundary,
    thermometerLeastCount, balanceLeastCount, checks.proxy
  ]);

  const result = parsed.kind === "valid" ? parsed.result : null;
  const allChecks = Object.values(checks).every(Boolean);
  const updateCheck = (key: keyof SetupChecks, value: boolean) =>
    setChecks(current => ({ ...current, [key]: value }));

  const notebookNotes = (value: NonNullable<typeof result>) => [
    "RBSE-XI-PHY-EXP-17 Part A solid-sample learner-entered worksheet only. RBSE page 118 confirms the task title only; comparable method source: NCERT 2025-26 Class XI Physics Laboratory Manual Experiment 17, printed pp.119-124. This does not establish RBSE method equivalence or expert approval.",
    "Sample identity/reference=" + sampleIdentity + "; solid mass ms=" + solidMass + " g; initial water mass mw=" + waterMass + " g; t1 initial water=" + initialWaterTemperature + " °C; t2 measured hot-bath temperature/proxy=" + hotBathTemperature + " °C; t3 final mixture=" + finalMixtureTemperature + " °C.",
    "Water specific heat cw=" + waterSpecificHeat + " J/(g·K); evidence=" + waterSpecificHeatEvidence + ". Effective calorimeter assembly heat capacity Ccal=" + calorimeterHeatCapacity + " J/K; evidence=" + calorimeterCapacityEvidence + "; included assembly boundary=" + calorimeterAssemblyBoundary + ". Water mass is accounted separately and must not be double-counted in Ccal.",
    "Thermometer least count=" + thermometerLeastCount + " °C; balance least count=" + balanceLeastCount + " g. ΔTw=t3−t1=" + formatSpecificHeatValue(value.waterTemperatureRiseC, 4) + " °C; ΔTs proxy=t2−t3=" + formatSpecificHeatValue(value.sampleCoolingProxyC, 4) + " °C.",
    "Energy balance: ms·cs·(t2−t3)=(mw·cw+Ccal)·(t3−t1); cs=" + formatSpecificHeatValue(value.solidSpecificHeatJPerGPerK, 6) + " J/(g·K). Qwater=" + formatSpecificHeatValue(value.waterHeatGainJ, 3) + " J; Qcal=" + formatSpecificHeatValue(value.calorimeterHeatGainJ, 3) + " J; total heat gain=" + formatSpecificHeatValue(value.totalHeatGainJ, 3) + " J.",
    "t2 is a bath thermometer reading, not a direct sample-temperature measurement; sample/bath equilibrium is assumed. No measured heat-loss correction, uncertainty propagation, physical stock, calibration verification, live sensing or 3D simulation is claimed. Insulation/rapid transfer are qualitative precautions only; no numerical heat-loss correction is applied."
  ].join("\n");

  const save = () => {
    if (!result || !allChecks) return;
    const notes = notebookNotes(result);
    if (notes.length > 1900) {
      setTransferStatus("The source/evidence notes exceed the local notebook limit; shorten the reference text before saving.");
      return;
    }
    onTransfer(createInstrumentTransfer("specific-heat-solid", "RBSE-XI-PHY-EXP-17", [
      {
        label: "Specific heat capacity of solid sample",
        value: formatSpecificHeatValue(result.solidSpecificHeatJPerGPerK, 6),
        unit: "J/(g·K)",
        notes
      },
      {
        label: "Total energy gained by water and calorimeter",
        value: formatSpecificHeatValue(result.totalHeatGainJ, 3),
        unit: "J",
        notes
      },
      {
        label: "Sample cooling interval using t2 bath proxy",
        value: formatSpecificHeatValue(result.sampleCoolingProxyC, 4),
        unit: "°C",
        notes
      }
    ]));
    setTransferStatus("Solid-branch result, raw measurements and all stated assumptions sent to the local Observation Notebook.");
  };

  const notesLength = result ? notebookNotes(result).length : 0;
  const canTransfer = Boolean(result) && allChecks && notesLength <= 1900;

  return <section className="specific-heat-solid" aria-labelledby="specific-heat-solid-title">
    <style>{styles}</style>
    <header className="sh-heading">
      <span className="sh-kicker">PHASE 3 · PHYSICS · CLASS XI · EXP-17 · PART A</span>
      <h2 id="specific-heat-solid-title">Specific Heat Capacity — Solid Sample</h2>
      <p>Student-entered observation worksheet. It calculates from the values you measure and cite; it does not operate or sense laboratory equipment.</p>
    </header>
    <div className="sh-note">
      <strong>Method and evidence boundary:</strong> RBSE page 118 confirms the practical title only. The solid branch is compared with NCERT 2025–26 Experiment 17, not approved as an RBSE procedure. The equation is
      <strong> ms·cs·(t2−t3) = (mw·cw + Ccal)·(t3−t1)</strong>. Enter a measured/source-supported effective calorimeter heat capacity and its exact assembly boundary; the app never infers it from copper mass. t2 is the hot-bath thermometer reading used as a proxy, not a directly sensed sample temperature. No numerical heat-loss correction is applied.
    </div>
    <section className="sh-section">
      <h3>Sample and measured observations</h3>
      <div className="sh-grid">
        <Field label="Solid sample identity / material reference" value={sampleIdentity} onChange={setSampleIdentity} type="text" />
        <Field label="Solid sample mass ms" value={solidMass} onChange={setSolidMass} unit="g" />
        <Field label="Initial water mass mw" value={waterMass} onChange={setWaterMass} unit="g" />
        <Field label="Initial water temperature t1" value={initialWaterTemperature} onChange={setInitialWaterTemperature} unit="°C" />
        <Field label="Measured hot-bath temperature t2" value={hotBathTemperature} onChange={setHotBathTemperature} unit="°C" hint="Sample temperature is assumed to have equilibrated with the bath; it is not directly sensed." />
        <Field label="Final mixture temperature t3" value={finalMixtureTemperature} onChange={setFinalMixtureTemperature} unit="°C" />
        <Field label="Thermometer least count" value={thermometerLeastCount} onChange={setThermometerLeastCount} unit="°C" />
        <Field label="Balance least count" value={balanceLeastCount} onChange={setBalanceLeastCount} unit="g" />
      </div>
    </section>
    <section className="sh-section">
      <h3>Required thermal-capacity evidence — calculation stays blocked without it</h3>
      <div className="sh-grid">
        <Field label="Water specific heat cw" value={waterSpecificHeat} onChange={setWaterSpecificHeat} unit="J/(g·K)" />
        <Field label="Water specific-heat evidence / source" value={waterSpecificHeatEvidence} onChange={setWaterSpecificHeatEvidence} type="text" />
        <Field label="Effective calorimeter heat capacity Ccal" value={calorimeterHeatCapacity} onChange={setCalorimeterHeatCapacity} unit="J/K" hint="Measured or source-supported value only; do not derive from bare cup mass." />
        <Field label="Calorimeter capacity evidence / calibration source" value={calorimeterCapacityEvidence} onChange={setCalorimeterCapacityEvidence} type="text" />
        <Field label="Exact calorimeter assembly included in Ccal" value={calorimeterAssemblyBoundary} onChange={setCalorimeterAssemblyBoundary} type="text" hint="State whether the calibrated assembly includes lid, stirrer and other parts." />
      </div>
    </section>
    {parsed.kind === "invalid" && <p className="sh-alert" role="alert">{parsed.error}</p>}
    {parsed.kind === "blocked" && <p className="sh-alert" role="status">{parsed.message}</p>}
    {parsed.kind === "incomplete" && <p className="sh-placeholder" role="status">Enter every measured value and source field. Without a positive effective calorimeter heat capacity plus its evidence and assembly boundary, the specific-heat result is intentionally not calculated.</p>}
    {result && <section className="sh-results" aria-live="polite">
      <h3>Calculated solid-branch result</h3>
      <div className="sh-summary">
        <div><span>Specific heat capacity cs</span><strong>{formatSpecificHeatValue(result.solidSpecificHeatJPerGPerK, 6)} J/(g·K)</strong></div>
        <div><span>Total heat gained</span><strong>{formatSpecificHeatValue(result.totalHeatGainJ, 3)} J</strong></div>
        <div><span>Sample cooling interval (t2 proxy − t3)</span><strong>{formatSpecificHeatValue(result.sampleCoolingProxyC, 3)} °C</strong></div>
      </div>
      <p className="sh-equation">Qwater = {formatSpecificHeatValue(result.waterHeatGainJ, 3)} J · Qcal = {formatSpecificHeatValue(result.calorimeterHeatGainJ, 3)} J · ΔTw = {formatSpecificHeatValue(result.waterTemperatureRiseC, 3)} °C. Temperature differences in °C are numerically equal to K.</p>
      <p className="sh-small">This is an energy-balance estimate under the stated equilibrium and heat-retention assumptions, not a calibrated material property. No uncertainty or quantitative heat-loss correction is modelled.</p>
    </section>}
    <section className="sh-section sh-checks">
      <h3>Observation and assumption confirmations</h3>
      {(Object.keys(checkLabels) as Array<keyof SetupChecks>).map(key =>
        <label key={key}><input type="checkbox" checked={checks[key]} onChange={event => updateCheck(key, event.target.checked)} />{checkLabels[key]}</label>
      )}
      <p className="sh-small">These are learner-recorded confirmations only. They do not certify method validity, safety, apparatus stock, calibration or RBSE equivalence.</p>
    </section>
    <div className="sh-save">
      <button type="button" disabled={!canTransfer} onClick={save}>Save solid specific-heat result and raw readings to Observation Notebook</button>
      <p>{transferStatus || "Notebook transfer requires a valid solid-only calculation, complete evidence fields and all observation confirmations."}</p>
    </div>
    <div className="sh-alert">Part B — liquid sample — is deliberately unavailable. Its source formula/prose has an unresolved temperature-difference conflict; do not use this worksheet for liquids.</div>
  </section>;
}
