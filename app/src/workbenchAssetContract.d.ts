export type WorkbenchSubject = "physics" | "chemistry" | "biology";
export type WorkbenchVisualStatus = "PROCEDURAL_3D_AVAILABLE" | "CANDIDATE_PLACEHOLDER";
export type WorkbenchObjectTransform = "move" | "rotate" | "scale";
export type WorkbenchAction =
  | "adjust-sample-dimension"
  | "record-simulated-reading"
  | "connect"
  | "heat"
  | "pour"
  | "focus"
  | "measure";

export interface CatalogueWorkbenchItem {
  id: string;
  name: string;
  type: string;
  category?: string;
  source?: string;
  evidence?: string;
  status?: string;
}

export interface WorkbenchConnector {
  id: string;
  kind: string;
  compatibleKinds: string[];
}

export interface WorkbenchAssetDescriptor {
  schemaVersion: 1;
  sourceItemId: string;
  assetId: string | null;
  subject: WorkbenchSubject;
  visualStatus: WorkbenchVisualStatus;
  displayLabel: string;
  modelKind: "PROCEDURAL_WEBGL" | "NONE";
  modelProvenance: {
    geometryOwnership: "LABVERSE_AUTHORED_PROCEDURAL_GEOMETRY" | "NOT_MODELLED";
    externalModelFile: boolean;
    sourceItemReference: string | null;
    sourceEvidenceStatus: string;
    rightsNote: string;
  };
  coordinateSystem: null | {
    unit: "illustrative_model_unit";
    scaleStatus: "ILLUSTRATIVE_NOT_CALIBRATED";
    pivot: [number, number, number];
    bounds: {
      min: [number, number, number];
      max: [number, number, number];
    };
  };
  allowedObjectTransforms: WorkbenchObjectTransform[];
  cameraControls: string[];
  supportedActions: WorkbenchAction[];
  connectors: WorkbenchConnector[];
  limitations: string[];
}

export function resolveWorkbenchAsset(item: CatalogueWorkbenchItem, subject: WorkbenchSubject): WorkbenchAssetDescriptor;
export function supportsWorkbenchAction(asset: WorkbenchAssetDescriptor, action: WorkbenchAction): boolean;
export function allowsObjectTransform(asset: WorkbenchAssetDescriptor, transform: WorkbenchObjectTransform): boolean;
export function canConnectWorkbenchAssets(left: WorkbenchAssetDescriptor, right: WorkbenchAssetDescriptor): boolean;
export const WORKBENCH_ASSET_CONTRACT_VERSION: 1;
