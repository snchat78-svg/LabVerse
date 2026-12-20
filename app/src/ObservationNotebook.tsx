import { useEffect, useMemo, useRef, useState, type ChangeEvent, type FormEvent } from "react";
import type { InstrumentTransfer } from "./instrumentTransfer";

type SubjectKey = "physics" | "chemistry" | "biology";
type TaskOption = { id: string; title: string; class: string };
type ObservationRecord = {
  id: string;
  recordedAt: string;
  taskId: string | null;
  taskTitle: string | null;
  taskClass: string | null;
  label: string;
  value: string;
  unit: string;
  trial: number | null;
  notes: string;
};
type NotebookEnvelope = {
  schemaVersion: 1;
  subject: SubjectKey;
  savedAt: string;
  records: ObservationRecord[];
};
type NotebookStatus =
  | "empty" | "saved" | "invalid" | "unavailable" | "invalid-entry"
  | "import-error" | "exported" | "full" | "transfer-saved" | "transfer-error";

const NOTEBOOK_KEY_PREFIX = "labverse.observation-notebook.v1.";
const NOTEBOOK_SCHEMA_VERSION = 1;
const NOTEBOOK_MAX_RECORDS = 1000;
const NOTEBOOK_MAX_IMPORT_BYTES = 2 * 1024 * 1024;
const NOTEBOOK_FIELD_LIMITS = { label: 120, value: 120, unit: 32, notes: 2000 };

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function isNullableString(value: unknown, maxLength: number): value is string | null {
  return value === null || (typeof value === "string" && value.length <= maxLength);
}

function parseNotebookEnvelope(value: unknown, subject: SubjectKey): ObservationRecord[] | null {
  if (!isRecord(value) ||
      value.schemaVersion !== NOTEBOOK_SCHEMA_VERSION ||
      value.subject !== subject ||
      typeof value.savedAt !== "string" ||
      !Number.isFinite(Date.parse(value.savedAt)) ||
      !Array.isArray(value.records) ||
      value.records.length > NOTEBOOK_MAX_RECORDS) return null;

  const seenIds = new Set<string>();
  const records: ObservationRecord[] = [];
  for (const candidate of value.records) {
    if (!isRecord(candidate) ||
        typeof candidate.id !== "string" ||
        candidate.id.length < 6 || candidate.id.length > 100 ||
        seenIds.has(candidate.id) ||
        typeof candidate.recordedAt !== "string" ||
        !Number.isFinite(Date.parse(candidate.recordedAt)) ||
        !isNullableString(candidate.taskId, 200) ||
        !isNullableString(candidate.taskTitle, 500) ||
        !isNullableString(candidate.taskClass, 8) ||
        (candidate.taskClass !== null && candidate.taskClass !== "XI" && candidate.taskClass !== "XII") ||
        typeof candidate.label !== "string" ||
        candidate.label.trim().length === 0 ||
        candidate.label.length > NOTEBOOK_FIELD_LIMITS.label ||
        typeof candidate.value !== "string" ||
        candidate.value.trim().length === 0 ||
        candidate.value.length > NOTEBOOK_FIELD_LIMITS.value ||
        typeof candidate.unit !== "string" ||
        candidate.unit.length > NOTEBOOK_FIELD_LIMITS.unit ||
        (candidate.trial !== null &&
          (!Number.isSafeInteger(candidate.trial) || (candidate.trial as number) < 1 || (candidate.trial as number) > 1000)) ||
        typeof candidate.notes !== "string" ||
        candidate.notes.length > NOTEBOOK_FIELD_LIMITS.notes) return null;

    if ((candidate.taskId === null) !== (candidate.taskTitle === null) ||
        (candidate.taskId === null) !== (candidate.taskClass === null)) return null;

    seenIds.add(candidate.id);
    records.push({
      id: candidate.id,
      recordedAt: candidate.recordedAt,
      taskId: candidate.taskId,
      taskTitle: candidate.taskTitle,
      taskClass: candidate.taskClass,
      label: candidate.label,
      value: candidate.value,
      unit: candidate.unit,
      trial: candidate.trial as number | null,
      notes: candidate.notes
    });
  }
  return records;
}

function loadNotebook(subject: SubjectKey): { records: ObservationRecord[]; status: NotebookStatus } {
  try {
    const raw = window.localStorage.getItem(NOTEBOOK_KEY_PREFIX + subject);
    if (!raw) return { records: [], status: "empty" };
    const parsed: unknown = JSON.parse(raw);
    const records = parseNotebookEnvelope(parsed, subject);
    return records
      ? { records, status: records.length ? "saved" : "empty" }
      : { records: [], status: "invalid" };
  } catch {
    return { records: [], status: "unavailable" };
  }
}

function createRecordId(): string {
  const randomId = window.crypto?.randomUUID?.();
  return randomId ? `observation-${randomId}` : `observation-${Date.now()}-${Math.random().toString(36).slice(2, 10)}`;
}

function downloadFile(filename: string, content: string, mimeType: string): void {
  const blob = new Blob([content], { type: mimeType });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement("a");
  anchor.href = url;
  anchor.download = filename;
  document.body.appendChild(anchor);
  anchor.click();
  anchor.remove();
  window.setTimeout(() => URL.revokeObjectURL(url), 0);
}

function csvCell(value: string): string {
  const firstNonWhitespace = value.trimStart().charAt(0);
  const formulaLike = ["=", "+", "-", "@"].includes(firstNonWhitespace);
  const isPlainNumber = value.trim() !== "" && Number.isFinite(Number(value));
  const safeValue = formulaLike && !isPlainNumber ? `'${value}` : value;
  return `"${safeValue.replaceAll('"', '""')}"`;
}

function formatAnalysisNumber(value: number): string {
  if (!Number.isFinite(value)) return "—";
  const normalized = Object.is(value, -0) ? 0 : value;
  return String(Number(normalized.toPrecision(6)));
}

const SEQUENCE_CHART = { left: 56, right: 348, top: 18, bottom: 108 };

function getSequenceChartY(value: number, minimum: number, maximum: number): number {
  if (minimum === maximum) return (SEQUENCE_CHART.top + SEQUENCE_CHART.bottom) / 2;
  const spread = maximum - minimum;
  const fraction = Number.isFinite(spread)
    ? (value - minimum) / spread
    : ((value / 2) - (minimum / 2)) / ((maximum / 2) - (minimum / 2));
  return SEQUENCE_CHART.bottom - fraction * (SEQUENCE_CHART.bottom - SEQUENCE_CHART.top);
}

function getSequenceChartTicks(minimum: number, maximum: number): Array<{key: string; value: number; y: number}> {
  if (minimum === maximum) {
    return [{key: "constant", value: minimum, y: (SEQUENCE_CHART.top + SEQUENCE_CHART.bottom) / 2}];
  }
  return [
    {key: "maximum", value: maximum, y: SEQUENCE_CHART.top},
    {key: "midpoint", value: minimum / 2 + maximum / 2, y: (SEQUENCE_CHART.top + SEQUENCE_CHART.bottom) / 2},
    {key: "minimum", value: minimum, y: SEQUENCE_CHART.bottom}
  ];
}

export default function ObservationNotebook({
  subject,
  tasks,
  selectedTaskId,
  onSelectedTaskChange,
  pendingTransfer,
  onTransferConsumed
}: {
  subject: SubjectKey;
  tasks: TaskOption[];
  selectedTaskId: string | null;
  onSelectedTaskChange: (taskId: string | null) => void;
  pendingTransfer: InstrumentTransfer | null;
  onTransferConsumed: () => void;
}) {
  const [initialLoad] = useState(() => loadNotebook(subject));
  const [records, setRecords] = useState<ObservationRecord[]>(initialLoad.records);
  const [status, setStatus] = useState<NotebookStatus>(initialLoad.status);
  const [dirty, setDirty] = useState(false);
  const [label, setLabel] = useState("");
  const [value, setValue] = useState("");
  const [unit, setUnit] = useState("");
  const [trial, setTrial] = useState("");
  const [notes, setNotes] = useState("");

  useEffect(() => {
    if (!dirty) return;
    const envelope: NotebookEnvelope = {
      schemaVersion: NOTEBOOK_SCHEMA_VERSION,
      subject,
      savedAt: new Date().toISOString(),
      records
    };
    try {
      window.localStorage.setItem(NOTEBOOK_KEY_PREFIX + subject, JSON.stringify(envelope));
      setStatus("saved");
      setDirty(false);
    } catch {
      setStatus("unavailable");
    }
  }, [dirty, records, subject]);

  const processedTransferRef = useRef<string | null>(null);

  useEffect(() => {
    if (!pendingTransfer) return;
    if (processedTransferRef.current === pendingTransfer.id) {
      onTransferConsumed();
      return;
    }
    processedTransferRef.current = pendingTransfer.id;

    const task = tasks.find(candidate => candidate.id === pendingTransfer.taskId);
    const observations = pendingTransfer.observations;
    const validSource = pendingTransfer.source === "vernier-caliper" || pendingTransfer.source === "screw-gauge" || pendingTransfer.source === "spherometer" || pendingTransfer.source === "beam-balance" || pendingTransfer.source === "parallelogram-law" || pendingTransfer.source === "simple-pendulum" || pendingTransfer.source === "limiting-friction" || pendingTransfer.source === "inclined-plane" || pendingTransfer.source === "searle-youngs-modulus" || pendingTransfer.source === "helical-spring" || pendingTransfer.source === "boyle-law" || pendingTransfer.source === "capillary-rise" || pendingTransfer.source === "stokes-viscosity" || pendingTransfer.source === "cooling-curve" || pendingTransfer.source === "sonometer" || pendingTransfer.source === "resonance-tube" || pendingTransfer.source === "specific-heat-solid" || pendingTransfer.source === "paper-scale" || pendingTransfer.source === "moments-mass" || pendingTransfer.source === "activity-graph" || pendingTransfer.source === "rolling-friction" || pendingTransfer.source === "water-jet-range" || pendingTransfer.source === "rolling-ball-energy" || pendingTransfer.source === "pendulum-energy-dissipation";
    const sourceName = pendingTransfer.source === "vernier-caliper" ? "Vernier Caliper" : pendingTransfer.source === "screw-gauge" ? "Screw Gauge" : pendingTransfer.source === "spherometer" ? "Spherometer" : pendingTransfer.source === "beam-balance" ? "Beam Balance" : pendingTransfer.source === "parallelogram-law" ? "Parallelogram Law" : pendingTransfer.source === "simple-pendulum" ? "Simple Pendulum" : pendingTransfer.source === "limiting-friction" ? "Limiting Friction" : pendingTransfer.source === "inclined-plane" ? "Inclined Plane" : pendingTransfer.source === "searle-youngs-modulus" ? "Searle’s Apparatus" : pendingTransfer.source === "helical-spring" ? "Helical Spring" : pendingTransfer.source === "capillary-rise" ? "Capillary Rise — Surface Tension" : pendingTransfer.source === "stokes-viscosity" ? "Stokes’ Viscosity — Terminal Velocity" : pendingTransfer.source === "cooling-curve" ? "Cooling Curve — Newton’s Law of Cooling" : pendingTransfer.source === "sonometer" ? "Sonometer — Frequency, Length and Tension" : pendingTransfer.source === "resonance-tube" ? "Resonance Tube — Speed of Sound in Air" : pendingTransfer.source === "specific-heat-solid" ? "Specific Heat — Solid Sample" : pendingTransfer.source === "paper-scale" ? "Paper Scale — Least Count 0.2 cm and 0.5 cm" : pendingTransfer.source === "moments-mass" ? "Metre Scale — Principle of Moments" : pendingTransfer.source === "activity-graph" ? "Graph Plot — Instrument Precision / Error Bars" : pendingTransfer.source === "rolling-friction" ? "Rolling Friction — ACT-A04" : pendingTransfer.source === "water-jet-range" ? "Water-Jet Range — ACT-A05" : pendingTransfer.source === "rolling-ball-energy" ? "Rolling-Ball Energy — ACT-A06" : pendingTransfer.source === "pendulum-energy-dissipation" ? "Pendulum Energy Dissipation — ACT-A07" : "Boyle’s Law";
    const transferSourceNote = "\nTransfer source: " + sourceName;
    const validObservations = Array.isArray(observations) &&
      observations.length >= 1 && observations.length <= 3 &&
      observations.every(observation =>
        isRecord(observation) &&
        typeof observation.label === "string" &&
        observation.label.trim().length > 0 &&
        observation.label.length <= NOTEBOOK_FIELD_LIMITS.label &&
        typeof observation.value === "string" &&
        observation.value.trim().length > 0 &&
        observation.value.length <= NOTEBOOK_FIELD_LIMITS.value &&
        typeof observation.unit === "string" &&
        observation.unit.length <= NOTEBOOK_FIELD_LIMITS.unit &&
        typeof observation.notes === "string" &&
        observation.notes.length + transferSourceNote.length <= NOTEBOOK_FIELD_LIMITS.notes
      );

    if (!task || (task.class !== "XI" && task.class !== "XII") ||
        typeof pendingTransfer.id !== "string" ||
        pendingTransfer.id.length < 6 || pendingTransfer.id.length > 120 ||
        !validSource || !validObservations) {
      setStatus("transfer-error");
      onTransferConsumed();
      return;
    }
    if (records.length + observations.length > NOTEBOOK_MAX_RECORDS) {
      setStatus("full");
      onTransferConsumed();
      return;
    }

    const recordedAt = new Date().toISOString();
    const transferredRecords: ObservationRecord[] = observations.map(observation => ({
      id: createRecordId(),
      recordedAt,
      taskId: task.id,
      taskTitle: task.title,
      taskClass: task.class,
      label: observation.label.trim(),
      value: observation.value.trim(),
      unit: observation.unit.trim(),
      trial: null,
      notes: observation.notes.trim() + transferSourceNote
    }));
    const nextRecords = [...transferredRecords, ...records];
    const envelope: NotebookEnvelope = {
      schemaVersion: NOTEBOOK_SCHEMA_VERSION,
      subject,
      savedAt: recordedAt,
      records: nextRecords
    };

    try {
      // Persist the complete transfer before updating the visible notebook.
      // A storage failure never presents an unsaved result as successful.
      window.localStorage.setItem(NOTEBOOK_KEY_PREFIX + subject, JSON.stringify(envelope));
      setRecords(nextRecords);
      setDirty(false);
      setStatus("transfer-saved");
    } catch {
      setStatus("unavailable");
    }
    onTransferConsumed();
  }, [pendingTransfer, tasks, records, subject, onTransferConsumed]);

  const selectedTask = tasks.find(task => task.id === selectedTaskId) ?? null;

  const analysisTaskId = selectedTask?.id ?? null;
  const descriptiveAnalysis = useMemo(() => {
    const scopedRecords = records.filter(record => record.taskId === analysisTaskId);
    const groups = new Map<string, {label: string; unit: string; values: number[]}>();
    let nonNumericCount = 0;

    for (const record of scopedRecords) {
      const rawValue = record.value.trim();
      const isNumericLiteral = /^[+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:e[+-]?\d+)?$/i.test(rawValue);
      const numericValue = isNumericLiteral ? Number(rawValue) : Number.NaN;
      if (!Number.isFinite(numericValue)) {
        nonNumericCount += 1;
        continue;
      }

      const label = record.label.trim();
      const unit = record.unit.trim();
      const key = JSON.stringify([label.toLocaleLowerCase(), unit]);
      const group = groups.get(key) ?? {label, unit, values: []};
      group.values.push(numericValue);
      groups.set(key, group);
    }

    const summaries = [...groups.values()].map(group => {
      const sorted = [...group.values].sort((left, right) => left - right);
      const count = sorted.length;
      const sum = sorted.reduce((total, value) => total + value, 0);
      const mean = sum / count;
      const middle = Math.floor(count / 2);
      const median = count % 2 === 0
        ? (sorted[middle - 1] + sorted[middle]) / 2
        : sorted[middle];
      const minimum = sorted[0];
      const maximum = sorted[count - 1];
      const sampleStandardDeviation = count < 2
        ? null
        : Math.sqrt(sorted.reduce((total, value) => total + ((value - mean) ** 2), 0) / (count - 1));
      const sequence = scopedRecords
        .filter(record =>
          record.label.trim().toLocaleLowerCase() === group.label.toLocaleLowerCase() &&
          record.unit.trim() === group.unit &&
          /^[+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:e[+-]?\d+)?$/i.test(record.value.trim()) &&
          Number.isFinite(Number(record.value.trim()))
        )
        .sort((left, right) => left.recordedAt.localeCompare(right.recordedAt))
        .map((record, index) => ({
          order: index + 1,
          value: Number(record.value.trim()),
          recordedAt: record.recordedAt
        }));
      return {
        label: group.label,
        unit: group.unit,
        count,
        mean,
        median,
        minimum,
        maximum,
        range: maximum - minimum,
        sampleStandardDeviation,
        sequence
      };
    }).sort((left, right) => left.label.localeCompare(right.label) || left.unit.localeCompare(right.unit));

    return {summaries, nonNumericCount, scopedRecordCount: scopedRecords.length};
  }, [records, analysisTaskId]);

  const addObservation = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const cleanLabel = label.trim();
    const cleanValue = value.trim();
    const cleanUnit = unit.trim();
    const cleanNotes = notes.trim();
    const parsedTrial = trial.trim() ? Number(trial) : null;
    if (!cleanLabel || !cleanValue ||
        cleanLabel.length > NOTEBOOK_FIELD_LIMITS.label ||
        cleanValue.length > NOTEBOOK_FIELD_LIMITS.value ||
        cleanUnit.length > NOTEBOOK_FIELD_LIMITS.unit ||
        cleanNotes.length > NOTEBOOK_FIELD_LIMITS.notes ||
        (parsedTrial !== null && (!Number.isSafeInteger(parsedTrial) || parsedTrial < 1 || parsedTrial > 1000))) {
      setStatus("invalid-entry");
      return;
    }
    if (records.length >= NOTEBOOK_MAX_RECORDS) {
      setStatus("full");
      return;
    }
    const record: ObservationRecord = {
      id: createRecordId(),
      recordedAt: new Date().toISOString(),
      taskId: selectedTask?.id ?? null,
      taskTitle: selectedTask?.title ?? null,
      taskClass: selectedTask?.class ?? null,
      label: cleanLabel,
      value: cleanValue,
      unit: cleanUnit,
      trial: parsedTrial,
      notes: cleanNotes
    };
    setRecords(current => [record, ...current]);
    setDirty(true);
    setStatus("saved");
    setLabel("");
    setValue("");
    setUnit("");
    setTrial("");
    setNotes("");
  };

  const deleteObservation = (id: string) => {
    setRecords(current => current.filter(record => record.id !== id));
    setDirty(true);
  };

  const exportJson = () => {
    if (!records.length) return;
    const envelope: NotebookEnvelope = {
      schemaVersion: NOTEBOOK_SCHEMA_VERSION,
      subject,
      savedAt: new Date().toISOString(),
      records
    };
    downloadFile(
      `labverse-observations-${subject}-${new Date().toISOString().slice(0, 10)}.json`,
      JSON.stringify(envelope, null, 2),
      "application/json"
    );
    setStatus("exported");
  };

  const exportCsv = () => {
    if (!records.length) return;
    const rows = [
      ["Recorded at", "Subject", "Class", "Practical ID", "Practical", "Observation", "Value", "Unit", "Trial", "Notes"],
      ...records.map(record => [
        record.recordedAt,
        subject,
        record.taskClass ?? "",
        record.taskId ?? "",
        record.taskTitle ?? "",
        record.label,
        record.value,
        record.unit,
        record.trial === null ? "" : String(record.trial),
        record.notes
      ])
    ];
    const csv = "\uFEFF" + rows.map(row => row.map(csvCell).join(",")).join("\r\n");
    downloadFile(
      `labverse-observations-${subject}-${new Date().toISOString().slice(0, 10)}.csv`,
      csv,
      "text/csv;charset=utf-8"
    );
    setStatus("exported");
  };

  const importJson = async (event: ChangeEvent<HTMLInputElement>) => {
    const input = event.currentTarget;
    const file = input.files?.[0];
    input.value = "";
    if (!file) return;
    if (file.size > NOTEBOOK_MAX_IMPORT_BYTES) {
      setStatus("import-error");
      return;
    }
    try {
      const parsed: unknown = JSON.parse(await file.text());
      const imported = parseNotebookEnvelope(parsed, subject);
      if (!imported) {
        setStatus("import-error");
        return;
      }
      setRecords(imported);
      setDirty(true);
    } catch {
      setStatus("import-error");
    }
  };

  const statusMessage: Record<NotebookStatus, string> = {
    empty: "No observations saved for this subject yet.",
    saved: "Observations saved locally on this device. They are not uploaded or synced.",
    invalid: "An invalid or unsupported notebook was ignored. Exported backups are not changed.",
    unavailable: "Browser storage is unavailable. Export a backup before closing this page.",
    "invalid-entry": "Check the observation fields: label/value are required; trial must be a whole number from 1 to 1,000.",
    "import-error": "Import rejected. Choose a valid LabVerse notebook JSON for this subject; the current entries were not changed.",
    exported: "Notebook export prepared. Keep the file as a backup or open the CSV in a spreadsheet.",
    full: "This notebook reached its 1,000-record limit. Export a backup before removing older entries.",
    "transfer-saved": "Calculated result and instrument settings saved locally with the practical link. They are not uploaded or synced.",
    "transfer-error": "Instrument result was not saved. Check its practical link and notebook field limits, then try again."
  };

  return (
    <section className="observation-notebook" aria-labelledby="observation-notebook-title">
      <div className="observation-notebook-heading">
        <div>
          <div className="eyebrow">REPRODUCIBLE RAW DATA · LOCAL FIRST</div>
          <h3 id="observation-notebook-title">Observation notebook</h3>
        </div>
        <span className="observation-count">{records.length} / {NOTEBOOK_MAX_RECORDS} entries</span>
      </div>
      <p className="observation-intro">
        Record raw observations or explicitly transferred instrument calculations. Transferred results retain calculator settings, scale readings, zero correction and the practical link.
      </p>

      <div className="observation-form-context">
        <label htmlFor="observation-practical">Link entries to a practical</label>
        <select
          id="observation-practical"
          value={selectedTask?.id ?? ""}
          onChange={event => onSelectedTaskChange(event.target.value || null)}
        >
          <option value="">No practical selected</option>
          {tasks.map(task => (
            <option key={task.id} value={task.id}>Class {task.class} · {task.id} · {task.title}</option>
          ))}
        </select>
      </div>

      <form className="observation-entry-form" onSubmit={addObservation}>
        <div className="observation-form-grid">
          <label htmlFor="observation-label">Observation / measurement *</label>
          <input id="observation-label" required maxLength={NOTEBOOK_FIELD_LIMITS.label}
            value={label} onChange={event => setLabel(event.target.value)}
            placeholder="Example: Vernier caliper reading" />
          <label htmlFor="observation-value">Observed value *</label>
          <input id="observation-value" required maxLength={NOTEBOOK_FIELD_LIMITS.value}
            value={value} onChange={event => setValue(event.target.value)}
            placeholder="Example: 12.5 or cloudy" />
          <label htmlFor="observation-unit">Unit (optional)</label>
          <input id="observation-unit" maxLength={NOTEBOOK_FIELD_LIMITS.unit}
            value={unit} onChange={event => setUnit(event.target.value)}
            placeholder="Example: cm, g, °C" />
          <label htmlFor="observation-trial">Trial number (optional)</label>
          <input id="observation-trial" type="number" min="1" max="1000" step="1"
            value={trial} onChange={event => setTrial(event.target.value)} placeholder="1" />
          <label htmlFor="observation-notes" className="observation-notes-label">Notes / conditions (optional)</label>
          <textarea id="observation-notes" maxLength={NOTEBOOK_FIELD_LIMITS.notes}
            value={notes} onChange={event => setNotes(event.target.value)}
            placeholder="Instrument range, room conditions, sample notes…" rows={3} />
        </div>
        <button type="submit" className="setup-button">Add raw observation</button>
      </form>

      <div className="observation-toolbar">
        <p className="observation-storage-status" role="status" aria-live="polite">{statusMessage[status]}</p>
        <div className="observation-export-actions">
          <button type="button" className="export-draft-button" onClick={exportJson} disabled={!records.length}>Export JSON</button>
          <button type="button" className="export-draft-button" onClick={exportCsv} disabled={!records.length}>Export CSV</button>
          <label className="import-draft-button">
            Import JSON
            <input className="observation-import-input" type="file" accept=".json,application/json"
              aria-label="Import observation notebook JSON" onChange={importJson} />
          </label>
        </div>
      </div>

      {records.length === 0 ? (
        <p className="observation-empty">No raw observations yet. Add a reading or qualitative observation above.</p>
      ) : (
        <div className="observation-record-list" aria-label="Saved raw observations">
          {records.map(record => (
            <article className="observation-record" key={record.id} data-observation-id={record.id}>
              <div className="observation-record-main">
                <div className="observation-record-meta">
                  <span>{record.taskTitle ? `Class ${record.taskClass} · ${record.taskId}` : "Standalone observation"}</span>
                  <time dateTime={record.recordedAt}>{new Date(record.recordedAt).toLocaleString()}</time>
                </div>
                <h4>{record.label}</h4>
                <p className="observation-reading">{record.value}{record.unit ? ` ${record.unit}` : ""}</p>
                {record.trial !== null && <small>Trial {record.trial}</small>}
                {record.notes && <p className="observation-record-notes">{record.notes}</p>}
              </div>
              <button type="button" className="observation-delete"
                aria-label={`Delete observation ${record.label}`}
                onClick={() => deleteObservation(record.id)}>Delete</button>
            </article>
          ))}
        </div>
      )}

      <section className="observation-analysis" aria-labelledby="observation-analysis-title" style={{marginTop:12, padding:10, border:"1px solid #dce8ef", borderRadius:8}}>
        <div className="observation-analysis-heading">
          <div>
            <div className="eyebrow">NUMERIC READINGS ONLY · DESCRIPTIVE SUMMARY</div>
            <h4 id="observation-analysis-title">Data analysis</h4>
          </div>
          <span>{selectedTask ? selectedTask.id : "Standalone observations"}</span>
        </div>
        <p className="observation-analysis-scope">
          {selectedTask
            ? "Analysing entries linked to " + selectedTask.title + ". Other practicals are kept separate."
            : "No practical is selected. Only standalone observations are included; choose a practical above to analyse its entries."}
        </p>
        {descriptiveAnalysis.summaries.length === 0 ? (
          <p className="observation-analysis-empty">No numeric readings in this scope yet. Add numeric values with a consistent measurement label and unit. Qualitative observations remain saved but are excluded from numeric statistics.</p>
        ) : (
          <div className="observation-analysis-groups" style={{display:"grid", gap:8, marginTop:10}}>
            {descriptiveAnalysis.summaries.map(summary => (
              <article className="observation-analysis-group" key={summary.label.toLocaleLowerCase() + "::" + summary.unit} style={{minWidth:0, padding:10, border:"1px solid #e0e8ef", borderRadius:8, background:"#fff"}}>
                <div className="observation-analysis-group-heading" style={{display:"flex", justifyContent:"space-between", alignItems:"baseline", gap:8, flexWrap:"wrap"}}>
                  <strong>{summary.label}</strong>
                  <span style={{fontSize:8, color:"#8191a3"}}>{summary.count} numeric {summary.count === 1 ? "reading" : "readings"} · {summary.unit || "unit not specified"}</span>
                </div>
                {summary.sequence.length >= 2 && (
                  <div className="observation-analysis-sequence" style={{marginTop:12}}>
                    <div style={{fontSize:11, fontWeight:700, marginBottom:4}}>Reading sequence</div>
                    <svg role="img"
                      aria-label={`${summary.label} recorded reading sequence, oldest to newest; vertical axis unit ${summary.unit || "unspecified units"}; horizontal axis is recorded order. Points are not fitted.`}
                      viewBox="0 0 360 156" width="100%"
                      style={{display:"block", maxWidth:480, overflow:"visible"}}>
                      <title>{summary.label}: numeric readings in recorded order, with a unit-labelled vertical scale</title>
                      <text x={SEQUENCE_CHART.left} y="10" fontSize="9" fill="#65758a" fontWeight="600">
                        {`Reading (${summary.unit || "unit not specified"})`}
                      </text>
                      {getSequenceChartTicks(summary.minimum, summary.maximum).map(tick => (
                        <g key={tick.key}>
                          <line data-axis="y-grid" x1={SEQUENCE_CHART.left} y1={tick.y}
                            x2={SEQUENCE_CHART.right} y2={tick.y} stroke="#e3eaf0" strokeWidth="1" />
                          <text data-axis="y-tick-label" x="49" y={tick.y + 3} textAnchor="end"
                            fontSize="9" fill="#65758a">{formatAnalysisNumber(tick.value)}</text>
                        </g>
                      ))}
                      <line x1={SEQUENCE_CHART.left} y1={SEQUENCE_CHART.top}
                        x2={SEQUENCE_CHART.left} y2={SEQUENCE_CHART.bottom} stroke="#9aaaba" strokeWidth="1" />
                      <polyline
                        points={summary.sequence.map((point, index) => {
                          const x = SEQUENCE_CHART.left +
                            (index * (SEQUENCE_CHART.right - SEQUENCE_CHART.left)) / (summary.sequence.length - 1);
                          const y = getSequenceChartY(point.value, summary.minimum, summary.maximum);
                          return `${x},${y}`;
                        }).join(" ")}
                        fill="none" stroke="#2878a8" strokeWidth="2"
                        strokeLinejoin="round" strokeLinecap="round" />
                      {summary.sequence.map((point, index) => {
                        const x = SEQUENCE_CHART.left +
                          (index * (SEQUENCE_CHART.right - SEQUENCE_CHART.left)) / (summary.sequence.length - 1);
                        const y = getSequenceChartY(point.value, summary.minimum, summary.maximum);
                        return <circle key={`${point.recordedAt}-${point.order}`} cx={x} cy={y} r="4" fill="#2878a8">
                          <title>{`Reading ${point.order}: ${formatAnalysisNumber(point.value)}${summary.unit ? " " + summary.unit : ""}`}</title>
                        </circle>;
                      })}
                      <text x={SEQUENCE_CHART.left} y="126" fontSize="9" fill="#65758a">Oldest</text>
                      <text x={SEQUENCE_CHART.right} y="126" textAnchor="end" fontSize="9" fill="#65758a">Newest</text>
                      <text x={(SEQUENCE_CHART.left + SEQUENCE_CHART.right) / 2} y="147"
                        textAnchor="middle" fontSize="9" fill="#65758a">Recorded order</text>
                    </svg>
                    <p style={{fontSize:10, color:"#65758a", margin:"3px 0 0"}}>
                      Recorded order only; points are not fitted and do not establish a scientific trend.
                    </p>
                  </div>
                )}
                <dl className="observation-analysis-metrics" style={{display:"grid", gridTemplateColumns:"repeat(2, minmax(0, 1fr))", gap:6, margin:"10px 0 0"}}>
                  <div><dt>n</dt><dd style={{margin:0, fontWeight:700}}>{summary.count}</dd></div>
                  <div><dt>Mean</dt><dd style={{margin:0, fontWeight:700}}>{formatAnalysisNumber(summary.mean) + (summary.unit ? " " + summary.unit : "")}</dd></div>
                  <div><dt>Median</dt><dd style={{margin:0, fontWeight:700}}>{formatAnalysisNumber(summary.median) + (summary.unit ? " " + summary.unit : "")}</dd></div>
                  <div><dt>Minimum</dt><dd style={{margin:0, fontWeight:700}}>{formatAnalysisNumber(summary.minimum) + (summary.unit ? " " + summary.unit : "")}</dd></div>
                  <div><dt>Maximum</dt><dd style={{margin:0, fontWeight:700}}>{formatAnalysisNumber(summary.maximum) + (summary.unit ? " " + summary.unit : "")}</dd></div>
                  <div><dt>Range</dt><dd style={{margin:0, fontWeight:700}}>{formatAnalysisNumber(summary.range) + (summary.unit ? " " + summary.unit : "")}</dd></div>
                  <div><dt>Sample standard deviation</dt><dd style={{margin:0, fontWeight:700}}>{summary.sampleStandardDeviation === null
                    ? "Not available (n < 2)"
                    : formatAnalysisNumber(summary.sampleStandardDeviation) + (summary.unit ? " " + summary.unit : "")}</dd></div>
                </dl>
              </article>
            ))}
          </div>
        )}
        {descriptiveAnalysis.nonNumericCount > 0 && (
          <p className="observation-analysis-excluded">
            Qualitative or non-numeric entries excluded from these statistics: {descriptiveAnalysis.nonNumericCount}.
          </p>
        )}
        <p className="observation-analysis-note">
          Descriptive statistics only. Readings are grouped by practical, exact measurement label and unit. Raw entries are not changed; no outliers are removed and no prediction, instrument-accuracy claim, uncertainty estimate or practical approval is generated.
        </p>
      </section>

      <p className="observation-boundary">
        The notebook preserves the original observations. The summary above describes only the saved numeric values; it does not validate the method, calibrate an instrument, predict a result or certify a practical.
      </p>
    </section>
  );
}
