export type ResearchDatasetQualityInput = {
  pairs: Array<{x: string; y: string}>;
};
export type ResearchDatasetQualityStatus =
  | "NO_DATA" | "ENTRY_ISSUES" | "REVIEW_FLAGS" | "NO_AUTOMATIC_FLAGS";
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
  warnings: string[];
  notes: string[];
};
export function reviewResearchDataset(dataset: ResearchDatasetQualityInput): ResearchDatasetQuality;
