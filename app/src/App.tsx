import { lazy, Profiler, Suspense, useEffect, useMemo, useState, type ChangeEvent as ReactChangeEvent, type DragEvent as ReactDragEvent, type ReactNode } from "react";
import type inventoryData from "../../dashboard/data/inventory.json";
import inventorySummary from "./generated/inventory-summary.json";
import stockroomReviewData from "../../dashboard/data/stockroom-review-status.json";
import { cabinetBySubjectCategory } from "./stockroomTaxonomy";
import type { VernierSceneInstance, VernierSceneTransform } from "./VernierCaliperWorkbenchActivity";

// Normal app visits only perform this inexpensive opt-in query-string guard.
const moduleInitProfileEnabled = typeof window !== "undefined" &&
  window.location.search.includes("labverse-module-init-profile=1");
if (moduleInitProfileEnabled) performance.mark("labverse:AppModuleEvaluation:start");

type DiagnosticRenderRecord = {
  id: string;
  phase: "mount" | "update" | "nested-update";
  actualDuration: number;
  baseDuration: number;
  startTime: number;
  commitTime: number;
};

function recordDiagnosticRender(
  id: string,
  phase: DiagnosticRenderRecord["phase"],
  actualDuration: number,
  baseDuration: number,
  startTime: number,
  commitTime: number
) {
  const telemetry = window as Window & {__labverseReactCommits?: DiagnosticRenderRecord[]};
  const commits = telemetry.__labverseReactCommits ?? [];
  commits.push({id, phase, actualDuration, baseDuration, startTime, commitTime});
  telemetry.__labverseReactCommits = commits.slice(-600);
}

function DevelopmentProfiler({id, children}: {id: string; children: ReactNode}) {
  if (!import.meta.env.DEV) return <>{children}</>;
  return <Profiler id={id} onRender={recordDiagnosticRender}>{children}</Profiler>;
}

type DerivedCalculationRecord = {id: string; durationMs: number; startTime: number; endTime: number};

function measureDerived<T>(id: string, calculate: () => T): T {
  if (!import.meta.env.DEV) return calculate();
  const startTime = performance.now();
  try {
    return calculate();
  } finally {
    const endTime = performance.now();
    const telemetry = window as Window & {__labverseDerivedCalculations?: DerivedCalculationRecord[]};
    const entries = telemetry.__labverseDerivedCalculations ?? [];
    entries.push({id, durationMs: endTime - startTime, startTime, endTime});
    telemetry.__labverseDerivedCalculations = entries.slice(-1200);
  }
}
const ObservationNotebook = lazy(() => import("./ObservationNotebook"));
const ResearchDatasetQualityPanel = lazy(() => import("./ResearchDatasetQualityPanel"));
import type { InstrumentTransfer } from "./instrumentTransfer";
import type {CandidateEmpiricalModel} from "./researchModelDiscovery.js";
import type {FrozenResearchCandidate} from "./researchModelValidation.js";
const VernierCaliperCalculator = lazy(() => import("./VernierCaliperCalculator"));
const VernierCaliperWorkbench = lazy(() => import("./VernierCaliperWorkbenchActivity"));
const ScrewGaugeCalculator = lazy(() => import("./ScrewGaugeCalculator"));
const SpherometerCalculator = lazy(() => import("./SpherometerCalculator"));
const BeamBalanceCalculator = lazy(() => import("./BeamBalanceCalculator"));
const ParallelogramLawCalculator = lazy(() => import("./ParallelogramLawCalculator"));
const SimplePendulumCalculator = lazy(() => import("./SimplePendulumCalculator"));
const LimitingFrictionCalculator = lazy(() => import("./LimitingFrictionCalculator"));
const InclinedPlaneCalculator = lazy(() => import("./InclinedPlaneCalculator"));
const SearlesYoungsModulusCalculator = lazy(() => import("./SearlesYoungsModulusCalculator"));
const HelicalSpringCalculator = lazy(() => import("./HelicalSpringCalculator"));
const BoyleLawCalculator = lazy(() => import("./BoyleLawCalculator"));
const CapillaryRiseCalculator = lazy(() => import("./CapillaryRiseCalculator"));
const StokesViscosityCalculator = lazy(() => import("./StokesViscosityCalculator"));
const CoolingCurveCalculator = lazy(() => import("./CoolingCurveCalculator"));
const SonometerCalculator = lazy(() => import("./SonometerCalculator"));
const ResonanceTubeCalculator = lazy(() => import("./ResonanceTubeCalculator"));
const SpecificHeatSolidCalculator = lazy(() => import("./SpecificHeatSolidCalculator"));
const PaperScaleActivity = lazy(() => import("./PaperScaleActivity"));
const MomentsMassCalculator = lazy(() => import("./MomentsMassCalculator"));
const ActivityGraphCalculator = lazy(() => import("./ActivityGraphCalculator"));
const RollingFrictionCalculator = lazy(() => import("./RollingFrictionCalculator"));
const WaterJetRangeActivity = lazy(() => import("./WaterJetRangeActivity"));
const RollingBallEnergyActivity = lazy(() => import("./RollingBallEnergyActivity"));
const PendulumEnergyDissipationActivity = lazy(() => import("./PendulumEnergyDissipationActivity"));

type SubjectKey = "physics" | "chemistry" | "biology";

function buildCabinetDisplayOrder(subject: SubjectKey): string[] {
  const configuredCabinets = Object.values(cabinetBySubjectCategory[subject] ?? {});
  return [...new Set([...configuredCabinets, "Other / Needs review"])]
    .sort((left, right) => left.localeCompare(right));
}

// Cabinet labels are fixed taxonomy metadata. Prepare their locale order once at module load,
// rather than sorting the populated cabinet list on every subject activation.
if (moduleInitProfileEnabled) performance.mark("labverse:Stockroom.CabinetDisplayOrderInit:start");
const cabinetDisplayOrderBySubject: Record<SubjectKey, string[]> = {
  physics: buildCabinetDisplayOrder("physics"),
  chemistry: buildCabinetDisplayOrder("chemistry"),
  biology: buildCabinetDisplayOrder("biology")
};
if (moduleInitProfileEnabled) {
  performance.mark("labverse:Stockroom.CabinetDisplayOrderInit:end");
  performance.measure(
    "labverse:Stockroom.CabinetDisplayOrderInit",
    "labverse:Stockroom.CabinetDisplayOrderInit:start",
    "labverse:Stockroom.CabinetDisplayOrderInit:end"
  );
}
type StockroomReviewCategory = { status: string; taxonomy_cabinet: string; desk_review_candidate: string; member_ids: string[]; desk_review_status: string };
const stockroomReviewBySubject = stockroomReviewData.subjects as Record<SubjectKey, { category_review_count: number; categories: Record<string, StockroomReviewCategory> }>;
type ClassFilter = "ALL" | "XI" | "XII";
type WorkspaceKey = "learning" | "virtual" | "analysis" | "research";

const workspaceNames: Record<WorkspaceKey, string> = {
  learning: "Learning Lab",
  virtual: "Virtual Experiment Lab",
  analysis: "Scientific Analysis",
  research: "Research Studio"
};

const subjectMeta: Record<
  SubjectKey,
  { title: string; short: string; icon: string; colour: string; focus: string }
> = {
  physics: {
    title: "Physics",
    short: "MEASUREMENT & MODELS",
    icon: "∿",
    colour: "violet",
    focus: "Mechanics, measurement, electricity, optics, waves and material analysis."
  },
  chemistry: {
    title: "Chemistry",
    short: "MATTER & REACTIONS",
    icon: "⚗",
    colour: "amber",
    focus: "Micro-scale apparatus, glassware, reagent references, reactions and properties."
  },
  biology: {
    title: "Biology",
    short: "LIFE & OBSERVATION",
    icon: "⌬",
    colour: "teal",
    focus: "Microscopy, specimens, permanent slides, visual aids, ecology and genetics."
  }
};

type SubjectData = (typeof inventoryData.subjects)[SubjectKey];

const subjectDataLoaders = {
  physics: () => import("./generated/subjects/physics.json"),
  chemistry: () => import("./generated/subjects/chemistry.json"),
  biology: () => import("./generated/subjects/biology.json")
};

function loadSubjectData(subject: SubjectKey): Promise<SubjectData> {
  return subjectDataLoaders[subject]().then(module => module.default as SubjectData);
}

function findTaskSummary(subject: SubjectKey, taskId: string) {
  return inventorySummary.subjects[subject].tasks.find(task => task.id === taskId);
}

type SafetyReviewStatus = "NOT_REVIEWED" | "REVIEW_REQUESTED" | "REFERENCE_RECORDED_NOT_VERIFIED";
type ResearchDatasetOrigin = "LEARNER_ENTERED" | "IMPORTED";
type ResearchDatasetProvenanceStatus = "NOT_PROVIDED" | "REFERENCE_RECORDED_NOT_VERIFIED";
type ResearchDataPair = { x: string; y: string };
type ResearchDataset = {
  xVariableName: string;
  xVariableDefinition: string;
  xUnit: string;
  yVariableName: string;
  yVariableDefinition: string;
  yUnit: string;
  origin: ResearchDatasetOrigin;
  sourceMethodReference: string;
  provenanceStatus: ResearchDatasetProvenanceStatus;
  xInstrumentName: string;
  xInstrumentUncertainty: string;
  xInstrumentReference: string;
  yInstrumentName: string;
  yInstrumentUncertainty: string;
  yInstrumentReference: string;
  repeatabilityConditionsConfirmed: boolean;
  pairs: ResearchDataPair[];
};
type ResearchDatasetTextField = "xVariableName" | "xVariableDefinition" | "xUnit" |
  "yVariableName" | "yVariableDefinition" | "yUnit" | "sourceMethodReference" |
  "xInstrumentName" | "xInstrumentUncertainty" | "xInstrumentReference" |
  "yInstrumentName" | "yInstrumentUncertainty" | "yInstrumentReference";
type ResearchDraft = {
  question: string; hypothesis: string; alternative: string; independentVariable: string;
  dependentVariable: string; controls: string; protocolObjective: string; methodProvenance: string;
  materialsEquipmentReferences: string; samplePlan: string; plannedRepeats: string;
  measurementPlan: string; environmentConditions: string; analysisPlan: string; stoppingRule: string;
  safetyReviewStatus: SafetyReviewStatus; safetyReviewReference: string;
  dataset: ResearchDataset;
  frozenCandidate: FrozenResearchCandidate | null;
  validationDataset: ResearchDataset;
  validationDatasetId: string;
  validationDatasetIndependenceConfirmed: boolean;
};
type ResearchDraftLoad = {
  draft: ResearchDraft;
  status: "empty" | "saved" | "migrated" | "invalid" | "unavailable";
};
type ResearchDraftStatus = ResearchDraftLoad["status"] | "exported" | "import-error" | "protocol-invalid" | "dataset-invalid" | "validation-invalid";
type ResearchDraftEnvelope = { schemaVersion: 7; savedAt: string; draft: ResearchDraft };
const RESEARCH_DRAFT_STORAGE_KEY = "labverse.research-studio.draft.v1";
const RESEARCH_DRAFT_SCHEMA_VERSION = 7;
const RESEARCH_DATASET_MAX_DEFINITION_LENGTH = 1000;
const RESEARCH_DRAFT_MAX_FIELD_LENGTH = 5000;
const RESEARCH_DRAFT_MAX_IMPORT_BYTES = 1024 * 1024;
const RESEARCH_DATASET_MAX_PAIRS = 500;
const RESEARCH_DATASET_MAX_VALUE_LENGTH = 64;
const LEGACY_RESEARCH_DRAFT_FIELDS = [
  "question", "hypothesis", "alternative", "independentVariable", "dependentVariable", "controls"
] as const;
const RESEARCH_DRAFT_FIELDS: (keyof Omit<ResearchDraft, "dataset" | "frozenCandidate" | "validationDataset" | "validationDatasetId" | "validationDatasetIndependenceConfirmed">)[] = [
  "question", "hypothesis", "alternative", "independentVariable", "dependentVariable", "controls",
  "protocolObjective", "methodProvenance", "materialsEquipmentReferences", "samplePlan",
  "plannedRepeats", "measurementPlan", "environmentConditions", "analysisPlan", "stoppingRule",
  "safetyReviewStatus", "safetyReviewReference"
];
const RESEARCH_DRAFT_FIELDS_V7 = [...RESEARCH_DRAFT_FIELDS, "validationDatasetId"] as const;
const EMPTY_RESEARCH_DATASET: ResearchDataset = {
  xVariableName: "", xVariableDefinition: "", xUnit: "",
  yVariableName: "", yVariableDefinition: "", yUnit: "",
  origin: "LEARNER_ENTERED", sourceMethodReference: "",
  provenanceStatus: "NOT_PROVIDED",
  xInstrumentName: "", xInstrumentUncertainty: "", xInstrumentReference: "",
  yInstrumentName: "", yInstrumentUncertainty: "", yInstrumentReference: "",
  repeatabilityConditionsConfirmed: false,
  pairs: []
};
const EMPTY_RESEARCH_DRAFT: ResearchDraft = {
  question: "", hypothesis: "", alternative: "", independentVariable: "",
  dependentVariable: "", controls: "", protocolObjective: "", methodProvenance: "",
  materialsEquipmentReferences: "", samplePlan: "", plannedRepeats: "",
  measurementPlan: "", environmentConditions: "", analysisPlan: "", stoppingRule: "",
  safetyReviewStatus: "NOT_REVIEWED", safetyReviewReference: "", dataset: EMPTY_RESEARCH_DATASET,
  frozenCandidate: null, validationDataset: EMPTY_RESEARCH_DATASET, validationDatasetId: "",
  validationDatasetIndependenceConfirmed: false
};
function createEmptyResearchDraft(): ResearchDraft {
  return {
    ...EMPTY_RESEARCH_DRAFT,
    dataset: {...EMPTY_RESEARCH_DATASET, pairs: []},
    validationDataset: {...EMPTY_RESEARCH_DATASET, pairs: []}
  };
}
function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}
function isValidPlannedRepeats(value: string): boolean {
  if (!value.trim()) return true;
  if (!/^\d+$/.test(value)) return false;
  const count = Number(value);
  return Number.isSafeInteger(count) && count >= 1 && count <= 100;
}
function isFiniteNumericObservation(value: string): boolean {
  const trimmed = value.trim();
  return /^[+-]?(?:(?:\d+(?:\.\d*)?)|(?:\.\d+))(?:[eE][+-]?\d+)?$/.test(trimmed) &&
    Number.isFinite(Number(trimmed));
}
function parseResearchDataset(value: unknown, legacySchemaV3 = false, legacyPrecisionFields = false, legacyRepeatabilityConfirmation = false): ResearchDataset | null {
  if (!isRecord(value)) return null;
  const boundedText = (key: string, limit: number) =>
    typeof value[key] === "string" && (value[key] as string).length <= limit;
  const legacyDefinitionsMissing = legacySchemaV3 &&
    value.xVariableDefinition === undefined && value.yVariableDefinition === undefined;
  if (!legacyRepeatabilityConfirmation && typeof value.repeatabilityConditionsConfirmed !== "boolean") return null;
  if (!boundedText("xVariableName", 200) ||
      (!legacyDefinitionsMissing && (!boundedText("xVariableDefinition", RESEARCH_DATASET_MAX_DEFINITION_LENGTH) ||
       !boundedText("yVariableDefinition", RESEARCH_DATASET_MAX_DEFINITION_LENGTH))) ||
      !boundedText("xUnit", 64) || !boundedText("yVariableName", 200) || !boundedText("yUnit", 64) ||
      !boundedText("sourceMethodReference", RESEARCH_DRAFT_MAX_FIELD_LENGTH) ||
      (!legacyPrecisionFields && (
        !boundedText("xInstrumentName", 200) || !boundedText("xInstrumentUncertainty", 64) ||
        !boundedText("xInstrumentReference", RESEARCH_DRAFT_MAX_FIELD_LENGTH) ||
        !boundedText("yInstrumentName", 200) || !boundedText("yInstrumentUncertainty", 64) ||
        !boundedText("yInstrumentReference", RESEARCH_DRAFT_MAX_FIELD_LENGTH)
      )) ||
      (value.origin !== "LEARNER_ENTERED" && value.origin !== "IMPORTED") ||
      (value.provenanceStatus !== "NOT_PROVIDED" &&
       value.provenanceStatus !== "REFERENCE_RECORDED_NOT_VERIFIED") ||
      !Array.isArray(value.pairs) || value.pairs.length > RESEARCH_DATASET_MAX_PAIRS) return null;

  const sourceMethodReference = value.sourceMethodReference as string;
  const expectedStatus = sourceMethodReference.trim()
    ? "REFERENCE_RECORDED_NOT_VERIFIED" : "NOT_PROVIDED";
  if (value.provenanceStatus !== expectedStatus) return null;

  const pairs: ResearchDataPair[] = [];
  let hasNumericPair = false;
  for (const candidate of value.pairs) {
    if (!isRecord(candidate) || typeof candidate.x !== "string" || typeof candidate.y !== "string" ||
        candidate.x.length > RESEARCH_DATASET_MAX_VALUE_LENGTH ||
        candidate.y.length > RESEARCH_DATASET_MAX_VALUE_LENGTH) return null;
    const x = candidate.x;
    const y = candidate.y;
    const xBlank = x.trim().length === 0;
    const yBlank = y.trim().length === 0;
    if (xBlank !== yBlank) return null;
    if (!xBlank) {
      if (!isFiniteNumericObservation(x) || !isFiniteNumericObservation(y)) return null;
      hasNumericPair = true;
    }
    pairs.push({x, y});
  }
  if (hasNumericPair &&
      (!(value.xVariableName as string).trim() || !(value.xUnit as string).trim() ||
       !(value.yVariableName as string).trim() || !(value.yUnit as string).trim())) return null;
  return {
    xVariableName: value.xVariableName as string,
    xVariableDefinition: legacyDefinitionsMissing ? "" : value.xVariableDefinition as string,
    xUnit: value.xUnit as string,
    yVariableName: value.yVariableName as string,
    yVariableDefinition: legacyDefinitionsMissing ? "" : value.yVariableDefinition as string,
    yUnit: value.yUnit as string,
    origin: value.origin as ResearchDatasetOrigin, sourceMethodReference,
    provenanceStatus: expectedStatus,
    xInstrumentName: legacyPrecisionFields ? "" : value.xInstrumentName as string,
    xInstrumentUncertainty: legacyPrecisionFields ? "" : value.xInstrumentUncertainty as string,
    xInstrumentReference: legacyPrecisionFields ? "" : value.xInstrumentReference as string,
    yInstrumentName: legacyPrecisionFields ? "" : value.yInstrumentName as string,
    yInstrumentUncertainty: legacyPrecisionFields ? "" : value.yInstrumentUncertainty as string,
    yInstrumentReference: legacyPrecisionFields ? "" : value.yInstrumentReference as string,
    repeatabilityConditionsConfirmed: legacyRepeatabilityConfirmation
      ? false : value.repeatabilityConditionsConfirmed as boolean,
    pairs
  };
}
function parseFrozenResearchCandidate(value: unknown): FrozenResearchCandidate | null {
  if (!isRecord(value) || typeof value.frozenAt !== "string" ||
      !Number.isFinite(Date.parse(value.frozenAt)) || !isRecord(value.candidate)) return null;
  const discoveryDataset = parseResearchDataset(value.discoveryDataset);
  if (!discoveryDataset) return null;
  const candidate = value.candidate;
  const candidateId = candidate.id;
  const coefficients = candidate.coefficients;
  const xCenter = candidate.xCenter;
  const xScale = candidate.xScale;
  const minimumX = candidate.minimumX;
  const maximumX = candidate.maximumX;
  const label = candidate.label;
  const equation = candidate.equation;
  const cvRmse = candidate.cvRmse;
  const expectedTerms = candidateId === "linear" ? 2 : candidateId === "quadratic" ? 3 : 0;
  if (!expectedTerms || !Array.isArray(coefficients) ||
      coefficients.length !== expectedTerms ||
      !coefficients.every((entry): entry is number => typeof entry === "number" && Number.isFinite(entry)) ||
      typeof xCenter !== "number" || !Number.isFinite(xCenter) ||
      typeof xScale !== "number" || !Number.isFinite(xScale) || xScale <= 0 ||
      typeof minimumX !== "number" || !Number.isFinite(minimumX) ||
      typeof maximumX !== "number" || !Number.isFinite(maximumX) ||
      minimumX > maximumX ||
      typeof label !== "string" || !label.trim() ||
      typeof equation !== "string" || !equation.trim() ||
      typeof cvRmse !== "number" || !Number.isFinite(cvRmse)) return null;
  return {
    frozenAt: value.frozenAt,
    discoveryDataset,
    candidate: {
      id: candidateId === "linear" ? "linear" : "quadratic",
      label,
      coefficients: [...coefficients],
      xCenter,
      xScale,
      minimumX,
      maximumX,
      equation,
      cvRmse
    }
  };
}
function hasResearchDraftContent(draft: ResearchDraft): boolean {
  const protocolText = RESEARCH_DRAFT_FIELDS.some(field =>
    field !== "safetyReviewStatus" && draft[field].trim().length > 0
  );
  const dataset = draft.dataset;
  const datasetMetadata = [
    dataset.xVariableName, dataset.xVariableDefinition, dataset.xUnit,
    dataset.yVariableName, dataset.yVariableDefinition, dataset.yUnit, dataset.sourceMethodReference,
    dataset.xInstrumentName, dataset.xInstrumentUncertainty, dataset.xInstrumentReference,
    dataset.yInstrumentName, dataset.yInstrumentUncertainty, dataset.yInstrumentReference
  ].some(value => value.trim().length > 0) || dataset.repeatabilityConditionsConfirmed;
  const datasetPairs = dataset.pairs.some(pair =>
    pair.x.trim().length > 0 || pair.y.trim().length > 0
  );
  const validation = draft.validationDataset;
  const validationMetadata = [
    validation.xVariableName, validation.xVariableDefinition, validation.xUnit,
    validation.yVariableName, validation.yVariableDefinition, validation.yUnit,
    validation.sourceMethodReference, validation.xInstrumentName, validation.xInstrumentUncertainty,
    validation.xInstrumentReference, validation.yInstrumentName, validation.yInstrumentUncertainty,
    validation.yInstrumentReference
  ].some(value => value.trim().length > 0) || validation.repeatabilityConditionsConfirmed;
  const validationPairs = validation.pairs.some(pair => pair.x.trim().length > 0 || pair.y.trim().length > 0);
  return protocolText || datasetMetadata || datasetPairs || dataset.origin !== "LEARNER_ENTERED" ||
    validationMetadata || validationPairs || validation.origin !== "LEARNER_ENTERED" ||
    draft.validationDatasetId.trim().length > 0 || draft.validationDatasetIndependenceConfirmed ||
    draft.frozenCandidate !== null;
}
function parseResearchDraftEnvelope(
  value: unknown,
  onReject?: (reason: string) => void
): ResearchDraft | null {
  const reject = (reason: string): null => {
    onReject?.(reason);
    return null;
  };
  if (!isRecord(value) || ![1, 2, 3, 4, 5, 6, 7].includes(Number(value.schemaVersion)) ||
      typeof value.savedAt !== "string" || !Number.isFinite(Date.parse(value.savedAt)) ||
      !isRecord(value.draft)) {
    return reject("The file is not a supported Research Studio export envelope.");
  }
  const draftRecord = value.draft;
  const fields = value.schemaVersion === 1 ? LEGACY_RESEARCH_DRAFT_FIELDS
    : value.schemaVersion === RESEARCH_DRAFT_SCHEMA_VERSION ? RESEARCH_DRAFT_FIELDS_V7 : RESEARCH_DRAFT_FIELDS;
  if (!fields.every(field => typeof draftRecord[field] === "string" &&
      (draftRecord[field] as string).length <= RESEARCH_DRAFT_MAX_FIELD_LENGTH)) {
    return reject("A required protocol field is missing, is not text, or exceeds 5,000 characters.");
  }

  let draft = {
    ...createEmptyResearchDraft(),
    ...Object.fromEntries(fields.map(field => [field, draftRecord[field]]))
  } as ResearchDraft;
  if (value.schemaVersion !== 1) {
    const status = draftRecord.safetyReviewStatus;
    if (status !== "NOT_REVIEWED" && status !== "REVIEW_REQUESTED" &&
        status !== "REFERENCE_RECORDED_NOT_VERIFIED") {
      return reject("The protocol safety-review status is not recognised.");
    }
    if (!isValidPlannedRepeats(draftRecord.plannedRepeats as string)) {
      return reject("Planned repeats must be a whole number from 1 to 100, or blank.");
    }
  }
  if ([3, 4, 5, 6, 7].includes(Number(value.schemaVersion))) {
    const dataset = parseResearchDataset(
      draftRecord.dataset,
      value.schemaVersion === 3,
      value.schemaVersion === 3 || value.schemaVersion === 4,
      value.schemaVersion !== 6 && value.schemaVersion !== 7
    );
    if (!dataset) {
      return reject(`The schema-v${String(value.schemaVersion)} discovery dataset has invalid fields, provenance, units, or X–Y pairs.`);
    }
    draft.dataset = dataset;
  }
  if (value.schemaVersion === 7) {
    if (typeof draftRecord.validationDatasetId !== "string" ||
        draftRecord.validationDatasetId.length > 200 ||
        typeof draftRecord.validationDatasetIndependenceConfirmed !== "boolean") {
      return reject("The independent-validation dataset identity or confirmation field is invalid.");
    }
    const validationDataset = parseResearchDataset(draftRecord.validationDataset);
    if (!validationDataset) {
      return reject("The independent-validation dataset has invalid fields, provenance, units, or X–Y pairs.");
    }
    const frozenCandidate = draftRecord.frozenCandidate === null
      ? null : parseFrozenResearchCandidate(draftRecord.frozenCandidate);
    if (draftRecord.frozenCandidate !== null && !frozenCandidate) {
      return reject("The frozen candidate-model record is invalid.");
    }
    draft.validationDataset = validationDataset;
    draft.validationDatasetId = draftRecord.validationDatasetId;
    draft.validationDatasetIndependenceConfirmed = draftRecord.validationDatasetIndependenceConfirmed;
    draft.frozenCandidate = frozenCandidate;
  }
  return draft;
}
function loadResearchDraft(): ResearchDraftLoad {
  try {
    const raw = window.localStorage.getItem(RESEARCH_DRAFT_STORAGE_KEY);
    if (!raw) return {draft: createEmptyResearchDraft(), status: "empty"};
    const parsed: unknown = JSON.parse(raw);
    const draft = parseResearchDraftEnvelope(parsed);
    return draft
      ? {draft, status: parsed && isRecord(parsed) && parsed.schemaVersion !== RESEARCH_DRAFT_SCHEMA_VERSION ? "migrated" : "saved"}
      : {draft: createEmptyResearchDraft(), status: "invalid"};
  } catch {
    return {draft: createEmptyResearchDraft(), status: "unavailable"};
  }
}

// Normalised read contract: different source catalogues legitimately omit
// optional fields such as detail or quantity. No field is inferred when absent.
type CatalogueItem = {
  id: string;
  name: string;
  category?: string;
  type: string;
  detail?: string;
  source?: string;
  evidence?: string;
  status: string;
  quantity?: string;
  safety?: string;
  screening?: string;
  visualAudit?: {
    status: string;
    page?: number;
    sourcePdfPage?: number;
    sourceSha?: string;
    sourceDetail?: string;
    safetyFinding?: string;
    classificationFinding?: string;
  };
};

type BenchEntry = {
  instanceId: string;
  item: CatalogueItem;
  sceneTransform: VernierSceneTransform | null;
  sampleDimensionMm: number | null;
};
type BenchDraftStatus = "empty" | "saved" | "invalid" | "unavailable";
type BenchDraftEnvelope = {
  schemaVersion: 2;
  subject: SubjectKey;
  savedAt: string;
  entries: {
    instanceId: string;
    sourceItemId: string;
    sceneTransform: VernierSceneTransform | null;
    sampleDimensionMm: number | null;
  }[];
};
const BENCH_DRAFT_STORAGE_PREFIX = "labverse.virtual-workbench.v1.";
const BENCH_DRAFT_MAX_ENTRIES = 250;
type CurriculumClass = "XI" | "XII";
type RecentPracticalEntry = {
  subject: SubjectKey;
  taskId: string;
  class: CurriculumClass;
  lastOpenedAt: string;
};
type RecentPracticalLoad = {
  entries: RecentPracticalEntry[];
  status: "empty" | "saved" | "invalid" | "unavailable";
};
const RECENT_PRACTICALS_STORAGE_KEY = "labverse.recent-practicals.v1";
const RECENT_PRACTICALS_SCHEMA_VERSION = 1;
const RECENT_PRACTICALS_MAX = 5;

function isSubjectKey(value: unknown): value is SubjectKey {
  return value === "physics" || value === "chemistry" || value === "biology";
}

function loadRecentPracticalHistory(): RecentPracticalLoad {
  let raw: string | null;
  try {
    raw = window.localStorage.getItem(RECENT_PRACTICALS_STORAGE_KEY);
  } catch {
    return {entries: [], status: "unavailable"};
  }
  if (!raw) return {entries: [], status: "empty"};

  let parsed: unknown;
  try {
    parsed = JSON.parse(raw);
  } catch {
    return {entries: [], status: "invalid"};
  }
  if (!isRecord(parsed) ||
      parsed.schemaVersion !== RECENT_PRACTICALS_SCHEMA_VERSION ||
      !Array.isArray(parsed.entries) ||
      parsed.entries.length > RECENT_PRACTICALS_MAX) {
    return {entries: [], status: "invalid"};
  }

  const entries: RecentPracticalEntry[] = [];
  const seen = new Set<string>();
  for (const candidate of parsed.entries) {
    if (!isRecord(candidate) ||
        !isSubjectKey(candidate.subject) ||
        typeof candidate.taskId !== "string" ||
        (candidate.class !== "XI" && candidate.class !== "XII") ||
        typeof candidate.lastOpenedAt !== "string" ||
        !Number.isFinite(Date.parse(candidate.lastOpenedAt))) {
      return {entries: [], status: "invalid"};
    }
    const task = findTaskSummary(candidate.subject, candidate.taskId);
    const entryKey = candidate.subject + ":" + candidate.taskId;
    if (!task || task.class !== candidate.class || seen.has(entryKey)) {
      return {entries: [], status: "invalid"};
    }
    seen.add(entryKey);
    entries.push({
      subject: candidate.subject,
      taskId: candidate.taskId,
      class: candidate.class,
      lastOpenedAt: candidate.lastOpenedAt
    });
  }
  return {entries, status: entries.length ? "saved" : "empty"};
}

const isSceneTransform = (value:unknown):value is VernierSceneTransform =>
  isRecord(value) && Number.isFinite(value.x) && Number.isFinite(value.z) &&
  Number.isFinite(value.rotationDeg) && Math.abs(Number(value.x))<=100 &&
  Math.abs(Number(value.z))<=20 && Number(value.rotationDeg)>=-180 && Number(value.rotationDeg)<=180;
const getDefaultSceneTransform = (index:number):VernierSceneTransform => {
  const slot=Math.max(0,Math.floor(index));
  return {x:slot===0?0:Math.ceil(slot/2)*6.2*(slot%2===1?1:-1),z:0,rotationDeg:0};
};
const getSceneFootprint = (rotationDeg:number) => {
  const angle=rotationDeg*Math.PI/180,cosine=Math.abs(Math.cos(angle)),sine=Math.abs(Math.sin(angle));
  return {halfX:cosine*2.85+sine*0.84,halfZ:sine*2.85+cosine*0.84};
};
const getSceneDeskSize = (count:number) => {
  const slots=Math.max(2,Math.max(1,Math.floor(count))+1);
  return {width:Math.max(6.8,2*(Math.ceil(Math.max(0,slots-1)/2)*6.2+2.85+0.28)),depth:7.2};
};
const clampSceneTransformToDesk = (transform:VernierSceneTransform,count:number):VernierSceneTransform|null => {
  if(!isSceneTransform(transform))return null;
  const desk=getSceneDeskSize(count),footprint=getSceneFootprint(transform.rotationDeg);
  const maxX=Math.max(0,desk.width/2-footprint.halfX-0.28),maxZ=Math.max(0,desk.depth/2-footprint.halfZ-0.28);
  return {x:Math.max(-maxX,Math.min(maxX,transform.x)),z:Math.max(-maxZ,Math.min(maxZ,transform.z)),rotationDeg:transform.rotationDeg};
};
const canPlaceSceneTransform = (transform:VernierSceneTransform,siblings:VernierSceneTransform[],count:number) => {
  if(!isSceneTransform(transform))return false;
  const bounded=clampSceneTransformToDesk(transform,count);
  if(!bounded||Math.abs(bounded.x-transform.x)>1e-6||Math.abs(bounded.z-transform.z)>1e-6)return false;
  const shape=getSceneFootprint(transform.rotationDeg);
  return siblings.every(other=>{
    if(!isSceneTransform(other))return false;
    const otherShape=getSceneFootprint(other.rotationDeg);
    const separatedX=Math.abs(transform.x-other.x)>=shape.halfX+otherShape.halfX+0.28;
    const separatedZ=Math.abs(transform.z-other.z)>=shape.halfZ+otherShape.halfZ+0.28;
    return separatedX||separatedZ;
  });
};

const VERNIER_SOURCE_ITEM_ID = "NCERT-PHY-KIT-003";
const isRegisteredVernier = (item:CatalogueItem) => item.id === VERNIER_SOURCE_ITEM_ID && item.type === "apparatus";
let benchInstanceCounter = 0;
function createBenchEntry(item: CatalogueItem, vernierIndex = 0, scenePoint?:{x:number;z:number}): BenchEntry {
  benchInstanceCounter += 1;
  const isVernier = isRegisteredVernier(item);
  return {
    instanceId: `${item.id}::${benchInstanceCounter}`,
    item,
    sceneTransform: isVernier
      ? (scenePoint ? {x:scenePoint.x,z:scenePoint.z,rotationDeg:0} : getDefaultSceneTransform(vernierIndex))
      : null,
    sampleDimensionMm: isVernier ? 12.4 : null
  };
}

function loadBenchDraft(subject: SubjectKey, sourceData: SubjectData): { entries: BenchEntry[]; status: BenchDraftStatus } {
  let raw: string | null;
  try {
    raw = window.localStorage.getItem(BENCH_DRAFT_STORAGE_PREFIX + subject);
  } catch {
    return {entries: [], status: "unavailable"};
  }
  if (!raw) return {entries: [], status: "empty"};
  let parsed: unknown;
  try {
    parsed = JSON.parse(raw);
  } catch {
    return {entries: [], status: "invalid"};
  }
  if (!isRecord(parsed) || (parsed.schemaVersion !== 1 && parsed.schemaVersion !== 2) ||
      parsed.subject !== subject || typeof parsed.savedAt !== "string" ||
      !Number.isFinite(Date.parse(parsed.savedAt)) || !Array.isArray(parsed.entries) ||
      parsed.entries.length > BENCH_DRAFT_MAX_ENTRIES) {
    return {entries: [], status: "invalid"};
  }
  const sourceItems = [
    ...(sourceData.inventory as unknown as CatalogueItem[]),
    ...(sourceData.reagents as unknown as CatalogueItem[])
  ];
  const sourceById = new Map(sourceItems.map(item => [item.id,item]));
  const seenInstances = new Set<string>();
  const restored:BenchEntry[]=[];
  let highestCounter=benchInstanceCounter;
  const modelledTotal=parsed.entries.filter(value=>isRecord(value)&&value.sourceItemId===VERNIER_SOURCE_ITEM_ID).length;
  let modelledOrdinal=0;
  for(const value of parsed.entries){
    if(!isRecord(value)||typeof value.instanceId!=="string"||typeof value.sourceItemId!=="string")
      return {entries:[],status:"invalid"};
    const item=sourceById.get(value.sourceItemId);
    const prefix=`${value.sourceItemId}::`;
    if(!item||!value.instanceId.startsWith(prefix)||seenInstances.has(value.instanceId))
      return {entries:[],status:"invalid"};
    const counterText=value.instanceId.slice(prefix.length);
    if(!/^[1-9]\d*$/.test(counterText)||!Number.isSafeInteger(Number(counterText)))
      return {entries:[],status:"invalid"};
    let sceneTransform:VernierSceneTransform|null=null;
    let sampleDimensionMm:number|null=null;
    if(isRegisteredVernier(item)&&subject==="physics"){
      sceneTransform=parsed.schemaVersion===1?getDefaultSceneTransform(modelledOrdinal):value.sceneTransform as VernierSceneTransform;
      sampleDimensionMm=parsed.schemaVersion===1?12.4:Number(value.sampleDimensionMm);
      if(!isSceneTransform(sceneTransform)||!Number.isFinite(sampleDimensionMm)||sampleDimensionMm<0.1||sampleDimensionMm>40)
        return {entries:[],status:"invalid"};
      const siblings=restored.filter(entry=>entry.sceneTransform!==null).map(entry=>entry.sceneTransform as VernierSceneTransform);
      if(!canPlaceSceneTransform(sceneTransform,siblings,Math.max(1,modelledTotal)))
        return {entries:[],status:"invalid"};
      modelledOrdinal+=1;
    }else if(parsed.schemaVersion===2&&(value.sceneTransform!==null||value.sampleDimensionMm!==null)){
      return {entries:[],status:"invalid"};
    }
    seenInstances.add(value.instanceId);
    highestCounter=Math.max(highestCounter,Number(counterText));
    restored.push({instanceId:value.instanceId,item,sceneTransform,sampleDimensionMm});
  }
  benchInstanceCounter=highestCounter;
  return {entries:restored,status:restored.length?"saved":"empty"};
}

function statusLabel(item: CatalogueItem): string {
  const combined = `${item.status} ${item.evidence ?? ""}`.toLowerCase();
  if (combined.includes("not_supplied_with_kit")) {
    return "School-managed reference / not supplied with kit";
  }
  if (item.type === "reagent" || combined.includes("no_live_use")) {
    return "Reference only / no live use";
  }
  if (
    combined.includes("candidate") ||
    combined.includes("unauthenticated") ||
    combined.includes("ocr_text") ||
    combined.includes("index_only") ||
    combined.includes("needs_review")
  ) {
    return "Candidate source";
  }
  return "Source indexed";
}

export default function App() {
  const [activeSubject, setActiveSubject] = useState<SubjectKey | null>(null);
  const [activeData, setActiveData] = useState<SubjectData | null>(null);
  const [loadedSubject, setLoadedSubject] = useState<SubjectKey | null>(null);
  const [subjectLoadStatus, setSubjectLoadStatus] = useState<"idle" | "loading" | "ready" | "error">("idle");
  const [subjectLoadRetry, setSubjectLoadRetry] = useState(0);
  const [activeWorkspace, setActiveWorkspace] = useState<WorkspaceKey>("learning");
  const [requestedWorkspace, setRequestedWorkspace] = useState<WorkspaceKey | null>(null);
  const [initialResearchDraft] = useState<ResearchDraftLoad>(loadResearchDraft);
  const [researchDraft, setResearchDraft] = useState<ResearchDraft>(initialResearchDraft.draft);
  const [researchDraftStatus, setResearchDraftStatus] = useState<ResearchDraftStatus>(initialResearchDraft.status);
  const [researchDraftImportError, setResearchDraftImportError] = useState("");
  const [researchDraftDirty, setResearchDraftDirty] = useState(false);
  const [researchDraftReady, setResearchDraftReady] = useState(false);
  const [classFilter, setClassFilter] = useState<ClassFilter>("ALL");
  const [search, setSearch] = useState("");
  const [itemTypeFilter, setItemTypeFilter] = useState("all");
  const [categoryFilter, setCategoryFilter] = useState("all");
  const [cabinetFilter, setCabinetFilter] = useState("all");
  const [taskSearch, setTaskSearch] = useState("");
  const [taskGroupFilter, setTaskGroupFilter] = useState("all");
  const [selectedItem, setSelectedItem] = useState<CatalogueItem | null>(null);
  const [selectedTaskId, setSelectedTaskId] = useState<string | null>(null);
  const [pendingInstrumentTransfer, setPendingInstrumentTransfer] = useState<InstrumentTransfer | null>(null);
  const [initialRecentPracticalHistory] = useState<RecentPracticalLoad>(loadRecentPracticalHistory);
  const [recentPracticals, setRecentPracticals] = useState<RecentPracticalEntry[]>(initialRecentPracticalHistory.entries);
  const [recentPracticalStatus, setRecentPracticalStatus] = useState<RecentPracticalLoad["status"]>(initialRecentPracticalHistory.status);
  const [benchItems, setBenchItems] = useState<BenchEntry[]>([]);
  const [benchDraftStatus, setBenchDraftStatus] = useState<BenchDraftStatus>("empty");
  const [benchDropActive, setBenchDropActive] = useState(false);
  const [benchDropMessage, setBenchDropMessage] = useState("");
  const [selectedBenchInstanceId, setSelectedBenchInstanceId] = useState<string | null>(null);
  const vernierSceneInstances:VernierSceneInstance[] = useMemo(() =>
    benchItems.filter(entry=>entry.sceneTransform!==null).map(entry=>({
      instanceId:entry.instanceId,
      sampleDimensionMm:entry.sampleDimensionMm??12.4,
      transform:entry.sceneTransform as VernierSceneTransform
    })),
    [benchItems]
  );
  const [mobileOpenSheet, setMobileOpenSheet] = useState<"inventory" | "analysis" | null>(null);
  const toggleMobileSheet = (sheet: "inventory" | "analysis") => {
    setMobileOpenSheet(current => current === sheet ? null : sheet);
  };

  const handleInstrumentTransfer = (transfer: InstrumentTransfer) => {
    if (activeSubject !== "physics" || !activeData?.tasks.some(task => task.id === transfer.taskId)) return;
    setSelectedTaskId(transfer.taskId);
    setPendingInstrumentTransfer(transfer);
  };
  const handleVirtualVernierTransfer = (transfer: InstrumentTransfer) => {
    handleInstrumentTransfer(transfer);
    setRequestedWorkspace(null);
    setActiveWorkspace("analysis");
  };

  useEffect(() => {
    if (!activeSubject) {
      setActiveData(null);
      setLoadedSubject(null);
      setSubjectLoadStatus("idle");
      return;
    }
    let current = true;
    setActiveData(null);
    setLoadedSubject(null);
    setSubjectLoadStatus("loading");
    setBenchItems([]);
    setSelectedBenchInstanceId(null);
    loadSubjectData(activeSubject).then(sourceData => {
      if (!current) return;
      const restoredBench = loadBenchDraft(activeSubject, sourceData);
      setActiveData(sourceData);
      setBenchItems(restoredBench.entries);
      setSelectedBenchInstanceId(restoredBench.entries.find(entry=>entry.sceneTransform!==null)?.instanceId??null);
      setBenchDraftStatus(restoredBench.status);
      setLoadedSubject(activeSubject);
      setSubjectLoadStatus("ready");
    }).catch(() => {
      if (current) setSubjectLoadStatus("error");
    });
    return () => { current = false; };
  }, [activeSubject, subjectLoadRetry]);

  useEffect(() => {
    if (!activeSubject || loadedSubject !== activeSubject) return;
    const storageKey = BENCH_DRAFT_STORAGE_PREFIX + activeSubject;
    if (benchItems.length === 0) {
      try {
        window.localStorage.removeItem(storageKey);
        if (benchDraftStatus !== "invalid") setBenchDraftStatus("empty");
      } catch {
        setBenchDraftStatus("unavailable");
      }
      return;
    }
    const envelope: BenchDraftEnvelope = {
      schemaVersion: 2,
      subject: activeSubject,
      savedAt: new Date().toISOString(),
      entries: benchItems.map(({instanceId,item,sceneTransform,sampleDimensionMm}) => ({
        instanceId, sourceItemId:item.id, sceneTransform, sampleDimensionMm
      }))
    };
    try {
      window.localStorage.setItem(storageKey, JSON.stringify(envelope));
      setBenchDraftStatus("saved");
    } catch {
      setBenchDraftStatus("unavailable");
    }
  }, [activeSubject, benchItems, benchDraftStatus]);

  useEffect(()=>{
    const models=benchItems.filter(entry=>entry.sceneTransform!==null);
    if(!models.some(entry=>entry.instanceId===selectedBenchInstanceId))
      setSelectedBenchInstanceId(models[0]?.instanceId??null);
  },[benchItems,selectedBenchInstanceId]);

  useEffect(() => {
    if (!researchDraftDirty) return;
    if (!isValidPlannedRepeats(researchDraft.plannedRepeats)) {
      setResearchDraftStatus("protocol-invalid");
      return;
    }
    if (!parseResearchDataset(researchDraft.dataset)) {
      setResearchDraftStatus("dataset-invalid");
      return;
    }
    if (!parseResearchDataset(researchDraft.validationDataset)) {
      setResearchDraftStatus("validation-invalid");
      return;
    }
    const hasContent = hasResearchDraftContent(researchDraft);
    try {
      if (!hasContent) {
        window.localStorage.removeItem(RESEARCH_DRAFT_STORAGE_KEY);
        setResearchDraftStatus("empty");
        return;
      }
      window.localStorage.setItem(RESEARCH_DRAFT_STORAGE_KEY, JSON.stringify({
        schemaVersion: RESEARCH_DRAFT_SCHEMA_VERSION,
        savedAt: new Date().toISOString(),
        draft: researchDraft
      }));
      setResearchDraftStatus("saved");
    } catch {
      setResearchDraftStatus("unavailable");
    }
  }, [researchDraft, researchDraftDirty]);


  const items = useMemo(() => measureDerived("Inventory.FilteredRows", () => {
    if (!activeData) return [];
    const query = search.trim().toLowerCase();
    const catalogueRows = [
      ...(activeData.inventory as unknown as CatalogueItem[]),
      ...(activeData.reagents as unknown as CatalogueItem[])
    ];
    return catalogueRows.filter((item) => {
      const matchesType = itemTypeFilter === "all" || item.type === itemTypeFilter;
      const matchesCategory = categoryFilter === "all" || item.category === categoryFilter;
      const matchesCabinet = cabinetFilter === "all" || cabinetBySubjectCategory[activeSubject ?? ""]?.[item.category ?? ""] === cabinetFilter;
      const matchesQuery =
        !query ||
        [
          item.name,
          item.category ?? "",
          item.detail ?? "",
          item.source ?? ""
        ].join(" ").toLowerCase().includes(query);
      return matchesType && matchesCategory && matchesCabinet && matchesQuery;
    });
  }), [activeData, activeSubject, search, itemTypeFilter, categoryFilter, cabinetFilter]);

  const availableCategories = useMemo(() => measureDerived("Inventory.AvailableCategories", () => {
    if (!activeData) return [];
    return [...new Set(
      [...activeData.inventory, ...activeData.reagents]
        .map(item => item.category)
        .filter((category): category is string => Boolean(category))
    )].sort();
  }), [activeData]);

  const subjectItems = measureDerived("Inventory.SubjectRows", () => activeData
    ? [
        ...(activeData.inventory as unknown as CatalogueItem[]),
        ...(activeData.reagents as unknown as CatalogueItem[])
      ]
    : []);
  const vernierCaliperItem = activeSubject === "physics"
    ? subjectItems.find(item => item.id === "NCERT-PHY-KIT-003") ?? null
    : null;

  const stockroomShelves = useMemo(() => measureDerived("Stockroom.CabinetCounts", () => {
    if (!activeData || !activeSubject) return [];
    const counts = measureDerived("Stockroom.CabinetCounts.Stage.Aggregation", () => {
      const result = new Map<string, { count: number; reviewCategories: string[] }>();
      [...activeData.inventory, ...activeData.reagents].forEach((item) => {
        const category = item.category ?? "";
        const cabinet = cabinetBySubjectCategory[activeSubject]?.[category] ?? "Other / Needs review";
        const existing = result.get(cabinet) ?? { count: 0, reviewCategories: [] };
        existing.count += 1;
        if (stockroomReviewBySubject[activeSubject]?.categories[category]?.status === "CONFLICTING_PROPOSALS_REVIEW_REQUIRED" && !existing.reviewCategories.includes(category)) {
          existing.reviewCategories.push(category);
        }
        result.set(cabinet, existing);
      });
      return result;
    });
    return measureDerived("Stockroom.CabinetCounts.Stage.Project", () =>
      cabinetDisplayOrderBySubject[activeSubject]
        .filter(cabinet => counts.has(cabinet))
        .map(cabinet => ({cabinet, ...counts.get(cabinet)!}))
    );
  }), [activeData, activeSubject]);

  const stockroomReviewEntries = measureDerived("Stockroom.ReviewEntries", () => activeSubject
    ? Object.entries(stockroomReviewBySubject[activeSubject].categories)
    : []);

  const selectedTask = activeData?.tasks.find((task) => task.id === selectedTaskId) ?? null;
  const selectedTaskItems = measureDerived("Learning.SelectedTaskItemLinks", () => selectedTask
    ? selectedTask.sourceItemIds
        .map((id) => subjectItems.find((item) => item.id === id))
        .filter((item): item is CatalogueItem => item !== undefined)
    : []);

  const biologyAuditItems = measureDerived("Biology.VisualAuditItems", () => activeSubject === "biology" && activeData
    ? (activeData.inventory as unknown as CatalogueItem[]).filter((item) =>
        item.id.startsWith("NCERT-BIO-WM-SPEC-")
      )
    : []);
  const biologyAuditCheckedCount = measureDerived("Biology.VisualAuditCounts", () => biologyAuditItems.filter(
    (item) => item.visualAudit?.status === "VISUALLY_CHECKED_CURRENT_UPLOAD"
  ).length);
  const biologyAuditPendingCount = biologyAuditItems.length - biologyAuditCheckedCount;

  const taskGroups = useMemo(() => measureDerived("Learning.TaskGroups", () => {
    if (!activeData) return [];
    return [...new Set(activeData.tasks.map((task) => task.group).filter((group): group is string => Boolean(group)))].sort();
  }), [activeData]);

  const tasks = useMemo(() => measureDerived("Learning.FilteredTasks", () => {
    if (!activeData) return [];
    const query = taskSearch.trim().toLowerCase();
    return activeData.tasks.filter((task) => {
      const matchesClass = classFilter === "ALL" || task.class === classFilter;
      const matchesGroup = taskGroupFilter === "all" || task.group === taskGroupFilter;
      const matchesText =
        !query ||
        [task.id, task.title, task.group ?? ""].join(" ").toLowerCase().includes(query);
      return matchesClass && matchesGroup && matchesText;
    });
  }), [activeData, classFilter, taskGroupFilter, taskSearch]);

  const recentPracticalCards = measureDerived("Dashboard.RecentPracticalCards", () => recentPracticals.flatMap((entry) => {
    const task = findTaskSummary(entry.subject, entry.taskId);
    return task && task.class === entry.class ? [{...entry, task}] : [];
  }));

  const goHome = () => {
    setMobileOpenSheet(null);
    setActiveSubject(null);
    setActiveWorkspace("learning");
    setRequestedWorkspace(null);
    setSearch("");
    setItemTypeFilter("all");
    setCategoryFilter("all");
    setCabinetFilter("all");
    setTaskSearch("");
    setTaskGroupFilter("all");
    setSelectedItem(null);
    setSelectedTaskId(null);
  };

  const selectWorkspace = (workspace: WorkspaceKey) => {
    setMobileOpenSheet(null);
    setActiveWorkspace(workspace);
    if (!activeSubject) setRequestedWorkspace(workspace);
  };

  const openSubject = (subject: SubjectKey) => {
    setMobileOpenSheet(null);
    setActiveSubject(subject);
    setActiveWorkspace(requestedWorkspace ?? "learning");
    setRequestedWorkspace(null);
    setSearch("");
    setItemTypeFilter("all");
    setCategoryFilter("all");
    setCabinetFilter("all");
    setTaskSearch("");
    setTaskGroupFilter("all");
    setSelectedItem(null);
    setSelectedTaskId(null);

  };

  const recordRecentPractical = (subject: SubjectKey, taskId: string) => {
    const task = findTaskSummary(subject, taskId);
    if (!task) return;
    const updated: RecentPracticalEntry[] = [
      {subject, taskId, class: task.class as CurriculumClass, lastOpenedAt: new Date().toISOString()},
      ...recentPracticals.filter((entry) => !(entry.subject === subject && entry.taskId === taskId))
    ].slice(0, RECENT_PRACTICALS_MAX);
    setRecentPracticals(updated);
    try {
      window.localStorage.setItem(RECENT_PRACTICALS_STORAGE_KEY, JSON.stringify({
        schemaVersion: RECENT_PRACTICALS_SCHEMA_VERSION,
        entries: updated
      }));
      setRecentPracticalStatus("saved");
    } catch {
      setRecentPracticalStatus("unavailable");
    }
  };

  const continueRecentPractical = (entry: RecentPracticalEntry) => {
    const task = findTaskSummary(entry.subject, entry.taskId);
    if (!task || task.class !== entry.class) {
      setRecentPracticals((current) => current.filter((candidate) =>
        !(candidate.subject === entry.subject && candidate.taskId === entry.taskId)
      ));
      setRecentPracticalStatus("invalid");
      return;
    }
    openSubject(entry.subject);
    // Continue always returns to the Learning Lab practical catalogue, even
    // when the dashboard previously had another workspace queued for launch.
    setActiveWorkspace("learning");
    setRequestedWorkspace(null);
    setClassFilter(task.class as CurriculumClass);
    setSelectedTaskId(task.id);
    recordRecentPractical(entry.subject, task.id);
  };

  const clearRecentPracticals = () => {
    setRecentPracticals([]);
    try {
      window.localStorage.removeItem(RECENT_PRACTICALS_STORAGE_KEY);
      setRecentPracticalStatus("empty");
    } catch {
      setRecentPracticalStatus("unavailable");
    }
  };

  const updateResearchDraft = (field: keyof Omit<ResearchDraft, "dataset">, value: string) => {
    const repeatabilitySensitive = ["methodProvenance", "materialsEquipmentReferences", "samplePlan", "plannedRepeats", "measurementPlan", "environmentConditions"];
    setResearchDraft((current) => ({
      ...current, [field]: value,
      dataset: repeatabilitySensitive.includes(field) && current[field] !== value
        ? {...current.dataset, repeatabilityConditionsConfirmed: false}
        : current.dataset
    }));
    setResearchDraftDirty(true);
    setResearchDraftReady(false);
  };
  const updateResearchDatasetText = (field: ResearchDatasetTextField, value: string) => {
    setResearchDraft(current => ({
      ...current,
      dataset: {
        ...current.dataset, [field]: value,
        repeatabilityConditionsConfirmed: false,
        provenanceStatus: field === "sourceMethodReference"
          ? (value.trim() ? "REFERENCE_RECORDED_NOT_VERIFIED" : "NOT_PROVIDED")
          : current.dataset.provenanceStatus
      }
    }));
    setResearchDraftDirty(true);
    setResearchDraftReady(false);
  };
  const updateResearchDatasetOrigin = (origin: ResearchDatasetOrigin) => {
    setResearchDraft(current => ({...current, dataset: {...current.dataset, origin, repeatabilityConditionsConfirmed: false}}));
    setResearchDraftDirty(true);
    setResearchDraftReady(false);
  };
  const updateResearchValidationDatasetText = (field: ResearchDatasetTextField, value: string) => {
    setResearchDraft(current => ({
      ...current,
      validationDataset: {
        ...current.validationDataset,
        [field]: value,
        repeatabilityConditionsConfirmed: false,
        provenanceStatus: field === "sourceMethodReference"
          ? (value.trim() ? "REFERENCE_RECORDED_NOT_VERIFIED" : "NOT_PROVIDED")
          : current.validationDataset.provenanceStatus
      }
    }));
    setResearchDraftDirty(true);
    setResearchDraftReady(false);
  };
  const updateResearchValidationDatasetOrigin = (origin: ResearchDatasetOrigin) => {
    setResearchDraft(current => ({
      ...current, validationDataset: {...current.validationDataset, origin, repeatabilityConditionsConfirmed:false}
    }));
    setResearchDraftDirty(true);
    setResearchDraftReady(false);
  };
  const updateResearchValidationDataPair = (index: number, field: "x" | "y", value: string) => {
    setResearchDraft(current => ({
      ...current,
      validationDataset: {
        ...current.validationDataset,
        repeatabilityConditionsConfirmed: false,
        pairs: current.validationDataset.pairs.map((pair, rowIndex) =>
          rowIndex === index ? {...pair, [field]:value} : pair
        )
      }
    }));
    setResearchDraftDirty(true);
    setResearchDraftReady(false);
  };
  const addResearchValidationDataPair = () => {
    if (researchDraft.validationDataset.pairs.length >= RESEARCH_DATASET_MAX_PAIRS) {
      setResearchDraftStatus("validation-invalid");
      return;
    }
    setResearchDraft(current => ({
      ...current,
      validationDataset: {...current.validationDataset, repeatabilityConditionsConfirmed:false,
        pairs:[...current.validationDataset.pairs, {x:"",y:""}]}
    }));
    setResearchDraftDirty(true);
    setResearchDraftReady(false);
  };
  const removeResearchValidationDataPair = (index: number) => {
    setResearchDraft(current => ({
      ...current,
      validationDataset: {...current.validationDataset, repeatabilityConditionsConfirmed:false,
        pairs:current.validationDataset.pairs.filter((_,rowIndex)=>rowIndex!==index)}
    }));
    setResearchDraftDirty(true);
    setResearchDraftReady(false);
  };
  const copyResearchVariableIdentityToValidation = () => {
    setResearchDraft(current => ({
      ...current,
      validationDataset: {
        ...current.validationDataset,
        xVariableName:current.dataset.xVariableName,
        xVariableDefinition:current.dataset.xVariableDefinition,
        xUnit:current.dataset.xUnit,
        yVariableName:current.dataset.yVariableName,
        yVariableDefinition:current.dataset.yVariableDefinition,
        yUnit:current.dataset.yUnit
      }
    }));
    setResearchDraftDirty(true);
    setResearchDraftReady(false);
  };
  const updateValidationDatasetId = (value: string) => {
    setResearchDraft(current => ({...current, validationDatasetId:value}));
    setResearchDraftDirty(true);
    setResearchDraftReady(false);
  };
  const updateValidationIndependenceConfirmation = (confirmed: boolean) => {
    setResearchDraft(current => ({...current, validationDatasetIndependenceConfirmed:confirmed}));
    setResearchDraftDirty(true);
    setResearchDraftReady(false);
  };
  const freezeResearchCandidate = (candidate: CandidateEmpiricalModel) => {
    const discoveryDataset = parseResearchDataset({
      ...researchDraft.dataset,
      pairs:researchDraft.dataset.pairs.map(pair=>({...pair}))
    });
    if (!discoveryDataset) {
      setResearchDraftStatus("dataset-invalid");
      return;
    }
    const frozenCandidate: FrozenResearchCandidate = {
      frozenAt:new Date().toISOString(),
      discoveryDataset,
      candidate:{...candidate, coefficients:[...candidate.coefficients]}
    };
    setResearchDraft(current => ({...current, frozenCandidate}));
    setResearchDraftDirty(true);
    setResearchDraftReady(false);
  };
  const updateResearchDatasetRepeatabilityConfirmation = (confirmed: boolean) => {
    setResearchDraft(current => ({...current, dataset: {...current.dataset, repeatabilityConditionsConfirmed: confirmed}}));
    setResearchDraftDirty(true);
    setResearchDraftReady(false);
  };
  const updateResearchDataPair = (index: number, field: "x" | "y", value: string) => {
    setResearchDraft(current => ({
      ...current,
      dataset: {...current.dataset, repeatabilityConditionsConfirmed: false, pairs: current.dataset.pairs.map((pair, i) =>
        i === index ? {...pair, [field]: value} : pair
      )}
    }));
    setResearchDraftDirty(true);
    setResearchDraftReady(false);
  };
  const addResearchDataPair = () => {
    if (researchDraft.dataset.pairs.length >= RESEARCH_DATASET_MAX_PAIRS) {
      setResearchDraftStatus("dataset-invalid");
      return;
    }
    setResearchDraft(current => ({
      ...current, dataset: {...current.dataset, repeatabilityConditionsConfirmed: false, pairs: [...current.dataset.pairs, {x: "", y: ""}]}
    }));
    setResearchDraftDirty(true);
    setResearchDraftReady(false);
  };
  const removeResearchDataPair = (index: number) => {
    setResearchDraft(current => ({
      ...current, dataset: {...current.dataset, repeatabilityConditionsConfirmed: false, pairs: current.dataset.pairs.filter((_, i) => i !== index)}
    }));
    setResearchDraftDirty(true);
    setResearchDraftReady(false);
  };
  const clearResearchDraft = () => {
    setResearchDraft(createEmptyResearchDraft());
    setResearchDraftDirty(true);
    setResearchDraftReady(false);
  };

  const exportResearchDraft = () => {
    if (!isValidPlannedRepeats(researchDraft.plannedRepeats)) {
      setResearchDraftStatus("protocol-invalid");
      return;
    }
    if (!parseResearchDataset(researchDraft.dataset)) {
      setResearchDraftStatus("dataset-invalid");
      return;
    }
    if (!parseResearchDataset(researchDraft.validationDataset)) {
      setResearchDraftStatus("validation-invalid");
      return;
    }
    if (!hasResearchDraftContent(researchDraft)) return;
    const envelope: ResearchDraftEnvelope = {
      schemaVersion: RESEARCH_DRAFT_SCHEMA_VERSION,
      savedAt: new Date().toISOString(),
      draft: researchDraft
    };
    const blob = new Blob([JSON.stringify(envelope, null, 2)], {type: "application/json"});
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `labverse-research-draft-${new Date().toISOString().slice(0, 10)}.json`;
    document.body.appendChild(link);
    link.click();
    link.remove();
    window.setTimeout(() => URL.revokeObjectURL(url), 0);
    setResearchDraftStatus("exported");
  };

  const importResearchDraft = async (event: ReactChangeEvent<HTMLInputElement>) => {
    const input = event.currentTarget;
    const file = input.files?.[0];
    input.value = "";
    if (!file) return;
    setResearchDraftImportError("");

    if (file.size > RESEARCH_DRAFT_MAX_IMPORT_BYTES) {
      setResearchDraftImportError("The selected file exceeds the 1 MiB import limit.");
      setResearchDraftStatus("import-error");
      return;
    }

    try {
      const parsed: unknown = JSON.parse(await file.text());
      let rejectionReason = "The file could not be validated.";
      const importedDraft = parseResearchDraftEnvelope(parsed, reason => {
        rejectionReason = reason;
      });
      if (!importedDraft) {
        setResearchDraftImportError(rejectionReason);
        setResearchDraftStatus("import-error");
        return;
      }
      setResearchDraft(importedDraft);
      setResearchDraftDirty(true);
      setResearchDraftReady(false);
      setResearchDraftImportError("");
      if (isRecord(parsed) && parsed.schemaVersion !== RESEARCH_DRAFT_SCHEMA_VERSION) setResearchDraftStatus("migrated");
    } catch {
      setResearchDraftImportError("The selected file is not valid JSON or could not be read.");
      setResearchDraftStatus("import-error");
    }
  };

  const addBenchItem = (item: CatalogueItem) => {
    if(!benchItems.some(entry=>entry.item.id===item.id)){
      const modelledCount=benchItems.filter(entry=>entry.sceneTransform!==null).length;
      const entry=createBenchEntry(item,modelledCount);
      setBenchItems(current=>[...current,entry]);
      if(entry.sceneTransform)setSelectedBenchInstanceId(entry.instanceId);
    }
    setMobileOpenSheet(null);
  };
  const addVernierCaliperToWorkbench = () => {
    if (!vernierCaliperItem) return;
    addBenchItem(vernierCaliperItem);
    setSelectedTaskId("RBSE-XI-PHY-EXP-01");
  };
  const addAnotherBenchInstance = (item: CatalogueItem) => {
    const modelledCount=benchItems.filter(entry=>entry.sceneTransform!==null).length;
    const entry=createBenchEntry(item,modelledCount);
    setBenchItems(current=>[...current,entry]);
    if(entry.sceneTransform)setSelectedBenchInstanceId(entry.instanceId);
  };
  const addSelectedTaskItems = () => {
    let modelledCount=benchItems.filter(entry=>entry.sceneTransform!==null).length;
    const candidateEntries=selectedTaskItems.map(item=>createBenchEntry(item,modelledCount++));
    setBenchItems(current => {
      const existing = new Set(current.map(entry => entry.item.id));
      const additions = candidateEntries.filter(entry => {
        if (existing.has(entry.item.id)) return false;
        existing.add(entry.item.id);
        return true;
      });
      return [...current, ...additions];
    });
    const firstModel=candidateEntries.find(entry=>entry.sceneTransform!==null);
    if(firstModel)setSelectedBenchInstanceId(firstModel.instanceId);
  };
  const openSelectedTaskWorkbench = () => {
    if (selectedTaskItems.length === 0) return;
    addSelectedTaskItems();
    setRequestedWorkspace(null);
    setActiveWorkspace("virtual");
  };
  const updateSceneTransform = (instanceId:string, transform:VernierSceneTransform) => {
    setBenchItems(current=>current.map(entry=>entry.instanceId===instanceId?{...entry,sceneTransform:transform}:entry));
  };
  const updateSceneSampleDimension = (instanceId:string, sampleDimensionMm:number) => {
    if(!Number.isFinite(sampleDimensionMm)||sampleDimensionMm<0.1||sampleDimensionMm>40)return;
    setBenchItems(current=>current.map(entry=>entry.instanceId===instanceId?{...entry,sampleDimensionMm}:entry));
  };
  const handleSceneDrop = (sourceItemId:string, point:{x:number;z:number}) => {
    const item=subjectItems.find(candidate=>candidate.id===sourceItemId);
    if(!item)return;
    setBenchDropMessage("");
    if(activeSubject==="physics"&&isRegisteredVernier(item)){
      const siblings=benchItems.filter(entry=>entry.sceneTransform!==null).map(entry=>entry.sceneTransform as VernierSceneTransform);
      const next=clampSceneTransformToDesk({x:point.x,z:point.z,rotationDeg:0},siblings.length+1);
      if(!next||!canPlaceSceneTransform(next,siblings,siblings.length+1)){
        setBenchDropMessage("यह स्थान भरा हुआ है। उपकरण को desk के खाली भाग पर रखें।");
        return;
      }
      const entry=createBenchEntry(item,siblings.length,point);
      setBenchItems(current=>[...current,entry]);
      setSelectedBenchInstanceId(entry.instanceId);
      setMobileOpenSheet(null);
      setBenchDropMessage("Vernier Caliper shared 3D desk पर रखा गया।");
      return;
    }
    addBenchItem(item);
    setBenchDropMessage("इस item का 3D model उपलब्ध नहीं है; इसे candidate placeholder में जोड़ा गया।");
  };
  const handleInventoryDragStart = (event: ReactDragEvent<HTMLButtonElement>, itemId: string) => {
    event.dataTransfer.setData("text/plain", itemId);
    event.dataTransfer.effectAllowed = "copy";
  };
  const handleBenchDragOver = (event: ReactDragEvent<HTMLElement>) => {
    event.preventDefault();
    event.dataTransfer.dropEffect = "copy";
    setBenchDropActive(true);
  };
  const handleBenchDragLeave = (event: ReactDragEvent<HTMLElement>) => {
    const nextTarget = event.relatedTarget;
    if (!(nextTarget instanceof Node) || !event.currentTarget.contains(nextTarget)) setBenchDropActive(false);
  };
  const handleBenchDrop = (event: ReactDragEvent<HTMLElement>) => {
    event.preventDefault();
    setBenchDropActive(false);
    const itemId = event.dataTransfer.getData("text/plain");
    const item = subjectItems.find((candidate) => candidate.id === itemId);
    if (item) addBenchItem(item);
  };

  const protocolChecklistItems = [
    {label: "Protocol objective", value: researchDraft.protocolObjective},
    {label: "Method/source provenance", value: researchDraft.methodProvenance},
    {label: "Candidate materials/equipment references", value: researchDraft.materialsEquipmentReferences},
    {label: "Sample/specimen plan", value: researchDraft.samplePlan},
    {label: "Measurement plan", value: researchDraft.measurementPlan},
    {label: "Environmental conditions", value: researchDraft.environmentConditions},
    {label: "Planned analysis", value: researchDraft.analysisPlan},
    {label: "Stopping rule / exclusion criteria", value: researchDraft.stoppingRule}
  ];
  const safetyReviewLabels: Record<SafetyReviewStatus, string> = {
    NOT_REVIEWED: "Not reviewed — review required",
    REVIEW_REQUESTED: "Review requested — pending",
    REFERENCE_RECORDED_NOT_VERIFIED: "Reference entered — not verified"
  };
  const repeatPlanningSummary = !researchDraft.plannedRepeats.trim()
    ? "Not specified (optional)"
    : isValidPlannedRepeats(researchDraft.plannedRepeats)
      ? `${researchDraft.plannedRepeats} entered — not a statistical recommendation`
      : "Invalid — enter a whole number from 1 to 100";

  return (
    <>
      <a className="skip-link" href="#main-content">Skip to main content</a>
      <DevelopmentProfiler id="App.Shell">
      <div className="app-shell">
      <DevelopmentProfiler id="App.Sidebar">
      <aside className="sidebar">
        <button className="brand" onClick={goHome} aria-label="LabVerse dashboard">
          <span className="brand-mark">LV</span>
          <span>
            <strong>LabVerse</strong>
            <small>SCIENCE WORKSPACE</small>
          </span>
        </button>

        <div className="nav-label">WORKSPACE</div>
        <button className={!activeSubject && !requestedWorkspace ? "nav-link active" : "nav-link"} onClick={goHome}>
          <span>⌂</span> Dashboard
        </button>
        <button className={activeWorkspace === "learning" && (activeSubject || requestedWorkspace) ? "nav-link active" : "nav-link"} onClick={() => selectWorkspace("learning")}>
          <span>▤</span> Learning Lab
        </button>
        <button className={activeWorkspace === "virtual" && (activeSubject || requestedWorkspace) ? "nav-link active" : "nav-link"} onClick={() => selectWorkspace("virtual")}>
          <span>◇</span> Virtual Experiment Lab
        </button>
        <button className={activeWorkspace === "analysis" && (activeSubject || requestedWorkspace) ? "nav-link active" : "nav-link"} onClick={() => selectWorkspace("analysis")}>
          <span>⌁</span> Scientific Analysis
        </button>
        <button className={activeWorkspace === "research" && (activeSubject || requestedWorkspace) ? "nav-link active" : "nav-link"} onClick={() => selectWorkspace("research")}>
          <span>⌘</span> Research Studio
        </button>

        <div className="nav-label subject-label">THREE SCIENCE DIRECTIONS</div>
        {(Object.keys(subjectMeta) as SubjectKey[]).map((key) => (
          <button
            key={key}
            className={activeSubject === key ? `subject-nav ${key} selected` : `subject-nav ${key}`}
            onClick={() => openSubject(key)}
          >
            <i /> {subjectMeta[key].title}
          </button>
        ))}

        <div className="sidebar-bottom">
          <div className="local-card">
            <span>◉</span>
            <div>
              <strong>Local-first workspace</strong>
              <small>No account required for this prototype</small>
            </div>
          </div>
          <p>LABVERSE · APP FOUNDATION 0.1</p>
        </div>
      </aside>
      </DevelopmentProfiler>

      <DevelopmentProfiler id="App.Main">
      <main id="main-content" className="main" tabIndex={-1}>
        <DevelopmentProfiler id="App.Topbar">
        <header className="topbar">
          <div className="crumb">
            <span>LabVerse</span><b>/</b><strong>{activeData?.name ?? "Dashboard"}</strong>
          </div>
          <label className="class-select">
            <span>CLASS</span>
            <select value={classFilter} onChange={(event) => setClassFilter(event.target.value as ClassFilter)}>
              <option value="ALL">Class 11 + 12</option>
              <option value="XI">Class 11</option>
              <option value="XII">Class 12</option>
            </select>
          </label>
        </header>
        </DevelopmentProfiler>

        {!activeSubject ? (
          <section className="overview">
            <div className="eyebrow">SCIENTIFIC DISCOVERY PLATFORM</div>
            <div className="hero-row">
              <div>
                <h1>Explore. Experiment.<br /><span>Understand.</span></h1>
                <p>One workspace for practical learning, virtual experiments and evidence-led scientific analysis.</p>
              </div>
              <div className="hero-mark">LV</div>
            </div>

            <div className="stats">
              <div><span>RBSE task index</span><strong>{inventorySummary.stats.rbseTaskIds}</strong><small>XI + XII · 3 subjects</small></div>
              <div><span>Science directions</span><strong>03</strong><small>Physics · Chemistry · Biology</small></div>
              <div><span>Evidence status</span><strong>Visible</strong><small>Candidate and reviewed records remain distinct</small></div>
            </div>

            <section className="recent-practicals" aria-labelledby="recent-practicals-title">
              <div className="section-heading recent-practicals-heading">
                <div>
                  <div className="eyebrow">LEARNING CONTINUITY</div>
                  <h2 id="recent-practicals-title">Continue where you left off</h2>
                </div>
                <span>Saved on this device only · {recentPracticalCards.length} recent</span>
                {recentPracticalCards.length > 0 && (
                  <button type="button" className="clear-recent-practicals" onClick={clearRecentPracticals}>
                    Clear history
                  </button>
                )}
              </div>
              {recentPracticalStatus === "invalid" && (
                <p className="recent-history-status" role="status">Saved practical history was ignored because it did not match the current catalogue. Open a practical to create a fresh entry.</p>
              )}
              {recentPracticalStatus === "unavailable" && (
                <p className="recent-history-status" role="status">This device does not currently allow local history storage.</p>
              )}
              {recentPracticalCards.length === 0 ? (
                <p className="recent-practical-empty">No recent practical yet. Open a subject and inspect a practical to see it here. Your history stays on this device.</p>
              ) : (
                <div className="recent-practical-list">
                  {recentPracticalCards.map((entry) => (
                    <article className="recent-practical-card" key={entry.subject + ":" + entry.taskId}>
                      <div className="recent-practical-copy">
                        <small>{subjectMeta[entry.subject].title} · CLASS {entry.class} · {entry.task.id}</small>
                        <h3>{entry.task.title}</h3>
                        <p>Last opened {new Date(entry.lastOpenedAt).toLocaleString()} · Source pages {entry.task.sourcePages}</p>
                        <span className="recent-guided-status">Guided mode not ready</span>
                      </div>
                      <button type="button" className="continue-practical-button" onClick={() => continueRecentPractical(entry)}>
                        Continue →
                      </button>
                    </article>
                  ))}
                </div>
              )}
            </section>

            <div className="section-heading">
              <div><div className="eyebrow">CHOOSE A DIRECTION</div><h2>Three science workspaces</h2></div>
              <span>Source-backed catalogues · Evidence-aware UI</span>
            </div>

            <div className="subject-grid">
              {(Object.keys(subjectMeta) as SubjectKey[]).map((key) => {
                const meta = subjectMeta[key];
                const subject = inventorySummary.subjects[key];
                const count = subject.inventoryCount;
                return (
                  <button key={key} className={`subject-card ${meta.colour}`} onClick={() => openSubject(key)}>
                    <div className="subject-icon">{meta.icon}</div>
                    <small>{meta.short}</small>
                    <h3>{meta.title}</h3>
                    <p>{meta.focus}</p>
                    <div className="card-foot">
                      <span>{count} catalogue records</span>
                      <b>{subject.taskCount} RBSE tasks</b>
                    </div>
                    <div className="open-label">Open {meta.title} Lab <span>→</span></div>
                  </button>
                );
              })}
            </div>
            {requestedWorkspace && (
              <section className="workspace-launch">
                <div className="eyebrow">{workspaceNames[requestedWorkspace].toUpperCase()}</div>
                <h2>Choose a subject direction</h2>
                <p>Open Physics, Chemistry or Biology inside {workspaceNames[requestedWorkspace]}.</p>
                <div className="workspace-launch-actions">
                  {(Object.keys(subjectMeta) as SubjectKey[]).map((key) => (
                    <button type="button" key={key} onClick={() => openSubject(key)}>
                      {subjectMeta[key].title} →
                    </button>
                  ))}
                </div>
              </section>
            )}
          </section>
        ) : activeData && loadedSubject === activeSubject ? (
          <DevelopmentProfiler id="Subject.View">
          <section className={activeWorkspace === "virtual" ? "subject-view virtual-workspace" : "subject-view"}>
            <button className="back-button" onClick={goHome}>← Dashboard</button>
            <div className="eyebrow">{subjectMeta[activeSubject].short}</div>
            <h1>{activeData.name} Lab</h1>
            <p className="description">{activeData.sourceNote}</p>

            <div className="workspace-tabs" role="group" aria-label="LabVerse workspaces">
              {(Object.keys(workspaceNames) as WorkspaceKey[]).map((workspace) => (
                <button
                  type="button"
                  key={workspace}
                  aria-pressed={activeWorkspace === workspace}
                  className={activeWorkspace === workspace ? "active" : ""}
                  onClick={() => { setActiveWorkspace(workspace); setMobileOpenSheet(null); }}
                >
                  {workspaceNames[workspace]}
                </button>
              ))}
            </div>

            {activeWorkspace !== "research" && <div className="content-grid">
              <DevelopmentProfiler id="Catalogue.InventoryPanel">
              <section className="panel inventory-sheet" data-mobile-collapsed={mobileOpenSheet !== "inventory"}>
                <div className="panel-head mobile-sheet-head">
                  <div><div className="eyebrow">SOURCE CATALOGUE</div><h2>Instrument & material inventory</h2></div>
                  <button
                    type="button"
                    className="mobile-sheet-toggle"
                    aria-expanded={mobileOpenSheet === "inventory"}
                    aria-controls="inventory-sheet-content"
                    onClick={() => toggleMobileSheet("inventory")}
                  >
                    {mobileOpenSheet === "inventory" ? "Close tray" : "Open inventory tray"}
                  </button>
                  <strong>{items.length} / {activeData.inventory.length + activeData.reagents.length}</strong>
                </div>
                <div id="inventory-sheet-content" className="mobile-sheet-content">
                {activeSubject === "biology" && (
                  <div className="visual-audit-coverage" role="note">
                    <strong>With-microscope detail pages: {biologyAuditCheckedCount} / {biologyAuditItems.length} visually checked</strong>
                    <span>{biologyAuditPendingCount} items remain OCR/index-only. Uploaded-byte identity to NCERT is not verified.</span>
                  </div>
                )}
                <div className="stockroom-heading">
                  <div><span>SUBJECT STOCKROOM</span><strong>Browse the cabinets</strong></div>
                  <small>{stockroomShelves.length} cabinets · {activeData.inventory.length + activeData.reagents.length} records</small>
                </div>
                <div className="cabinet-review-note" role="note"><strong>Provisional classification</strong><span>Category/cabinet labels are navigation metadata pending subject-expert review. Original source categories, record IDs and evidence states remain unchanged.</span></div>
                {stockroomReviewEntries.length > 0 && (
                  <div id="category-review-summary" className="category-review-summary" role="status" aria-live="polite">
                    <div className="category-review-summary-title">Review required</div>
                    <ul>
                      {stockroomReviewEntries.map(([category, review]) => (
                        <li key={category}>
                          <strong>{category.replaceAll("_", " ").toLowerCase().replace(/\b\w/g, character => character.toUpperCase())}</strong>
                          <span>Current shelf: {review.taxonomy_cabinet} · desk-review alternative: {review.desk_review_candidate}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
                <div className="stockroom-shelves" role="group" aria-label={`${activeData.name} stockroom cabinets`}>
                  <button
                    type="button"
                    className={cabinetFilter === "all" ? "stockroom-shelf active" : "stockroom-shelf"}
                    aria-pressed={cabinetFilter === "all"}
                    onClick={() => { setCabinetFilter("all"); setCategoryFilter("all"); setItemTypeFilter("all"); setSearch(""); }}
                  >
                    <span className="shelf-icon">▦</span>
                    <span><strong>All stock</strong><small>Every catalogue item</small></span>
                    <b>{activeData.inventory.length + activeData.reagents.length}</b>
                  </button>
                  {stockroomShelves.map(({cabinet, count, reviewCategories}) => (
                    <button
                      type="button"
                      key={cabinet}
                      className={cabinetFilter === cabinet ? "stockroom-shelf active" : "stockroom-shelf"}
                      aria-pressed={cabinetFilter === cabinet}
                      aria-label={reviewCategories.length ? `${cabinet}, review required for ${reviewCategories.join(", ")}` : cabinet}
                      onClick={() => { setCabinetFilter(cabinet); setCategoryFilter("all"); setItemTypeFilter("all"); setSearch(""); }}
                    >
                      <span className="shelf-icon">▤</span>
                      <span className="shelf-description">
                        <strong>{cabinet}</strong>
                        <small>{reviewCategories.length ? `${reviewCategories.length} category decision${reviewCategories.length === 1 ? "" : "s"} pending` : `Browse ${cabinet.toLowerCase()}`}</small>
                        {reviewCategories.length > 0 && <em className="review-required-badge">Review required</em>}
                      </span>
                      <b>{count}</b>
                    </button>
                  ))}
                </div>
                <input
                  className="search"
                  type="search"
                  aria-label={`Search ${activeData.name} inventory`}
                  value={search}
                  onChange={(event) => setSearch(event.target.value)}
                  placeholder="Search instrument, apparatus, chemical..."
                />
                <div className="inventory-filters">
                  <label>
                    <span>ITEM TYPE</span>
                    <select value={itemTypeFilter} onChange={(event) => setItemTypeFilter(event.target.value)}>
                      <option value="all">All types</option>
                      <option value="apparatus">Apparatus</option>
                      <option value="reagent">Chemicals / reagents</option>
                      <option value="specimen">Specimens</option>
                      <option value="slide">Permanent slides</option>
                      <option value="visual_aid">Visual aids</option>
                    </select>
                  </label>
                  <label>
                    <span>CATEGORY</span>
                    <select value={categoryFilter} onChange={(event) => setCategoryFilter(event.target.value)}>
                      <option value="all">All categories</option>
                      {availableCategories.map(category => {
                        const needsReview = stockroomReviewBySubject[activeSubject ?? "physics"]?.categories[category]?.status === "CONFLICTING_PROPOSALS_REVIEW_REQUIRED";
                        return <option key={category} value={category}>{category.replaceAll("_", " ")}{needsReview ? " — Review required" : ""}</option>;
                      })}
                    </select>
                  </label>
                </div>
                <DevelopmentProfiler id="Catalogue.InventoryRows">
                <div className="item-list">
                  {items.map((item) => (
                    <button
                      key={item.id}
                      className={selectedItem?.id === item.id ? "item selected" : "item"}
                      data-item-id={item.id}
                      onClick={() => {
                        setSelectedItem(item);
                        setMobileOpenSheet("analysis");
                      }}
                      draggable={activeWorkspace === "virtual"}
                      onDragStart={(event) => handleInventoryDragStart(event, item.id)}
                      aria-label={activeWorkspace === "virtual" ? `Select or drag ${item.name} to the candidate workbench` : undefined}
                    >
                      <span>
                        <strong>{item.name}</strong>
                        <small>{item.category ?? item.type}{stockroomReviewBySubject[activeSubject ?? "physics"]?.categories[item.category ?? ""]?.status === "CONFLICTING_PROPOSALS_REVIEW_REQUIRED" ? " · Review required" : ""}</small>
                        <em>{statusLabel(item)}</em>
                      </span>
                      <b>›</b>
                    </button>
                  ))}
                  {items.length === 0 && <p className="empty">No items match this search.</p>}
                </div>
                </DevelopmentProfiler>
                </div>
              </section>
              </DevelopmentProfiler>

              <section className="panel detail-panel analysis-sheet" data-mobile-collapsed={mobileOpenSheet !== "analysis"}>
                <div className="panel-head mobile-sheet-head">
                  <div><div className="eyebrow">SOURCE / EVIDENCE</div><h2>Selected item analysis</h2></div>
                  <button
                    type="button"
                    className="mobile-sheet-toggle"
                    aria-expanded={mobileOpenSheet === "analysis"}
                    aria-controls="analysis-sheet-content"
                    onClick={() => toggleMobileSheet("analysis")}
                  >
                    {mobileOpenSheet === "analysis" ? "Close analysis" : "Open analysis panel"}
                  </button>
                </div>
                <div id="analysis-sheet-content" className="mobile-sheet-content">
                {selectedItem ? (
                  <>
                    <h2>{selectedItem.name}</h2>
                    <p>{selectedItem.detail ?? "No extra item description in the current source catalogue."}</p>
                    <dl>
                      <dt>Record ID</dt><dd>{selectedItem.id}</dd>
                      <dt>Source</dt><dd>{selectedItem.source}</dd>
                      <dt>Evidence</dt><dd>{selectedItem.evidence ?? "Not recorded"}</dd>
                      {activeSubject === "biology" && selectedItem.id.startsWith("NCERT-BIO-WM-SPEC-") && (
                        <>
                          <dt>Detail-page visual audit</dt>
                          <dd>
                            {selectedItem.visualAudit?.status === "VISUALLY_CHECKED_CURRENT_UPLOAD"
                              ? `VISUALLY CHECKED in user-uploaded candidate · PDF page ${selectedItem.visualAudit.page ?? selectedItem.visualAudit.sourcePdfPage ?? "not recorded"}`
                              : "NOT VISUALLY CHECKED · OCR/index catalogue evidence only"}
                          </dd>
                        </>
                      )}
                      <dt>Display status</dt><dd>{statusLabel(selectedItem)}</dd>
                      <dt>Source status</dt><dd>{selectedItem.status}</dd>
                      {selectedItem.quantity && <><dt>Source quantity</dt><dd>{selectedItem.quantity}</dd></>}
                      {(selectedItem.safety || selectedItem.screening) && (
                        <><dt>Safety / review</dt><dd>{[selectedItem.safety, selectedItem.screening].filter(Boolean).join(" · ")}</dd></>
                      )}
                    </dl>
                    <p className="warning">Catalogue information only. It does not establish current supplied stock, physical-use permission or scientific validation.</p>
                    {activeWorkspace === "virtual" && (
                      <button
                        type="button"
                        className="setup-button"
                        onClick={() => selectedItem.id === "NCERT-PHY-KIT-003" && activeSubject === "physics"
                          ? addVernierCaliperToWorkbench()
                          : addBenchItem(selectedItem)}
                      >
                        {selectedItem.id === "NCERT-PHY-KIT-003" && activeSubject === "physics"
                          ? "Add Vernier Caliper 3D model to workbench"
                          : "Add selected item as candidate placeholder"}
                      </button>
                    )}
                  </>
                ) : (
                  <div className="empty">
                    <strong>Select an inventory item</strong>
                    <p>Source identity, evidence and safety notes appear here.</p>
                  </div>
                )}
                </div>
              </section>
            </div>}

            {activeWorkspace === "learning" && <DevelopmentProfiler id="Catalogue.PracticalPanel"><section className="panel practical-panel">
              <div className="eyebrow">TASK / SOURCE COVERAGE</div>
              <div className="coverage-note">
                <strong>{inventorySummary.traceabilityCoverage[activeSubject].tasksWithSourceItemLinks}/{inventorySummary.traceabilityCoverage[activeSubject].taskCount} tasks linked</strong>
                <span>{inventorySummary.traceabilityCoverage[activeSubject].tasksWithoutSourceItemLinks} unmatched tasks · {inventorySummary.traceabilityCoverage[activeSubject].unresolvedSourceItemIds} unresolved item IDs</span>
              </div>
              <div className="panel-head">
                <div><div className="eyebrow">RBSE CLASS 11–12</div><h2>Practical catalogue</h2></div>
                <strong>{tasks.length} tasks</strong>
              </div>
              <div className="task-filters">
                <input
                  className="search"
                  type="search"
                  value={taskSearch}
                  onChange={(event) => setTaskSearch(event.target.value)}
                  placeholder="Search practicals..."
                  aria-label="Search practicals"
                />
                <select
                  className="task-group-filter"
                  aria-label="Filter practicals by group"
                  value={taskGroupFilter}
                  onChange={(event) => setTaskGroupFilter(event.target.value)}
                >
                  <option value="all">All practical groups</option>
                  {taskGroups.map((group) => (
                    <option key={group} value={group}>{group.replaceAll("_", " ")}</option>
                  ))}
                </select>
              </div>
              <DevelopmentProfiler id="Catalogue.PracticalRows">
              <div className="task-list">
                {tasks.map((task) => {
                  const mappedCount = task.sourceItemIds.length;
                  const gapValue = "mappingGap" in task ? task.mappingGap : undefined;
                  const mappingGap = typeof gapValue === "string" ? gapValue : undefined;
                  const isSelected = selectedTaskId === task.id;
                  return (
                    <article key={task.id} className={isSelected ? "task selected" : "task"}>
                      <small>CLASS {task.class} · {task.id} · {task.sourcePages}</small>
                      <strong>{task.title}</strong>
                      <span>{mappedCount} candidate source item links · {task.status}</span>
                      <span className="task-guided-status">GUIDED MODE NOT READY</span>
                      {mappingGap && <p className="mapping-gap">{mappingGap}</p>}
                      <button type="button" className="task-open" onClick={() => {
                        if (!isSelected && activeSubject) recordRecentPractical(activeSubject, task.id);
                        setSelectedTaskId(isSelected ? null : task.id);
                      }}>
                        {isSelected ? "Close source mapping ↑" : "Inspect mapped items →"}
                      </button>
                      {isSelected && (
                        <div className="mapped-items">
                          <div className="guided-readiness-note" role="note" aria-label="Guided mode readiness">
                            <strong>Guided mode is not ready for this practical.</strong>
                            <p>The current task record is design-only, with no implemented model or execution tests. Candidate links are references, not an approved setup. Guided steps and scientific results stay disabled until the task's source/method, rights where relevant, hazard review, qualified review and tested model gates are satisfied.</p>
                            <small>Recorded task status: {task.status}</small>
                          </div>
                          {selectedTaskItems.length === 0 ? (
                            <p>No candidate source-item links are recorded for this task.</p>
                          ) : (
                            <>
                              {selectedTaskItems.map((item) => (
                                <button
                                  type="button"
                                  key={item.id}
                                  className="mapped-item"
                                  onClick={() => {
                                    setSearch(item.name);
                                    setSelectedItem(item);
                                  }}
                                >
                                  <strong>{item.name}</strong>
                                  <small>{item.id} · {statusLabel(item)}</small>
                                </button>
                              ))}
                              <button type="button" className="setup-button" onClick={openSelectedTaskWorkbench}>
                                Open candidate workbench with mapped items →
                              </button>
                            </>
                          )}
                        </div>
                      )}
                    </article>
                  );
                })}
              </div>
              </DevelopmentProfiler>
            </section></DevelopmentProfiler>}

            {activeWorkspace === "virtual" && (
              <section
                className={benchDropActive ? "panel bench-panel drag-over" : "panel bench-panel"}
                onDragOver={handleBenchDragOver}
                onDragLeave={handleBenchDragLeave}
                onDrop={handleBenchDrop}
                aria-label="Candidate workbench drop area"
              >
                <div className="panel-head">
                  <div>
                    <div className="eyebrow">{benchItems.some(entry => entry.item.id === "NCERT-PHY-KIT-003") ? "INTERACTIVE 3D MODEL + CANDIDATE OBJECTS" : "EMPTY WORKBENCH · MODEL SELECTION"}</div>
                    <h2>Experiment workbench</h2>
                  </div>
                  <div className="bench-header-meta">
                    <strong>{benchItems.length} objects</strong>
                    <small className="bench-save-status" role="status" aria-live="polite">
                      {benchDraftStatus === "saved" ? "Setup saved on this device" :
                        benchDraftStatus === "invalid" ? "Saved setup was ignored because its data was invalid" :
                        benchDraftStatus === "unavailable" ? "Local save unavailable; this setup may not survive closing the page" :
                        "No saved setup for this subject"}
                    </small>
                  </div>
                </div>
                {activeSubject === "physics" && (
                  <div className="bench-model-list" aria-label="Shared interactive 3D instrument workbench">
                    <Suspense fallback={<p role="status">Loading the shared 3D workbench…</p>}>
                      <VernierCaliperWorkbench
                        instances={vernierSceneInstances}
                        selectedInstanceId={selectedBenchInstanceId}
                        onSelectInstance={setSelectedBenchInstanceId}
                        onTransformChange={updateSceneTransform}
                        onSampleDimensionChange={updateSceneSampleDimension}
                        onDropItem={handleSceneDrop}
                        onTransfer={handleVirtualVernierTransfer}
                      />
                    </Suspense>
                  </div>
                )}
                {benchDropMessage && <p className="bench-drop-hint" role="status">{benchDropMessage}</p>}
                {benchItems.length === 0 ? (
                  <div className="bench-empty">
                    <p>Start with an empty bench. Drag an inventory item here or select it from the tray.</p>
                    {activeSubject === "physics" && vernierCaliperItem && (
                      <div className="bench-featured-launch">
                        <strong>First interactive 3D instrument</strong>
                        <span>Vernier Caliper · original procedural WebGL model</span>
                        <button type="button" className="setup-button" onClick={addVernierCaliperToWorkbench}>
                          Load Vernier Caliper 3D model
                        </button>
                      </div>
                    )}
                  </div>
                ) : (
                  <>
                    <div className="bench-list">
                      {benchItems.map((entry,index) => {
                        const {item,instanceId} = entry;
                        const hasRegistered3dModel = activeSubject === "physics" && item.id === "NCERT-PHY-KIT-003";
                        const instanceNumber = benchItems.slice(0,index+1).filter(candidate => candidate.item.id === item.id).length;
                        const totalInstances = benchItems.filter(candidate => candidate.item.id === item.id).length;
                        return (
                          <div className="bench-item" key={instanceId} data-instance-id={instanceId} data-source-id={item.id}
                            data-workbench-asset-status={hasRegistered3dModel ? "PROCEDURAL_3D_AVAILABLE" : "CANDIDATE_PLACEHOLDER"}
                            data-workbench-asset-id={hasRegistered3dModel ? "labverse.physics.vernier-caliper.procedural-webgl.v1" : undefined}>
                            <div className="bench-item-copy">
                              <strong>{item.name}</strong>
                              <small>
                                {item.id} · Instance {instanceNumber} of {totalInstances} · {hasRegistered3dModel ? "ORIGINAL PROCEDURAL 3D MODEL · VIRTUAL ONLY" : "CANDIDATE PLACEHOLDER · 3D MODEL NOT AVAILABLE"}
                              </small>
                            </div>
                            <div className="bench-item-actions">
                              {hasRegistered3dModel && <button type="button" className="add-bench-instance" aria-pressed={selectedBenchInstanceId===instanceId} onClick={()=>setSelectedBenchInstanceId(instanceId)}>Select 3D</button>}
                              <button type="button" className="add-bench-instance" aria-label={`Add another instance of ${item.name}`} onClick={() => addAnotherBenchInstance(item)}>Add copy</button>
                              <button type="button" className="remove-bench-item" aria-label={`Remove ${item.name} instance ${instanceNumber} from workbench`} onClick={() => setBenchItems(current => current.filter(candidate => candidate.instanceId !== instanceId))}>Remove</button>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                    <button type="button" className="clear-bench" onClick={() => { setBenchItems([]); setBenchDraftStatus("empty"); }}>Clear workbench</button>
                  </>
                )}
                <p className="bench-drop-hint">Drop supported Vernier equipment directly onto the shared 3D desk for placement. Other inventory records are added as candidate placeholders until a real model is registered.</p>
                <p className="bench-warning">
                  {activeSubject === "physics" && benchItems.some(entry => entry.item.id === "NCERT-PHY-KIT-003")
                    ? "The Vernier scene is a procedural virtual demonstration only. Other objects remain placeholders; the model does not establish physical stock, calibration or an approved experiment."
                    : "Catalogue records are not automatically 3D assets, a verified kit setup, an approved procedure or a simulated scientific result."}
                </p>
              </section>
            )}

            {activeWorkspace === "analysis" && (
              <DevelopmentProfiler id="Analysis.Workspace">
              <section className="panel analysis-workspace">
                <div className="eyebrow">SCIENTIFIC ANALYSIS</div>
                <h2>Evidence and model readiness</h2>
                {activeSubject === "physics" && (
                  <div style={{
                    display: "grid", gap: 8, maxWidth: 900, margin: "15px 0 16px",
                    padding: "13px 14px", border: "1px solid #e2eaf0",
                    borderRadius: 10, background: "#fbfcfe"
                  }}>
                    <label htmlFor="analysis-practical-picker" style={{
                      fontSize: 9, fontWeight: 900, letterSpacing: ".35px", color: "#536980"
                    }}>Choose a Physics practical or activity</label>
                    <select
                      id="analysis-practical-picker"
                      aria-label="Choose a Physics practical or activity"
                      value={selectedTaskId ?? ""}
                      onChange={(event) => setSelectedTaskId(event.target.value || null)}
                      style={{
                        width: "100%", minWidth: 0, minHeight: 40, border: "1px solid #dce5ed",
                        borderRadius: 8, background: "#fff", padding: "9px 11px",
                        color: "#293f56", font: "inherit", fontSize: 10, lineHeight: 1.45
                      }}
                    >
                      <option value="">Select a practical or activity to load its worksheet</option>
                      {activeData.tasks.map((task) => (
                        <option key={task.id} value={task.id}>
                          {task.class} · {task.id} — {task.title}
                        </option>
                      ))}
                    </select>
                    {selectedTaskId === null && (
                      <p style={{margin: 0, color: "#75869a", fontSize: 9, lineHeight: 1.55}}>
                        No calculator is loaded yet. Choose the matching practical or activity to open only its worksheet; all other Physics worksheets remain available in this list.
                      </p>
                    )}
                  </div>
                )}
                {selectedItem ? (
                  <>
                    <p><strong>{selectedItem.name}</strong> — {statusLabel(selectedItem)}.</p>
                    <dl>
                      <dt>Source</dt><dd>{selectedItem.source ?? "Source not recorded"}</dd>
                      <dt>Evidence</dt><dd>{selectedItem.evidence ?? "Not recorded"}</dd>
                      <dt>Source status</dt><dd>{selectedItem.status}</dd>
                    </dl>
                  </>
                ) : (
                  <p>Select an item from the inventory to inspect its evidence and review state.</p>
                )}
                <DevelopmentProfiler id="Analysis.SelectedWorksheet">
                {activeSubject === "physics" && selectedTaskId === "RBSE-XI-PHY-EXP-01" && (
                  <Suspense fallback={<p role="status">Loading Vernier caliper calculator…</p>}>
                    <VernierCaliperCalculator onTransfer={handleInstrumentTransfer} />
                  </Suspense>
                )}
                {activeSubject === "physics" && selectedTaskId === "RBSE-XI-PHY-EXP-02" && (
                  <Suspense fallback={<p role="status">Loading Screw Gauge calculator…</p>}>
                    <ScrewGaugeCalculator onTransfer={handleInstrumentTransfer} />
                  </Suspense>
                )}
                {activeSubject === "physics" && selectedTaskId === "RBSE-XI-PHY-EXP-03" && (
                  <Suspense fallback={<p role="status">Loading Spherometer calculator…</p>}>
                    <SpherometerCalculator onTransfer={handleInstrumentTransfer} />
                  </Suspense>
                )}
                {activeSubject === "physics" && selectedTaskId === "RBSE-XI-PHY-EXP-04" && (
                  <Suspense fallback={<p role="status">Loading Beam Balance calculator…</p>}>
                    <BeamBalanceCalculator onTransfer={handleInstrumentTransfer} />
                  </Suspense>
                )}
                {activeSubject === "physics" && selectedTaskId === "RBSE-XI-PHY-EXP-05" && (
                  <Suspense fallback={<p role="status">Loading Parallelogram Law calculator…</p>}>
                    <ParallelogramLawCalculator onTransfer={handleInstrumentTransfer} />
                  </Suspense>
                )}
                {activeSubject === "physics" && selectedTaskId === "RBSE-XI-PHY-EXP-06" && (
                  <Suspense fallback={<p role="status">Loading Simple Pendulum calculator…</p>}>
                    <SimplePendulumCalculator onTransfer={handleInstrumentTransfer} />
                  </Suspense>
                )}
                {activeSubject === "physics" && selectedTaskId === "RBSE-XI-PHY-EXP-07" && (
                  <Suspense fallback={<p role="status">Loading Limiting Friction calculator…</p>}>
                    <LimitingFrictionCalculator onTransfer={handleInstrumentTransfer} />
                  </Suspense>
                )}
                {activeSubject === "physics" && selectedTaskId === "RBSE-XI-PHY-EXP-08" && (
                  <Suspense fallback={<p role="status">Loading Inclined Plane calculator…</p>}>
                    <InclinedPlaneCalculator onTransfer={handleInstrumentTransfer} />
                  </Suspense>
                )}
                {activeSubject === "physics" && selectedTaskId === "RBSE-XI-PHY-EXP-09" && (
                  <Suspense fallback={<p role="status">Loading Searle's apparatus worksheet…</p>}>
                    <SearlesYoungsModulusCalculator onTransfer={handleInstrumentTransfer} />
                  </Suspense>
                )}
                {activeSubject === "physics" && selectedTaskId === "RBSE-XI-PHY-EXP-10" && (
                  <Suspense fallback={<p role="status">Loading helical-spring worksheet…</p>}>
                    <HelicalSpringCalculator onTransfer={handleInstrumentTransfer} />
                  </Suspense>
                )}
                {activeSubject === "physics" && selectedTaskId === "RBSE-XI-PHY-EXP-11" && (
                  <Suspense fallback={<p role="status">Loading Boyle’s law worksheet…</p>}>
                    <BoyleLawCalculator onTransfer={handleInstrumentTransfer} />
                  </Suspense>
                )}
                {activeSubject === "physics" && selectedTaskId === "RBSE-XI-PHY-EXP-12" && (
                  <Suspense fallback={<p role="status">Loading capillary-rise worksheet…</p>}>
                    <CapillaryRiseCalculator onTransfer={handleInstrumentTransfer} />
                  </Suspense>
                )}
                {activeSubject === "physics" && selectedTaskId === "RBSE-XI-PHY-EXP-13" && (
                  <Suspense fallback={<p role="status">Loading Stokes’ viscosity worksheet…</p>}>
                    <StokesViscosityCalculator onTransfer={handleInstrumentTransfer} />
                  </Suspense>
                )}
                {activeSubject === "physics" && selectedTaskId === "RBSE-XI-PHY-EXP-14" && (
                  <Suspense fallback={<p role="status">Loading cooling-curve worksheet…</p>}>
                    <CoolingCurveCalculator onTransfer={handleInstrumentTransfer} />
                  </Suspense>
                )}
                {activeSubject === "physics" && selectedTaskId === "RBSE-XI-PHY-EXP-15" && (
                  <Suspense fallback={<p role="status">Loading sonometer worksheet…</p>}>
                    <SonometerCalculator onTransfer={handleInstrumentTransfer} />
                  </Suspense>
                )}
                {activeSubject === "physics" && selectedTaskId === "RBSE-XI-PHY-EXP-16" && (
                  <Suspense fallback={<p role="status">Loading resonance-tube worksheet…</p>}>
                    <ResonanceTubeCalculator onTransfer={handleInstrumentTransfer} />
                  </Suspense>
                )}
                {activeSubject === "physics" && selectedTaskId === "RBSE-XI-PHY-EXP-17" && (
                  <Suspense fallback={<p role="status">Loading solid specific-heat worksheet…</p>}>
                    <SpecificHeatSolidCalculator onTransfer={handleInstrumentTransfer} />
                  </Suspense>
                )}
                {activeSubject === "physics" && selectedTaskId === "RBSE-XI-PHY-ACT-A01" && (
                  <Suspense fallback={<p role="status">Loading paper-scale activity worksheet…</p>}>
                    <PaperScaleActivity onTransfer={handleInstrumentTransfer} />
                  </Suspense>
                )}
                {activeSubject === "physics" && selectedTaskId === "RBSE-XI-PHY-ACT-A02" && (
                  <Suspense fallback={<p role="status">Loading metre-scale moments worksheet…</p>}>
                    <MomentsMassCalculator onTransfer={handleInstrumentTransfer} />
                  </Suspense>
                )}
                {activeSubject === "physics" && selectedTaskId === "RBSE-XI-PHY-ACT-A03" && (
                  <Suspense fallback={<p role="status">Loading graph and error-bar worksheet…</p>}>
                    <ActivityGraphCalculator onTransfer={handleInstrumentTransfer} />
                  </Suspense>
                )}
                {activeSubject === "physics" && selectedTaskId === "RBSE-XI-PHY-ACT-A04" && (
                  <Suspense fallback={<p role="status">Loading rolling-friction worksheet…</p>}>
                    <RollingFrictionCalculator onTransfer={handleInstrumentTransfer} />
                  </Suspense>
                )}
                {activeSubject === "physics" && selectedTaskId === "RBSE-XI-PHY-ACT-A05" && (
                  <Suspense fallback={<p role="status">Loading water-jet range worksheet…</p>}>
                    <WaterJetRangeActivity onTransfer={handleInstrumentTransfer} />
                  </Suspense>
                )}
                {activeSubject === "physics" && selectedTaskId === "RBSE-XI-PHY-ACT-A06" && (
                  <Suspense fallback={<p role="status">Loading rolling-ball energy worksheet…</p>}>
                    <RollingBallEnergyActivity onTransfer={handleInstrumentTransfer} />
                  </Suspense>
                )}
                {activeSubject === "physics" && selectedTaskId === "RBSE-XI-PHY-ACT-A07" && (
                  <Suspense fallback={<p role="status">Loading pendulum energy-dissipation worksheet…</p>}>
                    <PendulumEnergyDissipationActivity onTransfer={handleInstrumentTransfer} />
                  </Suspense>
                )}
                </DevelopmentProfiler>
                <DevelopmentProfiler id="Analysis.ObservationNotebook">
                <Suspense fallback={<p role="status">Loading Observation Notebook…</p>}>
                <ObservationNotebook
                  subject={activeSubject}
                  tasks={activeData.tasks.map(task => ({id: task.id, title: task.title, class: task.class}))}
                  selectedTaskId={selectedTaskId}
                  onSelectedTaskChange={setSelectedTaskId}
                  pendingTransfer={pendingInstrumentTransfer}
                  onTransferConsumed={() => setPendingInstrumentTransfer(null)}
                />
                </Suspense>
                </DevelopmentProfiler>
                <div className="analysis-state">
                  <strong>No validated scientific model connected</strong>
                  <p>No calculated or predicted result is generated in this workspace yet. Model scope, assumptions, units, uncertainty and domain review must be implemented before results are shown.</p>
                </div>
              </section>
              </DevelopmentProfiler>
            )}

            {activeWorkspace === "research" && (
              <section className="panel research-workspace">
                <div className="eyebrow">RESEARCH STUDIO</div>
                <h2>Structure a research question</h2>
                <p>Draft a question, hypothesis, alternative and variables before planning a validated investigation.</p>
                <form onSubmit={(event) => {
                  event.preventDefault();
                  if (!isValidPlannedRepeats(researchDraft.plannedRepeats)) {
                    setResearchDraftStatus("protocol-invalid");
                    return;
                  }
                  if (!parseResearchDataset(researchDraft.dataset)) {
                    setResearchDraftStatus("dataset-invalid");
                    return;
                  }
                  setResearchDraftReady(true);
                }}>
                  <label>Research question
                    <textarea required maxLength={RESEARCH_DRAFT_MAX_FIELD_LENGTH} value={researchDraft.question} onChange={(event) => updateResearchDraft("question", event.target.value)} />
                  </label>
                  <label>Working hypothesis
                    <textarea maxLength={RESEARCH_DRAFT_MAX_FIELD_LENGTH} value={researchDraft.hypothesis} onChange={(event) => updateResearchDraft("hypothesis", event.target.value)} />
                  </label>
                  <label>Alternative explanation
                    <textarea maxLength={RESEARCH_DRAFT_MAX_FIELD_LENGTH} value={researchDraft.alternative} onChange={(event) => updateResearchDraft("alternative", event.target.value)} />
                  </label>
                  <div className="research-variable-grid">
                    <label>Independent variable
                      <input maxLength={RESEARCH_DRAFT_MAX_FIELD_LENGTH} value={researchDraft.independentVariable} onChange={(event) => updateResearchDraft("independentVariable", event.target.value)} />
                    </label>
                    <label>Dependent variable
                      <input maxLength={RESEARCH_DRAFT_MAX_FIELD_LENGTH} value={researchDraft.dependentVariable} onChange={(event) => updateResearchDraft("dependentVariable", event.target.value)} />
                    </label>
                  </div>
                  <label>Controls / conditions to hold constant
                    <textarea maxLength={RESEARCH_DRAFT_MAX_FIELD_LENGTH} value={researchDraft.controls} onChange={(event) => updateResearchDraft("controls", event.target.value)} />
                  </label>
                  <section className="research-protocol-section" aria-labelledby="protocol-planning-heading">
                    <div className="research-protocol-heading">
                      <div className="eyebrow">PROTOCOL PLANNING — NOT AN EXECUTABLE METHOD</div>
                      <h3 id="protocol-planning-heading">Experiment design metadata</h3>
                    </div>
                    <p>Record what still needs to be specified and sourced. These fields do not generate a procedure, choose a safe dose, validate sample size or authorize a real experiment.</p>
                    <div className="research-protocol-grid">
                      <label>Protocol objective
                        <textarea id="protocol-objective" maxLength={RESEARCH_DRAFT_MAX_FIELD_LENGTH} value={researchDraft.protocolObjective} onChange={(event) => updateResearchDraft("protocolObjective", event.target.value)} />
                      </label>
                      <label>Method/source provenance (title, version, pages or URL)
                        <textarea id="protocol-method-provenance" maxLength={RESEARCH_DRAFT_MAX_FIELD_LENGTH} value={researchDraft.methodProvenance} onChange={(event) => updateResearchDraft("methodProvenance", event.target.value)} />
                      </label>
                      <label>Candidate materials/equipment references (IDs or names; not approval)
                        <textarea id="protocol-materials" maxLength={RESEARCH_DRAFT_MAX_FIELD_LENGTH} value={researchDraft.materialsEquipmentReferences} onChange={(event) => updateResearchDraft("materialsEquipmentReferences", event.target.value)} />
                      </label>
                      <label>Sample/specimen selection and inclusion plan
                        <textarea id="protocol-sample-plan" maxLength={RESEARCH_DRAFT_MAX_FIELD_LENGTH} value={researchDraft.samplePlan} onChange={(event) => updateResearchDraft("samplePlan", event.target.value)} />
                      </label>
                      <label>Planned repeats (optional; integer 1–100)
                        <input id="protocol-repeats" type="number" min="1" max="100" step="1" value={researchDraft.plannedRepeats} onChange={(event) => updateResearchDraft("plannedRepeats", event.target.value)} />
                      </label>
                      <label>Measurement plan (observable, unit, instrument range)
                        <textarea id="protocol-measurement-plan" maxLength={RESEARCH_DRAFT_MAX_FIELD_LENGTH} value={researchDraft.measurementPlan} onChange={(event) => updateResearchDraft("measurementPlan", event.target.value)} />
                      </label>
                      <label>Environmental conditions and timing
                        <textarea id="protocol-environment" maxLength={RESEARCH_DRAFT_MAX_FIELD_LENGTH} value={researchDraft.environmentConditions} onChange={(event) => updateResearchDraft("environmentConditions", event.target.value)} />
                      </label>
                      <label>Planned analysis (method to be validated separately)
                        <textarea id="protocol-analysis" maxLength={RESEARCH_DRAFT_MAX_FIELD_LENGTH} value={researchDraft.analysisPlan} onChange={(event) => updateResearchDraft("analysisPlan", event.target.value)} />
                      </label>
                      <label>Stopping rule / exclusion criteria
                        <textarea id="protocol-stopping-rule" maxLength={RESEARCH_DRAFT_MAX_FIELD_LENGTH} value={researchDraft.stoppingRule} onChange={(event) => updateResearchDraft("stoppingRule", event.target.value)} />
                      </label>
                      <label>Safety-review tracking
                        <select id="protocol-safety-status" value={researchDraft.safetyReviewStatus} onChange={(event) => updateResearchDraft("safetyReviewStatus", event.target.value)}>
                          <option value="NOT_REVIEWED">Not reviewed — review required</option>
                          <option value="REVIEW_REQUESTED">Review requested — pending</option>
                          <option value="REFERENCE_RECORDED_NOT_VERIFIED">External reference recorded — not verified</option>
                        </select>
                      </label>
                      <label>Safety-review evidence reference (optional)
                        <textarea id="protocol-safety-reference" maxLength={RESEARCH_DRAFT_MAX_FIELD_LENGTH} value={researchDraft.safetyReviewReference} onChange={(event) => updateResearchDraft("safetyReviewReference", event.target.value)} />
                      </label>
                    </div>
                    <p className="protocol-safety-boundary">Safety status is a user-recorded workflow note only. LabVerse does not certify the protocol as safe; a qualified external review is still required before any real-world activity.</p>
                    <div className="protocol-readiness" role="status" aria-live="polite">
                      <div className="protocol-readiness-head">
                        <strong>Protocol entry checklist</strong>
                        <span>Text presence only — no science or safety approval</span>
                      </div>
                      <ul>
                        {protocolChecklistItems.map((item) => (
                          <li key={item.label}>
                            <span>{item.label}</span>
                            <strong>{item.value.trim() ? "Text present" : "Not entered"}</strong>
                          </li>
                        ))}
                        <li>
                          <span>Planned repeats</span>
                          <strong>{repeatPlanningSummary}</strong>
                        </li>
                        <li>
                          <span>Safety review</span>
                          <strong>{safetyReviewLabels[researchDraft.safetyReviewStatus]}</strong>
                        </li>
                      </ul>
                      <p>“Text present” only means that a note was entered. LabVerse does not verify source quality, equipment compatibility, units, sample design, analysis suitability or risk assessment here.</p>
                    </div>
                  </section>
                  <section className="research-protocol-section" aria-labelledby="research-dataset-heading">
                    <div className="research-protocol-heading">
                      <div className="eyebrow">RESEARCH DATASET — RAW OBSERVATIONS</div>
                      <h3 id="research-dataset-heading">Paired X–Y measurements</h3>
                    </div>
                    <p>Enter or import raw values as recorded. Describe exactly what each variable measures and keep its exact unit. Source-backed range matching requires exact variable-name, operational-definition and unit strings; missing definitions are not inferred.</p>
                    <div className="research-protocol-grid">
                      <label>X variable name
                        <input id="research-dataset-x-name" maxLength={200} value={researchDraft.dataset.xVariableName}
                          onChange={event => updateResearchDatasetText("xVariableName", event.target.value)} />
                      </label>
                      <label>X operational definition
                        <input id="research-dataset-x-definition" maxLength={RESEARCH_DATASET_MAX_DEFINITION_LENGTH}
                          value={researchDraft.dataset.xVariableDefinition}
                          onChange={event => updateResearchDatasetText("xVariableDefinition", event.target.value)} />
                      </label>
                      <label>X exact unit
                        <input id="research-dataset-x-unit" maxLength={64} value={researchDraft.dataset.xUnit}
                          onChange={event => updateResearchDatasetText("xUnit", event.target.value)} />
                      </label>
                      <label>Y variable name
                        <input id="research-dataset-y-name" maxLength={200} value={researchDraft.dataset.yVariableName}
                          onChange={event => updateResearchDatasetText("yVariableName", event.target.value)} />
                      </label>
                      <label>Y operational definition
                        <input id="research-dataset-y-definition" maxLength={RESEARCH_DATASET_MAX_DEFINITION_LENGTH}
                          value={researchDraft.dataset.yVariableDefinition}
                          onChange={event => updateResearchDatasetText("yVariableDefinition", event.target.value)} />
                      </label>
                      <label>Y exact unit
                        <input id="research-dataset-y-unit" maxLength={64} value={researchDraft.dataset.yUnit}
                          onChange={event => updateResearchDatasetText("yUnit", event.target.value)} />
                      </label>
                      <label>Data origin
                        <select id="research-dataset-origin" value={researchDraft.dataset.origin}
                          onChange={event => updateResearchDatasetOrigin(event.target.value as ResearchDatasetOrigin)}>
                          <option value="LEARNER_ENTERED">Learner-entered readings</option>
                          <option value="IMPORTED">Imported dataset</option>
                        </select>
                      </label>
                      <label>Source / method reference (optional)
                        <input id="research-dataset-source-reference" maxLength={RESEARCH_DRAFT_MAX_FIELD_LENGTH}
                          value={researchDraft.dataset.sourceMethodReference}
                          onChange={event => updateResearchDatasetText("sourceMethodReference", event.target.value)} />
                      </label>
                    </div>
                    <p className="protocol-safety-boundary" role="status" aria-live="polite">
                      {researchDraft.dataset.provenanceStatus === "NOT_PROVIDED"
                        ? "No source/method reference recorded — provenance is unverified."
                        : "Reference recorded — not verified. A text entry is not source authentication or permission."}
                      {" "}Data origin is a user declaration and is not independently verified.
                    </p>
                    <div className="research-dataset-pairs">
                      {researchDraft.dataset.pairs.length === 0 && (
                        <p>No measurement pairs entered. Add a row when raw X and Y observations are available.</p>
                      )}
                      {researchDraft.dataset.pairs.map((pair, index) => (
                        <div className="research-variable-grid" key={index}>
                          <label htmlFor={`research-dataset-pair-${index}-x`}>
                            Observation {index + 1} — X ({researchDraft.dataset.xVariableName || "X"})
                            <input id={`research-dataset-pair-${index}-x`} type="text" inputMode="decimal"
                              maxLength={RESEARCH_DATASET_MAX_VALUE_LENGTH} value={pair.x}
                              onChange={event => updateResearchDataPair(index, "x", event.target.value)} />
                          </label>
                          <label htmlFor={`research-dataset-pair-${index}-y`}>
                            Observation {index + 1} — Y ({researchDraft.dataset.yVariableName || "Y"})
                            <input id={`research-dataset-pair-${index}-y`} type="text" inputMode="decimal"
                              maxLength={RESEARCH_DATASET_MAX_VALUE_LENGTH} value={pair.y}
                              onChange={event => updateResearchDataPair(index, "y", event.target.value)} />
                          </label>
                          <button type="button" className="clear-draft-button"
                            aria-label={`Remove observation pair ${index + 1}`}
                            onClick={() => removeResearchDataPair(index)}>Remove pair</button>
                        </div>
                      ))}
                      <button type="button" className="setup-button" onClick={addResearchDataPair}
                        disabled={researchDraft.dataset.pairs.length >= RESEARCH_DATASET_MAX_PAIRS}>
                        Add measurement pair ({researchDraft.dataset.pairs.length}/{RESEARCH_DATASET_MAX_PAIRS})
                      </button>
                    </div>
                  </section>
                  <Suspense fallback={<p role="status">Loading data-quality review…</p>}>
                    <ResearchDatasetQualityPanel
                      dataset={researchDraft.dataset}
                      onInstrumentChange={updateResearchDatasetText}
                      onRepeatabilityConfirmationChange={updateResearchDatasetRepeatabilityConfirmation}
                      maxReferenceLength={RESEARCH_DRAFT_MAX_FIELD_LENGTH}
                      frozenCandidate={researchDraft.frozenCandidate}
                      onFreezeCandidate={freezeResearchCandidate}
                      validationDataset={researchDraft.validationDataset}
                      validationDatasetId={researchDraft.validationDatasetId}
                      validationIndependenceConfirmed={researchDraft.validationDatasetIndependenceConfirmed}
                      onValidationDatasetIdChange={updateValidationDatasetId}
                      onValidationIndependenceChange={updateValidationIndependenceConfirmation}
                      onValidationTextChange={updateResearchValidationDatasetText}
                      onValidationOriginChange={updateResearchValidationDatasetOrigin}
                      onValidationPairChange={updateResearchValidationDataPair}
                      onAddValidationPair={addResearchValidationDataPair}
                      onRemoveValidationPair={removeResearchValidationDataPair}
                      onCopyValidationIdentity={copyResearchVariableIdentityToValidation}
                    />
                  </Suspense>
                  <div className="research-draft-actions">
                    <button type="submit" className="setup-button">Preview research draft</button>
                    <button type="button" className="clear-draft-button" onClick={clearResearchDraft}>Clear local draft</button>
                    <button type="button" className="export-draft-button" onClick={exportResearchDraft}
                      disabled={!hasResearchDraftContent(researchDraft)}>
                      Export JSON
                    </button>
                    <label className="import-draft-button">
                      Import JSON
                      <input className="research-import-input" type="file" accept=".json,application/json"
                        aria-label="Import Research Studio draft JSON" onChange={importResearchDraft} />
                    </label>
                  </div>
                </form>
                <p className="research-storage-status" role="status" aria-live="polite">
                  {researchDraftStatus === "saved" && "Draft saved locally on this device. It is not uploaded or synced."}
                  {researchDraftStatus === "migrated" && "Older Research Studio draft restored. New protocol fields are blank; the updated version will be saved locally when you edit or export."}
                  {researchDraftStatus === "protocol-invalid" && "Planned repeats must be a whole number from 1 to 100, or left blank. The last valid local draft is unchanged."}
                  {researchDraftStatus === "dataset-invalid" && "Discovery dataset not saved: use complete X–Y pairs of finite numeric values, keep variable names and exact units for populated pairs, and stay within 500 pairs. The last valid local draft is unchanged."}
                  {researchDraftStatus === "validation-invalid" && "Validation dataset not saved: use complete X–Y pairs of finite numeric values and stay within 500 pairs. The last valid local draft is unchanged."}
                  {researchDraftStatus === "empty" && "No local draft saved yet."}
                  {researchDraftStatus === "invalid" && "An unsupported or invalid local draft was found. It was not loaded; clear it or enter a new draft to replace it."}
                  {researchDraftStatus === "unavailable" && "Browser storage is unavailable. This draft may be lost when the page closes."}
                  {researchDraftStatus === "exported" && "Draft JSON exported. You can keep the file as a backup or move it to another device."}
                  {researchDraftStatus === "import-error" && `Import rejected. Choose a valid LabVerse Research Studio JSON export (schema versions 1–7). Your current draft was not changed. ${researchDraftImportError}`}
                </p>
                {researchDraftReady && (
                  <div className="analysis-state">
                    <strong>Research draft preview ready</strong>
                    <p>{researchDraft.question}</p>
                    <small>Preview only. The versioned draft is saved on this device; it is not uploaded or cloud-synced.</small>
                  </div>
                )}
                <p className="bench-warning">A draft is not an approved protocol or scientific conclusion. Safety and subject-expert review remain required.</p>
              </section>
            )}

            <div className="evidence-note">
              <strong>Prototype boundary</strong>
              <p>Inventory records retain their evidence status. This React scaffold does not run an experiment, calculate a result or turn candidate data into approved physical-use instructions.</p>
            </div>
          </section>
          </DevelopmentProfiler>
        ) : (
          <section className="subject-view subject-loading" aria-busy={subjectLoadStatus === "loading"}>
            {subjectLoadStatus === "error" ? (
              <div className="subject-load-error" role="alert">
                <h2>{subjectMeta[activeSubject].title} data could not be loaded.</h2>
                <p>Check your connection and retry. The dashboard and saved local drafts remain available.</p>
                <button type="button" className="setup-button" onClick={() => setSubjectLoadRetry(current => current + 1)}>Retry subject data</button>
              </div>
            ) : (
              <p role="status">Loading {subjectMeta[activeSubject].title} catalogue…</p>
            )}
          </section>
        )}
      </main>
      </DevelopmentProfiler>
      </div>
      </DevelopmentProfiler>
    </>
  );
}

// This mark is opt-in from the synthetic startup diagnostic URL only. It measures
// synchronous App.tsx module-body evaluation; imported dependency evaluation is separate.
if (moduleInitProfileEnabled) {
  performance.mark("labverse:AppModuleEvaluation:end");
  performance.measure(
    "labverse:AppModuleEvaluation",
    "labverse:AppModuleEvaluation:start",
    "labverse:AppModuleEvaluation:end"
  );
}
