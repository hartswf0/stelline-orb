// Parity test: Pen Patrol's therapy/theory.ts must count repetitions exactly like the momsaic suite's
// Creekkeeper theory.js (vendored in test/reference/, from hartswf0/momsaic @ 45fc49a).
// Both are driven with the same randomized movement traces (jitter, holds, overshoot, tracking drops, frame
// gaps) and every step's event and state must match. Run: npm test
import { build } from 'esbuild';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import vm from 'node:vm';

const here = (p) => fileURLToPath(new URL(p, import.meta.url));
const ref = {};
vm.runInNewContext(readFileSync(here('./reference/creekkeeper-theory.js'), 'utf8'), { globalThis: ref, window: undefined });
const R = ref.CKTheory;
const out = await build({ entryPoints: [here('../src/therapy/theory.ts')], bundle: true, format: 'esm', write: false, platform: 'neutral' });
const P = await import('data:text/javascript;base64,' + Buffer.from(out.outputFiles[0].text).toString('base64'));

let seed = 7;
const rnd = () => ((seed = (Math.imul(1664525, seed) + 1013904223) >>> 0) / 4294967296);
const pick = (a) => a[Math.floor(rnd() * a.length)];
let fails = 0, steps = 0, reps = 0;
const same = (a, b, what) => { if (JSON.stringify(a) !== JSON.stringify(b)) { fails++; if (fails < 6) console.error('MISMATCH', what, JSON.stringify(a), JSON.stringify(b)); } };

// static functions
for (const ex of ['knee', 'slide', 'march', 'ankle', 'nope']) for (const side of ['left', 'right', 'x']) same(R.jointIds(ex, side), P.jointIds(ex, side), `jointIds ${ex} ${side}`);
for (const args of [['knee', 'left', 8, 0], ['ankle', 'right', 30, 10000], ['knee', 'left', 31, 0], ['slide', 'left', 3, 500.5], ['x', 'left', 3, 0]]) same(R.prescription(...args), P.prescription(...args), 'prescription ' + args);
for (let i = 0; i < 300; i++) {
  const s = Array.from({ length: 4 + Math.floor(rnd() * 10) }, () => 90 + rnd() * 10 * (rnd() < 0.3 ? 2 : 0.5));
  same(R.capture(s), P.capture(s), 'capture');
  const lm = Array.from({ length: 33 }, () => ({ x: rnd(), y: rnd(), visibility: rnd() < 0.2 ? 0.3 : 0.95 }));
  const ex = pick(['knee', 'slide', 'march', 'ankle']), side = pick(['left', 'right']);
  same(R.measure(lm, ex, side, 640, 480), P.measure(lm, ex, side, 640, 480), 'measure');
}

// full sessions
for (let run = 0; run < 400; run++) {
  const ex = pick(['knee', 'slide', 'march', 'ankle']);
  const cfg = { exercise: ex, side: pick(['left', 'right']), reps: 1 + Math.floor(rnd() * 8), holdMs: pick([0, 0, 1000, 2500]) };
  const start = 80 + rnd() * 40, delta = (rnd() < 0.5 ? -1 : 1) * (10 + rnd() * 60);
  let a = R.create(cfg, { start, delta }), b = P.create(cfg, { start, delta });
  same(a, b, 'create');
  let t = 1000, k = 0, goal = 1, wait = 0;
  for (let i = 0; i < 900 && a && a.phase !== 'DONE'; i++) {
    t += pick([33, 50, 66, 115, 115, 140]) + (rnd() < 0.005 ? 700 : 0); // occasional frame gap
    if (wait > 0) wait -= 1; else { k += (goal - k) * 0.35; if (Math.abs(goal - k) < 0.02) { wait = Math.floor(rnd() * 25); goal = goal > 0.5 ? 0 : pick([1, 1, 1, 0.95, 1.35, 0.7]); } }
    const valid = rnd() > 0.01;
    const v = start + delta * k + (rnd() - 0.5) * 2;
    const ra = R.update(a, v, t, valid), rb = P.update(b, v, t, valid);
    same(ra, rb, `update run ${run} step ${i}`);
    a = ra.state; b = rb.state; steps++;
    if (ra.event === 'rep' || ra.event === 'complete') reps++;
  }
}
console.log(`${steps} steps, ${reps} repetitions counted, ${fails} mismatches`);
process.exit(fails ? 1 : 0);
