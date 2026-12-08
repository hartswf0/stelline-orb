// The phone's motion sensor as the movement signal: "On my leg" placement.
//
// Same reading as the momsaic suite's Riffle (riffle.html, "where the phone is"): the phone lies flat on the
// thigh, held by a hand, and the direction of gravity in the phone's frame says how far the thigh has tilted.
// That tilt IS the movement for seated hip flexion and heel slides, so only those two are offered on the leg
// (knee extension and ankle movement do not move the thigh; they need the camera).
//
// The value fed to theory.ts is degrees from the recorded start, signed once the endpoint is known, so tilting
// the other way counts as moving back past the start, never as progress. Permission is asked inside the tap
// that chose this placement (iOS requires it).
import { sim } from './sensor';

const Q = new URLSearchParams(location.search);
export const SIM = Q.get('sim') === '1';

const norm = (v: number[]) => { const n = Math.hypot(v[0], v[1], v[2]) || 1; return [v[0] / n, v[1] / n, v[2] / n]; };
const dot = (a: number[], b: number[]) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
const angle = (a: number[], b: number[]) => (Math.acos(Math.max(-1, Math.min(1, dot(a, b)))) * 180) / Math.PI;

export const tilt = {
  g: null as number[] | null, // smoothed gravity direction in the phone's frame
  t: -1, // ms of the last reading
  on: false,
  denied: false,
  ref: null as number[] | null, // gravity at the recorded start
  end: null as number[] | null, // gravity at the recorded endpoint
};

let listening = false;
function onMotion(ev: DeviceMotionEvent) {
  const a = ev.accelerationIncludingGravity;
  if (!a || a.x == null || a.y == null || a.z == null) return;
  const v = norm([a.x, a.y, a.z]);
  tilt.g = tilt.g ? norm(tilt.g.map((q, i) => q + (v[i] - q) * 0.25)) : v;
  tilt.t = performance.now();
}

/** Ask for the motion sensor. Call from inside a tap. Resolves false if the phone won't share it. */
export async function tiltStart(): Promise<boolean> {
  if (SIM) { tilt.on = true; return true; }
  if (tilt.on) return true;
  try {
    const DM = (window as any).DeviceMotionEvent;
    if (!DM) throw new Error('none');
    // iOS asks the person; other browsers may answer 'granted' or 'prompt' and fire events anyway
    if (typeof DM.requestPermission === 'function' && (await DM.requestPermission()) === 'denied') throw new Error('denied');
  } catch { tilt.denied = true; return false; }
  if (!listening) { addEventListener('devicemotion', onMotion); listening = true; }
  tilt.on = true;
  return true;
}

/** Forget the recorded positions (before calibrating again). */
export function tiltReset() { tilt.ref = null; tilt.end = null; }

// The synthetic thigh for ?sim=1: rest, then the prescribed tilt, on the same cycle as the camera's sim.
const SIM_DEG: Record<string, number> = { march: 20, slide: 30, knee: 0, ankle: 0 };
function simGravity(now: number): number[] {
  let k = 0;
  if (sim.pose === 'end') k = 1;
  else if (sim.pose === 'cycle') {
    const t = ((now - sim.t0) / 1000) % 5.2, e = (x: number) => x * x * (3 - 2 * x);
    k = t < 1.2 ? 0 : t < 2 ? e((t - 1.2) / 0.8) : t < 3.6 ? 1 : t < 4.4 ? 1 - e((t - 3.6) / 0.8) : 0;
  }
  const a = ((SIM_DEG[sim.exercise] || 20) * k + (Math.random() - 0.5) * 0.4) * Math.PI / 180;
  return [0, Math.sin(a), Math.cos(a)];
}

/** Degrees the thigh has tilted from the recorded start (or from now, before a start exists). */
export function tiltRead(now: number): { valid: boolean; deg: number; reason: string } {
  if (SIM) { tilt.g = simGravity(now); tilt.t = now; }
  const g = tilt.g;
  if (!tilt.on || !g || now - tilt.t > 500) return { valid: false, deg: 0, reason: 'sensor' };
  if (!tilt.ref) tilt.ref = g.slice(); // the resting thigh until a start is recorded
  let deg = angle(g, tilt.ref);
  if (tilt.end) {
    // signed: toward the endpoint is positive, away from it (past the start) negative
    const toward = tilt.end.map((e, i) => e - tilt.ref![i]);
    if (dot(g.map((q, i) => q - tilt.ref![i]), toward) < 0) deg = -deg;
  }
  return { valid: true, deg, reason: '' };
}

/** Record the current gravity as the start (re-zeroes the angle) or as the endpoint. */
export function tiltMark(which: 'start' | 'end') {
  if (!tilt.g) return;
  if (which === 'start') { tilt.ref = tilt.g.slice(); tilt.end = null; } else tilt.end = tilt.g.slice();
}

export const TILT_EXERCISES = ['march', 'slide'] as const;
