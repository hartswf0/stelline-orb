// An animated side-view figure for each therapy exercise: the motion graphic shown on the prescription card,
// in the "How it works" explainer and, live, in the therapy bar during play.
//
// k = 0 is the recorded start position, k = 1 the approved endpoint (the same `progress` theory.ts computes).
// The three tracked joints are drawn green with the angle arc between them; faint ghosts show the start and
// endpoint poses so the direction and size of the movement read at a glance.
import type { ExerciseId } from './therapy/theory';

type P = { x: number; y: number };
type Pose = { pts: Record<string, P>; tracked: [string, string, string]; bed?: boolean };

const rad = (d: number) => (d * Math.PI) / 180;
const at = (p: P, deg: number, len: number): P => ({ x: p.x + Math.cos(rad(deg)) * len, y: p.y + Math.sin(rad(deg)) * len });
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

// Figure in a 100 x 75 box; y grows downward. Angles are screen angles (0 = right, 90 = down).
function pose(ex: ExerciseId, k: number): Pose {
  const T = 26, S = 25, F = 9; // thigh, shin, foot lengths
  if (ex === 'slide') {
    // lying on a bed, heel slides toward the hip: knee angle 175 -> 100
    const hip = { x: 44, y: 56 };
    const knee = lerp(175, 100, k);
    const d = Math.sqrt(T * T + S * S - 2 * T * S * Math.cos(rad(knee)));
    const a = Math.acos(Math.min(1, (T * T + d * d - S * S) / (2 * T * d)));
    const kn = { x: hip.x + Math.cos(-a) * T, y: hip.y + Math.sin(-a) * T };
    const an = { x: hip.x + d, y: hip.y };
    const sh = { x: hip.x - 30, y: hip.y };
    return { pts: { head: { x: sh.x - 9, y: sh.y - 2 }, sh, hip, knee: kn, ankle: an, toe: at(an, -80, F) }, tracked: ['hip', 'knee', 'ankle'], bed: true };
  }
  const hip = { x: 40, y: 44 };
  const sh = at(hip, -95, 27);
  const head = at(sh, -95, 9);
  let thigh = 0, kneeAng = 90, footRel = 0;
  if (ex === 'knee') kneeAng = lerp(90, 165, k);
  if (ex === 'march') thigh = lerp(0, -28, k);
  if (ex === 'ankle') footRel = lerp(0, -28, k);
  const kn = at(hip, thigh, T);
  const shinDir = thigh + 180 - kneeAng;
  const an = at(kn, shinDir, S);
  const toe = at(an, shinDir - 90 + footRel, F);
  const tracked: [string, string, string] = ex === 'march' ? ['sh', 'hip', 'knee'] : ex === 'ankle' ? ['knee', 'ankle', 'toe'] : ['hip', 'knee', 'ankle'];
  return { pts: { head, sh, hip, knee: kn, ankle: an, toe }, tracked };
}

const BONES: [string, string][] = [['sh', 'hip'], ['hip', 'knee'], ['knee', 'ankle'], ['ankle', 'toe']];

export function drawFigure(ctx: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, ex: ExerciseId, k: number, opts: { ghosts?: boolean; color?: string } = {}) {
  const s = Math.min(w / 100, h / 75);
  const ox = x + (w - 100 * s) / 2, oy = y + (h - 75 * s) / 2;
  const X = (p: P) => ox + p.x * s, Y = (p: P) => oy + p.y * s;
  const lw = Math.max(1.5, 2.6 * s);
  ctx.save();
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  const cur = pose(ex, k);
  // furniture
  ctx.strokeStyle = 'rgba(200,235,235,.28)';
  ctx.lineWidth = lw;
  ctx.beginPath();
  if (cur.bed) { ctx.moveTo(ox + 4 * s, oy + 60 * s); ctx.lineTo(ox + 96 * s, oy + 60 * s); }
  else { ctx.moveTo(ox + 22 * s, oy + 49 * s); ctx.lineTo(ox + 52 * s, oy + 49 * s); ctx.moveTo(ox + 24 * s, oy + 49 * s); ctx.lineTo(ox + 24 * s, oy + 18 * s); ctx.moveTo(ox + 26 * s, oy + 49 * s); ctx.lineTo(ox + 26 * s, oy + 72 * s); ctx.moveTo(ox + 50 * s, oy + 49 * s); ctx.lineTo(ox + 50 * s, oy + 72 * s); }
  ctx.stroke();
  const limb = (p: Pose, style: string, width: number, trackedStyle?: string) => {
    for (const [a, b] of BONES) {
      const on = p.tracked.includes(a) && p.tracked.includes(b);
      ctx.strokeStyle = on && trackedStyle ? trackedStyle : style;
      ctx.lineWidth = width;
      ctx.beginPath(); ctx.moveTo(X(p.pts[a]), Y(p.pts[a])); ctx.lineTo(X(p.pts[b]), Y(p.pts[b])); ctx.stroke();
    }
  };
  if (opts.ghosts !== false) {
    ctx.setLineDash([3 * s, 3 * s]);
    limb(pose(ex, 0), 'rgba(234,252,255,.22)', lw * 0.7);
    limb(pose(ex, 1), 'rgba(93,255,140,.35)', lw * 0.7);
    ctx.setLineDash([]);
  }
  // body
  ctx.fillStyle = '#eafcff';
  ctx.beginPath(); ctx.arc(X(cur.pts.head), Y(cur.pts.head), 6 * s, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = '#eafcff';
  ctx.lineWidth = lw * 1.3;
  ctx.beginPath(); ctx.moveTo(X(cur.pts.head), Y(cur.pts.head)); ctx.lineTo(X(cur.pts.sh), Y(cur.pts.sh)); ctx.stroke();
  limb(cur, '#eafcff', lw * 1.3, opts.color || '#5dff8c');
  // angle arc at the middle tracked joint
  const [a, b, c] = cur.tracked.map((n) => cur.pts[n]);
  const a1 = Math.atan2(a.y - b.y, a.x - b.x), a2 = Math.atan2(c.y - b.y, c.x - b.x);
  let d = a2 - a1;
  while (d > Math.PI) d -= 2 * Math.PI;
  while (d < -Math.PI) d += 2 * Math.PI;
  ctx.strokeStyle = 'rgba(93,255,140,.75)';
  ctx.lineWidth = lw * 0.8;
  ctx.beginPath(); ctx.arc(X(b), Y(b), 9 * s, a1, a1 + d, d < 0); ctx.stroke();
  ctx.fillStyle = '#ffffff';
  for (const p of [a, b, c]) { ctx.beginPath(); ctx.arc(X(p), Y(p), 2.6 * s, 0, Math.PI * 2); ctx.fill(); }
  ctx.restore();
}

// One repetition as the theory sees it, on a loop: rest at START, MOVE out, HOLD (if prescribed), RETURN.
export type DemoPhase = 'START' | 'OUT' | 'HOLD' | 'RETURN';
export function repAt(t: number, holdS = 1): { k: number; phase: DemoPhase; cycle: number; len: number } {
  const rest = 1.1, move = 0.9, hold = Math.max(0.5, holdS), back = 0.9;
  const len = rest + move + hold + back;
  const cycle = Math.floor(t / len);
  const u = t - cycle * len;
  const e = (x: number) => x * x * (3 - 2 * x);
  if (u < rest) return { k: 0, phase: 'START', cycle, len };
  if (u < rest + move) return { k: e((u - rest) / move), phase: 'OUT', cycle, len };
  if (u < rest + move + hold) return { k: 1, phase: 'HOLD', cycle, len };
  return { k: 1 - e((u - rest - move - hold) / back), phase: 'RETURN', cycle, len };
}

// Progress ring + label, for overlays that need the "charging" read.
export function drawRing(ctx: CanvasRenderingContext2D, x: number, y: number, r: number, k: number, hot: boolean) {
  ctx.save();
  ctx.strokeStyle = 'rgba(255,255,255,.18)';
  ctx.lineWidth = r * 0.22;
  ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.stroke();
  ctx.strokeStyle = hot ? '#b8ffcf' : '#5dff8c';
  ctx.beginPath(); ctx.arc(x, y, r, -Math.PI / 2, -Math.PI / 2 + Math.max(0.001, k) * Math.PI * 2); ctx.stroke();
  ctx.restore();
}
