export const VERNIER_PLACEMENT_GAP = 0.28;
export const VERNIER_PLACEMENT_MARGIN = 0.28;
export const VERNIER_SCENE_TABLE_TOP = -2.16;
export const VERNIER_SCENE_DEPTH = 7.2;
const MODEL_HALF_X = 2.85;
const MODEL_HALF_Z = 0.84;

export function isSceneTransform(value) {
  return Boolean(value && typeof value === "object" &&
    Number.isFinite(value.x) && Number.isFinite(value.z) &&
    Number.isFinite(value.rotationDeg) &&
    Math.abs(value.x) <= 100 && Math.abs(value.z) <= 20 &&
    value.rotationDeg >= -180 && value.rotationDeg <= 180);
}
export function getDefaultSceneTransform(index) {
  const safeIndex = Math.max(0, Math.floor(index));
  if (safeIndex === 0) return {x:0, z:0, rotationDeg:0};
  const column = Math.ceil(safeIndex / 2);
  return {x:column * 6.2 * (safeIndex % 2 === 1 ? 1 : -1), z:0, rotationDeg:0};
}
export function getRotatedSceneFootprint(rotationDeg) {
  const angle = Number(rotationDeg) * Math.PI / 180;
  const cosine = Math.abs(Math.cos(angle));
  const sine = Math.abs(Math.sin(angle));
  return {halfX:cosine * MODEL_HALF_X + sine * MODEL_HALF_Z, halfZ:sine * MODEL_HALF_X + cosine * MODEL_HALF_Z};
}
export function getWorkbenchDeskSize(instanceCount = 1) {
  const count = Math.max(1, Math.floor(Number(instanceCount) || 1));
  // Keep one future instrument slot available so the learner can drop a second model
  // onto the visible desk without needing a resize gesture first.
  const layoutSlots = Math.max(2, count + 1);
  const maxDefaultX = Math.ceil(Math.max(0, layoutSlots - 1) / 2) * 6.2;
  const width = Math.max(6.8, 2 * (maxDefaultX + MODEL_HALF_X + VERNIER_PLACEMENT_MARGIN));
  return {width, depth:VERNIER_SCENE_DEPTH};
}
export function clampSceneTransformToDesk(transform, instanceCount = 1) {
  if (!isSceneTransform(transform)) return null;
  const desk = getWorkbenchDeskSize(instanceCount);
  const footprint = getRotatedSceneFootprint(transform.rotationDeg);
  const maxX = Math.max(0, desk.width / 2 - footprint.halfX - VERNIER_PLACEMENT_MARGIN);
  const maxZ = Math.max(0, desk.depth / 2 - footprint.halfZ - VERNIER_PLACEMENT_MARGIN);
  return {x:Math.max(-maxX,Math.min(maxX,transform.x)),z:Math.max(-maxZ,Math.min(maxZ,transform.z)),rotationDeg:transform.rotationDeg};
}
export function canPlaceSceneTransform(transform, siblingTransforms = [], instanceCount = siblingTransforms.length + 1) {
  if (!isSceneTransform(transform)) return false;
  const clamped = clampSceneTransformToDesk(transform, instanceCount);
  if (!clamped || Math.abs(clamped.x-transform.x)>1e-6 || Math.abs(clamped.z-transform.z)>1e-6) return false;
  const footprint = getRotatedSceneFootprint(clamped.rotationDeg);
  for (const sibling of siblingTransforms) {
    if (!isSceneTransform(sibling)) return false;
    const other = getRotatedSceneFootprint(sibling.rotationDeg);
    const separatedX = Math.abs(clamped.x-sibling.x) >= footprint.halfX+other.halfX+VERNIER_PLACEMENT_GAP;
    const separatedZ = Math.abs(clamped.z-sibling.z) >= footprint.halfZ+other.halfZ+VERNIER_PLACEMENT_GAP;
    if (!separatedX && !separatedZ) return false;
  }
  return true;
}
function normalize3(v){const m=Math.hypot(v[0],v[1],v[2])||1;return [v[0]/m,v[1]/m,v[2]/m];}
function subtract3(a,b){return [a[0]-b[0],a[1]-b[1],a[2]-b[2]];}
function cross3(a,b){return [a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];}
function dot3(a,b){return a[0]*b[0]+a[1]*b[1]+a[2]*b[2];}
function lookAt(eye,centre,up){
 const z=normalize3(subtract3(eye,centre)),x=normalize3(cross3(up,z)),y=cross3(z,x);
 return new Float32Array([x[0],y[0],z[0],0,x[1],y[1],z[1],0,x[2],y[2],z[2],0,-dot3(x,eye),-dot3(y,eye),-dot3(z,eye),1]);
}
function perspective(fov,aspect,near,far){
 const f=1/Math.tan(fov/2),r=1/(near-far);
 return new Float32Array([f/aspect,0,0,0,0,f,0,0,0,0,(far+near)*r,-1,0,0,2*far*near*r,0]);
}
function multiply4(a,b){
 const o=new Float32Array(16);
 for(let c=0;c<4;c++)for(let r=0;r<4;r++)o[c*4+r]=a[r]*b[c*4]+a[4+r]*b[c*4+1]+a[8+r]*b[c*4+2]+a[12+r]*b[c*4+3];
 return o;
}
function invert4(a){
 const o=new Float32Array(16),a00=a[0],a01=a[1],a02=a[2],a03=a[3],a10=a[4],a11=a[5],a12=a[6],a13=a[7],
 a20=a[8],a21=a[9],a22=a[10],a23=a[11],a30=a[12],a31=a[13],a32=a[14],a33=a[15];
 const b00=a00*a11-a01*a10,b01=a00*a12-a02*a10,b02=a00*a13-a03*a10,b03=a01*a12-a02*a11,b04=a01*a13-a03*a11,b05=a02*a13-a03*a12,
 b06=a20*a31-a21*a30,b07=a20*a32-a22*a30,b08=a20*a33-a23*a30,b09=a21*a32-a22*a31,b10=a21*a33-a23*a31,b11=a22*a33-a23*a32;
 let d=b00*b11-b01*b10+b02*b09+b03*b08-b04*b07+b05*b06;if(!d)return null;d=1/d;
 o[0]=(a11*b11-a12*b10+a13*b09)*d;o[1]=(a02*b10-a01*b11-a03*b09)*d;o[2]=(a31*b05-a32*b04+a33*b03)*d;o[3]=(a22*b04-a21*b05-a23*b03)*d;
 o[4]=(a12*b08-a10*b11-a13*b07)*d;o[5]=(a00*b11-a02*b08+a03*b07)*d;o[6]=(a32*b02-a30*b05-a33*b01)*d;o[7]=(a20*b05-a22*b02+a23*b01)*d;
 o[8]=(a10*b10-a11*b08+a13*b06)*d;o[9]=(a01*b08-a00*b10-a03*b06)*d;o[10]=(a30*b04-a31*b02+a33*b00)*d;o[11]=(a21*b02-a20*b04-a23*b00)*d;
 o[12]=(a11*b07-a10*b09-a12*b06)*d;o[13]=(a00*b09-a01*b07+a02*b06)*d;o[14]=(a31*b01-a30*b03-a32*b00)*d;o[15]=(a20*b03-a21*b01+a22*b00)*d;return o;
}
function unproject(inv,x,y,z){
 const w=inv[3]*x+inv[7]*y+inv[11]*z+inv[15];if(!Number.isFinite(w)||Math.abs(w)<1e-9)return null;
 return [(inv[0]*x+inv[4]*y+inv[8]*z+inv[12])/w,(inv[1]*x+inv[5]*y+inv[9]*z+inv[13])/w,(inv[2]*x+inv[6]*y+inv[10]*z+inv[14])/w];
}
/** Project a real viewport drop ray onto the illustrative horizontal workbench plane. */
export function screenToWorkbenchPlane(clientX,clientY,rect,camera,instanceCount=1){
 if(!rect||![rect.left,rect.top,rect.width,rect.height].every(Number.isFinite)||rect.width<=0||rect.height<=0)return null;
 const {yaw=-0.62,pitch=0.44,zoom=1}=camera??{};if(![yaw,pitch,zoom].every(Number.isFinite)||zoom<=0)return null;
 const desk=getWorkbenchDeskSize(instanceCount),distance=(8.6+Math.max(0,desk.width-6.8)*0.55)/zoom;
 const eye=[Math.sin(yaw)*distance,Math.sin(pitch)*distance,Math.cos(yaw)*distance];
 const inv=invert4(multiply4(perspective(43*Math.PI/180,rect.width/rect.height,0.1,80),lookAt(eye,[0,-0.76,0],[0,1,0])));
 if(!inv)return null;
 const nx=((clientX-rect.left)/rect.width)*2-1,ny=1-((clientY-rect.top)/rect.height)*2;
 const near=unproject(inv,nx,ny,-1),far=unproject(inv,nx,ny,1);if(!near||!far)return null;
 const dir=subtract3(far,near);if(Math.abs(dir[1])<1e-8)return null;
 const t=(VERNIER_SCENE_TABLE_TOP-near[1])/dir[1];if(!Number.isFinite(t)||t<0)return null;
 const point=[near[0]+dir[0]*t,VERNIER_SCENE_TABLE_TOP,near[2]+dir[2]*t];if(!point.every(Number.isFinite))return null;
 return {x:Math.max(-desk.width/2+0.25,Math.min(desk.width/2-0.25,point[0])),z:Math.max(-desk.depth/2+0.25,Math.min(desk.depth/2-0.25,point[2]))};
}
