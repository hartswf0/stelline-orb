// Camera + MediaPipe pose for therapy mode.
//
// Same SDK, version and model as the momsaic suite (Creekkeeper / Riffle): @mediapipe/tasks-vision 0.10.21,
// PoseLandmarker "lite", VIDEO mode, one pose. Nothing leaves the phone: frames go from <video> to the
// model in the page and only 33 landmark points come back.
//
// ?sim=1 replaces camera + model with a synthetic body that moves through the selected exercise, so the
// whole rep pipeline (calibration, phases, counting, firing) can be played and tested without a camera.
// ?mpbase=<url> points the SDK somewhere else (a local copy for offline testing).
import { EXERCISES, jointIds, type ExerciseId, type Landmark, type Side } from './theory';

const SDK = 'https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@0.10.21';
const MODEL = 'https://storage.googleapis.com/mediapipe-models/pose_landmarker/pose_landmarker_lite/float16/1/pose_landmarker_lite.task';
const Q = new URLSearchParams(location.search);
export const SIM = Q.get('sim') === '1';

type PoseModel = { detectForVideo(v: HTMLVideoElement, t: number): { landmarks?: Landmark[][] }; close?(): void };
let model: PoseModel | null = null;
let modelPending: Promise<PoseModel> | null = null;

function deadline<T>(p: Promise<T>, ms: number, label: string): Promise<T> {
  let timer = 0;
  return Promise.race([p, new Promise<T>((_, reject) => { timer = window.setTimeout(() => reject(new Error(label)), ms); })]).finally(() => clearTimeout(timer));
}

// A plain dynamic import of a URL. Kept behind Function so the bundler leaves it alone.
const importUrl = new Function('u', 'return import(u)') as (u: string) => Promise<any>;

export function loadModel(): Promise<PoseModel> {
  if (model) return Promise.resolve(model);
  if (modelPending) return modelPending;
  const base = Q.get('mpbase') || SDK;
  const p = (async () => {
    const v = await importUrl(base + '/vision_bundle.mjs');
    if (!v.FilesetResolver || !v.PoseLandmarker) throw new Error('Pose SDK unavailable');
    const files = await v.FilesetResolver.forVisionTasks(base + '/wasm');
    const opts = (delegate: 'GPU' | 'CPU') => ({
      baseOptions: { modelAssetPath: Q.get('mpmodel') || MODEL, delegate },
      runningMode: 'VIDEO', numPoses: 1,
      minPoseDetectionConfidence: 0.6, minPosePresenceConfidence: 0.6, minTrackingConfidence: 0.6, outputSegmentationMasks: false,
    });
    // GPU first (much faster on phones), CPU if the GPU delegate is unavailable — as Riffle does.
    try { return (await v.PoseLandmarker.createFromOptions(files, opts('GPU'))) as PoseModel; } catch { return (await v.PoseLandmarker.createFromOptions(files, opts('CPU'))) as PoseModel; }
  })();
  modelPending = p.then((m) => { model = m; modelPending = null; return m; }, (e) => { modelPending = null; throw e; });
  modelPending.catch(() => { /* reported by the caller */ });
  return modelPending;
}

export type Sensor = {
  video: HTMLVideoElement;
  stream: MediaStream | null;
  mirror: boolean;
  generation: number;
};

export function createSensor(video: HTMLVideoElement): Sensor {
  return { video, stream: null, mirror: true, generation: 0 };
}

export function stopCamera(s: Sensor) {
  s.generation++;
  const media = s.stream;
  s.stream = null;
  if (media) for (const t of media.getTracks()) { try { t.stop(); } catch { /* already stopped */ } }
  s.video.srcObject = null;
}

// Opens the camera (front by default; rear when a helper films from behind the phone) and loads the model.
// Throws a message meant for the helper.
export async function startCamera(s: Sensor, facing: 'user' | 'environment', onEnded: () => void): Promise<void> {
  stopCamera(s);
  const g = s.generation;
  if (SIM) { s.mirror = false; await deadline(loadSimModel(), 1000, 'sim'); return; }
  if (!window.isSecureContext || !navigator.mediaDevices?.getUserMedia) throw new Error('Open the game over HTTPS in Chrome or Safari to use the camera.');
  let media: MediaStream;
  try {
    const req = navigator.mediaDevices.getUserMedia({ audio: false, video: { facingMode: { ideal: facing }, width: { ideal: 640 }, height: { ideal: 480 }, frameRate: { ideal: 20, max: 24 } } });
    req.then((m) => { if (g !== s.generation) m.getTracks().forEach((t) => t.stop()); }, () => { /* handled below */ });
    media = await deadline(req, 30000, 'Camera permission timed out.');
  } catch (e: any) {
    throw new Error(e?.name === 'NotAllowedError' ? 'Camera permission denied. Allow it in the browser settings, then retry.'
      : e?.name === 'NotFoundError' ? 'No camera found on this device.' : String(e?.message || 'The camera could not start.'));
  }
  if (g !== s.generation) { media.getTracks().forEach((t) => t.stop()); return; }
  s.stream = media;
  const track = media.getVideoTracks()[0];
  if (!track) throw new Error('No video track was returned.');
  s.mirror = ((track.getSettings?.().facingMode as string) || facing) !== 'environment';
  s.video.classList.toggle('mirror', s.mirror);
  s.video.muted = true;
  s.video.srcObject = media;
  track.addEventListener('ended', () => { if (g === s.generation) onEnded(); });
  await deadline(s.video.play(), 7000, 'The camera preview could not start.');
  await deadline(loadModel(), 45000, 'Body tracking did not load. Check the connection and retry, or play by touch.');
}

// ---------- the synthetic body (?sim=1) ----------------------------------------------------------
// It holds whichever pose the helper is recording, then, in play, repeats: rest, move, hold, return.
export const sim = { pose: 'start' as 'start' | 'end' | 'cycle', exercise: 'knee' as ExerciseId, side: 'left' as Side, t0: performance.now() };
async function loadSimModel() { /* nothing to load */ }

// [start, end] joint angle in degrees at the middle joint, for each exercise.
const SIM_RANGE: Record<ExerciseId, [number, number]> = { knee: [95, 160], slide: [170, 105], march: [95, 65], ankle: [95, 125] };

function simLandmarks(now: number): Landmark[] {
  const L: Landmark[] = Array.from({ length: 33 }, () => ({ x: 0.5, y: 0.5, visibility: 0.2 }));
  const [a, b, c] = jointIds(sim.exercise, sim.side);
  const [s0, s1] = SIM_RANGE[sim.exercise];
  let k = 0;
  if (sim.pose === 'end') k = 1;
  else if (sim.pose === 'cycle') {
    const t = ((now - sim.t0) / 1000) % 5.2; // rest 1.2 · move 0.8 · hold 1.6 · return 0.8 · rest 0.8
    const ease = (x: number) => x * x * (3 - 2 * x);
    k = t < 1.2 ? 0 : t < 2 ? ease((t - 1.2) / 0.8) : t < 3.6 ? 1 : t < 4.4 ? 1 - ease((t - 3.6) / 0.8) : 0;
  }
  const deg = s0 + (s1 - s0) * k + (Math.random() - 0.5) * 0.8;
  // middle joint at centre, first joint up-left, third joint swung by the angle (aspect 4:3 corrected)
  const B = { x: 0.5, y: 0.52 };
  const thA = (-150 * Math.PI) / 180;
  const A = { x: B.x + Math.cos(thA) * 0.2 * 0.75, y: B.y + Math.sin(thA) * 0.2 };
  const thC = thA + (deg * Math.PI) / 180;
  const C = { x: B.x + Math.cos(thC) * 0.22 * 0.75, y: B.y + Math.sin(thC) * 0.22 };
  for (const [i, p] of [[a, A], [b, B], [c, C]] as const) L[i] = { x: p.x, y: p.y, visibility: 0.99 };
  return L;
}

let lastFrame = -1;
// One reading per new video frame, at most every `minMs`. Returns null when there is nothing new.
export function detect(s: Sensor, now: number): { landmarks: Landmark[] | null; w: number; h: number } | null {
  if (SIM) return { landmarks: simLandmarks(now), w: 640, h: 480 };
  const v = s.video;
  if (!s.stream || !model || v.readyState < 2 || v.currentTime === lastFrame) return null;
  lastFrame = v.currentTime;
  const r = model.detectForVideo(v, now);
  return { landmarks: r?.landmarks?.[0] || null, w: v.videoWidth || 640, h: v.videoHeight || 480 };
}

// Skeleton overlay for the camera preview: the exercise's three joints bright, the rest faint.
const LINKS = [[11, 12], [11, 23], [12, 24], [23, 24], [11, 13], [13, 15], [12, 14], [14, 16], [23, 25], [25, 27], [24, 26], [26, 28], [27, 31], [28, 32]];
export function drawPose(ctx: CanvasRenderingContext2D, w: number, h: number, lm: Landmark[] | null, ids: number[], mirror: boolean, ok: (p: Landmark) => boolean) {
  ctx.clearRect(0, 0, w, h);
  if (!lm) return;
  const X = (p: Landmark) => (mirror ? 1 - p.x : p.x) * w;
  const line = (i: number, j: number, active: boolean) => {
    if (!ok(lm[i]) || !ok(lm[j])) return;
    ctx.strokeStyle = active ? '#5dff8c' : 'rgba(210,240,230,.45)';
    ctx.lineWidth = active ? Math.max(4, w / 100) : Math.max(2, w / 220);
    ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(X(lm[i]), lm[i].y * h); ctx.lineTo(X(lm[j]), lm[j].y * h); ctx.stroke();
  };
  for (const [i, j] of LINKS) line(i, j, false);
  for (let i = 1; i < ids.length; i++) line(ids[i - 1], ids[i], true);
  for (const id of ids) {
    const p = lm[id];
    if (!ok(p)) continue;
    ctx.fillStyle = '#eafff0';
    ctx.beginPath(); ctx.arc(X(p), p.y * h, Math.max(4, w / 115), 0, Math.PI * 2); ctx.fill();
  }
}

export const exerciseLabel = (id: ExerciseId) => EXERCISES[id].label;
