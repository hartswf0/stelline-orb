// Pen Patrol — a laser-delousing game for phones.
//
// The salmon is the img2threejs factory (createAtlanticSalmonModel.ts), rebuilt from a frame of the
// YouTube Short "Norway Deploys 2,000 AI Laser Robots to Protect Salmon". Its ten sea-lice components
// are the game's targets: each is a separate, detachable node in sculptRuntime, so the game only
// switches them on (an infestation) and knocks them off (a hit).
//
// The laser robot (robot.ts) is built from primitives to match the storyboard frames in
// tools/pen-patrol/frames/: a tall black column on a cable with an LED grid, a lens and a blue rim glow.
//
// Two ways to play: arcade (touch: tap the lice) and therapy (camera: each prescribed repetition, counted by
// MediaPipe pose as in the momsaic suite, fires the laser). therapy/mode.ts drives the second through `game`.
import * as THREE from 'three';
import { createAtlanticSalmonModel } from './createAtlanticSalmonModel';
import { buildRobot } from './robot';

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
  wave: $('wave'),
  bar: $('liceBar') as HTMLElement,
  level: $('liceLevel'),
  start: $('start'),
  over: $('over'),
  overScore: $('overScore'),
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
// Camera rig: everything that moves the camera (explainer shots, hit shake) sets targets here; the loop eases.
const HOME_POS = new THREE.Vector3(0, 0, 6.2), HOME_LOOK = new THREE.Vector3(0, 0, 0);
const rig = { pos: HOME_POS.clone(), look: HOME_LOOK.clone(), tPos: HOME_POS.clone(), tLook: HOME_LOOK.clone(), ease: 2.2, shake: 0 };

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

// ---------- the laser robot (robot.ts, built to match the source frames) -----------------------
const robot = buildRobot();
let ROBOT_X = 1.0;
const ROBOT_Z = 1.1;
robot.position.set(ROBOT_X, 0, ROBOT_Z);
robot.scale.setScalar(0.85);
scene.add(robot);
const lens = robot.getObjectByName('lens')!;
const lensGlow = robot.getObjectByName('lensGlow') as THREE.Sprite;
const leds = robot.getObjectByName('leds') as THREE.Group;
const ledMats = leds.children.map((c) => { const m = ((c as THREE.Mesh).material as THREE.MeshBasicMaterial).clone(); (c as THREE.Mesh).material = m; return m; });
const LED_ON = new THREE.Color(0xdff1ff), LED_DIM = new THREE.Color(0x2c4452), LED_LOCK = new THREE.Color(0x7fe0ff);
let robotVel = 0;

// Reach band: a faint green slab showing the heights the laser can reach right now.
const reach = new THREE.Mesh(
  new THREE.PlaneGeometry(40, LASER_REACH * 2),
  new THREE.MeshBasicMaterial({ color: 0x46ff7a, transparent: true, opacity: 0.035, depthWrite: false, blending: THREE.AdditiveBlending }),
);
reach.position.set(-1.5, 0, -1.5);
scene.add(reach);

// ---------- salmon -----------------------------------------------------------------------------
type Louse = { mesh: THREE.Object3D; node: THREE.Object3D; on: boolean; pop: number; side: number; baseZ: number; seed: number };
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
  hold?: THREE.Vector3; // explainer: the fish stays near this point instead of swimming across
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
    lice.push({ mesh, node: pivot, on: false, pop: 0, side: Math.sign(pivot.position.x) || 1, baseZ: mesh.rotation.z, seed: Math.random() * 10 });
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

// impact shockwave: a ring that faces the camera, grows and fades
const ringTex = (() => {
  const c = document.createElement('canvas');
  c.width = c.height = 128;
  const g = c.getContext('2d')!;
  g.strokeStyle = 'rgba(170,255,200,1)'; g.lineWidth = 7;
  g.shadowColor = 'rgba(90,255,140,1)'; g.shadowBlur = 12;
  g.beginPath(); g.arc(64, 64, 52, 0, Math.PI * 2); g.stroke();
  return new THREE.CanvasTexture(c);
})();
type Ring = { s: THREE.Sprite; life: number; max: number; size: number };
const rings: Ring[] = [];
function shock(at: THREE.Vector3, size = 0.9, color = 0xffffff) {
  const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: ringTex, color, blending: THREE.AdditiveBlending, transparent: true, depthWrite: false }));
  s.position.copy(at);
  scene.add(s);
  rings.push({ s, life: 0.38, max: 0.38, size });
}
// the green pulse travelling down the beam
const pulse = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTex, blending: THREE.AdditiveBlending, depthWrite: false, transparent: true, opacity: 0 }));
pulse.scale.setScalar(0.35);
scene.add(pulse);
const pulseFrom = new THREE.Vector3(), pulseTo = new THREE.Vector3();
// bubbles
const bubbleTex = (() => {
  const c = document.createElement('canvas');
  c.width = c.height = 32;
  const g = c.getContext('2d')!;
  g.strokeStyle = 'rgba(220,255,255,.9)'; g.lineWidth = 2;
  g.beginPath(); g.arc(16, 16, 12, 0, Math.PI * 2); g.stroke();
  g.fillStyle = 'rgba(255,255,255,.8)'; g.beginPath(); g.arc(12, 11, 3, 0, Math.PI * 2); g.fill();
  return new THREE.CanvasTexture(c);
})();
type Bubble = { s: THREE.Sprite; life: number; vy: number; seed: number };
const bubbles: Bubble[] = [];
function bubble(at: THREE.Vector3, size = 0.05) {
  if (bubbles.length > 70) return;
  const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: bubbleTex, transparent: true, depthWrite: false, opacity: 0.8 }));
  s.position.copy(at).add(new THREE.Vector3((Math.random() - 0.5) * 0.1, 0, (Math.random() - 0.5) * 0.1));
  s.scale.setScalar(size * (0.6 + Math.random() * 0.8));
  scene.add(s);
  bubbles.push({ s, life: 2 + Math.random(), vy: 0.45 + Math.random() * 0.35, seed: Math.random() * 10 });
}
// floating text in world space, drawn on the overlay canvas
type Pop = { text: string; at: THREE.Vector3; born: number; t: number; color: string; size: number };
const pops: Pop[] = [];
function popText(text: string, at: THREE.Vector3, color = '#b8ffcf', size = 20) { pops.push({ text, at: at.clone(), born: performance.now() / 1000, t: 0, color, size }); }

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
  mode: 'arcade' as 'arcade' | 'therapy',
  paused: false,
};
// Therapy mode: the movement drives the robot instead of the finger. Set by therapy/mode.ts.
const therapy = {
  progress: 0, // 0 at the recorded start, 1 at the approved endpoint
  resting: true, // paused: rest, lost tracking, or the camera needs reframing
  target: null as { fish: Fish; louse: Louse } | null,
};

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

function updateHud() {
  hud.score.textContent = String(state.score);
  hud.wave.textContent = String(state.wave);
  const avg = liceTotal() / fishes.length;
  const pct = Math.min(1, avg / LICE_LIMIT);
  hud.bar.style.width = `${(pct * 100).toFixed(1)}%`;
  hud.bar.style.background = pct < 0.5 ? '#46ff7a' : pct < 0.8 ? '#ffd23f' : '#ff5a3c';
  hud.level.textContent = avg.toFixed(2);
  hud.welfare.textContent = `${Math.round(state.welfare)}%`;
  hud.welfare.parentElement!.hidden = state.welfare >= 100; // shown only once a mistake has cost something
  syncBody();
  danger.style.setProperty('--d', state.running && state.mode === 'arcade' ? String(Math.max(0, (pct - 0.6) / 0.4)) : '0');
}
// Which surface is true now: the HUD and Pause exist only while an arcade round is running or paused.
function syncBody() {
  const b = document.body.classList;
  b.toggle('playing', state.running && state.mode === 'arcade' && !state.paused);
  b.toggle('paused', state.running && state.paused);
}
const danger = $('danger');
const bannerEl = $('banner');
function banner(title: string, sub = '') {
  bannerEl.querySelector('b')!.textContent = title;
  bannerEl.querySelector('span')!.textContent = sub;
  bannerEl.classList.remove('go');
  void bannerEl.offsetWidth; // restart the CSS animation
  bannerEl.classList.add('go');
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
  if (!state.running || state.mode !== 'arcade') return;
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
  pulseFrom.copy(from); pulseTo.copy(to);
  shock(from, 0.35, 0x9dffbb);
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
    shock(to, 0.9);
    state.combo++;
    const pts = 10 * Math.min(5, state.combo);
    state.score += pts;
    popText(state.combo > 1 ? `+${pts} ×${Math.min(5, state.combo)}` : `+${pts}`, to, '#b8ffcf', state.combo > 1 ? 24 : 20);
    document.body.classList.remove('show-hint'); // the first zap proves the player knows the move
    if (s.fish.lice.every((l) => !l.on)) { // the last louse on this fish: it swims on clean
      const c = s.fish.root.position.clone().add(new THREE.Vector3(0, 0.35, 0.3));
      popText('CLEAN ✓', c, '#7dffb0', 18);
      burst(s.fish.root.position, 0x7dffb0, 14);
      shock(s.fish.root.position, 1.8, 0x7dffb0);
    }
    tone(1800, 240, 0.18, 'sawtooth', 0.07);
    buzz(18);
  } else {
    // fired at the fish itself
    state.combo = 0;
    state.welfare = Math.max(0, state.welfare - 12);
    s.fish.scorch = 1;
    burst(to, 0xff5a3c, 6);
    shock(to, 0.7, 0xff6a4a);
    rig.shake = 0.12;
    popText('−12% welfare', to, '#ff8f78', 16);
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
  if (dragging && state.running && state.mode === 'arcade') {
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
function startRound(mode: 'arcade' | 'therapy' = 'arcade') {
  if (!actx) {
    try { actx = new (window.AudioContext || (window as any).webkitAudioContext)(); } catch { actx = null; }
  }
  actx?.resume();
  Object.assign(state, { running: true, paused: false, score: 0, wave: 1, elapsed: 0, spawnTimer: 0.6, pending: null, welfare: 100, combo: 0, robotTargetY: 0, mode });
  document.body.classList.toggle('show-hint', mode === 'arcade');
  $('pause').classList.add('hidden');
  therapy.target = null;
  therapy.progress = 0;
  document.body.classList.toggle('therapy', mode === 'therapy');
  for (const f of fishes) {
    for (const l of f.lice) { l.on = false; l.node.visible = false; }
    respawnFish(f, true);
  }
  for (let i = 0; i < 3; i++) spawnLouse();
  hud.start.classList.add('hidden');
  hud.over.classList.add('hidden');
  updateHud();
  banner(mode === 'therapy' ? 'Therapy' : 'Wave 1', mode === 'therapy' ? 'Each repetition fires the laser' : 'Tap the orange lice');
}

function endRound(why: string) {
  if (!state.running) return;
  state.running = false;
  state.paused = false;
  $('pause').classList.add('hidden');
  document.body.classList.remove('show-hint');
  const newBest = state.score > state.best;
  if (newBest) {
    state.best = state.score;
    localStorage.setItem('penPatrolBest', String(state.best));
  }
  hud.overScore.textContent = String(state.score);
  $('overBestBox').textContent = newBest ? 'New best' : state.best > 0 ? `Best ${state.best}` : '';
  showBest();
  hud.overWhy.textContent = why;
  $('overTrace').textContent = '';
  $('overTitle').textContent = 'Round over';
  $('overScoreLabel').textContent = 'Score';
  hud.over.classList.remove('hidden');
  updateHud();
  tone(400, 80, 0.6, 'triangle', 0.1);
  buzz([80, 60, 160]);
}

$('play').addEventListener('click', () => startRound('arcade'));
$('again').addEventListener('click', () => startRound('arcade'));

// Pause is the Stop for a running round: the pen freezes, nothing is lost, Resume returns exactly here.
function pause() {
  if (!state.running || state.mode !== 'arcade' || state.paused) return;
  state.paused = true;
  state.pending = null;
  $('pause').classList.remove('hidden');
  syncBody();
}
function resume() {
  if (!state.paused) return;
  state.paused = false;
  $('pause').classList.add('hidden');
  syncBody();
}
$('pauseBtn').addEventListener('click', pause);
$('resume').addEventListener('click', resume);
$('quit').addEventListener('click', () => { state.paused = false; endRound('You ended the round.'); });
document.addEventListener('visibilitychange', () => { if (document.hidden) { last = 0; pause(); } });

// The start screen states a best score only once one exists.
function showBest() {
  const e = $('startBest');
  e.hidden = state.best <= 0;
  e.textContent = `Best ${state.best}`;
}
showBest();

// ---------- therapy mode -----------------------------------------------------------------------------
// Nothing here can be lost: no welfare, no lice limit, no clock. The pen keeps a few lice on show, the robot
// tracks the nearest one by itself, the movement's progress charges the lens, and each counted repetition
// fires. A rest pauses the lice too.
function louseOnShow(l: Louse, f: Fish): boolean {
  if (!l.on || l.side !== facingSide(f)) return false;
  const s = screenOf(l.mesh);
  return !s.behind && s.x > 24 && s.x < canvas.clientWidth - 60 && s.y > 90 && s.y < canvas.clientHeight - 150;
}
function pickTarget(): { fish: Fish; louse: Louse } | null {
  let best: { fish: Fish; louse: Louse; d: number } | null = null;
  for (const f of fishes) for (const l of f.lice) {
    if (!louseOnShow(l, f)) continue;
    const d = Math.abs(l.mesh.getWorldPosition(tmp).y - robot.position.y) + Math.abs(f.root.position.x - ROBOT_X) * 0.15;
    if (!best || d < best.d) best = { fish: f, louse: l, d };
  }
  return best && { fish: best.fish, louse: best.louse };
}
function therapyTick(dt: number) {
  if (!therapy.resting) {
    state.spawnTimer -= dt;
    let onShow = 0;
    for (const f of fishes) for (const l of f.lice) if (louseOnShow(l, f)) onShow++;
    if (state.spawnTimer <= 0 && (onShow < 3 || liceTotal() < fishes.length)) { state.spawnTimer = 2.5; spawnLouse(); }
  }
  const t = therapy.target;
  if (!t || !louseOnShow(t.louse, t.fish)) therapy.target = pickTarget();
  if (therapy.target) state.robotTargetY = THREE.MathUtils.clamp(therapy.target.louse.mesh.getWorldPosition(tmp).y, PEN_BOTTOM, PEN_TOP);
}
// A counted repetition. Always lands: the target is re-picked if it swam off, and one is put on a fish if none
// is showing. Returns true if a louse was zapped.
function therapyFire(): boolean {
  if (!state.running) return false;
  if (!therapy.target || !louseOnShow(therapy.target.louse, therapy.target.fish)) therapy.target = pickTarget();
  if (!therapy.target) {
    // no louse in view: put one on the camera-facing flank of a fish that is on screen, so the rep lands
    const W = canvas.clientWidth, H = canvas.clientHeight;
    const near = fishes.filter((f) => { const p = screenOf(f.root); return !p.behind && p.x > 40 && p.x < W - 80 && p.y > 110 && p.y < H - 170; })
      .sort((a, b) => Math.abs(a.root.position.y - robot.position.y) - Math.abs(b.root.position.y - robot.position.y));
    for (const f of near) {
      const l = f.lice.find((x) => !x.on && x.side === facingSide(f));
      if (l) { l.on = true; l.pop = 1; l.node.visible = true; l.node.scale.setScalar(1); break; }
    }
    therapy.target = pickTarget();
  }
  if (!therapy.target) { popText('Rep counted', lens.getWorldPosition(new THREE.Vector3()), '#b8ffcf', 18); return false; }
  const { fish, louse } = therapy.target;
  fire({ fish, louse, point: louse.mesh.getWorldPosition(new THREE.Vector3()) });
  therapy.target = null;
  return true;
}
function stopRound() { state.running = false; state.paused = false; state.pending = null; therapy.target = null; document.body.classList.remove('show-hint'); syncBody(); }

// ---------- explainer hooks (explainer.ts scripts the "How it works" sequence through these) ---------
const demo = { active: false, boxes: 0, aim: null as { fish: Fish; louse: Louse | null } | null, hero: null as Fish | null };
function clearLice() { for (const f of fishes) for (const l of f.lice) { l.on = false; l.node.visible = false; } }
const demoApi = {
  begin() {
    stopRound();
    Object.assign(state, { score: 0, combo: 0, welfare: 100, wave: 1 });
    demo.active = true; demo.boxes = 0; demo.aim = null;
    document.body.classList.add('demo');
    clearLice();
    const hero = fishes[0];
    hero.dir = 1;
    hero.root.rotation.set(0, Math.PI / 2, 0);
    // the hero fish holds station ~2 units in front of the robot: the "2 m working distance" of frame 00:57
    hero.hold = new THREE.Vector3(ROBOT_X - 2.1, 0.15, -0.1);
    hero.root.position.set(ROBOT_X - 6, 0.15, -0.1);
    hero.y = 0.15;
    demo.hero = hero;
    state.robotTargetY = 0.9;
    updateHud();
  },
  end() {
    demo.active = false; demo.aim = null; demo.boxes = 0;
    document.body.classList.remove('demo');
    if (demo.hero) { demo.hero.hold = undefined; respawnFish(demo.hero, true); demo.hero = null; }
    clearLice();
    demoApi.cam(HOME_POS, HOME_LOOK, 2.2);
    state.robotTargetY = 0;
  },
  cam(pos: THREE.Vector3, look: THREE.Vector3, ease = 2.2) { rig.tPos.copy(pos); rig.tLook.copy(look); rig.ease = ease; },
  // put n lice on the hero's camera-facing flank (spread along the body), returns them
  infest(n: number): Louse[] {
    const f = demo.hero!;
    const side = facingSide(f);
    const free = f.lice.filter((l) => !l.on && l.side === side);
    const out = free.slice(0, n);
    for (const l of out) { l.on = true; l.pop = 0; l.node.visible = true; }
    return out;
  },
  liceOn(): Louse[] { return demo.hero ? demo.hero.lice.filter((l) => l.on && l.side === facingSide(demo.hero!)) : []; },
  zap(l: Louse) { const f = demo.hero!; fire({ fish: f, louse: l, point: l.mesh.getWorldPosition(new THREE.Vector3()) }); },
  robotY(y: number) { state.robotTargetY = y; },
  world(o: THREE.Object3D) { return o.getWorldPosition(new THREE.Vector3()); },
  screen(v: THREE.Vector3) {
    tmp.copy(v).project(camera);
    return { x: (tmp.x * 0.5 + 0.5) * canvas.clientWidth, y: (-tmp.y * 0.5 + 0.5) * canvas.clientHeight };
  },
  robot, lens, leds, demo, ROBOT_Z, robotX: () => ROBOT_X,
  pop: popText,
};

// ---------- tracking overlay (frames 00:54 "recognition software", 00:57 "working distance") ---------
// Red boxes on every louse the robot's camera can see, white corner brackets and a range line on the fish
// it is aiming at, and in therapy mode a green ring that fills as the movement approaches the endpoint.
const fx = $('fx') as HTMLCanvasElement;
const fxc = fx.getContext('2d')!;
const fishBox = new THREE.Box3().setFromObject(template);
fishBox.min.multiplyScalar(1.75); fishBox.max.multiplyScalar(1.75);
const corner = new THREE.Vector3();
const SENSOR_RANGE = 1.8; // world units above/below the robot that its camera covers
const boxSeen = new Map<Louse, number>();
let lastAim: object | null = null, aimAt = 0;
function drawPops(W: number, H: number, now: number) {
  for (let i = pops.length - 1; i >= 0; i--) {
    const p = pops[i];
    p.t = now - p.born;
    if (p.t > 1.1) { pops.splice(i, 1); continue; }
    tmp.copy(p.at).project(camera);
    const x = (tmp.x * 0.5 + 0.5) * W, y = (-tmp.y * 0.5 + 0.5) * H - p.t * 46;
    const sc = p.t < 0.12 ? backOut(p.t / 0.12) : 1;
    fxc.globalAlpha = Math.min(1, (1.1 - p.t) * 3);
    fxc.font = `900 ${Math.round(p.size * sc)}px system-ui, sans-serif`;
    fxc.textAlign = 'center';
    fxc.lineWidth = 4;
    fxc.strokeStyle = 'rgba(0,30,30,.7)';
    fxc.strokeText(p.text, x, y);
    fxc.fillStyle = p.color;
    fxc.fillText(p.text, x, y);
  }
  fxc.globalAlpha = 1;
}
function backOut(t: number) { const c = 1.9; return 1 + (c + 1) * Math.pow(t - 1, 3) + c * Math.pow(t - 1, 2); }
function drawTracking(now: number) {
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const W = canvas.clientWidth, H = canvas.clientHeight;
  if (fx.width !== Math.round(W * dpr) || fx.height !== Math.round(H * dpr)) { fx.width = Math.round(W * dpr); fx.height = Math.round(H * dpr); }
  fxc.setTransform(dpr, 0, 0, dpr, 0, 0);
  fxc.clearRect(0, 0, W, H);
  drawPops(W, H, now);
  if (!state.running && !demo.active) return;
  if (demo.boxes > 0) {
    // red recognition boxes: each one draws on (a square that closes) when its louse first enters view
    fxc.lineWidth = 1.6;
    fxc.strokeStyle = 'rgba(255,74,74,.92)';
    let n = 0;
    for (const f of fishes) {
      if (!demo.active && Math.abs(f.root.position.y - robot.position.y) > SENSOR_RANGE) continue;
      const side = facingSide(f);
      for (const l of f.lice) {
        if (!l.on || l.side !== side) continue;
        const s = screenOf(l.mesh);
        if (s.behind) continue;
        const k = Math.min(1, Math.max(0, demo.boxes * 6 - n++)); // demo.boxes < 1 reveals them one by one
        if (k <= 0) continue;
        const seen = boxSeen.get(l) ?? now;
        boxSeen.set(l, seen);
        const u = Math.min(1, (now - seen) / 0.25) * k;
        const r = 9 + (1 - u) * 10;
        fxc.globalAlpha = u;
        fxc.strokeRect(s.x - r, s.y - r, r * 2, r * 2);
        fxc.globalAlpha = 1;
      }
    }
  }
  for (const [l] of boxSeen) if (!l.on) boxSeen.delete(l);
  const aim = demo.active ? demo.aim : state.pending ? { fish: state.pending.fish, louse: state.pending.louse } : therapy.target;
  const aimKey = aim ? aim.louse || aim.fish : null;
  if (aimKey !== lastAim) { lastAim = aimKey; aimAt = now; }
  if (!aim) return;
  const snap = Math.min(1, (now - aimAt) / 0.22); // brackets fly in and snap shut
  // corner brackets around the target fish
  let x0 = Infinity, y0 = Infinity, x1 = -Infinity, y1 = -Infinity;
  aim.fish.root.updateMatrixWorld();
  for (let i = 0; i < 8; i++) {
    corner.set(i & 1 ? fishBox.max.x : fishBox.min.x, i & 2 ? fishBox.max.y : fishBox.min.y, i & 4 ? fishBox.max.z : fishBox.min.z)
      .applyMatrix4(aim.fish.root.matrixWorld).project(camera);
    const sx = (corner.x * 0.5 + 0.5) * W, sy = (-corner.y * 0.5 + 0.5) * H;
    x0 = Math.min(x0, sx); x1 = Math.max(x1, sx); y0 = Math.min(y0, sy); y1 = Math.max(y1, sy);
  }
  const pad = 8 + (1 - snap) * 40, k = Math.min(18, (x1 - x0) / 4);
  x0 -= pad; y0 -= pad; x1 += pad; y1 += pad;
  fxc.globalAlpha = snap;
  fxc.strokeStyle = 'rgba(255,255,255,.92)';
  fxc.lineWidth = 2.5;
  fxc.beginPath();
  for (const [cx, cy, dx, dy] of [[x0, y0, 1, 1], [x1, y0, -1, 1], [x0, y1, 1, -1], [x1, y1, -1, -1]]) {
    fxc.moveTo(cx + dx * k, cy); fxc.lineTo(cx, cy); fxc.lineTo(cx, cy + dy * k);
  }
  fxc.stroke();
  // range line from the lens to the louse, labelled in metres (world units)
  const from = screenOf(lens);
  const tgt = aim.louse ? screenOf(aim.louse.mesh) : { x: (x0 + x1) / 2, y: (y0 + y1) / 2, behind: false };
  const dist = lens.getWorldPosition(new THREE.Vector3()).distanceTo(aim.louse ? aim.louse.mesh.getWorldPosition(tmp) : aim.fish.root.position);
  const draw = Math.min(1, Math.max(0, (now - aimAt - 0.1) / 0.35)); // the range line draws from the lens out
  fxc.globalAlpha = 1;
  fxc.setLineDash([4, 5]);
  fxc.lineDashOffset = -now * 30;
  fxc.lineWidth = 1.2;
  fxc.strokeStyle = 'rgba(255,255,255,.6)';
  fxc.beginPath(); fxc.moveTo(from.x, from.y); fxc.lineTo(from.x + (tgt.x - from.x) * draw, from.y + (tgt.y - from.y) * draw); fxc.stroke();
  fxc.setLineDash([]);
  fxc.globalAlpha = draw;
  fxc.fillStyle = '#fff';
  fxc.font = '700 15px system-ui, sans-serif';
  fxc.textAlign = 'center';
  fxc.fillText(`${dist.toFixed(1)}m`, (from.x + tgt.x) / 2, (from.y + tgt.y) / 2 - 8);
  fxc.globalAlpha = 1;
  if (state.mode === 'therapy' && aim.louse && !demo.active) {
    fxc.strokeStyle = therapy.resting ? 'rgba(255,255,255,.35)' : '#5dff8c';
    fxc.lineWidth = 4;
    fxc.beginPath();
    fxc.arc(tgt.x, tgt.y, 17, -Math.PI / 2, -Math.PI / 2 + Math.max(0.001, therapy.progress) * Math.PI * 2);
    fxc.stroke();
    if (!therapy.resting && therapy.progress > 0.84) { // endpoint band reached: the lock pulses
      fxc.strokeStyle = `rgba(93,255,140,${0.4 + 0.4 * Math.sin(now * 14)})`;
      fxc.lineWidth = 2;
      fxc.beginPath(); fxc.arc(tgt.x, tgt.y, 24, 0, Math.PI * 2); fxc.stroke();
    }
  }
}

// ---------- loop ------------------------------------------------------------------------------------
function resize() {
  const w = window.innerWidth;
  const h = window.innerHeight;
  renderer.setSize(w, h, false);
  camera.aspect = w / h;
  // portrait phones: pull back a little so the pen still shows several fish across
  camera.fov = w < h ? 62 : 50;
  camera.updateProjectionMatrix();
  // keep the robot fully on screen: at least 0.32 units or 36 px in from the right edge, whichever is more
  const pxPerUnit = h / (2 * Math.tan(THREE.MathUtils.degToRad(camera.fov / 2)) * (camera.position.z - ROBOT_Z));
  ROBOT_X = visibleHalfWidth(ROBOT_Z) - Math.max(0.32, 36 / pxPerUnit);
  robot.position.x = ROBOT_X;
}
window.addEventListener('resize', resize);
resize();

for (let i = 0; i < FISH_COUNT; i++) fishes.push(makeFish(i));

let last = 0;
function frame(t: number) {
  requestAnimationFrame(frame);
  const now = t / 1000;
  const dt = last && !state.paused ? Math.min(0.05, now - last) : 0; // paused: the pen holds still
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
    if (f.hold) {
      f.root.position.x += (f.hold.x + Math.sin(now * 0.35) * 0.08 - f.root.position.x) * Math.min(1, dt * 2);
      f.root.position.z += (f.hold.z - f.root.position.z) * Math.min(1, dt * 2);
      f.y = f.hold.y;
    } else f.root.position.x += f.dir * f.speed * dt;
    f.root.position.y = f.y + Math.sin(f.phase * 0.25) * 0.12;
    f.root.rotation.y = (f.dir > 0 ? Math.PI / 2 : -Math.PI / 2) + Math.sin(f.phase) * 0.06;
    if (f.tail) f.tail.rotation.y = Math.sin(f.phase) * 0.45;
    for (const p of f.pects) p.rotation.x = Math.sin(f.phase * 0.8) * 0.15;
    for (const l of f.lice) {
      if (!l.on) continue;
      if (l.pop < 1) { l.pop = Math.min(1, l.pop + dt * 3); l.node.scale.setScalar(Math.max(0.05, backOut(l.pop))); }
      l.mesh.rotation.z = l.baseZ + Math.sin(now * 7 + l.seed) * 0.28; // it grazes: a constant small wiggle
    }
    if (f.scorch > 0) {
      f.scorch = Math.max(0, f.scorch - dt * 1.5);
      f.model.position.x = Math.sin(now * 60) * 0.03 * f.scorch;
    }
    if (!f.hold && f.dir * f.root.position.x > halfW) {
      // swam out of view: it circles the pen and comes back the other way (lice stay on it)
      f.dir *= -1;
      respawnFish(f, false);
    }
  }

  // robot follows its target height along the cable: it accelerates and settles instead of snapping
  const dy = state.robotTargetY - robot.position.y;
  const want = THREE.MathUtils.clamp(dy * 7, -ROBOT_SPEED, ROBOT_SPEED);
  robotVel += (want - robotVel) * Math.min(1, dt * 9);
  robot.position.y += THREE.MathUtils.clamp(robotVel * dt, -Math.abs(dy), Math.abs(dy));
  robot.rotation.z = THREE.MathUtils.clamp(robotVel * 0.05, -0.12, 0.12) + Math.sin(now * 0.9) * 0.015; // swings on the cable
  robot.position.x = ROBOT_X + Math.sin(now * 1.3) * 0.02;
  reach.position.y = robot.position.y;
  if (Math.abs(robotVel) > 0.4 && Math.random() < dt * 14) bubble(tmp.set(robot.position.x, robot.position.y + 0.7, robot.position.z), 0.05);
  if (Math.random() < dt * 0.8) bubble(tmp.set((Math.random() - 0.5) * 6, PEN_BOTTOM, -1 - Math.random() * 2), 0.04);

  // camera rig
  const ce = 1 - Math.exp(-dt * rig.ease);
  rig.pos.lerp(rig.tPos, ce);
  rig.look.lerp(rig.tLook, ce);
  rig.shake = Math.max(0, rig.shake - dt * 0.6);
  camera.position.copy(rig.pos);
  if (rig.shake > 0) camera.position.add(tmp.set(Math.sin(now * 71) * rig.shake, Math.sin(now * 53) * rig.shake, 0));
  camera.lookAt(rig.look);
  camera.updateMatrixWorld();
  camFill.position.copy(camera.position);

  if (state.running && state.mode === 'therapy') therapyTick(dt);
  else if (state.running) {
    state.elapsed += dt;
    const wave = 1 + Math.floor(state.elapsed / 25);
    if (wave !== state.wave) { state.wave = wave; banner(`Wave ${wave}`, 'The lice are breeding faster'); tone(300, 900, 0.3, 'triangle', 0.06); updateHud(); }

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
          popText('It got away', s.fish.root.position, '#ffd38f', 16);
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
    const life = 1 - state.beamT / 0.3; // 0 at the shot, 1 when gone
    beam.scale.x = beam.scale.z = 1.8 - 1.4 * life;
    (pulse.material as THREE.SpriteMaterial).opacity = life < 0.35 ? 1 : 0;
    pulse.position.lerpVectors(pulseFrom, pulseTo, Math.min(1, life / 0.3));
    state.beamT -= dt;
    beamMat.opacity = Math.max(0, state.beamT / 0.3) * 0.8;
    coreMat.opacity = Math.max(0, state.beamT / 0.3);
    (flash.material as THREE.SpriteMaterial).opacity = beamMat.opacity;
  } else {
    beamMat.opacity = 0;
    coreMat.opacity = 0;
    (flash.material as THREE.SpriteMaterial).opacity = 0;
    (pulse.material as THREE.SpriteMaterial).opacity = 0;
  }
  for (let i = rings.length - 1; i >= 0; i--) {
    const r = rings[i];
    r.life -= dt;
    const u = 1 - r.life / r.max;
    r.s.scale.setScalar(r.size * (0.15 + 0.85 * (1 - (1 - u) * (1 - u))));
    (r.s.material as THREE.SpriteMaterial).opacity = Math.max(0, 1 - u);
    if (r.life <= 0) { scene.remove(r.s); r.s.material.dispose(); rings.splice(i, 1); }
  }
  for (let i = bubbles.length - 1; i >= 0; i--) {
    const b = bubbles[i];
    b.life -= dt;
    b.s.position.y += b.vy * dt;
    b.s.position.x += Math.sin(now * 3 + b.seed) * dt * 0.08;
    (b.s.material as THREE.SpriteMaterial).opacity = Math.min(0.8, b.life);
    if (b.life <= 0) { scene.remove(b.s); b.s.material.dispose(); bubbles.splice(i, 1); }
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
  const locking = !!state.pending || (state.mode === 'therapy' && state.running && therapy.progress > 0.05 && !therapy.resting);
  for (let i = 0; i < ledMats.length; i++) {
    if (locking) ledMats[i].color.copy(Math.sin(now * 30) > 0 ? LED_ON : LED_LOCK);
    else ledMats[i].color.lerpColors(LED_DIM, LED_ON, 0.35 + 0.65 * Math.max(0, Math.sin(now * 3.2 - i * 0.9))); // idle scan
  }
  (lensGlow.material as THREE.SpriteMaterial).opacity = Math.max(state.beamT / 0.3, state.mode === 'therapy' && !therapy.resting ? therapy.progress * 0.8 : 0);

  drawTracking(now);

  renderer.render(scene, camera);
}
requestAnimationFrame(frame);
updateHud();

// The interface therapy/mode.ts uses.
export const game = { startRound, stopRound, therapy, therapyFire, tone, buzz, banner, demo: demoApi, get score() { return state.score; }, get running() { return state.running; } };

// test hook for automated checks (no effect on play)
(window as any).__penPatrol = { beam, robot, state, therapy, fishes, spawnLouse, startRound, screenOf, onTap, liceTotal };
