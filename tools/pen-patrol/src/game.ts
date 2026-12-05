// Pen Patrol — a laser-delousing game for phones.
//
// The salmon is the img2threejs factory (createAtlanticSalmonModel.ts), rebuilt from a frame of the
// YouTube Short "Norway Deploys 2,000 AI Laser Robots to Protect Salmon". Its ten sea-lice components
// are the game's targets: each is a separate, detachable node in sculptRuntime, so the game only
// switches them on (an infestation) and knocks them off (a hit).
//
// The laser robot is NOT from a frame (no frame of it was available); it is built here from
// primitives, as a generic submerged camera-and-laser unit hanging on a cable.
import * as THREE from 'three';
import { createAtlanticSalmonModel } from './createAtlanticSalmonModel';

// ---------- tuning ---------------------------------------------------------------------------
const FISH_COUNT = 7;
const LICE_LIMIT = 3.0; // average lice per fish that ends the round (the pen is "over the limit")
const ROBOT_SPEED = 3.2; // world units / s along the cable
const LASER_REACH = 1.0; // vertical distance from robot within which it can fire
const TAP_RADIUS_PX = 34; // how close a tap must land to a louse (screen px, before DPR)
const PEN_TOP = 2.6;
const PEN_BOTTOM = -2.8;

// ---------- DOM ------------------------------------------------------------------------------
const $ = (id: string) => document.getElementById(id)!;
const canvas = $('scene') as HTMLCanvasElement;
const hud = {
  score: $('score'),
  best: $('best'),
  wave: $('wave'),
  bar: $('liceBar') as HTMLElement,
  level: $('liceLevel'),
  toast: $('toast'),
  start: $('start'),
  over: $('over'),
  overScore: $('overScore'),
  overBest: $('overBest'),
  overWhy: $('overWhy'),
  welfare: $('welfare'),
};

// ---------- renderer / scene -----------------------------------------------------------------
const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });
renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.05;
renderer.outputColorSpace = THREE.SRGBColorSpace;

const scene = new THREE.Scene();
const WATER = new THREE.Color('#0d4a57');
scene.background = WATER;
scene.fog = new THREE.FogExp2(WATER, 0.085);

const camera = new THREE.PerspectiveCamera(52, 1, 0.05, 60);
camera.position.set(0, 0, 6.2);
camera.lookAt(0, 0, 0);

scene.add(new THREE.HemisphereLight(0x9fe6ee, 0x0a2a33, 1.5));
const sun = new THREE.DirectionalLight(0xd9fbff, 2.0);
sun.position.set(-2, 8, 4);
scene.add(sun);
const camFill = new THREE.DirectionalLight(0xffffff, 0.55);
camFill.position.copy(camera.position);
scene.add(camFill);

// ---------- environment: net pen, light shafts, marine snow ------------------------------------
function makeNetTexture(): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = c.height = 128;
  const g = c.getContext('2d')!;
  g.clearRect(0, 0, 128, 128);
  g.strokeStyle = 'rgba(190,230,230,0.55)';
  g.lineWidth = 3;
  g.beginPath();
  g.moveTo(0, 64); g.lineTo(64, 0); g.lineTo(128, 64); g.lineTo(64, 128); g.closePath();
  g.stroke();
  const t = new THREE.CanvasTexture(c);
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.repeat.set(26, 8);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}
const net = new THREE.Mesh(
  new THREE.CylinderGeometry(11, 11, 14, 48, 1, true),
  new THREE.MeshBasicMaterial({ map: makeNetTexture(), transparent: true, side: THREE.BackSide, depthWrite: false, fog: true }),
);
net.position.set(0, 0, -2);
scene.add(net);

function makeShaftTexture(): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = 64; c.height = 256;
  const g = c.getContext('2d')!;
  const grd = g.createLinearGradient(0, 0, 0, 256);
  grd.addColorStop(0, 'rgba(220,255,255,0.55)');
  grd.addColorStop(1, 'rgba(220,255,255,0)');
  g.fillStyle = grd;
  g.fillRect(0, 0, 64, 256);
  const side = g.createLinearGradient(0, 0, 64, 0);
  side.addColorStop(0, 'rgba(0,0,0,1)'); side.addColorStop(0.5, 'rgba(0,0,0,0)'); side.addColorStop(1, 'rgba(0,0,0,1)');
  g.globalCompositeOperation = 'destination-out';
  g.fillStyle = side;
  g.fillRect(0, 0, 64, 256);
  return new THREE.CanvasTexture(c);
}
const shaftTex = makeShaftTexture();
const shafts: THREE.Mesh[] = [];
for (let i = 0; i < 6; i++) {
  const m = new THREE.Mesh(
    new THREE.PlaneGeometry(1.2 + Math.random(), 9),
    new THREE.MeshBasicMaterial({ map: shaftTex, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, opacity: 0.25, fog: false }),
  );
  m.position.set(-5 + i * 2 + Math.random(), 2.5, -4 - Math.random() * 3);
  m.rotation.z = -0.25 + Math.random() * 0.1;
  m.userData.phase = Math.random() * 10;
  shafts.push(m);
  scene.add(m);
}

const SNOW = 500;
const snowGeo = new THREE.BufferGeometry();
const snowPos = new Float32Array(SNOW * 3);
for (let i = 0; i < SNOW; i++) {
  snowPos[i * 3] = (Math.random() - 0.5) * 16;
  snowPos[i * 3 + 1] = (Math.random() - 0.5) * 10;
  snowPos[i * 3 + 2] = -9 + Math.random() * 13;
}
snowGeo.setAttribute('position', new THREE.BufferAttribute(snowPos, 3));
const snow = new THREE.Points(snowGeo, new THREE.PointsMaterial({ color: 0xcfeff0, size: 0.03, transparent: true, opacity: 0.6, depthWrite: false }));
scene.add(snow);

// ---------- the laser robot (procedural, not from a frame) ------------------------------------
function buildRobot(): THREE.Group {
  const g = new THREE.Group();
  g.name = 'laser-robot';
  const hull = new THREE.MeshStandardMaterial({ color: 0x2b3036, metalness: 0.6, roughness: 0.35 });
  const trim = new THREE.MeshStandardMaterial({ color: 0xe9eef0, metalness: 0.2, roughness: 0.4 });
  const body = new THREE.Mesh(new THREE.CylinderGeometry(0.26, 0.26, 0.7, 24), hull);
  body.rotation.z = Math.PI / 2; // lies horizontally, lens facing -X (toward the fish)
  g.add(body);
  const band = new THREE.Mesh(new THREE.CylinderGeometry(0.27, 0.27, 0.08, 24), trim);
  band.rotation.z = Math.PI / 2;
  band.position.x = 0.12;
  g.add(band);
  const dome = new THREE.Mesh(
    new THREE.SphereGeometry(0.25, 24, 16, 0, Math.PI * 2, 0, Math.PI / 2),
    new THREE.MeshPhysicalMaterial({ color: 0x0b1a20, metalness: 0, roughness: 0.05, clearcoat: 1, transparent: true, opacity: 0.85 }),
  );
  dome.rotation.z = Math.PI / 2;
  dome.position.x = -0.35;
  g.add(dome);
  const lens = new THREE.Mesh(new THREE.SphereGeometry(0.07, 16, 12), new THREE.MeshBasicMaterial({ color: 0x46ff7a }));
  lens.position.set(-0.47, 0.05, 0);
  lens.name = 'lens';
  g.add(lens);
  const cam1 = new THREE.Mesh(new THREE.SphereGeometry(0.05, 12, 8), new THREE.MeshBasicMaterial({ color: 0x8fd3ff }));
  cam1.position.set(-0.44, -0.09, 0.07);
  g.add(cam1);
  for (const s of [-1, 1]) {
    const thr = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.07, 0.22, 16), hull);
    thr.rotation.z = Math.PI / 2;
    thr.position.set(0.15, 0, s * 0.31);
    g.add(thr);
    const ring = new THREE.Mesh(new THREE.TorusGeometry(0.075, 0.015, 8, 16), trim);
    ring.rotation.y = Math.PI / 2;
    ring.position.set(0.26, 0, s * 0.31);
    g.add(ring);
  }
  const led = new THREE.Mesh(new THREE.BoxGeometry(0.4, 0.02, 0.02), new THREE.MeshBasicMaterial({ color: 0x46ff7a }));
  led.position.set(0, 0.255, 0);
  led.name = 'led';
  g.add(led);
  const cable = new THREE.Mesh(new THREE.CylinderGeometry(0.015, 0.015, 12, 6), new THREE.MeshStandardMaterial({ color: 0x111111 }));
  cable.position.y = 6.2;
  g.add(cable);
  return g;
}
const robot = buildRobot();
let ROBOT_X = 1.0;
const ROBOT_Z = 1.1;
robot.position.set(ROBOT_X, 0, ROBOT_Z);
robot.scale.setScalar(0.8);
scene.add(robot);
const lens = robot.getObjectByName('lens')!;

// Reach band: a faint green slab showing the heights the laser can reach right now.
const reach = new THREE.Mesh(
  new THREE.PlaneGeometry(40, LASER_REACH * 2),
  new THREE.MeshBasicMaterial({ color: 0x46ff7a, transparent: true, opacity: 0.035, depthWrite: false, blending: THREE.AdditiveBlending }),
);
reach.position.set(-1.5, 0, -1.5);
scene.add(reach);

// ---------- salmon -----------------------------------------------------------------------------
type Louse = { mesh: THREE.Object3D; node: THREE.Object3D; on: boolean; pop: number; side: number };
type Fish = {
  root: THREE.Group;
  model: THREE.Group;
  tail: THREE.Object3D | null;
  pects: THREE.Object3D[];
  lice: Louse[];
  dir: number; // +1 swims toward +X, -1 toward -X
  speed: number;
  y: number;
  z: number;
  phase: number;
  scorch: number;
};

const template = createAtlanticSalmonModel({});
const runtime = template.userData.sculptRuntime as { nodes: Record<string, THREE.Object3D>; meshes: Record<string, THREE.Object3D> };
const liceIds = Object.keys(runtime.nodes).filter((id) => id.startsWith('louse-')).sort();

// Lice in the frame are small and brown; in a game seen on a phone across a pen they must read at a
// glance. Same shape and placement as the factory, but a warmer, brighter carapace and a little larger.
const louseMat = new THREE.MeshStandardMaterial({ color: 0xff8a2a, emissive: 0x5a1e00, roughness: 0.55 });

function findByName(root: THREE.Object3D, name: string): THREE.Object3D | null {
  let hit: THREE.Object3D | null = null;
  root.traverse((o) => { if (!hit && o.name === name) hit = o; });
  return hit;
}

const fishes: Fish[] = [];
function makeFish(i: number): Fish {
  const model = template.clone(true);
  model.scale.setScalar(1.75);
  const root = new THREE.Group();
  root.add(model);
  scene.add(root);
  const lice: Louse[] = [];
  for (const id of liceIds) {
    const pivot = findByName(model, `Sea louse ${Number(id.split('-')[1])}__pivot`);
    if (!pivot) continue;
    const mesh = pivot.children.find((c) => (c as THREE.Mesh).isMesh) as THREE.Mesh | undefined;
    if (!mesh) continue;
    mesh.material = louseMat;
    mesh.scale.multiplyScalar(2.3);
    pivot.visible = false;
    // side: +1 on the fish's left flank (+X in the model frame), -1 on its right
    lice.push({ mesh, node: pivot, on: false, pop: 0, side: Math.sign(pivot.position.x) || 1 });
  }
  const f: Fish = {
    root, model,
    tail: findByName(model, 'Caudal fin__pivot'),
    pects: [findByName(model, 'Pectoral fin L__pivot'), findByName(model, 'Pectoral fin R__pivot')].filter(Boolean) as THREE.Object3D[],
    lice,
    dir: i % 2 ? 1 : -1,
    speed: 0.6 + Math.random() * 0.5,
    y: 0, z: 0, phase: Math.random() * 10, scorch: 0,
  };
  respawnFish(f, true);
  return f;
}

function respawnFish(f: Fish, initial: boolean) {
  f.y = PEN_BOTTOM + 0.4 + Math.random() * (PEN_TOP - PEN_BOTTOM - 0.8);
  f.z = -2.4 + Math.random() * 2.2;
  f.speed = (0.55 + Math.random() * 0.55) * difficultySpeed();
  const halfW = visibleHalfWidth(f.z) + 1.2;
  const x = initial ? (Math.random() * 2 - 1) * halfW : -f.dir * halfW;
  f.root.position.set(x, f.y, f.z);
  // model forward is +Z; turn it to swim along ±X
  f.root.rotation.set(0, f.dir > 0 ? Math.PI / 2 : -Math.PI / 2, 0);
}

function visibleHalfWidth(z: number): number {
  const dist = camera.position.z - z;
  const h = 2 * Math.tan(THREE.MathUtils.degToRad(camera.fov / 2)) * dist;
  return (h * camera.aspect) / 2;
}

// Which flank faces the camera: model +X (left flank) maps to world -Z when swimming +X (rotation +90°).
function facingSide(f: Fish): number {
  return f.dir > 0 ? -1 : 1;
}

// ---------- effects -----------------------------------------------------------------------------
const beamMat = new THREE.MeshBasicMaterial({ color: 0x5dff8c, transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false });
const beam = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.045, 1, 10, 1, true), beamMat);
const coreMat = new THREE.MeshBasicMaterial({ color: 0xeaffef, transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false });
beam.add(new THREE.Mesh(new THREE.CylinderGeometry(0.014, 0.014, 1, 6, 1, true), coreMat));
scene.add(beam);
const glowTex = (() => {
  const c = document.createElement('canvas');
  c.width = c.height = 64;
  const g = c.getContext('2d')!;
  const r = g.createRadialGradient(32, 32, 0, 32, 32, 32);
  r.addColorStop(0, 'rgba(255,255,255,1)'); r.addColorStop(0.3, 'rgba(120,255,160,0.8)'); r.addColorStop(1, 'rgba(0,255,90,0)');
  g.fillStyle = r; g.fillRect(0, 0, 64, 64);
  return new THREE.CanvasTexture(c);
})();
const flash = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTex, blending: THREE.AdditiveBlending, depthWrite: false, transparent: true, opacity: 0 }));
flash.scale.setScalar(0.9);
scene.add(flash);

type Spark = { p: THREE.Mesh; v: THREE.Vector3; life: number };
const sparks: Spark[] = [];
const sparkGeo = new THREE.SphereGeometry(0.025, 6, 4);
const sparkMat = new THREE.MeshBasicMaterial({ color: 0xffd27a });
type Falling = { o: THREE.Mesh; v: THREE.Vector3; life: number };
const falling: Falling[] = [];

function burst(at: THREE.Vector3, color = 0xffd27a, n = 10) {
  for (let i = 0; i < n; i++) {
    const p = new THREE.Mesh(sparkGeo, color === 0xffd27a ? sparkMat : new THREE.MeshBasicMaterial({ color }));
    p.position.copy(at);
    scene.add(p);
    sparks.push({ p, v: new THREE.Vector3((Math.random() - 0.5) * 2, Math.random() * 1.5, (Math.random() - 0.5) * 2), life: 0.5 + Math.random() * 0.3 });
  }
}

// ---------- audio (tiny WebAudio blips, no files) -------------------------------------------------
let actx: AudioContext | null = null;
function tone(f0: number, f1: number, dur: number, type: OscillatorType = 'sine', vol = 0.12) {
  if (!actx) return;
  const o = actx.createOscillator();
  const g = actx.createGain();
  o.type = type;
  o.frequency.setValueAtTime(f0, actx.currentTime);
  o.frequency.exponentialRampToValueAtTime(f1, actx.currentTime + dur);
  g.gain.setValueAtTime(vol, actx.currentTime);
  g.gain.exponentialRampToValueAtTime(0.0001, actx.currentTime + dur);
  o.connect(g).connect(actx.destination);
  o.start();
  o.stop(actx.currentTime + dur);
}
const buzz = (ms: number | number[]) => { try { navigator.vibrate?.(ms); } catch { /* not supported */ } };

// ---------- game state ------------------------------------------------------------------------
type Shot = { fish: Fish; louse: Louse | null; point: THREE.Vector3; local?: THREE.Vector3 };
const state = {
  running: false,
  score: 0,
  best: Number(localStorage.getItem('penPatrolBest') || 0),
  wave: 1,
  elapsed: 0,
  spawnTimer: 0,
  robotTargetY: 0,
  pending: null as Shot | null,
  beamT: 0,
  welfare: 100,
  combo: 0,
};
hud.best.textContent = String(state.best);

function difficultySpeed() { return 1 + (state.wave - 1) * 0.12; }
function spawnInterval() { return Math.max(0.45, 2.1 - (state.wave - 1) * 0.22); }

function liceTotal(): number {
  let n = 0;
  for (const f of fishes) for (const l of f.lice) if (l.on) n++;
  return n;
}

function spawnLouse() {
  // prefer fish with few lice so the infestation spreads, like it does in a pen
  const order = [...fishes].sort(() => Math.random() - 0.5);
  for (const f of order) {
    const side = facingSide(f);
    const free = f.lice.filter((l) => !l.on && (l.side === side || Math.random() < 0.25));
    if (!free.length) continue;
    const l = free[(Math.random() * free.length) | 0];
    l.on = true;
    l.pop = 0;
    l.node.visible = true;
    return;
  }
}

function toast(text: string, cls = '') {
  hud.toast.textContent = text;
  hud.toast.className = 'toast show ' + cls;
  clearTimeout((toast as any)._t);
  (toast as any)._t = setTimeout(() => { hud.toast.className = 'toast'; }, 900);
}

function updateHud() {
  hud.score.textContent = String(state.score);
  hud.wave.textContent = String(state.wave);
  const avg = liceTotal() / fishes.length;
  const pct = Math.min(1, avg / LICE_LIMIT);
  hud.bar.style.width = `${(pct * 100).toFixed(1)}%`;
  hud.bar.style.background = pct < 0.5 ? '#46ff7a' : pct < 0.8 ? '#ffd23f' : '#ff5a3c';
  hud.level.textContent = avg.toFixed(2);
  hud.welfare.textContent = `${Math.round(state.welfare)}%`;
}

// ---------- input ---------------------------------------------------------------------------------
const ndc = new THREE.Vector2();
const tmp = new THREE.Vector3();

function screenOf(o: THREE.Object3D): { x: number; y: number; behind: boolean } {
  o.getWorldPosition(tmp);
  tmp.project(camera);
  return { x: (tmp.x * 0.5 + 0.5) * canvas.clientWidth, y: (-tmp.y * 0.5 + 0.5) * canvas.clientHeight, behind: tmp.z > 1 };
}

const raycaster = new THREE.Raycaster();
function onTap(clientX: number, clientY: number) {
  if (!state.running) return;
  const rect = canvas.getBoundingClientRect();
  const x = clientX - rect.left;
  const y = clientY - rect.top;
  // 1) nearest visible louse on the camera-facing flank, within the tap radius
  let best: { f: Fish; l: Louse; d: number } | null = null;
  for (const f of fishes) {
    const side = facingSide(f);
    for (const l of f.lice) {
      if (!l.on || l.side !== side) continue;
      const s = screenOf(l.mesh);
      if (s.behind) continue;
      const d = Math.hypot(s.x - x, s.y - y);
      if (d < TAP_RADIUS_PX && (!best || d < best.d)) best = { f, l, d };
    }
  }
  if (best) {
    best.l.mesh.getWorldPosition(tmp);
    queueShot({ fish: best.f, louse: best.l, point: tmp.clone() });
    return;
  }
  // 2) a tap on a fish with no louse there: the robot will fire at the fish — that is the mistake
  ndc.set((x / rect.width) * 2 - 1, -(y / rect.height) * 2 + 1);
  raycaster.setFromCamera(ndc, camera);
  const hits = raycaster.intersectObjects(fishes.map((f) => f.root), true);
  if (hits.length) {
    const fish = fishes.find((f) => { let o: THREE.Object3D | null = hits[0].object; while (o) { if (o === f.root) return true; o = o.parent; } return false; })!;
    queueShot({ fish, louse: null, point: hits[0].point.clone(), local: fish.root.worldToLocal(hits[0].point.clone()) });
    return;
  }
  // 3) open water: just move the robot to that height
  const plane = new THREE.Plane(new THREE.Vector3(0, 0, 1), -ROBOT_Z);
  const p = new THREE.Vector3();
  raycaster.ray.intersectPlane(plane, p);
  state.robotTargetY = THREE.MathUtils.clamp(p.y, PEN_BOTTOM, PEN_TOP);
}

function queueShot(s: Shot) {
  state.pending = s;
  state.robotTargetY = THREE.MathUtils.clamp(s.point.y, PEN_BOTTOM, PEN_TOP);
  tone(520, 600, 0.05, 'triangle', 0.05);
}

function fire(s: Shot) {
  const from = new THREE.Vector3();
  lens.getWorldPosition(from);
  const to = s.louse ? s.louse.mesh.getWorldPosition(new THREE.Vector3()) : s.local ? s.fish.root.localToWorld(s.local.clone()) : s.point;
  const len = from.distanceTo(to);
  beam.scale.set(1, len, 1);
  beam.position.copy(from).add(to).multiplyScalar(0.5);
  beam.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), to.clone().sub(from).normalize());
  state.beamT = 0.3;
  flash.position.copy(to);
  if (s.louse && s.louse.on) {
    s.louse.on = false;
    s.louse.node.visible = false;
    const ghost = new THREE.Mesh((s.louse.mesh as THREE.Mesh).geometry, louseMat);
    s.louse.mesh.getWorldQuaternion(ghost.quaternion);
    s.louse.mesh.getWorldScale(ghost.scale);
    ghost.position.copy(to);
    scene.add(ghost);
    falling.push({ o: ghost, v: new THREE.Vector3((Math.random() - 0.5) * 0.4, 0.3, 0.6), life: 1.2 });
    burst(to);
    state.combo++;
    const pts = 10 * Math.min(5, state.combo);
    state.score += pts;
    toast(state.combo > 1 ? `ZAP ×${Math.min(5, state.combo)}  +${pts}` : `ZAP  +${pts}`);
    tone(1800, 240, 0.18, 'sawtooth', 0.07);
    buzz(18);
  } else {
    // fired at the fish itself
    state.combo = 0;
    state.welfare = Math.max(0, state.welfare - 12);
    s.fish.scorch = 1;
    burst(to, 0xff5a3c, 6);
    toast('Missed the louse — fish scorched!', 'bad');
    tone(180, 90, 0.25, 'square', 0.08);
    buzz([40, 40, 40]);
    if (state.welfare <= 0) endRound('Fish welfare reached 0%. A laser that hurts the salmon is worse than the lice.');
  }
  updateHud();
}

let dragging = false;
let downAt = { x: 0, y: 0, t: 0 };
canvas.addEventListener('pointerdown', (e) => {
  canvas.setPointerCapture(e.pointerId);
  dragging = false;
  downAt = { x: e.clientX, y: e.clientY, t: performance.now() };
});
canvas.addEventListener('pointermove', (e) => {
  if (!(e.buttons & 1) && e.pointerType === 'mouse') return;
  if (Math.hypot(e.clientX - downAt.x, e.clientY - downAt.y) > 14) dragging = true;
  if (dragging && state.running) {
    // drag anywhere: the robot follows your finger's height
    const rect = canvas.getBoundingClientRect();
    ndc.set(((e.clientX - rect.left) / rect.width) * 2 - 1, -((e.clientY - rect.top) / rect.height) * 2 + 1);
    raycaster.setFromCamera(ndc, camera);
    const p = new THREE.Vector3();
    raycaster.ray.intersectPlane(new THREE.Plane(new THREE.Vector3(0, 0, 1), -ROBOT_Z), p);
    state.robotTargetY = THREE.MathUtils.clamp(p.y, PEN_BOTTOM, PEN_TOP);
    state.pending = null;
  }
});
canvas.addEventListener('pointerup', (e) => {
  if (!dragging) onTap(e.clientX, e.clientY);
  dragging = false;
});

// ---------- round flow ----------------------------------------------------------------------------
function startRound() {
  if (!actx) {
    try { actx = new (window.AudioContext || (window as any).webkitAudioContext)(); } catch { actx = null; }
  }
  actx?.resume();
  Object.assign(state, { running: true, score: 0, wave: 1, elapsed: 0, spawnTimer: 0.6, pending: null, welfare: 100, combo: 0, robotTargetY: 0 });
  for (const f of fishes) {
    for (const l of f.lice) { l.on = false; l.node.visible = false; }
    respawnFish(f, true);
  }
  for (let i = 0; i < 3; i++) spawnLouse();
  hud.start.classList.add('hidden');
  hud.over.classList.add('hidden');
  updateHud();
}

function endRound(why: string) {
  if (!state.running) return;
  state.running = false;
  if (state.score > state.best) {
    state.best = state.score;
    localStorage.setItem('penPatrolBest', String(state.best));
  }
  hud.best.textContent = String(state.best);
  hud.overScore.textContent = String(state.score);
  hud.overBest.textContent = String(state.best);
  hud.overWhy.textContent = why;
  hud.over.classList.remove('hidden');
  tone(400, 80, 0.6, 'triangle', 0.1);
  buzz([80, 60, 160]);
}

$('play').addEventListener('click', startRound);
$('again').addEventListener('click', startRound);
document.addEventListener('visibilitychange', () => { if (document.hidden) last = 0; });

// ---------- loop ------------------------------------------------------------------------------------
function resize() {
  const w = window.innerWidth;
  const h = window.innerHeight;
  renderer.setSize(w, h, false);
  camera.aspect = w / h;
  // portrait phones: pull back a little so the pen still shows several fish across
  camera.fov = w < h ? 62 : 50;
  camera.updateProjectionMatrix();
  ROBOT_X = visibleHalfWidth(ROBOT_Z) - 0.36;
  robot.position.x = ROBOT_X;
}
window.addEventListener('resize', resize);
resize();

for (let i = 0; i < FISH_COUNT; i++) fishes.push(makeFish(i));

let last = 0;
function frame(t: number) {
  requestAnimationFrame(frame);
  const now = t / 1000;
  const dt = last ? Math.min(0.05, now - last) : 0;
  last = now;

  // environment always animates (behind the menus too)
  for (const s of shafts) (s.material as THREE.MeshBasicMaterial).opacity = 0.16 + 0.1 * Math.sin(now * 0.7 + s.userData.phase);
  const sp = snowGeo.attributes.position as THREE.BufferAttribute;
  for (let i = 0; i < SNOW; i++) {
    let y = sp.getY(i) - dt * 0.08;
    if (y < -5) y = 5;
    sp.setY(i, y);
    sp.setX(i, sp.getX(i) + Math.sin(now * 0.5 + i) * dt * 0.03);
  }
  sp.needsUpdate = true;

  // fish swim
  for (const f of fishes) {
    f.phase += dt * (4 + f.speed * 3);
    const halfW = visibleHalfWidth(f.z) + 1.4;
    f.root.position.x += f.dir * f.speed * dt;
    f.root.position.y = f.y + Math.sin(f.phase * 0.25) * 0.12;
    f.root.rotation.y = (f.dir > 0 ? Math.PI / 2 : -Math.PI / 2) + Math.sin(f.phase) * 0.06;
    if (f.tail) f.tail.rotation.y = Math.sin(f.phase) * 0.45;
    for (const p of f.pects) p.rotation.x = Math.sin(f.phase * 0.8) * 0.15;
    for (const l of f.lice) if (l.on && l.pop < 1) { l.pop = Math.min(1, l.pop + dt * 4); l.node.scale.setScalar(0.2 + 0.8 * l.pop); }
    if (f.scorch > 0) {
      f.scorch = Math.max(0, f.scorch - dt * 1.5);
      f.model.position.x = Math.sin(now * 60) * 0.03 * f.scorch;
    }
    if (f.dir * f.root.position.x > halfW) {
      // swam out of view: it circles the pen and comes back the other way (lice stay on it)
      f.dir *= -1;
      respawnFish(f, false);
    }
  }

  // robot follows its target height along the cable
  const dy = state.robotTargetY - robot.position.y;
  robot.position.y += Math.sign(dy) * Math.min(Math.abs(dy), ROBOT_SPEED * dt);
  robot.rotation.z = THREE.MathUtils.clamp(-dy * 0.25, -0.25, 0.25);
  robot.position.x = ROBOT_X + Math.sin(now * 1.3) * 0.02;
  reach.position.y = robot.position.y;

  if (state.running) {
    state.elapsed += dt;
    const wave = 1 + Math.floor(state.elapsed / 25);
    if (wave !== state.wave) { state.wave = wave; toast(`Wave ${wave} — lice are breeding faster`); tone(300, 900, 0.3, 'triangle', 0.06); updateHud(); }

    state.spawnTimer -= dt;
    if (state.spawnTimer <= 0) {
      state.spawnTimer = spawnInterval() * (0.7 + Math.random() * 0.6);
      spawnLouse();
      updateHud();
    }

    // fire once the robot is at the right height, if the target is still there
    if (state.pending) {
      const s = state.pending;
      const targetY = s.louse ? s.louse.mesh.getWorldPosition(tmp).y : s.local ? s.fish.root.localToWorld(tmp.copy(s.local)).y : s.point.y;
      state.robotTargetY = THREE.MathUtils.clamp(targetY, PEN_BOTTOM, PEN_TOP);
      if (Math.abs(robot.position.y - targetY) < LASER_REACH * 0.35) {
        state.pending = null;
        if (s.louse && (!s.louse.on || s.louse.side !== facingSide(s.fish))) {
          toast('It got away');
          state.combo = 0;
        } else {
          fire(s);
        }
      }
    }

    if (liceTotal() / fishes.length >= LICE_LIMIT) {
      endRound(`The pen passed ${LICE_LIMIT.toFixed(1)} lice per fish. In Norway the legal limit is far lower — 0.5 adult female lice per fish.`);
    }
  }

  // effects
  if (state.beamT > 0) {
    state.beamT -= dt;
    beamMat.opacity = Math.max(0, state.beamT / 0.3) * 0.8;
    coreMat.opacity = Math.max(0, state.beamT / 0.3);
    (flash.material as THREE.SpriteMaterial).opacity = beamMat.opacity;
  } else {
    beamMat.opacity = 0;
    coreMat.opacity = 0;
    (flash.material as THREE.SpriteMaterial).opacity = 0;
  }
  for (let i = sparks.length - 1; i >= 0; i--) {
    const s = sparks[i];
    s.life -= dt;
    s.v.y -= dt * 1.5;
    s.p.position.addScaledVector(s.v, dt);
    s.p.scale.setScalar(Math.max(0.01, s.life * 2));
    if (s.life <= 0) { scene.remove(s.p); sparks.splice(i, 1); }
  }
  for (let i = falling.length - 1; i >= 0; i--) {
    const fl = falling[i];
    fl.life -= dt;
    fl.v.y -= dt * 0.9;
    fl.o.position.addScaledVector(fl.v, dt);
    fl.o.rotation.x += dt * 6;
    fl.o.scale.multiplyScalar(1 - dt * 0.6);
    if (fl.life <= 0) { scene.remove(fl.o); falling.splice(i, 1); }
  }
  const led = robot.getObjectByName('led') as THREE.Mesh;
  (led.material as THREE.MeshBasicMaterial).color.setHex(state.pending ? (Math.sin(now * 30) > 0 ? 0xffffff : 0x46ff7a) : 0x46ff7a);

  renderer.render(scene, camera);
}
requestAnimationFrame(frame);
updateHud();

// test hook for automated checks (no effect on play)
(window as any).__penPatrol = { beam, robot, state, fishes, spawnLouse, startRound, screenOf, onTap, liceTotal };
