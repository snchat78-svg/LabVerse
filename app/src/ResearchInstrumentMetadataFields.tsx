type InstrumentMetadataField =
  | "xInstrumentName" | "xInstrumentUncertainty" | "xInstrumentReference"
  | "yInstrumentName" | "yInstrumentUncertainty" | "yInstrumentReference";

type InstrumentMetadataDataset = {
  xInstrumentName: string;
  xInstrumentUncertainty: string;
  xInstrumentReference: string;
  yInstrumentName: string;
  yInstrumentUncertainty: string;
  yInstrumentReference: string;
};

type Props = {
  dataset: InstrumentMetadataDataset;
  onChange: (field: InstrumentMetadataField, value: string) => void;
  maxReferenceLength: number;
};

export default function ResearchInstrumentMetadataFields({dataset, onChange, maxReferenceLength}: Props) {
  return (
    <section className="research-protocol-section" aria-labelledby="research-instrument-metadata-heading">
      <div className="research-protocol-heading">
        <h4 id="research-instrument-metadata-heading">Instrument precision — enter only the value stated by the instrument or calibration source</h4>
      </div>
      <p>Enter the absolute ± uncertainty exactly as documented, in the same unit as that axis. Do not halve the least count or convert units. A reference entry is not independently verified.</p>
      <div className="research-protocol-grid">
        <label>X instrument name / model
          <input id="research-x-instrument-name" maxLength={200} value={dataset.xInstrumentName}
            onChange={event => onChange("xInstrumentName", event.target.value)} />
        </label>
        <label>X stated uncertainty (±, same unit as X)
          <input id="research-x-instrument-uncertainty" inputMode="decimal" maxLength={64} value={dataset.xInstrumentUncertainty}
            onChange={event => onChange("xInstrumentUncertainty", event.target.value)} />
        </label>
        <label>X specification / calibration reference
          <input id="research-x-instrument-reference" maxLength={maxReferenceLength} value={dataset.xInstrumentReference}
            onChange={event => onChange("xInstrumentReference", event.target.value)} />
        </label>
        <label>Y instrument name / model
          <input id="research-y-instrument-name" maxLength={200} value={dataset.yInstrumentName}
            onChange={event => onChange("yInstrumentName", event.target.value)} />
        </label>
        <label>Y stated uncertainty (±, same unit as Y)
          <input id="research-y-instrument-uncertainty" inputMode="decimal" maxLength={64} value={dataset.yInstrumentUncertainty}
            onChange={event => onChange("yInstrumentUncertainty", event.target.value)} />
        </label>
        <label>Y specification / calibration reference
          <input id="research-y-instrument-reference" maxLength={maxReferenceLength} value={dataset.yInstrumentReference}
            onChange={event => onChange("yInstrumentReference", event.target.value)} />
        </label>
      </div>
    </section>
  );
}
