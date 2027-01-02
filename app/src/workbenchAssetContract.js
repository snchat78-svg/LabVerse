const VERNIER_SOURCE_ITEM_ID = "NCERT-PHY-KIT-003";
const VERNIER_ASSET_ID = "labverse.physics.vernier-caliper.procedural-webgl.v1";

const vernierAsset = Object.freeze({
  schemaVersion: 1,
  sourceItemId: VERNIER_SOURCE_ITEM_ID,
  assetId: VERNIER_ASSET_ID,
  subject: "physics",
  visualStatus: "PROCEDURAL_3D_AVAILABLE",
  displayLabel: "ORIGINAL PROCEDURAL 3D MODEL · VIRTUAL ONLY",
  modelKind: "PROCEDURAL_WEBGL",
  modelProvenance: {
    geometryOwnership: "LABVERSE_AUTHORED_PROCEDURAL_GEOMETRY",
    externalModelFile: false,
    sourceItemReference: "NCERT Physics kit manual 13164",
    sourceEvidenceStatus: "MANUAL_TEXT_INSPECTED",
    rightsNote: "No third-party model file or texture is used; the visible geometry is authored in this repository."
  },
  coordinateSystem: {
    unit: "illustrative_model_unit",
    scaleStatus: "ILLUSTRATIVE_NOT_CALIBRATED",
    pivot: [0, -0.85, 0],
    bounds: {
      min: [-2.85, -2.32, -0.84],
      max: [2.85, 0.58, 0.84]
    }
  },
  allowedObjectTransforms: ["move", "rotate"],
  cameraControls: ["orbit", "zoom", "reset-view"],
  supportedActions: ["adjust-sample-dimension", "record-simulated-reading"],
  connectors: [],
  limitations: [
    "The geometry is illustrative and is not a measured instrument drawing.",
    "Object translation is limited to the workbench plane and bounded by the interaction controls; object rotation is implemented. Object scaling and apparatus connections are not implemented.",
    "The 0.1–40.0 mm slider is a demonstration control interval, not a verified physical instrument range.",
    "Notebook transfer is labelled as a simulated observation."
  ]
});

function candidateDescriptor(item, subject) {
  return {
    schemaVersion: 1,
    sourceItemId: item.id,
    assetId: null,
    subject,
    visualStatus: "CANDIDATE_PLACEHOLDER",
    displayLabel: "CANDIDATE PLACEHOLDER · 3D MODEL NOT AVAILABLE",
    modelKind: "NONE",
    modelProvenance: {
      geometryOwnership: "NOT_MODELLED",
      externalModelFile: false,
      sourceItemReference: item.source ?? null,
      sourceEvidenceStatus: item.evidence ?? "NOT_RECORDED",
      rightsNote: "Catalogue presence does not establish a 3D model, current stock, licence or physical-use permission."
    },
    coordinateSystem: null,
    allowedObjectTransforms: [],
    cameraControls: [],
    supportedActions: [],
    connectors: [],
    limitations: [
      "No 3D asset is registered for this stockroom item.",
      "Do not infer dimensions, physical behaviour, compatibility or a scientific result from the catalogue row."
    ]
  };
}

/** Resolve catalogue identity to a registered model, or an honest placeholder. */
export function resolveWorkbenchAsset(item, subject) {
  if (item?.id === VERNIER_SOURCE_ITEM_ID && subject === "physics" && item.type === "apparatus") {
    return {
      ...vernierAsset,
      modelProvenance: {
        ...vernierAsset.modelProvenance,
        sourceItemReference: item.source ?? vernierAsset.modelProvenance.sourceItemReference,
        sourceEvidenceStatus: item.evidence ?? vernierAsset.modelProvenance.sourceEvidenceStatus
      },
      connectors: []
    };
  }
  return candidateDescriptor(item, subject);
}

export function supportsWorkbenchAction(asset, action) {
  return asset.supportedActions.includes(action);
}

export function allowsObjectTransform(asset, transform) {
  return asset.allowedObjectTransforms.includes(transform);
}

/** Connections require reciprocal compatibility declared by both model ports. */
export function canConnectWorkbenchAssets(left, right) {
  if (!left || !right || left === right) return false;
  return left.connectors.some(leftPort =>
    right.connectors.some(rightPort =>
      leftPort.kind !== rightPort.kind &&
      leftPort.compatibleKinds.includes(rightPort.kind) &&
      rightPort.compatibleKinds.includes(leftPort.kind)
    )
  );
}

export const WORKBENCH_ASSET_CONTRACT_VERSION = 1;
