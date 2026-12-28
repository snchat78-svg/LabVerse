import type {ExpectedRangeRecord} from "./expectedRangeRegistry.js";

export type ResearchDatasetQualityInput = {
  xVariableName?: string;
  xVariableDefinition?: string;
  xUnit?: string;
  yVariableName?: string;
  yVariableDefinition?: string;
  yUnit?: string;
  sourceMethodReference?: string;
  provenanceStatus?: "NOT_PROVIDED" | "REFERENCE_RECORDED_NOT_VERIFIED";
  xInstrumentName?: string;
  xInstrumentUncertainty?: string;
  xInstrumentReference?: string;
  yInstrumentName?: string;
  yInstrumentUncertainty?: string;
  yInstrumentReference?: string;
  repeatabilityConditionsConfirmed?: boolean;
  pairs: Array<{x: string; y: string}>;
};
export type ResearchDatasetQualityStatus =
  | "NO_DATA" | "ENTRY_ISSUES" | "REVIEW_FLAGS" | "NO_AUTOMATIC_FLAGS";
export type ExpectedRangeMatch = {
  recordId: string;
  variableName: string;
  operationalDefinition: string;
  unit: string;
  sourceTitle: string;
  sourceCitation: string;
  sourceLocator: string;
  eligible: boolean;
  blockers: string[];
  lower?: number | null;
  upper?: number | null;
  lowerInclusive?: boolean;
  upperInclusive?: boolean;
  outOfRangeRows?: number[];
  mismatchReasons?: string[];
};
export type ExpectedRangeAxisReview = {
  status: "INSUFFICIENT_METADATA" | "NO_MATCH" | "POSSIBLE_MATCH" | "EXACT_MATCH_UNQUALIFIED" | "EXACT_MATCH";
  exactMatches: ExpectedRangeMatch[];
  possibleMatches: ExpectedRangeMatch[];
};
export type ResearchDatasetQuality = {
  status: ResearchDatasetQualityStatus;
  rowCount: number;
  completePairCount: number;
  emptyRows: number[];
  incompleteRows: number[];
  invalidRows: number[];
  duplicatePairs: Array<{firstRow: number; duplicateRow: number; x: number; y: number}>;
  repeatedXGroups: Array<{x: number; rows: number[]; yValues: number[]}>;
  outliers: Array<{axis: "x" | "y"; row: number; value: number; lowerFence: number; upperFence: number}>;
  expectedRanges: {x: ExpectedRangeAxisReview; y: ExpectedRangeAxisReview};
  warnings: string[];
  notes: string[];
};
export function matchExpectedRanges(
  variable: {variableName?: string; operationalDefinition?: string; unit?: string},
  observations?: Array<{row: number; value: number}>,
  registry?: readonly ExpectedRangeRecord[]
): ExpectedRangeAxisReview;
export function reviewResearchDataset(
  dataset: ResearchDatasetQualityInput,
  expectedRangeRegistry?: readonly ExpectedRangeRecord[]
): ResearchDatasetQuality;

export type ExploratoryLinearTrendStatus =
  | "INSUFFICIENT_DATA" | "NO_X_VARIATION" | "NUMERIC_LIMIT" | "READY";
export type ExploratoryLinearTrendPoint = {
  row: number;
  x: number;
  y: number;
  predictedY: number;
  residual: number;
};
export type ExploratoryLinearTrend = {
  status: ExploratoryLinearTrendStatus;
  sampleCount: number;
  excludedRows: number[];
  slope?: number;
  intercept?: number;
  pearsonR?: number | null;
  rSquared?: number | null;
  rmse?: number;
  points?: ExploratoryLinearTrendPoint[];
  line?: {x1: number; x2: number; y1: number; y2: number};
  notes: string[];
};
export function fitExploratoryLinearTrend(
  dataset: ResearchDatasetQualityInput
): ExploratoryLinearTrend;

export type ResearchInstrumentDeclaration = {
  axis: "x" | "y";
  status: "RECORDED_NOT_VERIFIED" | "INCOMPLETE_OR_INVALID";
  instrumentName: string;
  instrumentReference: string;
  uncertainty: number | null;
  unit: string;
  blockers: string[];
};
export type ResearchRepeatabilityGroup = {
  x: number;
  rows: number[];
  count: number;
  meanY: number;
  sampleStandardDeviation: number;
  range: number;
};
export type ResearchMeasurementSummary = {
  xInstrument: ResearchInstrumentDeclaration;
  yInstrument: ResearchInstrumentDeclaration;
  repeatability: {
    status: "NO_REPEATED_X_GROUPS" | "BLOCKED_INCOMPLETE_METADATA" | "CANDIDATE_REPEAT_GROUPS_NOT_CONFIRMED" | "USER_CONFIRMED_REPEAT_GROUPS_NOT_VERIFIED";
    groups: ResearchRepeatabilityGroup[];
    blockers: string[];
    notes: string[];
  };
};
export function summarizeResearchMeasurement(
  dataset: ResearchDatasetQualityInput
): ResearchMeasurementSummary;
