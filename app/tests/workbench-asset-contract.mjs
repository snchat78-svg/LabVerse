import assert from "node:assert/strict";
import {readFile} from "node:fs/promises";
import {
  allowsObjectTransform,
  canConnectWorkbenchAssets,
  resolveWorkbenchAsset,
  supportsWorkbenchAction,
  WORKBENCH_ASSET_CONTRACT_VERSION
} from "../src/workbenchAssetContract.js";

const inventory = JSON.parse(await readFile(new URL("../../dashboard/data/inventory.json", import.meta.url), "utf8"));
const subjects = ["physics", "chemistry", "biology"];
const allIds = new Set();
let totalRows = 0;
let registered3dModels = 0;
let honestPlaceholders = 0;
let vernierDescriptor = null;

assert.equal(WORKBENCH_ASSET_CONTRACT_VERSION, 1);

for (const subject of subjects) {
  const rows = [
    ...inventory.subjects[subject].inventory,
    ...inventory.subjects[subject].reagents
  ];
  for (const item of rows) {
    assert.ok(item.id, subject + ": catalogue row must retain source item ID");
    assert.equal(allIds.has(item.id), false, "source item ID must be globally unique: " + item.id);
    allIds.add(item.id);
    totalRows += 1;

    const descriptor = resolveWorkbenchAsset(item, subject);
    assert.equal(descriptor.schemaVersion, 1);
    assert.equal(descriptor.sourceItemId, item.id, "asset descriptor must retain exact catalogue ID");
    assert.equal(descriptor.subject, subject);
    assert.ok(Array.isArray(descriptor.allowedObjectTransforms));
    assert.ok(Array.isArray(descriptor.supportedActions));
    assert.ok(Array.isArray(descriptor.connectors));

    if (descriptor.visualStatus === "PROCEDURAL_3D_AVAILABLE") {
      registered3dModels += 1;
      assert.ok(descriptor.assetId, "modelled items require a stable asset ID");
      assert.equal(descriptor.modelKind, "PROCEDURAL_WEBGL");
      assert.equal(descriptor.modelProvenance.geometryOwnership, "LABVERSE_AUTHORED_PROCEDURAL_GEOMETRY");
      assert.equal(descriptor.modelProvenance.externalModelFile, false);
      assert.ok(descriptor.coordinateSystem);
      assert.equal(descriptor.coordinateSystem.scaleStatus, "ILLUSTRATIVE_NOT_CALIBRATED");
      assert.equal(descriptor.connectors.length, 0, "no connector until a model defines compatible ports");
      assert.equal(allowsObjectTransform(descriptor, "move"), true, "the registered Vernier model can move independently on the bench plane");
      assert.equal(allowsObjectTransform(descriptor, "rotate"), true, "the registered Vernier model can rotate independently from the camera");
      assert.equal(allowsObjectTransform(descriptor, "scale"), false);
      assert.equal(supportsWorkbenchAction(descriptor, "adjust-sample-dimension"), true);
      assert.equal(supportsWorkbenchAction(descriptor, "record-simulated-reading"), true);
      assert.equal(supportsWorkbenchAction(descriptor, "connect"), false);
      assert.match(descriptor.limitations.join(" "), /Object scaling and apparatus connections are not implemented/);
      vernierDescriptor = descriptor;
    } else {
      honestPlaceholders += 1;
      assert.equal(descriptor.visualStatus, "CANDIDATE_PLACEHOLDER");
      assert.equal(descriptor.assetId, null, "unmodelled rows must not receive invented asset IDs");
      assert.equal(descriptor.modelKind, "NONE");
      assert.equal(descriptor.coordinateSystem, null);
      assert.deepEqual(descriptor.allowedObjectTransforms, []);
      assert.deepEqual(descriptor.supportedActions, []);
      assert.deepEqual(descriptor.connectors, []);
      assert.match(descriptor.limitations.join(" "), /No 3D asset is registered/);
    }

    assert.equal(canConnectWorkbenchAssets(descriptor, descriptor), false,
      "an asset cannot connect to itself without explicit compatible distinct ports");
  }
}

assert.equal(totalRows, 515, "review the expected catalogue baseline before accepting a changed source set");
assert.equal(registered3dModels, 1, "only the implemented Vernier model is registered at this phase");
assert.equal(honestPlaceholders, 514, "other catalogue rows remain placeholders until modelled");
assert.ok(vernierDescriptor);
assert.equal(vernierDescriptor.assetId, "labverse.physics.vernier-caliper.procedural-webgl.v1");
assert.equal(vernierDescriptor.sourceItemId, "NCERT-PHY-KIT-003");

const candidateBeam = resolveWorkbenchAsset(
  inventory.subjects.physics.inventory.find(item => item.id === "NCERT-PHY-KIT-006"),
  "physics"
);
assert.equal(canConnectWorkbenchAssets(vernierDescriptor, candidateBeam), false,
  "a placeholder must never acquire a connection by inference");

const explicitLeft = {...candidateBeam, connectors:[{id:"left",kind:"lead-terminal",compatibleKinds:["circuit-socket"]}]};
const explicitRight = {...candidateBeam, sourceItemId:"synthetic-test-part", connectors:[{id:"right",kind:"circuit-socket",compatibleKinds:["lead-terminal"]}]};
assert.equal(canConnectWorkbenchAssets(explicitLeft, explicitRight), true,
  "reciprocal, explicitly declared connector compatibility should be permitted");

const oneSidedRight = {...explicitRight, connectors:[{id:"right",kind:"circuit-socket",compatibleKinds:[]}]};
assert.equal(canConnectWorkbenchAssets(explicitLeft, oneSidedRight), false,
  "one-sided connector compatibility must be rejected");

console.log("LabVerse reusable workbench asset contract: PASS");
console.log("Catalogue rows checked:", totalRows);
console.log("Registered interactive 3D models:", registered3dModels);
console.log("Explicit candidate placeholders:", honestPlaceholders);
console.log("Implicit/inferred connections allowed: 0");
