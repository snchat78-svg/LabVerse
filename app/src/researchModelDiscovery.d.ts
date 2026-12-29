export type ResearchModelDiscoveryStatus =
  | "NEEDS_MORE_DATA" | "NUMERIC_LIMIT" | "NO_CLEAR_PATTERN" | "CANDIDATE_NEEDS_CONFIRMATION";
export type ResearchModelComparison = {
  id: "constant" | "linear" | "quadratic";
  label: string;
  cvRmse: number;
  parameterCount: number;
};
export type CandidateEmpiricalModel = {
  id: "linear" | "quadratic";
  label: string;
  coefficients: number[];
  xCenter: number;
  xScale: number;
  minimumX: number;
  maximumX: number;
  equation: string;
  cvRmse: number;
};
export type ResearchModelDiscovery = {
  status: ResearchModelDiscoveryStatus;
  sampleCount: number;
  uniqueXCount: number;
  excludedRows: number[];
  comparisons: ResearchModelComparison[];
  candidate: CandidateEmpiricalModel | null;
  notes: string[];
};
export function discoverCandidateEmpiricalModel(dataset: {
  pairs: Array<{x:string; y:string}>;
}): ResearchModelDiscovery;
