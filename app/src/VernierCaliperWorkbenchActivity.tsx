import { useEffect, useRef, useState } from "react";
type SceneGeometryApi = typeof import("./workbenchSceneGeometry.js");
import { calculateVernierReading, formatMeasurement } from "./VernierCaliperCoreCalculator";
import { createInstrumentTransfer, type InstrumentTransferHandler } from "./instrumentTransfer";

const vernierWorkbenchCss = String.raw`/* Original interactive WebGL Vernier-caliper workbench. */
.bench-featured-launch{display:grid;gap:7px;margin:13px auto 0;max-width:360px;padding:13px;border:1px solid #d8e9e5;border-radius:10px;background:#f5fbf8;text-align:left}
.bench-featured-launch strong{font-size:11px;color:#24465b}
.bench-featured-launch span{font-size:10px;color:#668094}
.bench-featured-launch button{justify-self:start;font-size:10px}
.vernier-3d-practical{margin-top:16px;padding:15px;border:1px solid #263849;border-radius:13px;background:#101b29;color:#eaf1f6;min-width:0}
.vernier-3d-heading{display:flex;justify-content:space-between;align-items:flex-start;gap:12px;margin-bottom:12px}
.vernier-3d-heading .eyebrow{color:#70c4b2}
.vernier-3d-heading h3{margin:5px 0;color:#f0f5f8;font-size:17px;line-height:1.3}
.vernier-3d-heading p{margin:0;color:#aabac7;font-size:11px;line-height:1.55}
.vernier-3d-status{flex:0 0 auto;border:1px solid #286f69;border-radius:20px;padding:5px 9px;color:#86e0cc;font-size:8px;font-weight:900;letter-spacing:1px}
.vernier-3d-layout{display:grid;grid-template-columns:minmax(0,1.25fr) minmax(235px,.75fr);gap:12px;align-items:stretch}
.vernier-3d-viewport{min-width:0;overflow:hidden;border:1px solid #263d50;border-radius:10px;background:#0b1420}
.vernier-3d-canvas-wrap{position:relative;min-height:260px;touch-action:none;user-select:none}
.vernier-3d-canvas{display:block;width:100%;height:300px;outline:none;touch-action:none;pointer-events:none;cursor:grab}
.vernier-3d-canvas:active{cursor:grabbing}
.vernier-3d-renderer-message{position:absolute;inset:auto 10px 10px;padding:9px 11px;border:1px solid #466073;border-radius:8px;background:#142536;color:#e4edf3;font-size:10px;line-height:1.5}
.vernier-3d-viewport-footer{display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;padding:8px 10px;border-top:1px solid #233748;color:#8fa4b4;font-size:9px}
.vernier-3d-viewport-footer button{border:1px solid #3a5367;border-radius:6px;background:#1b3043;color:#e7eef4;padding:6px 8px;font-size:9px;cursor:pointer}
.vernier-3d-mode-controls{display:flex;gap:6px;flex-wrap:wrap;padding:8px 10px 0}
.vernier-3d-mode-controls button{border:1px solid #3a5367;border-radius:7px;background:#1b3043;color:#dbe6ee;padding:7px 10px;font-size:9px;cursor:pointer}
.vernier-3d-mode-controls button[aria-pressed="true"]{border-color:#4caa9b;background:#1d4a4a;color:#a9f0df}
.vernier-3d-object-reset{font-size:9px;padding:7px 10px}
.vernier-3d-legend{display:flex;gap:12px;flex-wrap:wrap;padding:0 10px 10px;color:#9fb0be;font-size:9px}
.vernier-3d-legend span{display:flex;align-items:center;gap:5px}
.vernier-3d-legend i{display:inline-block;width:8px;height:8px;border-radius:50%}
.vernier-3d-legend .legend-steel{background:#a9bac8}
.vernier-3d-legend .legend-gold{background:#f5b947}
.vernier-3d-legend .legend-sample{background:#22b9a8}
.vernier-3d-controls{display:grid;align-content:start;gap:10px;min-width:0}
.vernier-3d-live-reading{display:grid;gap:4px;padding:13px;border:1px solid #25584f;border-radius:9px;background:#142c30}
.vernier-3d-live-reading>span{color:#83cbbb;font-size:8px;font-weight:900;letter-spacing:1.2px}
.vernier-3d-reading{color:#81e0c9;font-size:29px;font-weight:900;line-height:1.15;font-variant-numeric:tabular-nums}
.vernier-3d-live-reading small{color:#a7bbb9;font-size:9px}
.vernier-3d-jaw-control{display:grid;gap:8px;padding:12px;border:1px solid #304457;border-radius:9px;background:#152536;color:#d9e4eb;font-size:10px}
.vernier-3d-jaw-control>span{line-height:1.4}
.vernier-3d-jaw-control>strong{color:#f5c56c;font-size:16px;font-variant-numeric:tabular-nums}
.vernier-3d-jaw-control input{width:100%;accent-color:#22b9a8}
.vernier-3d-jaw-control small{color:#9dafbd;font-size:9px;line-height:1.5}
.vernier-3d-scale-readings{display:grid;grid-template-columns:1fr 1fr;gap:6px}
.vernier-3d-scale-readings>div{display:grid;gap:4px;padding:9px;border:1px solid #2a3e50;border-radius:8px;background:#142333}
.vernier-3d-scale-readings>div:last-child{grid-column:1/-1}
.vernier-3d-scale-readings span{color:#a6b6c2;font-size:9px}
.vernier-3d-scale-readings strong{color:#edf3f7;font-size:12px;font-variant-numeric:tabular-nums}
.vernier-3d-instructions{padding:10px;border-left:3px solid #4b988c;border-radius:5px;background:#172b39}
.vernier-3d-instructions strong{color:#d9eee9;font-size:10px}
.vernier-3d-instructions p{margin:5px 0 0;color:#aabac5;font-size:9px;line-height:1.5}
.vernier-3d-record{width:100%;padding:10px;font-size:10px}
.vernier-3d-record:disabled{opacity:.45;cursor:not-allowed}
.vernier-3d-trial{color:#9fb1bf;font-size:9px}
.vernier-3d-disclosure{margin:11px 0 0;padding-top:9px;border-top:1px solid #2b4051;color:#9eafbc;font-size:9px;line-height:1.55}
@media(max-width:760px){
  .vernier-3d-practical{padding:11px}
  .vernier-3d-layout{grid-template-columns:minmax(0,1fr)}
  .vernier-3d-canvas{height:260px}
  .vernier-3d-heading h3{font-size:15px}
  .vernier-3d-controls{grid-template-columns:minmax(0,1fr)}
  .vernier-3d-reading{font-size:27px}
}
.vernier-3d-instance-list{display:flex;gap:6px;flex-wrap:wrap;padding:8px 10px}
.vernier-3d-instance-list button{border:1px solid #3a5367;border-radius:7px;background:#142536;color:#c7d8e4;padding:7px 10px;font-size:9px;cursor:pointer}
.vernier-3d-instance-list button[aria-pressed="true"]{border-color:#4caa9b;background:#1d4a4a;color:#a9f0df}
.vernier-3d-drop-message{position:absolute;inset:12px 12px auto;padding:10px;border:1px dashed #70d3bd;border-radius:8px;background:#163d3de8;color:#baf6e8;text-align:center;font-size:11px;font-weight:800;pointer-events:none}
.vernier-3d-canvas-wrap.drag-over{outline:2px dashed #70d3bd;outline-offset:-7px;background:#122b36}
.vernier-3d-empty-state{padding:16px;border:1px dashed #3b6372;border-radius:9px;background:#142536;color:#e0edf3}
.vernier-3d-empty-state strong{font-size:11px}
.vernier-3d-empty-state p{font-size:10px;line-height:1.6;color:#a7bac7}`;


type Vec3 = [number, number, number];
type Colour = [number, number, number];
type RenderInstance = {sampleDimensionMm:number;transform:{x:number;z:number;rotationDeg:number}};
type DrawScene = (instances:RenderInstance[],yaw:number,pitch:number,zoom:number)=>void;

const getRenderDeskSize = (instanceCount:number) => {
  const slots=Math.max(2,Math.max(1,Math.floor(instanceCount))+1);
  return {width:Math.max(6.8,2*(Math.ceil(Math.max(0,slots-1)/2)*6.2+2.85+0.28)),depth:7.2};
};
const SCALE_PER_MM = 0.05;
const FIXED_JAW_FACE_X = -2;
const VERNIER_DIVISIONS = 10;
const OBJECT_DRAG_SENSITIVITY_X = 0.012;
const OBJECT_DRAG_SENSITIVITY_Z = 0.008;
const MODEL_ASSET_ID = "labverse.physics.vernier-caliper.procedural-webgl.v1";
const SOURCE_ITEM_ID = "NCERT-PHY-KIT-003";
const steel: Colour = [0.63, 0.70, 0.77];
const brightSteel: Colour = [0.81, 0.86, 0.89];
const darkSteel: Colour = [0.23, 0.31, 0.40];
const scaleInk: Colour = [0.035, 0.075, 0.12];
const gold: Colour = [0.96, 0.68, 0.20];
const sampleColour: Colour = [0.13, 0.72, 0.66];
const tableColour: Colour = [0.045, 0.075, 0.11];
const gridColour: Colour = [0.11, 0.17, 0.23];

function pushTriangle(output: number[], a: Vec3, b: Vec3, c: Vec3, normal: Vec3, colour: Colour) {
  for (const point of [a, b, c]) output.push(...point, ...normal, ...colour);
}

function addBox(output: number[], centre: Vec3, size: Vec3, colour: Colour) {
  const [x, y, z] = centre;
  const [hx, hy, hz] = size.map(value => value / 2) as Vec3;
  const faces: Array<{normal: Vec3; points: Vec3[]}> = [
    {normal: [1, 0, 0], points: [[x + hx, y - hy, z - hz], [x + hx, y + hy, z - hz], [x + hx, y + hy, z + hz], [x + hx, y - hy, z + hz]]},
    {normal: [-1, 0, 0], points: [[x - hx, y - hy, z + hz], [x - hx, y + hy, z + hz], [x - hx, y + hy, z - hz], [x - hx, y - hy, z - hz]]},
    {normal: [0, 1, 0], points: [[x - hx, y + hy, z - hz], [x - hx, y + hy, z + hz], [x + hx, y + hy, z + hz], [x + hx, y + hy, z - hz]]},
    {normal: [0, -1, 0], points: [[x - hx, y - hy, z + hz], [x - hx, y - hy, z - hz], [x + hx, y - hy, z - hz], [x + hx, y - hy, z + hz]]},
    {normal: [0, 0, 1], points: [[x - hx, y - hy, z + hz], [x + hx, y - hy, z + hz], [x + hx, y + hy, z + hz], [x - hx, y + hy, z + hz]]},
    {normal: [0, 0, -1], points: [[x + hx, y - hy, z - hz], [x - hx, y - hy, z - hz], [x - hx, y + hy, z - hz], [x + hx, y + hy, z - hz]]}
  ];
  for (const face of faces) {
    const [p0, p1, p2, p3] = face.points;
    pushTriangle(output, p0, p1, p2, face.normal, colour);
    pushTriangle(output, p0, p2, p3, face.normal, colour);
  }
}

function addCylinderZ(output: number[], centre: Vec3, radius: number, length: number, colour: Colour, segments = 32) {
  const [cx, cy, cz] = centre;
  const z0 = cz - length / 2;
  const z1 = cz + length / 2;
  for (let index = 0; index < segments; index += 1) {
    const angle0 = (index / segments) * Math.PI * 2;
    const angle1 = ((index + 1) / segments) * Math.PI * 2;
    const middle = (angle0 + angle1) / 2;
    const normal: Vec3 = [Math.cos(middle), Math.sin(middle), 0];
    const a: Vec3 = [cx + radius * Math.cos(angle0), cy + radius * Math.sin(angle0), z0];
    const b: Vec3 = [cx + radius * Math.cos(angle1), cy + radius * Math.sin(angle1), z0];
    const c: Vec3 = [b[0], b[1], z1];
    const d: Vec3 = [a[0], a[1], z1];
    pushTriangle(output, a, b, c, normal, colour);
    pushTriangle(output, a, c, d, normal, colour);
    pushTriangle(output, [cx, cy, z0], b, a, [0, 0, -1], colour);
    pushTriangle(output, [cx, cy, z1], d, c, [0, 0, 1], colour);
  }
}

function addCylinderY(output: number[], centre: Vec3, radius: number, height: number, colour: Colour, segments = 24) {
  const [cx, cy, cz] = centre;
  const y0 = cy - height / 2;
  const y1 = cy + height / 2;
  for (let index = 0; index < segments; index += 1) {
    const angle0 = (index / segments) * Math.PI * 2;
    const angle1 = ((index + 1) / segments) * Math.PI * 2;
    const middle = (angle0 + angle1) / 2;
    const normal: Vec3 = [Math.cos(middle), 0, Math.sin(middle)];
    const a: Vec3 = [cx + radius * Math.cos(angle0), y0, cz + radius * Math.sin(angle0)];
    const b: Vec3 = [cx + radius * Math.cos(angle1), y0, cz + radius * Math.sin(angle1)];
    const c: Vec3 = [b[0], y1, b[2]];
    const d: Vec3 = [a[0], y1, a[2]];
    pushTriangle(output, a, b, c, normal, colour);
    pushTriangle(output, a, c, d, normal, colour);
    pushTriangle(output, [cx, y0, cz], a, b, [0, -1, 0], colour);
    pushTriangle(output, [cx, y1, cz], c, d, [0, 1, 0], colour);
  }
}

function buildCaliperObjectGeometry(dimensionMm:number,coincidence:number,objectX:number,objectZ:number,objectRotation:number):number[]{
  const output:number[]=[];
  const instrumentVertexStart=output.length;
  const gap = dimensionMm * SCALE_PER_MM;
  const movingFaceX = FIXED_JAW_FACE_X + gap;
  // Original LabVerse low-poly instrument geometry; no third-party model or texture is used.
  addBox(output, [-0.76, 0, 0], [2.92, 0.16, 0.38], steel);
  addBox(output, [-0.76, 0.091, 0], [2.82, 0.025, 0.30], brightSteel);
  addBox(output, [-2.08, -1.0, 0], [0.16, 2.0, 0.38], steel);
  addBox(output, [-2.08, 0.38, 0], [0.16, 0.72, 0.34], steel);
  addBox(output, [-2.0, -1.0, 0.205], [0.018, 1.74, 0.018], darkSteel);

  for (let index = 0; index <= 40; index += 1) {
    const x = FIXED_JAW_FACE_X + index * SCALE_PER_MM;
    const height = index % 10 === 0 ? 0.105 : index % 5 === 0 ? 0.078 : 0.045;
    addBox(output, [x, 0.145, 0.155], [0.012, height, 0.014], scaleInk);
  }

  addBox(output, [movingFaceX + 0.28, 0.205, 0], [0.60, 0.24, 0.44], darkSteel);
  addBox(output, [movingFaceX + 0.28, 0.337, 0], [0.57, 0.035, 0.36], brightSteel);
  addBox(output, [movingFaceX + 0.08, -1.0, 0], [0.16, 2.0, 0.38], steel);
  addBox(output, [movingFaceX + 0.08, 0.38, 0], [0.16, 0.72, 0.34], steel);
  addBox(output, [movingFaceX, -1.0, 0.205], [0.018, 1.74, 0.018], darkSteel);
  addCylinderY(output, [movingFaceX + 0.28, 0.42, 0], 0.075, 0.16, brightSteel);
  addCylinderY(output, [movingFaceX + 0.28, 0.515, 0], 0.095, 0.055, darkSteel);
  addBox(output, [movingFaceX + 0.50, 0.20, -0.01], [0.20, 0.10, 0.17], steel);

  // 10 VSD = 9 MSD for the direct-vernier demonstration. Highlight the live coincidence.
  for (let index = 0; index <= VERNIER_DIVISIONS; index += 1) {
    const x = movingFaceX + index * (SCALE_PER_MM * 0.9);
    const tickColour = index === coincidence ? gold : scaleInk;
    const height = index === 0 || index === VERNIER_DIVISIONS || index % 5 === 0 ? 0.092 : 0.052;
    addBox(output, [x, 0.36, 0.145], [0.010, height, 0.014], tickColour);
  }

  addBox(output, [0.69, -0.005, -0.025], [0.64, 0.045, 0.075], brightSteel);
  addBox(output, [1.02, -0.005, -0.025], [0.06, 0.13, 0.15], darkSteel);
  if (dimensionMm > 0) {
    const radius = Math.max(gap / 2, 0.035);
    addCylinderZ(output, [FIXED_JAW_FACE_X + gap / 2, -1.14, 0.235], radius, 0.34, sampleColour);
  }
  // Transform the instrument and sample together; keep the workbench surface fixed.
  const cosine = Math.cos(objectRotation);
  const sine = Math.sin(objectRotation);
  const pivotX = -0.1;
  const pivotZ = 0;
  for (let index = instrumentVertexStart; index < output.length; index += 9) {
    const relativeX = output[index] - pivotX;
    const relativeZ = output[index + 2] - pivotZ;
    output[index] = pivotX + relativeX * cosine + relativeZ * sine + objectX;
    output[index + 2] = pivotZ - relativeX * sine + relativeZ * cosine + objectZ;
    const normalX = output[index + 3];
    const normalZ = output[index + 5];
    output[index + 3] = normalX * cosine + normalZ * sine;
    output[index + 5] = -normalX * sine + normalZ * cosine;
  }
  return output;
}
function buildCaliperScene(instances:RenderInstance[]):Float32Array{
  const output:number[]=[];
  const desk=getRenderDeskSize(instances.length||1);
  const tableTop=-2.16;
  addBox(output,[0,tableTop-0.07,0],[desk.width,0.14,desk.depth],tableColour);
  const xLines=Math.floor((desk.width/2-0.15)/0.25);
  const zLines=Math.floor((desk.depth/2-0.15)/0.25);
  for(let index=-xLines;index<=xLines;index+=1)
    addBox(output,[index*0.25,tableTop+0.006,0],[0.006,0.008,desk.depth-0.15],gridColour);
  for(let index=-zLines;index<=zLines;index+=1)
    addBox(output,[0,tableTop+0.007,index*0.25],[desk.width-0.15,0.008,0.006],gridColour);
  for(const instance of instances){
    const normalized=Math.round(instance.sampleDimensionMm*10)/10;
    const fraction=normalized-Math.floor(normalized+1e-8);
    const coincidence=Math.min(VERNIER_DIVISIONS-1,Math.round(fraction*VERNIER_DIVISIONS));
    output.push(...buildCaliperObjectGeometry(instance.sampleDimensionMm,coincidence,
      instance.transform.x,instance.transform.z,instance.transform.rotationDeg*Math.PI/180));
  }
  return new Float32Array(output);
}
function normalize(vector: Vec3): Vec3 {
  const magnitude = Math.hypot(...vector) || 1;
  return [vector[0] / magnitude, vector[1] / magnitude, vector[2] / magnitude];
}
function subtract(a: Vec3, b: Vec3): Vec3 {
  return [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
}
function dot(a: Vec3, b: Vec3): number {
  return a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
}
function cross(a: Vec3, b: Vec3): Vec3 {
  return [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
}
function lookAt(eye: Vec3, centre: Vec3, up: Vec3): Float32Array {
  const z = normalize(subtract(eye, centre));
  const x = normalize(cross(up, z));
  const y = cross(z, x);
  return new Float32Array([
    x[0], y[0], z[0], 0,
    x[1], y[1], z[1], 0,
    x[2], y[2], z[2], 0,
    -dot(x, eye), -dot(y, eye), -dot(z, eye), 1
  ]);
}
function perspective(fieldOfView: number, aspect: number, near: number, far: number): Float32Array {
  const focal = 1 / Math.tan(fieldOfView / 2);
  const range = 1 / (near - far);
  return new Float32Array([
    focal / aspect, 0, 0, 0,
    0, focal, 0, 0,
    0, 0, (far + near) * range, -1,
    0, 0, 2 * far * near * range, 0
  ]);
}
function multiply4(a: Float32Array, b: Float32Array): Float32Array {
  const result = new Float32Array(16);
  for (let column = 0; column < 4; column += 1) {
    for (let row = 0; row < 4; row += 1) {
      result[column * 4 + row] =
        a[row] * b[column * 4] +
        a[4 + row] * b[column * 4 + 1] +
        a[8 + row] * b[column * 4 + 2] +
        a[12 + row] * b[column * 4 + 3];
    }
  }
  return result;
}
function compileShader(gl: WebGLRenderingContext, type: number, source: string): WebGLShader {
  const shader = gl.createShader(type);
  if (!shader) throw new Error("WebGL could not allocate a shader.");
  gl.shaderSource(shader, source);
  gl.compileShader(shader);
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    const message = gl.getShaderInfoLog(shader) || "Unknown shader compilation error.";
    gl.deleteShader(shader);
    throw new Error(message);
  }
  return shader;
}
const vertexShaderSource = [
  "attribute vec3 aPosition;", "attribute vec3 aNormal;", "attribute vec3 aColour;",
  "uniform mat4 uMvp;", "uniform mat4 uView;", "varying vec3 vNormal;", "varying vec3 vColour;",
  "void main() {",
  "  gl_Position = uMvp * vec4(aPosition, 1.0);",
  "  vNormal = normalize(mat3(uView) * aNormal);",
  "  vColour = aColour;",
  "}"
].join("\n");
const fragmentShaderSource = [
  "precision mediump float;", "varying vec3 vNormal;", "varying vec3 vColour;",
  "void main() {",
  "  vec3 lightDirection = normalize(vec3(-0.35, 0.78, 0.52));",
  "  float diffuse = max(dot(normalize(vNormal), lightDirection), 0.0);",
  "  float lighting = 0.34 + diffuse * 0.72;",
  "  gl_FragColor = vec4(vColour * lighting, 1.0);",
  "}"
].join("\n");

function makeDrawScene(canvas: HTMLCanvasElement, gl: WebGLRenderingContext): DrawScene {
  const vertexShader = compileShader(gl, gl.VERTEX_SHADER, vertexShaderSource);
  const fragmentShader = compileShader(gl, gl.FRAGMENT_SHADER, fragmentShaderSource);
  const program = gl.createProgram();
  if (!program) throw new Error("WebGL could not allocate a rendering program.");
  gl.attachShader(program, vertexShader);
  gl.attachShader(program, fragmentShader);
  gl.linkProgram(program);
  gl.deleteShader(vertexShader);
  gl.deleteShader(fragmentShader);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
    const message = gl.getProgramInfoLog(program) || "Unknown WebGL program link error.";
    gl.deleteProgram(program);
    throw new Error(message);
  }
  const buffer = gl.createBuffer();
  if (!buffer) throw new Error("WebGL could not allocate a scene buffer.");
  const positionLocation = gl.getAttribLocation(program, "aPosition");
  const normalLocation = gl.getAttribLocation(program, "aNormal");
  const colourLocation = gl.getAttribLocation(program, "aColour");
  const mvpLocation = gl.getUniformLocation(program, "uMvp");
  const viewLocation = gl.getUniformLocation(program, "uView");

  const draw:DrawScene=(instances,yaw,pitch,zoom)=>{
    const rect=canvas.getBoundingClientRect();
    const ratio=Math.min(window.devicePixelRatio||1,1.75);
    const width=Math.max(1,Math.round(rect.width*ratio));
    const height=Math.max(1,Math.round(rect.height*ratio));
    if(canvas.width!==width)canvas.width=width;
    if(canvas.height!==height)canvas.height=height;
    gl.viewport(0,0,width,height);
    gl.clearColor(0.035,0.055,0.085,1);
    gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);
    gl.enable(gl.DEPTH_TEST);gl.disable(gl.CULL_FACE);gl.useProgram(program);
    const desk=getRenderDeskSize(instances.length||1);
    const distance=(8.6+Math.max(0,desk.width-6.8)*0.55)/zoom;
    const eye:Vec3=[Math.sin(yaw)*distance,Math.sin(pitch)*distance,Math.cos(yaw)*distance];
    const view=lookAt(eye,[0,-0.76,0],[0,1,0]);
    const projection=perspective(43*Math.PI/180,width/height,0.1,80);
    const mvp=multiply4(projection,view);
    gl.uniformMatrix4fv(mvpLocation,false,mvp);
    gl.uniformMatrix4fv(viewLocation,false,view);
    const vertices=buildCaliperScene(instances);
    gl.bindBuffer(gl.ARRAY_BUFFER,buffer);
    gl.bufferData(gl.ARRAY_BUFFER,vertices,gl.DYNAMIC_DRAW);
    const stride=9*Float32Array.BYTES_PER_ELEMENT;
    gl.enableVertexAttribArray(positionLocation);
    gl.vertexAttribPointer(positionLocation,3,gl.FLOAT,false,stride,0);
    gl.enableVertexAttribArray(normalLocation);
    gl.vertexAttribPointer(normalLocation,3,gl.FLOAT,false,stride,3*Float32Array.BYTES_PER_ELEMENT);
    gl.enableVertexAttribArray(colourLocation);
    gl.vertexAttribPointer(colourLocation,3,gl.FLOAT,false,stride,6*Float32Array.BYTES_PER_ELEMENT);
    gl.drawArrays(gl.TRIANGLES,0,vertices.length/9);
  };
  return draw;
}

function getLiveReading(dimension: number) {
  const normalized = Math.round(dimension * 10) / 10;
  let mainScaleReading = Math.floor(normalized + 1e-8);
  let vernierCoincidence = Math.round((normalized - mainScaleReading) * VERNIER_DIVISIONS);
  if (vernierCoincidence >= VERNIER_DIVISIONS) {
    mainScaleReading += 1;
    vernierCoincidence = 0;
  }
  const result = calculateVernierReading({
    mainScaleDivision: 1,
    vernierDivisionCount: VERNIER_DIVISIONS,
    zeroErrorDirection: "none",
    zeroErrorCoincidence: 0
  }, {mainScaleReading, vernierCoincidence});
  return {mainScaleReading, vernierCoincidence, result};
}

export type VernierSceneTransform = {x:number;z:number;rotationDeg:number};
export type VernierSceneInstance = {instanceId:string;sampleDimensionMm:number;transform:VernierSceneTransform};
export type SharedVernierSceneProps = {
  instances:VernierSceneInstance[];
  selectedInstanceId:string|null;
  onSelectInstance:(instanceId:string)=>void;
  onTransformChange:(instanceId:string,transform:VernierSceneTransform)=>void;
  onSampleDimensionChange:(instanceId:string,sampleDimensionMm:number)=>void;
  onDropItem:(sourceItemId:string,point:{x:number;z:number})=>void;
  onTransfer:InstrumentTransferHandler;
};

export default function VernierCaliperWorkbench({
  instances,selectedInstanceId,onSelectInstance,onTransformChange,onSampleDimensionChange,onDropItem,onTransfer
}:SharedVernierSceneProps){
  const titleId="vernier-shared-3d-title";
  const jawControlId="vernier-shared-3d-jaw-position";
  const objectRotationControlId="vernier-shared-3d-object-rotation";
  const [yaw,setYaw]=useState(-0.62);
  const [pitch,setPitch]=useState(0.44);
  const [zoom,setZoom]=useState(1);
  const [manipulationMode,setManipulationMode]=useState<"camera"|"object">("camera");
  const [rendererStatus,setRendererStatus]=useState<"loading"|"ready"|"unavailable"|"error">("loading");
  const [rendererError,setRendererError]=useState("");
  const [trialNumbers,setTrialNumbers]=useState<Record<string,number>>({});
  const [dropActive,setDropActive]=useState(false);
  const geometryRef=useRef<SceneGeometryApi|null>(null);
  const canvasRef=useRef<HTMLCanvasElement>(null);
  const drawRef=useRef<DrawScene|null>(null);
  const pointerInputRef=useRef<HTMLDivElement>(null);
  const interactionRootRef=useRef<HTMLElement>(null);
  const dragRef=useRef<{pointerId:number;x:number;y:number}|null>(null);
  const latestInstancesRef=useRef(instances);
  const selectedInstanceIdRef=useRef(selectedInstanceId);
  const latestCameraRef=useRef({yaw,pitch,zoom});
  const onTransformChangeRef=useRef(onTransformChange);
  const onDropItemRef=useRef(onDropItem);
  const onTransferRef=useRef(onTransfer);
  const manipulationModeRef=useRef(manipulationMode);
  latestInstancesRef.current=instances;
  selectedInstanceIdRef.current=selectedInstanceId;
  latestCameraRef.current={yaw,pitch,zoom};
  onTransformChangeRef.current=onTransformChange;
  onDropItemRef.current=onDropItem;
  onTransferRef.current=onTransfer;
  manipulationModeRef.current=manipulationMode;
  const selectedInstance=instances.find(item=>item.instanceId===selectedInstanceId)??instances[0]??null;
  const selectedIndex=selectedInstance?instances.findIndex(item=>item.instanceId===selectedInstance.instanceId):-1;
  const live=selectedInstance?getLiveReading(selectedInstance.sampleDimensionMm):null;
  const validReading=live?.result.ok?live.result:null;
  const trialNumber=selectedInstance?(trialNumbers[selectedInstance.instanceId]??1):0;

  useEffect(()=>{
    let active=true;
    import("./workbenchSceneGeometry.js").then(api=>{if(active)geometryRef.current=api;}).catch(error=>{
      if(active)setRendererError(error instanceof Error?error.message:"The scene placement engine could not load.");
    });
    return()=>{active=false;geometryRef.current=null;};
  },[]);

  useEffect(()=>{
    const canvas=canvasRef.current;
    if(!canvas)return;
    const gl=canvas.getContext("webgl",{antialias:true,alpha:false,powerPreference:"low-power"});
    if(!gl){setRendererStatus("unavailable");return;}
    try{drawRef.current=makeDrawScene(canvas,gl);setRendererStatus("ready");}
    catch(error){setRendererStatus("error");setRendererError(error instanceof Error?error.message:"The 3D renderer could not start.");return;}
    const redraw=()=>drawRef.current?.(latestInstancesRef.current,latestCameraRef.current.yaw,latestCameraRef.current.pitch,latestCameraRef.current.zoom);
    const observer=typeof ResizeObserver!=="undefined"?new ResizeObserver(redraw):null;
    observer?.observe(canvas);
    if(!observer)window.addEventListener("resize",redraw);
    redraw();
    return()=>{observer?.disconnect();if(!observer)window.removeEventListener("resize",redraw);drawRef.current=null;};
  },[]);

  useEffect(()=>{
    drawRef.current?.(instances,yaw,pitch,zoom);
  },[instances,yaw,pitch,zoom]);

  useEffect(()=>{
    const input=pointerInputRef.current;
    if(!input)return;
    const handlePointerDown=(event:PointerEvent)=>{
      if(event.pointerType==="mouse"&&event.button!==0)return;
      const target=event.target;
      if(!(target instanceof Node)||!input.contains(target))return;
      dragRef.current={pointerId:event.pointerId,x:event.clientX,y:event.clientY};
      const root=interactionRootRef.current;
      if(root)root.dataset.pointerDownCount=String(Number(root.dataset.pointerDownCount??"0")+1);
      event.preventDefault();
    };
    const handlePointerMove=(event:PointerEvent)=>{
      const drag=dragRef.current;
      if(!drag||drag.pointerId!==event.pointerId)return;
      const dx=event.clientX-drag.x,dy=event.clientY-drag.y;
      dragRef.current={pointerId:event.pointerId,x:event.clientX,y:event.clientY};
      const root=interactionRootRef.current;
      if(root){root.dataset.pointerMoveCount=String(Number(root.dataset.pointerMoveCount??"0")+1);root.dataset.pointerLastMode=manipulationModeRef.current;}
      if(manipulationModeRef.current==="object"){
        const selected=latestInstancesRef.current.find(item=>item.instanceId===selectedInstanceIdRef.current);
        if(!selected)return;
        const geometry=geometryRef.current;
        if(!geometry)return;
        const next=geometry.clampSceneTransformToDesk({
          x:selected.transform.x+dx*OBJECT_DRAG_SENSITIVITY_X,
          z:selected.transform.z+dy*OBJECT_DRAG_SENSITIVITY_Z,
          rotationDeg:selected.transform.rotationDeg
        },latestInstancesRef.current.length);
        if(!next)return;
        const siblings=latestInstancesRef.current.filter(item=>item.instanceId!==selected.instanceId).map(item=>item.transform);
        if(geometry.canPlaceSceneTransform(next,siblings,latestInstancesRef.current.length))
          onTransformChangeRef.current(selected.instanceId,next);
        return;
      }
      setYaw(value=>value+dx*0.009);
      setPitch(value=>Math.max(-0.12,Math.min(0.95,value-dy*0.006)));
    };
    const finishPointer=(event:PointerEvent)=>{if(dragRef.current?.pointerId===event.pointerId)dragRef.current=null;};
    const handleWheel=(event:WheelEvent)=>{event.preventDefault();setZoom(value=>Math.max(0.55,Math.min(1.55,value-event.deltaY*0.001)));};
    const handleDragOver=(event:DragEvent)=>{
      event.preventDefault();
      if(event.dataTransfer)event.dataTransfer.dropEffect="copy";
      setDropActive(true);
    };
    const handleDragLeave=(event:DragEvent)=>{
      const related=event.relatedTarget;
      if(!(related instanceof Node)||!input.contains(related))setDropActive(false);
    };
    const handleDrop=(event:DragEvent)=>{
      event.preventDefault();event.stopPropagation();setDropActive(false);
      const transfer=event.dataTransfer;
      if(!transfer)return;
      const sourceItemId=transfer.getData("text/plain");
      if(!sourceItemId)return;
      const rect=input.getBoundingClientRect(),camera=latestCameraRef.current;
      const geometry=geometryRef.current;
      if(!geometry)return;
      const point=geometry.screenToWorkbenchPlane(event.clientX,event.clientY,
        {left:rect.left,top:rect.top,width:rect.width,height:rect.height},
        camera,Math.max(1,latestInstancesRef.current.length));
      if(point)onDropItemRef.current(sourceItemId,point);
    };
    window.addEventListener("pointerdown",handlePointerDown,true);
    window.addEventListener("pointermove",handlePointerMove,true);
    window.addEventListener("pointerup",finishPointer,true);
    window.addEventListener("pointercancel",finishPointer,true);
    input.addEventListener("wheel",handleWheel,{passive:false});
    input.addEventListener("dragover",handleDragOver);
    input.addEventListener("dragleave",handleDragLeave);
    input.addEventListener("drop",handleDrop);
    return()=>{
      window.removeEventListener("pointerdown",handlePointerDown,true);
      window.removeEventListener("pointermove",handlePointerMove,true);
      window.removeEventListener("pointerup",finishPointer,true);
      window.removeEventListener("pointercancel",finishPointer,true);
      input.removeEventListener("wheel",handleWheel);
      input.removeEventListener("dragover",handleDragOver);
      input.removeEventListener("dragleave",handleDragLeave);
      input.removeEventListener("drop",handleDrop);
      dragRef.current=null;
    };
  },[]);

  const resetView=()=>{setYaw(-0.62);setPitch(0.44);setZoom(1);};
  const resetSelectedObject=()=>{
    if(!selectedInstance||selectedIndex<0)return;
    const geometry=geometryRef.current;
    if(!geometry)return;
    const next=geometry.getDefaultSceneTransform(selectedIndex);
    const siblings=instances.filter(item=>item.instanceId!==selectedInstance.instanceId).map(item=>item.transform);
    if(geometry.canPlaceSceneTransform(next,siblings,instances.length))onTransformChange(selectedInstance.instanceId,next);
  };
  const updateSelectedRotation=(rotationDeg:number)=>{
    if(!selectedInstance)return;
    const next={...selectedInstance.transform,rotationDeg};
    const siblings=instances.filter(item=>item.instanceId!==selectedInstance.instanceId).map(item=>item.transform);
    const geometry=geometryRef.current;
    if(geometry?.canPlaceSceneTransform(next,siblings,instances.length))onTransformChange(selectedInstance.instanceId,next);
  };
  const recordReading=()=>{
    if(!selectedInstance||!validReading||rendererStatus!=="ready")return;
    const notes=[
      "Origin: SIMULATED OBSERVATION from the original LabVerse procedural WebGL Vernier caliper digital twin.",
      "This is not a physical instrument reading. The sample dimension is learner-controlled in the shared virtual scene.",
      "Model asset: "+MODEL_ASSET_ID+"; linked catalogue item: "+SOURCE_ITEM_ID+".",
      "Workbench instance: "+selectedInstance.instanceId+".",
      "Direct Vernier demonstration defaults: 1 mm main-scale division; 10 vernier divisions; least count 0.1 mm; zero error assumed 0 mm.",
      "Virtual trial: "+trialNumber+"; jaw/sample setting: "+formatMeasurement(selectedInstance.sampleDimensionMm)+" mm.",
      "MSR: "+formatMeasurement(live!.mainScaleReading)+" mm; coinciding V.S. division: "+live!.vernierCoincidence+"; vernier contribution: "+formatMeasurement(validReading.vernierScaleReading)+" mm.",
      "Observed virtual reading: "+formatMeasurement(validReading.observedReading)+" mm; zero correction: 0 mm; corrected virtual reading: "+formatMeasurement(validReading.correctedReading)+" mm.",
      "Geometry is illustrative, not a measured instrument drawing. Actual instrument range, supplied scale, calibration traceability, physical stock, uncertainty budget and experiment approval are not established."
    ].join("\n");
    onTransferRef.current(createInstrumentTransfer("vernier-caliper","RBSE-XI-PHY-EXP-01",[{
      label:"Simulated sample dimension (Vernier caliper)",
      value:formatMeasurement(validReading.correctedReading),unit:"mm",notes
    }]));
    setTrialNumbers(current=>({...current,[selectedInstance.instanceId]:(current[selectedInstance.instanceId]??1)+1}));
  };

  return(
    <section ref={interactionRootRef} className="vernier-3d-practical vernier-3d-shared-scene"
      data-testid="vernier-caliper-3d" data-instance-count={instances.length}
      data-selected-instance-id={selectedInstance?.instanceId??""} data-renderer-state={rendererStatus}
      data-pointer-down-count="0" data-pointer-move-count="0" data-pointer-last-mode="none"
      data-manipulation-mode={manipulationMode} data-object-x={selectedInstance?.transform.x.toFixed(2)??"0.00"}
      data-object-z={selectedInstance?.transform.z.toFixed(2)??"0.00"}
      data-object-rotation-deg={selectedInstance?.transform.rotationDeg.toFixed(0)??"0"}
      data-camera-yaw={yaw.toFixed(3)} aria-labelledby={titleId}>
      <style>{vernierWorkbenchCss}</style>
      <div className="vernier-3d-heading">
        <div>
          <div className="eyebrow">PHYSICS · SHARED ORIGINAL PROCEDURAL WEBGL SCENE</div>
          <h3 id={titleId}>Shared 3D Experiment Workbench</h3>
          <p>{instances.length===0?"Drag the registered Vernier caliper from the stockroom onto this empty desk.":"All registered Vernier instances share one workbench surface. Select an instrument to adjust its jaw, position and rotation."}</p>
        </div>
        <span className="vernier-3d-status">SIMULATION</span>
      </div>
      <div className="vernier-3d-layout">
        <div className="vernier-3d-viewport">
          <div ref={pointerInputRef} className={dropActive?"vernier-3d-canvas-wrap drag-over":"vernier-3d-canvas-wrap"}>
            <canvas ref={canvasRef} className="vernier-3d-canvas" aria-label="Shared interactive 3D workbench. Drop a supported instrument from the stockroom onto the desk."/>
            {rendererStatus==="loading"&&<div className="vernier-3d-renderer-message" role="status">Starting the shared 3D workbench…</div>}
            {rendererStatus==="unavailable"&&<div className="vernier-3d-renderer-message" role="status">WebGL is unavailable on this browser. The 3D scene cannot be displayed here; use a WebGL-enabled browser/device.</div>}
            {rendererStatus==="error"&&<div className="vernier-3d-renderer-message" role="alert">3D renderer error: {rendererError}</div>}
            {dropActive&&<div className="vernier-3d-drop-message" role="status">Drop to place on the bench</div>}
          </div>
          <div className="vernier-3d-mode-controls" role="group" aria-label="3D interaction mode">
            <button type="button" aria-pressed={manipulationMode==="camera"} onClick={()=>setManipulationMode("camera")}>Rotate view</button>
            <button type="button" aria-pressed={manipulationMode==="object"} onClick={()=>setManipulationMode("object")} disabled={!selectedInstance}>Move object</button>
          </div>
          <div className="vernier-3d-viewport-footer">
            <span>{manipulationMode==="object"?"Drag to move the selected instrument":"Drag to orbit the shared camera"}</span><span>Pinch / scroll to zoom</span>
            <button type="button" onClick={resetView}>Reset view</button>
            <button type="button" className="vernier-3d-object-reset" onClick={resetSelectedObject} disabled={!selectedInstance}>Reset object</button>
          </div>
          {instances.length>0&&<div className="vernier-3d-instance-list" role="group" aria-label="Select instrument instance">
            {instances.map((instance,index)=><button key={instance.instanceId} type="button" data-testid="vernier-3d-instance"
              data-instance-id={instance.instanceId} aria-pressed={selectedInstance?.instanceId===instance.instanceId}
              onClick={()=>onSelectInstance(instance.instanceId)}>Vernier · Instance {index+1}</button>)}
          </div>}
          <div className="vernier-3d-legend">
            <span><i className="legend-steel"/> Instrument body</span>
            <span><i className="legend-gold"/> Coincident V.S. mark</span>
            <span><i className="legend-sample"/> Virtual sample</span>
          </div>
        </div>
        <div className="vernier-3d-controls">
          {selectedInstance&&live&&validReading?<>
            <div className="vernier-3d-live-reading" aria-live="polite">
              <span>LIVE VIRTUAL READING · INSTANCE {selectedIndex+1}</span>
              <output className="vernier-3d-reading" data-testid="vernier-3d-reading" aria-label="Simulated Vernier caliper reading">{formatMeasurement(validReading.correctedReading)} mm</output>
              <small>Calculated from this instance's own sliding-jaw position</small>
            </div>
            <label className="vernier-3d-jaw-control" htmlFor={jawControlId}>
              <span>Move the sliding jaw / sample dimension</span>
              <strong>{formatMeasurement(selectedInstance.sampleDimensionMm)} mm</strong>
              <input id={jawControlId} data-testid="vernier-3d-jaw-position" type="range" min="0.1" max="40" step="0.1"
                value={selectedInstance.sampleDimensionMm} onChange={event=>onSampleDimensionChange(selectedInstance.instanceId,Number(event.target.value))}/>
              <small>Demonstration control: 0.1–40.0 mm. It is not a verified range for a supplied physical caliper.</small>
            </label>
            <label className="vernier-3d-jaw-control" htmlFor={objectRotationControlId}>
              <span>Rotate the selected instrument</span>
              <strong>{Math.round(selectedInstance.transform.rotationDeg)}°</strong>
              <input id={objectRotationControlId} data-testid="vernier-3d-object-rotation" type="range" min="-180" max="180" step="5"
                value={Math.round(selectedInstance.transform.rotationDeg)} onChange={event=>updateSelectedRotation(Number(event.target.value))}/>
              <small>Rotation applies only to this instance; camera orbit stays separate. Coordinates are illustrative scene units.</small>
            </label>
            <div className="vernier-3d-scale-readings">
              <div><span>Main scale (MSR)</span><strong>{formatMeasurement(live.mainScaleReading)} mm</strong></div>
              <div><span>Coinciding V.S. division</span><strong>{live.vernierCoincidence}</strong></div>
              <div><span>Least count (example)</span><strong>0.1 mm</strong></div>
            </div>
            <div className="vernier-3d-instructions">
              <strong>What is moving?</strong>
              <p>The selected instrument body moves as one object on the shared bench. Its sliding jaw, sample, scale coincidence and virtual reading remain linked to this instance.</p>
            </div>
            <button type="button" className="setup-button vernier-3d-record" onClick={recordReading} disabled={rendererStatus!=="ready"}>Record simulated reading to Observation Notebook</button>
            <small className="vernier-3d-trial">Next virtual trial for this instance: {trialNumber}</small>
          </>:<div className="vernier-3d-empty-state" data-testid="vernier-3d-empty-state">
            <strong>No supported 3D model on the desk yet</strong>
            <p>Drag the Vernier caliper from the stockroom onto the desk. Other catalogue records remain candidate placeholders until a model is registered.</p>
          </div>}
        </div>
      </div>
      <p className="vernier-3d-disclosure">One shared WebGL desk renders all registered Vernier instances. Geometry and coordinates are illustrative, not a measured instrument drawing or calibration-grade copy. Notebook output is a simulated observation only; no unmodelled item or apparatus connector is inferred.</p>
    </section>
  );
}