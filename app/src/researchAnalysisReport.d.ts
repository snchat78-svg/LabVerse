import type {ResearchDatasetQualityInput} from "./researchDataQuality.js";
import type {FrozenResearchCandidate} from "./researchModelValidation.js";

export function buildResearchAnalysisReport(
  dataset: ResearchDatasetQualityInput,
  generatedAt?: string,
  validationContext?: {
    frozenCandidate: FrozenResearchCandidate | null;
    validationDataset: ResearchDatasetQualityInput & {
      xVariableName: string; xVariableDefinition: string; xUnit: string;
      yVariableName: string; yVariableDefinition: string; yUnit: string;
      sourceMethodReference: string;
      provenanceStatus: "NOT_PROVIDED" | "REFERENCE_RECORDED_NOT_VERIFIED";
    };
    validationDatasetId: string;
    validationDatasetIndependenceConfirmed: boolean;
  } | null
): string;
