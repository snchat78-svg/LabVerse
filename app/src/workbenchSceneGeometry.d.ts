export type SceneTransform = {x:number;z:number;rotationDeg:number};
export type SceneFootprint = {halfX:number;halfZ:number};
export type WorkbenchDeskSize = {width:number;depth:number};
export type WorkbenchPlanePoint = {x:number;z:number};
export type WorkbenchCamera = {yaw:number;pitch:number;zoom:number};
export type WorkbenchViewportRect = {left:number;top:number;width:number;height:number};

export const VERNIER_PLACEMENT_GAP:number;
export const VERNIER_PLACEMENT_MARGIN:number;
export const VERNIER_SCENE_TABLE_TOP:number;
export const VERNIER_SCENE_DEPTH:number;

export function isSceneTransform(value:unknown):value is SceneTransform;
export function getDefaultSceneTransform(index:number):SceneTransform;
export function getRotatedSceneFootprint(rotationDeg:number):SceneFootprint;
export function getWorkbenchDeskSize(instanceCount?:number):WorkbenchDeskSize;
export function clampSceneTransformToDesk(transform:SceneTransform,instanceCount?:number):SceneTransform|null;
export function canPlaceSceneTransform(transform:SceneTransform,siblingTransforms?:SceneTransform[],instanceCount?:number):boolean;
export function screenToWorkbenchPlane(
  clientX:number,
  clientY:number,
  rect:WorkbenchViewportRect,
  camera:WorkbenchCamera,
  instanceCount?:number
):WorkbenchPlanePoint|null;
