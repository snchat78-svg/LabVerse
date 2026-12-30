import type {CandidateEmpiricalModel} from "./researchModelDiscovery.js";
export type FrozenResearchCandidate = {
  frozenAt:string;
  discoveryDataset: {
    xVariableName:string; xVariableDefinition:string; xUnit:string;
    yVariableName:string; yVariableDefinition:string; yUnit:string;
    sourceMethodReference:string; provenanceStatus:string;
    pairs:Array<{x:string;y:string}>;
  };
  candidate:CandidateEmpiricalModel;
};
export type FrozenCandidateValidation = {
  status:string; sampleCount:number; inDomainCount:number; outOfDomainRows:number[];
  invalidRows?:number[];
  rows:Array<{row:number;x:number;observedY:number;predictedY:number;residual:number;absoluteError:number}>;
  metrics:null|{rmse:number;meanAbsoluteError:number;meanResidual:number;maximumAbsoluteResidual:number};
  blockers:string[]; notes:string[];
};
export function evaluateFrozenCandidate(
 frozen:FrozenResearchCandidate|null,
 validationDataset:{
  xVariableName:string;xVariableDefinition:string;xUnit:string;
  yVariableName:string;yVariableDefinition:string;yUnit:string;
  sourceMethodReference:string;provenanceStatus:string;
  pairs:Array<{x:string;y:string}>;
 },
 validationDatasetId:string,
 independenceConfirmed:boolean
):FrozenCandidateValidation;
