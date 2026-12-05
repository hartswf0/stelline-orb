// Exercise-recognition theory for Pen Patrol's therapy mode. Pure functions: no DOM, camera or timers.
//
// Ported line for line from the momsaic therapy suite, Creekkeeper (creekkeeper/final/theory.js,
// hartswf0/momsaic @ 45fc49a), so a repetition counts here exactly as it counts there:
//   - the helper records the player's start and approved endpoint (calibration), never a fixed range;
//   - a rep is START -> OUT (reach the endpoint band) -> HOLD (if prescribed) -> RETURN (back to the start band);
//   - moving past the recorded endpoint resets the cycle instead of counting more;
//   - lost tracking or a gap between frames resets the cycle and never ends or penalises the session.

export type Landmark = { x: number; y: number; z?: number; visibility?: number };
export type ExerciseId = 'knee' | 'slide' | 'march' | 'ankle';
export type Side = 'left' | 'right';

export const EXERCISES: Readonly<Record<ExerciseId, { label: string; view: string; joints: [number, number, number]; jointNames: [string, string, string]; out: string; back: string }>> = Object.freeze({
  knee: { label: 'Seated knee extension', view: 'Side view', joints: [23, 25, 27], jointNames: ['Hip', 'Knee', 'Ankle'], out: 'Extend within approved range', back: 'Return to start' },
  slide: { label: 'Heel slide', view: 'Side view of bed', joints: [23, 25, 27], jointNames: ['Hip', 'Knee', 'Ankle'], out: 'Slide within approved range', back: 'Slide back to start' },
  march: { label: 'Seated hip flexion', view: 'Side view', joints: [11, 23, 25], jointNames: ['Shoulder', 'Hip', 'Knee'], out: 'Move within approved range', back: 'Return to start' },
  ankle: { label: 'Ankle movement', view: 'Side view of lower leg and foot', joints: [25, 27, 31], jointNames: ['Knee', 'Ankle', 'Foot'], out: 'Move ankle within approved range', back: 'Return to start' },
});

export const LIMITS = Object.freeze({ maxReps: 30, maxHoldMs: 10000, maxGapMs: 500, confirmMs: 240, minDelta: 6, margin: 0.025, minVisibility: 0.65, maxSamples: 12, minSamples: 6, maxSpread: 7 });

const finite = Number.isFinite;
export const clamp = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));

export function good(p: Landmark | undefined): boolean {
  return !!p && finite(p.x) && finite(p.y) && finite(p.visibility as number) && (p.visibility as number) >= LIMITS.minVisibility &&
    p.x > LIMITS.margin && p.x < 1 - LIMITS.margin && p.y > LIMITS.margin && p.y < 1 - LIMITS.margin;
}

export function jointIds(exercise: ExerciseId, side: Side): number[] {
  const e = EXERCISES[exercise];
  if (!e || (side !== 'left' && side !== 'right')) return [];
  return e.joints.map((i) => i + (side === 'right' ? 1 : 0));
}

export function angle(a: Landmark, b: Landmark, c: Landmark, w: number, h: number): number | null {
  if (!a || !b || !c || !finite(w) || !finite(h) || w <= 0 || h <= 0) return null;
  const ax = (a.x - b.x) * w, ay = (a.y - b.y) * h, cx = (c.x - b.x) * w, cy = (c.y - b.y) * h;
  const u = Math.hypot(ax, ay), v = Math.hypot(cx, cy);
  if (u < 4 || v < 4) return null;
  return (Math.acos(clamp((ax * cx + ay * cy) / (u * v), -1, 1)) * 180) / Math.PI;
}

export type Measure = { valid: boolean; reason: string; ids: number[]; visible: boolean[]; value?: number; anchor?: { x: number; y: number } };

export function measure(lm: Landmark[] | null, exercise: ExerciseId, side: Side, w: number, h: number): Measure {
  const ids = jointIds(exercise, side);
  if (ids.length !== 3 || !Array.isArray(lm) || lm.length < 33) return { valid: false, reason: 'joints', ids, visible: ids.map(() => false) };
  const p = ids.map((i) => lm[i]);
  const visible = p.map(good);
  if (!visible.every(Boolean)) return { valid: false, reason: 'joints', ids, visible };
  const span = Math.max(...p.map((x) => x.x)) - Math.min(...p.map((x) => x.x));
  const height = Math.max(...p.map((x) => x.y)) - Math.min(...p.map((x) => x.y));
  if (Math.hypot(span, height) < 0.105) return { valid: false, reason: 'small', ids, visible };
  const value = angle(p[0], p[1], p[2], w, h);
  return { valid: finite(value as number), reason: finite(value as number) ? '' : 'geometry', value: value ?? undefined, ids, visible, anchor: { x: p[0].x, y: p[0].y } };
}

export type Reading = { value: number; spread: number };
export function capture(samples: number[]): Reading | null {
  if (!Array.isArray(samples) || samples.length < LIMITS.minSamples || samples.length > LIMITS.maxSamples || !samples.every(finite)) return null;
  const a = samples.slice().sort((x, y) => x - y);
  const spread = a[a.length - 1] - a[0];
  if (spread > LIMITS.maxSpread) return null;
  return { value: a[Math.floor(a.length / 2)], spread };
}

export type Calibration = { start: number; delta: number };
export function calibration(start: Reading | null, end: Reading | null): Calibration | null {
  if (!start || !end || ![start.value, end.value, start.spread, end.spread].every(finite)) return null;
  const delta = end.value - start.value;
  if (Math.abs(delta) < Math.max(LIMITS.minDelta, start.spread * 2.5, end.spread * 2.5)) return null;
  return { start: start.value, delta };
}

export type Prescription = { exercise: ExerciseId; side: Side; reps: number; holdMs: number };
export function prescription(exercise: string, side: string, reps: number, holdMs: number): Prescription | null {
  if (!(exercise in EXERCISES) || (side !== 'left' && side !== 'right') || !Number.isInteger(reps) || reps < 1 || reps > LIMITS.maxReps ||
    !Number.isInteger(holdMs) || holdMs < 0 || holdMs > LIMITS.maxHoldMs) return null;
  return { exercise: exercise as ExerciseId, side, reps, holdMs };
}

export type Phase = 'START' | 'OUT' | 'HOLD' | 'RETURN' | 'DONE';
export type Cycle = { phase: Phase; count: number; limit: number; holdMs: number; start: number; delta: number; since: number | null; last: number | null; progress: number; reason: string };
export type CycleEvent = 'none' | 'lost' | 'reset' | 'ready' | 'endpoint' | 'hold-interrupted' | 'return' | 'rep' | 'complete';

export function create(config: Prescription | null, cal: Calibration | null): Cycle | null {
  if (!config || !cal || !finite(cal.start) || !finite(cal.delta) || Math.abs(cal.delta) < LIMITS.minDelta) return null;
  if (!prescription(config.exercise, config.side, config.reps, config.holdMs)) return null;
  return { phase: 'START', count: 0, limit: config.reps, holdMs: config.holdMs, start: cal.start, delta: cal.delta, since: null, last: null, progress: 0, reason: '' };
}

export function reset(s: Cycle, reason: string): Cycle {
  return { ...s, phase: 'START', since: null, last: null, progress: 0, reason };
}

export function update(s: Cycle | null, value: number | undefined, t: number, valid = true): { state: Cycle | null; event: CycleEvent } {
  if (!s || s.phase === 'DONE') return { state: s, event: 'none' };
  if (!valid || !finite(value as number) || !finite(t)) return { state: reset(s, 'tracking'), event: 'lost' };
  if (s.last !== null && (t <= s.last || t - s.last > LIMITS.maxGapMs)) return { state: { ...reset(s, 'gap'), last: t }, event: 'lost' };
  const p = ((value as number) - s.start) / s.delta;
  const n: Cycle = { ...s, last: t, progress: clamp(p), reason: '' };
  let event: CycleEvent = 'none';
  if (p > 1.28 || p < -0.35) return { state: { ...reset(n, 'range'), last: t }, event: 'reset' };
  const atStart = p >= -0.22 && p <= 0.22;
  const atEnd = p >= 0.84 && p <= 1.18;
  const confirmed = (condition: boolean, duration: number) => {
    if (!condition) { n.since = null; return false; }
    if (n.since === null) n.since = t;
    return t - n.since >= duration;
  };
  if (n.phase === 'START') {
    if (confirmed(atStart, LIMITS.confirmMs)) { n.phase = 'OUT'; n.since = null; event = 'ready'; }
  } else if (n.phase === 'OUT') {
    if (confirmed(atEnd, LIMITS.confirmMs)) { n.phase = n.holdMs > 0 ? 'HOLD' : 'RETURN'; n.since = n.holdMs > 0 ? t : null; event = 'endpoint'; }
  } else if (n.phase === 'HOLD') {
    if (!atEnd) return { state: { ...reset(n, 'hold-interrupted'), last: t }, event: 'hold-interrupted' };
    if (confirmed(true, n.holdMs)) { n.phase = 'RETURN'; n.since = null; event = 'return'; }
  } else if (n.phase === 'RETURN') {
    if (confirmed(atStart, LIMITS.confirmMs)) {
      n.count++;
      n.since = null;
      n.phase = n.count >= n.limit ? 'DONE' : 'OUT';
      event = n.phase === 'DONE' ? 'complete' : 'rep';
    }
  } else return { state: reset(n, 'state'), event: 'reset' };
  return { state: n, event };
}
