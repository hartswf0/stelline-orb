// The coach: a 3D person on a dock at the salmon pen who performs the prescribed movement.
//
// Setup is shown, not filled in: while the helper chooses the movement, the leg, the count and where the phone
// goes, the coach does exactly that, like a short video of the exercise. During calibration the coach holds the
// pose to record; with the phone on the leg it mirrors the player's own thigh, live.
//
// It has its own small WebGL view whose canvas moves into whichever container needs it (the full-screen setup,
// the calibration card), so it never fights the pen's renderer or the panels above it.
import * as THREE from 'three';
import { repAt, type DemoPhase } from './figure';
import type { ExerciseId, Side } from './therapy/theory';

export type Place = 'leg' | 'prop' | 'help';
type Mode = 'demo' | 'pose' | 'live';

// ---------- renderer ----------------------------------------------------------------------------------
const canvas = document.createElement('canvas');
canvas.className = 'coachcv';
canvas.setAttribute('aria-hidden', 'true');
let renderer: THREE.WebGLRenderer | null = null;
function ensureRenderer() {
  if (renderer) return renderer;
  renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: false, powerPreference: 'high-performance' });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.0;
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  return renderer;
}

// ---------- the world: a dock on the fjord beside a salmon pen ---------------------------------------------
const scene = new THREE.Scene();
const SKY = new THREE.Color('#1b5566');
scene.background = SKY;
scene.fog = new THREE.Fog(SKY, 6, 22);
const cam = new THREE.PerspectiveCamera(38, 1, 0.05, 60);
scene.add(new THREE.HemisphereLight(0xcdeff2, 0x25343a, 1.6));
const key = new THREE.DirectionalLight(0xfff1dc, 2.4);
key.position.set(2.5, 5, 3);
scene.add(key);
const rim = new THREE.DirectionalLight(0x8fe6ff, 1.2);
rim.position.set(-3, 2.5, -3);
scene.add(rim);

function planks(): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = 256; c.height = 256;
  const g = c.getContext('2d')!;
  for (let i = 0; i < 8; i++) {
    const v = 92 + ((i * 37) % 23);
    g.fillStyle = `rgb(${v + 20},${v},${v - 22})`;
    g.fillRect(0, i * 32, 256, 30);
    g.fillStyle = 'rgba(40,28,18,.55)';
    g.fillRect(0, i * 32 + 30, 256, 2);
    for (let k = 0; k < 40; k++) { g.fillStyle = `rgba(60,40,25,${0.05 + Math.random() * 0.08})`; g.fillRect(Math.random() * 256, i * 32 + Math.random() * 30, 20 + Math.random() * 60, 1); }
  }
  const t = new THREE.CanvasTexture(c);
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.repeat.set(2, 2);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}
const dock = new THREE.Mesh(new THREE.BoxGeometry(4.2, 0.12, 4.2), new THREE.MeshStandardMaterial({ map: planks(), roughness: 0.9 }));
dock.position.y = -0.06;
scene.add(dock);
const water = new THREE.Mesh(new THREE.CircleGeometry(30, 48), new THREE.MeshStandardMaterial({ color: 0x0d4a57, roughness: 0.25, metalness: 0.1 }));
water.rotation.x = -Math.PI / 2;
water.position.y = -0.35;
scene.add(water);
// the pen ring and net posts out on the water, and the fjord walls behind
const ring = new THREE.Mesh(new THREE.TorusGeometry(4.5, 0.12, 8, 48), new THREE.MeshStandardMaterial({ color: 0x2b3036, roughness: 0.6 }));
ring.rotation.x = Math.PI / 2;
ring.position.set(-1.5, -0.25, -9);
scene.add(ring);
for (let i = 0; i < 12; i++) {
  const a = (i / 12) * Math.PI * 2;
  const post = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.04, 0.9, 6), new THREE.MeshStandardMaterial({ color: 0x3a4148 }));
  post.position.set(-1.5 + Math.cos(a) * 4.5, 0.15, -9 + Math.sin(a) * 4.5);
  scene.add(post);
}
for (const [x, z, h, r] of [[-9, -18, 7, 6], [-2, -21, 9, 7], [7, -19, 6.5, 6], [13, -15, 5, 5]]) {
  const m = new THREE.Mesh(new THREE.ConeGeometry(r, h, 7), new THREE.MeshStandardMaterial({ color: 0x163a42, roughness: 1, flatShading: true }));
  m.position.set(x, h / 2 - 0.4, z);
  scene.add(m);
}

// ---------- furniture -------------------------------------------------------------------------------------
const wood = new THREE.MeshStandardMaterial({ color: 0x8a6a4a, roughness: 0.7 });
const chair = new THREE.Group();
{
  const seat = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.05, 0.44), wood);
  seat.position.set(0, 0.45, -0.02);
  chair.add(seat);
  const back = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.5, 0.04), wood);
  back.position.set(0, 0.72, -0.24);
  chair.add(back);
  for (const [x, z] of [[-0.2, -0.22], [0.2, -0.22], [-0.2, 0.18], [0.2, 0.18]]) {
    const leg = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.45, 0.04), wood);
    leg.position.set(x, 0.225, z);
    chair.add(leg);
  }
}
scene.add(chair);
const bench = new THREE.Group();
{
  const top = new THREE.Mesh(new THREE.BoxGeometry(0.62, 0.1, 1.9), new THREE.MeshStandardMaterial({ color: 0x3f6f73, roughness: 0.8 }));
  top.position.set(0, 0.45, 0.15);
  bench.add(top);
  for (const z of [-0.7, 1.0]) {
    const leg = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.4, 0.06), wood);
    leg.position.set(0, 0.2, z);
    bench.add(leg);
  }
}
scene.add(bench);

// ---------- the person --------------------------------------------------------------------------------------
const clay = new THREE.MeshStandardMaterial({ color: 0xd9cfc4, roughness: 0.65 });
const shirt = new THREE.MeshStandardMaterial({ color: 0x2e6b78, roughness: 0.8 });
const trousers = new THREE.MeshStandardMaterial({ color: 0x31404a, roughness: 0.85 });
const shoe = new THREE.MeshStandardMaterial({ color: 0x1d2328, roughness: 0.6 });
const glow = (base: THREE.MeshStandardMaterial) => { const m = base.clone(); m.emissive = new THREE.Color(0x2cff74); m.emissiveIntensity = 0.55; return m; };
const trousersOn = glow(trousers), shirtOn = glow(shirt), shoeOn = glow(shoe);

function limb(len: number, r: number, mat: THREE.Material): THREE.Mesh {
  const m = new THREE.Mesh(new THREE.CapsuleGeometry(r, Math.max(0.01, len - 2 * r), 6, 14), mat);
  m.position.y = -len / 2;
  return m;
}
type Leg = { hip: THREE.Group; knee: THREE.Group; ankle: THREE.Group; thigh: THREE.Mesh; shin: THREE.Mesh; foot: THREE.Mesh };
const THIGH = 0.43, SHIN = 0.42;
function makeLeg(x: number): Leg {
  const hip = new THREE.Group(); hip.position.set(x, -0.02, 0.02);
  const thigh = limb(THIGH, 0.078, trousers); hip.add(thigh);
  const knee = new THREE.Group(); knee.position.y = -THIGH; hip.add(knee);
  const shin = limb(SHIN, 0.06, trousers); knee.add(shin);
  const ankle = new THREE.Group(); ankle.position.y = -SHIN; knee.add(ankle);
  const foot = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.07, 0.24), shoe);
  foot.position.set(0, -0.03, 0.07);
  ankle.add(foot);
  return { hip, knee, ankle, thigh, shin, foot };
}
const body = new THREE.Group(); // origin at the pelvis
const torso = new THREE.Group();
body.add(torso);
const chest = new THREE.Mesh(new THREE.CapsuleGeometry(0.15, 0.3, 6, 16), shirt);
chest.scale.set(1, 1, 0.72);
chest.position.y = 0.28;
torso.add(chest);
const head = new THREE.Mesh(new THREE.SphereGeometry(0.105, 20, 14), clay);
head.position.y = 0.7;
torso.add(head);
const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.05, 0.08, 10), clay);
neck.position.y = 0.6;
torso.add(neck);
const pelvis = new THREE.Mesh(new THREE.SphereGeometry(0.15, 16, 12), trousers);
pelvis.scale.set(1.08, 0.62, 0.78);
body.add(pelvis);
const legs: Record<Side, Leg> = { left: makeLeg(0.1), right: makeLeg(-0.1) }; // left = +X (the model faces +Z)
body.add(legs.left.hip, legs.right.hip);
type Arm = { sh: THREE.Group; el: THREE.Group };
function makeArm(x: number): Arm {
  const sh = new THREE.Group(); sh.position.set(x, 0.5, 0);
  sh.add(limb(0.28, 0.048, shirt));
  const el = new THREE.Group(); el.position.y = -0.28; sh.add(el);
  el.add(limb(0.25, 0.04, clay));
  const hand = new THREE.Mesh(new THREE.SphereGeometry(0.045, 10, 8), clay);
  hand.position.y = -0.26; el.add(hand);
  torso.add(sh);
  return { sh, el };
}
const arms = { left: makeArm(0.2), right: makeArm(-0.2) };
scene.add(body);

// the phone, its stand, and a helper's hand
const phone = new THREE.Group();
{
  const caseM = new THREE.Mesh(new THREE.BoxGeometry(0.075, 0.155, 0.009), new THREE.MeshStandardMaterial({ color: 0x15181b, roughness: 0.4 }));
  phone.add(caseM);
  const screenM = new THREE.Mesh(new THREE.PlaneGeometry(0.066, 0.142), new THREE.MeshBasicMaterial({ color: 0x46ff7a }));
  screenM.position.z = 0.0051;
  phone.add(screenM);
}
phone.scale.setScalar(1.35); // a little larger than life so it reads at coach size
scene.add(phone);
const stand = new THREE.Group();
{
  for (const a of [0, 2.1, 4.2]) {
    const l = new THREE.Mesh(new THREE.CylinderGeometry(0.01, 0.01, 0.8, 6), new THREE.MeshStandardMaterial({ color: 0x222 }));
    l.position.set(Math.cos(a) * 0.12, 0.38, Math.sin(a) * 0.12);
    l.rotation.set(Math.sin(a) * 0.3, 0, -Math.cos(a) * 0.3);
    stand.add(l);
  }
}
scene.add(stand);
const helperHand = new THREE.Mesh(new THREE.SphereGeometry(0.05, 12, 8), clay);
helperHand.scale.set(1, 1.3, 0.7);
scene.add(helperHand);
// what the camera sees: a faint cone from the phone to the body
const cone = new THREE.Mesh(new THREE.ConeGeometry(0.42, 1, 24, 1, true), new THREE.MeshBasicMaterial({ color: 0x9dffbb, transparent: true, opacity: 0.08, side: THREE.DoubleSide, depthWrite: false }));
scene.add(cone);

// ---------- pose ------------------------------------------------------------------------------------------------
const D = THREE.MathUtils.degToRad;
const lerp = THREE.MathUtils.lerp;
// joint angles in degrees for one leg: hip flexion (90 = thigh level when seated), knee flexion, ankle dorsiflexion
type LegPose = { hip: number; knee: number; ankle: number };
const AMP = { march: 28, slide: 75 }; // full demo range: thigh lift (deg) for hip flexion, knee bend for heel slide

function legPose(ex: ExerciseId, k: number, liveDeg: number | null): LegPose {
  if (ex === 'slide') {
    const kneeBend = liveDeg !== null ? 2 * liveDeg : lerp(4, 4 + AMP.slide, k);
    return { hip: kneeBend / 2, knee: kneeBend, ankle: 0 }; // heel stays on the bench
  }
  if (ex === 'march') {
    const hip = 90 + (liveDeg !== null ? liveDeg : lerp(0, AMP.march, k));
    return { hip, knee: hip, ankle: 0 }; // the shin hangs straight down as the thigh lifts
  }
  if (ex === 'knee') return { hip: 90, knee: lerp(90, 18, k), ankle: 0 };
  return { hip: 90, knee: 90, ankle: lerp(0, 24, k) };
}
function applyLeg(l: Leg, p: LegPose) {
  l.hip.rotation.x = -D(p.hip);
  l.knee.rotation.x = D(p.knee);
  l.ankle.rotation.x = -D(p.ankle); // the foot is built pointing forward; dorsiflexion lifts the toes
}

// ---------- state -------------------------------------------------------------------------------------------------
const st = {
  exercise: 'knee' as ExerciseId,
  side: 'left' as Side,
  highlight: true,
  holdS: 1,
  place: null as Place | null,
  mode: 'demo' as Mode,
  pose: 0,
  live: null as number | null,
  t0: performance.now(),
  phase: 'START' as DemoPhase,
  cycle: 0,
  orbit: 0,
};
let host: HTMLElement | null = null;
let raf = 0;
const listeners: ((phase: DemoPhase, cycle: number) => void)[] = [];

function lying() { return st.exercise === 'slide'; }

function layout() {
  const lie = lying();
  chair.visible = !lie;
  bench.visible = lie;
  if (lie) {
    body.position.set(0, 0.62, -0.55);
    body.rotation.set(-Math.PI / 2, 0, 0);
    torso.rotation.set(0, 0, 0);
    for (const a of Object.values(arms)) { a.sh.rotation.set(0, 0, 0); a.el.rotation.set(0, 0, 0); }
    arms.left.sh.rotation.z = 0.12; arms.right.sh.rotation.z = -0.12;
  } else {
    body.position.set(0, 0.56, 0);
    body.rotation.set(0, 0, 0);
    torso.rotation.set(-0.06, 0, 0);
    arms.left.sh.rotation.set(-0.25, 0, 0.12); arms.right.sh.rotation.set(-0.25, 0, -0.12);
    arms.left.el.rotation.set(-0.9, 0, 0); arms.right.el.rotation.set(-0.9, 0, 0);
  }
  // the moving segments glow: the same joints the camera tracks
  const L = legs[st.side], O = legs[st.side === 'left' ? 'right' : 'left'];
  const on = st.highlight;
  for (const l of [L, O]) { l.thigh.material = trousers; l.shin.material = trousers; l.foot.material = shoe; }
  chest.material = shirt;
  if (on) {
    if (st.exercise === 'knee' || st.exercise === 'slide') { L.thigh.material = trousersOn; L.shin.material = trousersOn; }
    if (st.exercise === 'march') L.thigh.material = trousersOn;
    if (st.exercise === 'ankle') { L.shin.material = trousersOn; L.foot.material = shoeOn; }
  }
}

// where the phone is: on the moving thigh, on a stand three steps away, or in a helper's hand
const tmpV = new THREE.Vector3(), tmpQ = new THREE.Quaternion();
function placePhone(now: number) {
  const p = st.place, sx = st.side === 'left' ? 1 : -1;
  phone.visible = !!p;
  stand.visible = p === 'prop';
  helperHand.visible = p === 'help' || p === 'leg';
  cone.visible = p === 'prop' || p === 'help';
  if (!p) return;
  if (p === 'leg') {
    // flat on top of the thigh, a hand holding it: it tilts exactly as the thigh does
    const thigh = legs[st.side].hip;
    thigh.updateMatrixWorld(true);
    phone.position.copy(tmpV.set(0, -0.24, 0.09).applyMatrix4(thigh.matrixWorld));
    thigh.getWorldQuaternion(tmpQ);
    phone.quaternion.copy(tmpQ).multiply(new THREE.Quaternion().setFromEuler(new THREE.Euler(0, 0, 0)));
    helperHand.position.copy(tmpV.set(-0.1 * sx, -0.26, 0.05).applyMatrix4(thigh.matrixWorld)); // beside it, not over the screen
    return;
  }
  const target = new THREE.Vector3(0, lying() ? 0.6 : 0.55, lying() ? 0.25 : 0.15);
  if (p === 'prop') {
    // propped up about three big steps away, side-on to the movement
    stand.position.set(sx * 2.0, 0, lying() ? 0.4 : 0.6);
    phone.position.set(sx * 2.0, 0.86, lying() ? 0.4 : 0.6);
  } else {
    phone.position.set(sx * 1.55 + Math.sin(now * 0.7) * 0.01, 1.05 + Math.sin(now * 1.1) * 0.01, 0.9);
    helperHand.position.copy(phone.position).add(tmpV.set(0, -0.07, -0.02));
  }
  phone.lookAt(target);
  phone.rotateY(Math.PI); // screen faces away from the person, camera faces them
  // view cone from the phone toward the body
  const len = phone.position.distanceTo(target);
  cone.scale.set(1, len, 1);
  cone.position.copy(phone.position).lerp(target, 0.5);
  cone.quaternion.setFromUnitVectors(new THREE.Vector3(0, -1, 0), target.clone().sub(phone.position).normalize());
}

function frameCamera(now: number) {
  const sx = st.side === 'left' ? 1 : -1;
  const w = canvas.clientWidth || 1, h = canvas.clientHeight || 1;
  cam.aspect = w / h;
  const wideShot = st.place === 'prop' || st.place === 'help';
  const portrait = w < h;
  const dist = (wideShot ? 4.4 : lying() ? 3.0 : 2.5) * (portrait ? 1.25 : 1);
  st.orbit = Math.sin(now * 0.18) * 0.12;
  const yaw = 0.95 + st.orbit; // mostly side-on (the camera's view of the movement), a little toward the front
  const look = new THREE.Vector3(wideShot ? sx * 0.7 : 0, lying() ? 0.6 : 0.5, lying() ? 0.2 : 0.25);
  cam.position.set(look.x + sx * Math.sin(yaw) * dist, look.y + 0.55, look.z + Math.cos(yaw) * dist);
  cam.lookAt(look);
  cam.fov = portrait ? 46 : w > h * 1.6 ? 44 : 36;
  // full-screen in landscape, the sheet covers the right half: centre the person in the left half
  if (!portrait && w > h * 1.6 && host?.id === 'obView') cam.setViewOffset(w, h, w * 0.24, 0, w, h);
  else cam.clearViewOffset();
  cam.updateProjectionMatrix();
}

function tick(ms: number) {
  raf = requestAnimationFrame(tick);
  if (!host || !host.isConnected || host.offsetParent === null) return;
  const r = ensureRenderer();
  const w = host.clientWidth, h = host.clientHeight;
  if (canvas.width !== Math.round(w * r.getPixelRatio()) || canvas.height !== Math.round(h * r.getPixelRatio())) r.setSize(w, h, false);
  const now = ms / 1000;
  let k = 0;
  if (st.mode === 'demo') {
    const rp = repAt((ms - st.t0) / 1000, st.holdS);
    k = rp.k;
    if (rp.phase !== st.phase || rp.cycle !== st.cycle) { st.phase = rp.phase; st.cycle = rp.cycle; for (const f of listeners) f(rp.phase, rp.cycle); }
  } else if (st.mode === 'pose') k = st.pose;
  const other = st.side === 'left' ? 'right' : 'left';
  applyLeg(legs[st.side], legPose(st.exercise, k, st.mode === 'live' ? (st.live ?? 0) : null));
  applyLeg(legs[other], legPose(st.exercise, 0, null));
  placePhone(now);
  frameCamera(now);
  water.position.y = -0.35 + Math.sin(now * 0.8) * 0.015;
  r.render(scene, cam);
}

// ---------- API ------------------------------------------------------------------------------------------------
export const coach = {
  /** Put the coach's view into this element (it fills it). null hides it. */
  mount(el: HTMLElement | null) {
    host = el;
    if (!el) { cancelAnimationFrame(raf); raf = 0; canvas.remove(); return; }
    if (canvas.parentElement !== el) el.appendChild(canvas);
    if (!raf) raf = requestAnimationFrame(tick);
  },
  set(o: Partial<{ exercise: ExerciseId; side: Side; holdS: number; place: Place | null; mode: Mode; pose: number; live: number | null; highlight: boolean }>) {
    const restart = (o.exercise && o.exercise !== st.exercise) || (o.mode && o.mode !== st.mode) || (o.holdS !== undefined && o.holdS !== st.holdS);
    Object.assign(st, o);
    if (restart) { st.t0 = performance.now(); st.cycle = 0; st.phase = 'START'; }
    layout();
  },
  restart() { st.t0 = performance.now(); st.cycle = 0; },
  onPhase(f: (phase: DemoPhase, cycle: number) => void) { listeners.push(f); },
  get phase() { return st.phase; },
  get cycle() { return st.cycle; },
};
layout();
(window as any).__coach = { st, api: coach };
