// "How it works": a ~40 s motion-graphics explainer played in the live 3D pen.
//
// Each scene moves the camera rig, scripts the hero fish, lice and robot through game.demo, and draws callouts
// (a pulsing anchor dot, a leader line that draws out, a label that types on) over the scene. Captions build
// word by word. Next moves on a scene; Skip leaves at once. It plays once on the first visit
// (unless the page was opened straight into therapy mode) and from the start screen's "How it works" button.
import * as THREE from 'three';
import { game } from './game';
import { drawFigure, drawRing, repAt } from './figure';

const $ = (id: string) => document.getElementById(id)!;
const setText = (id: string, t: string) => { const e = $(id); if (e.textContent !== t) e.textContent = t; };
const root = $('story');
const cv = $('storyCv') as HTMLCanvasElement;
const ctx = cv.getContext('2d')!;
const D = game.demo;
const V = (x: number, y: number, z: number) => new THREE.Vector3(x, y, z);

type Callout = { at: () => THREE.Vector3 | { x: number; y: number }; text: string; dx: number; dy: number; delay: number };
type Scene = {
  dur: number;
  kicker: string;
  title: string;
  body: string;
  enter?: () => void;
  tick?: (t: number, dt: number) => void;
  callouts?: Callout[];
  draw?: (t: number, W: number, H: number) => void;
};

const hero = () => D.demo.hero!.root.position;
const robotPos = () => D.robot.position;
let shotLice: ReturnType<typeof D.liceOn> = [];

const landscape = () => innerWidth > innerHeight;
// Frame a shot: put `center` at screen fraction (fx, fy) with `half` world units of width either side visible.
// In landscape the caption takes the right half of the screen, so shots are framed into the left half.
function shot(center: THREE.Vector3, half: number, fx: number, fy: number, ease = 1.3) {
  const fov = landscape() ? 50 : 62, aspect = innerWidth / innerHeight, tan = Math.tan((fov / 2) * Math.PI / 180);
  const usable = landscape() ? 0.48 : 1;
  const dist = Math.max(2.4, half / (tan * aspect * usable));
  const hw = tan * dist * aspect, hh = tan * dist;
  const look = V(center.x + (0.5 - fx) * 2 * hw, center.y + (fy - 0.5) * 2 * hh, center.z);
  D.cam(look.clone().add(V(0, 0, dist)), look, ease);
}
// a two-shot of the hero fish and the robot
function wide(fyPortrait = 0.45, fyLand = 0.55) {
  const h = hero(), rx = D.robotX();
  const c = V((h.x - 0.35 + rx) / 2, 0.35, (h.z + D.ROBOT_Z) / 2);
  shot(c, (rx - h.x) / 2 + 1.0, landscape() ? 0.25 : 0.5, landscape() ? fyLand : fyPortrait);
}

const SCENES: Scene[] = [
  {
    dur: 4.6, kicker: 'How it works', title: 'A salmon pen in the fjord',
    body: 'Farmed salmon circle inside a floating net pen, up to 200,000 fish in one.',
    enter() { D.cam(V(0, 2.4, 10), V(0, 0, -2), 9); setTimeout(() => D.cam(V(0, 0.3, 6.6), V(0, 0, 0), 0.7), 60); D.robotY(1.2); },
  },
  {
    dur: 5.4, kicker: 'The problem', title: 'Sea lice',
    body: 'Parasites about the size of a grain of rice. They graze on the salmon’s skin, and they breed fast.',
    enter() { shot(hero().clone(), 1.05, landscape() ? 0.25 : 0.5, 0.42, 1.6); },
    tick(t) { const n = D.liceOn().length; if (n < 3 && t > 0.9 + n * 0.55) D.infest(1); },
    callouts: [{ at: () => { const l = D.liceOn()[0]; return l ? D.world(l.mesh) : hero(); }, text: 'Sea louse · ~1 cm', dx: 0.18, dy: -0.2, delay: 1.4 }],
  },
  {
    dur: 6.2, kicker: 'The machine', title: 'An underwater laser robot',
    body: 'It hangs in the pen on a cable and rides up and down. Thousands of them now patrol Norway’s pens.',
    enter() { D.robotY(0.4); shot(V(D.robotX(), 0.6, D.ROBOT_Z), 0.95, landscape() ? 0.34 : 0.62, 0.45, 1.4); },
    callouts: [
      { at: () => D.world(D.leds), text: 'LEDs light the fish', dx: -0.42, dy: -0.12, delay: 0.9 },
      { at: () => D.world(D.lens), text: 'Camera + laser lens', dx: -0.42, dy: 0.05, delay: 1.8 },
      { at: () => D.world(D.robot).add(V(0, 1.3, 0)), text: 'Cable: moves it up and down', dx: -0.36, dy: -0.02, delay: 2.7 },
    ],
  },
  {
    dur: 5, kicker: 'It looks', title: 'It finds every louse',
    body: 'Recognition software scans each passing fish and boxes the lice it can see.',
    enter() { wide(); D.infest(1); },
    tick(t) { D.demo.boxes = Math.min(1, Math.max(0, (t - 0.8) / 2.2)); },
  },
  {
    dur: 4.6, kicker: 'It aims', title: 'It locks on',
    body: 'The robot rides to the louse’s depth and aims from about two metres away.',
    enter() { shotLice = D.liceOn(); const l = shotLice[0]; if (l) { D.robotY(D.world(l.mesh).y); D.demo.aim = { fish: D.demo.hero!, louse: l } as any; } },
  },
  {
    dur: 5, kicker: 'It fires', title: 'A green pulse',
    body: 'A short laser pulse knocks the louse off. The salmon swims on.',
    enter() { fired = 0; },
    tick(t) {
      // two shots: the louse it locked on, then the next one
      const live = D.liceOn();
      if (fired < 2 && t > 0.6 + fired * 1.9 && live[0]) {
        D.robotY(D.world(live[0].mesh).y);
        D.zap(live[0]);
        fired++;
        D.demo.aim = live[1] ? { fish: D.demo.hero!, louse: live[1] } as any : null;
      }
    },
  },
  {
    dur: 6, kicker: 'Arcade', title: 'You run the robot: tap',
    body: 'Tap a louse and the robot fires. Miss and hit the fish, and its welfare drops.',
    enter() { wide(); D.demo.aim = null; if (D.liceOn().length < 2) D.infest(2 - D.liceOn().length); },
    draw(t, W, H) {
      // a finger taps each louse; the robot fires
      const live = D.liceOn();
      const target = live[0] ? D.screen(D.world(live[0].mesh)) : { x: W / 2, y: H / 2 };
      const cyc = t % 2.2;
      const fx = target.x + 40 * Math.max(0, 1 - cyc / 0.6), fy = target.y + 55 * Math.max(0, 1 - cyc / 0.6) + 12;
      if (cyc > 0.6 && cyc < 1.2) { ctx.strokeStyle = `rgba(255,255,255,${1.2 - cyc})`; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(target.x, target.y, 8 + (cyc - 0.6) * 60, 0, Math.PI * 2); ctx.stroke(); }
      hand(fx, fy, cyc > 0.6 && cyc < 0.8);
    },
    tick(t) {
      const cyc = t % 2.2, live = D.liceOn();
      if (cyc > 0.65 && !tapped && live[0]) { tapped = true; D.robotY(D.world(live[0].mesh).y); setTimeout(() => { const l = D.liceOn()[0]; if (l) D.zap(l); }, 350); }
      if (cyc < 0.3) { tapped = false; if (!live.length) D.infest(1); }
    },
  },
  {
    dur: 9.5, kicker: 'Therapy', title: 'Or your movement is the trigger',
    body: 'In Therapy mode the camera counts each prescribed repetition. Start, move, hold, return: then it fires.',
    enter() { wide(0.57, 0.74); lastCycle = -1; if (D.liceOn().length < 2) D.infest(2); },
    draw(t, W, H) {
      const r = repAt(t, 0.8);
      const pw = landscape() ? Math.min(W * 0.3, 220) : Math.min(W * 0.62, 260), ph = pw * 0.78, px = 14, py = landscape() ? 10 : Math.max(56, H * 0.08);
      ctx.fillStyle = 'rgba(3,22,28,.78)';
      round(px, py, pw, ph, 14); ctx.fill();
      ctx.strokeStyle = 'rgba(93,255,140,.5)'; ctx.lineWidth = 1.5; round(px, py, pw, ph, 14); ctx.stroke();
      drawFigure(ctx, px + 8, py + 8, pw - 16, ph * 0.62, 'knee', r.k);
      // phase chips
      const names = ['START', 'OUT', 'HOLD', 'RETURN'], labels = ['Start', 'Move', 'Hold', 'Return'];
      const cw = (pw - 24) / 4;
      for (let i = 0; i < 4; i++) {
        const on = names[i] === r.phase, x = px + 12 + i * cw, y = py + ph * 0.7;
        ctx.fillStyle = on ? '#5dff8c' : 'rgba(255,255,255,.08)'; round(x + 2, y, cw - 4, 22, 7); ctx.fill();
        ctx.fillStyle = on ? '#062a12' : 'rgba(234,252,255,.8)'; ctx.font = `${on ? 800 : 600} 11px system-ui`; ctx.textAlign = 'center';
        ctx.fillText(labels[i], x + cw / 2, y + 15);
      }
      ctx.fillStyle = '#5dff8c'; ctx.font = '900 20px system-ui'; ctx.textAlign = 'left';
      ctx.fillText(`${Math.min(3, r.cycle)} / 3`, px + 14, py + ph - 12);
      ctx.fillStyle = 'rgba(234,252,255,.7)'; ctx.font = '600 11px system-ui';
      ctx.fillText('repetitions', px + 62, py + ph - 14);
      // the ring on the target louse charges with the movement
      const live = D.liceOn();
      if (live[0]) { const s = D.screen(D.world(live[0].mesh)); drawRing(ctx, s.x, s.y, 17, r.k, r.phase === 'HOLD'); }
    },
    tick(t) {
      const r = repAt(t, 0.8);
      const live = D.liceOn();
      if (live[0]) { D.robotY(D.world(live[0].mesh).y); D.demo.aim = { fish: D.demo.hero!, louse: live[0] } as any; }
      if (r.cycle > lastCycle) { // a repetition just finished (back at start): fire
        if (lastCycle >= 0 && live[0]) D.zap(live[0]);
        lastCycle = r.cycle;
        if (D.liceOn().length < 2) D.infest(1);
      }
    },
  },
];
let tapped = false, lastCycle = -1, fired = 0;

// ---------- drawing helpers -----------------------------------------------------------------------
function round(x: number, y: number, w: number, h: number, r: number) {
  ctx.beginPath(); ctx.moveTo(x + r, y); ctx.arcTo(x + w, y, x + w, y + h, r); ctx.arcTo(x + w, y + h, x, y + h, r); ctx.arcTo(x, y + h, x, y, r); ctx.arcTo(x, y, x + w, y, r); ctx.closePath();
}
function hand(x: number, y: number, down: boolean) {
  ctx.save(); ctx.translate(x, y); ctx.scale(down ? 0.9 : 1, down ? 0.9 : 1);
  ctx.fillStyle = '#ffffff'; ctx.strokeStyle = 'rgba(0,30,30,.6)'; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.roundRect(-5, -14, 10, 26, 5); ctx.fill(); ctx.stroke();
  ctx.beginPath(); ctx.roundRect(-9, 4, 22, 22, 8); ctx.fill(); ctx.stroke();
  ctx.restore();
}
function callout(c: Callout, t: number, W: number, H: number, idx: number) {
  const u = t - c.delay;
  if (u <= 0) return;
  const a0 = c.at();
  const a = 'isVector3' in a0 ? D.screen(a0 as THREE.Vector3) : a0;
  const lx = Math.min(landscape() ? W * 0.47 : W - 16, Math.max(16, a.x + c.dx * Math.min(W, H))), ly = Math.min(H * (landscape() ? 0.85 : 0.62), Math.max(landscape() ? 24 : 70, a.y + c.dy * H));
  const draw = Math.min(1, u / 0.45);
  // pulsing anchor
  ctx.fillStyle = '#ffffff';
  ctx.beginPath(); ctx.arc(a.x, a.y, 3.5, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = `rgba(255,255,255,${0.7 - ((u * 1.4) % 1) * 0.7})`; ctx.lineWidth = 1.5;
  ctx.beginPath(); ctx.arc(a.x, a.y, 4 + ((u * 1.4) % 1) * 14, 0, Math.PI * 2); ctx.stroke();
  // leader: anchor -> elbow -> under the label
  const ex = lx, ey = ly + 6;
  ctx.strokeStyle = 'rgba(255,255,255,.85)'; ctx.lineWidth = 1.4;
  ctx.beginPath(); ctx.moveTo(a.x, a.y);
  const seg1 = Math.min(1, draw * 2);
  ctx.lineTo(a.x + (ex - a.x) * seg1, a.y + (ey - a.y) * seg1);
  ctx.stroke();
  if (draw < 0.5) return;
  const left = lx < a.x;
  ctx.font = '700 14px system-ui, sans-serif';
  const full = c.text, shown = full.slice(0, Math.ceil(full.length * Math.min(1, (u - 0.25) / 0.6)));
  const tw = ctx.measureText(full).width;
  const ux = left ? Math.max(8, ex - tw - 6) : Math.min((landscape() ? W * 0.48 : W) - tw - 8, ex);
  ctx.beginPath(); ctx.moveTo(ex, ey); ctx.lineTo(left ? ux : ux + tw, ey); ctx.globalAlpha = (draw - 0.5) * 2; ctx.stroke();
  ctx.globalAlpha = 1;
  ctx.textAlign = 'left';
  ctx.lineWidth = 4; ctx.strokeStyle = 'rgba(0,30,30,.75)'; ctx.strokeText(shown, ux, ey - 6);
  ctx.fillStyle = idx === 0 ? '#ffffff' : '#dff8ff'; ctx.fillText(shown, ux, ey - 6);
}

// ---------- runner ----------------------------------------------------------------------------------
let i = -1, t0 = 0, last = 0, raf = 0, playing = false;
const kick = $('sKick'), title = $('sTitle'), body = $('sBody'), dots = $('sDots');

function setCaption(s: Scene) {
  kick.textContent = s.kicker;
  title.replaceChildren(...s.title.split(' ').flatMap((w, k) => {
    const e = document.createElement('span');
    e.textContent = w;
    e.style.animationDelay = `${0.12 + k * 0.07}s`;
    return k ? [document.createTextNode(' '), e] : [e];
  }));
  body.textContent = s.body;
  for (const el of [kick, title, body]) { el.classList.remove('in'); void (el as HTMLElement).offsetWidth; el.classList.add('in'); }
  [...dots.children].forEach((d, k) => { d.classList.toggle('on', k < i); (d as HTMLElement).style.setProperty('--p', k < i ? '1' : '0'); });
  setText('sNext', i === SCENES.length - 1 ? 'Done' : 'Next');
}

function go(n: number) {
  if (n >= SCENES.length) { stop(); return; }
  i = n; t0 = performance.now() / 1000;
  setCaption(SCENES[i]);
  SCENES[i].enter?.();
}

function step(ms: number) {
  if (!playing) return;
  raf = requestAnimationFrame(step);
  const now = ms / 1000, dt = last ? Math.min(0.05, now - last) : 0;
  last = now;
  const s = SCENES[i], t = now - t0;
  s.tick?.(t, dt);
  const dpr = Math.min(window.devicePixelRatio || 1, 2), W = innerWidth, H = innerHeight;
  if (cv.width !== Math.round(W * dpr) || cv.height !== Math.round(H * dpr)) { cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr); }
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  ctx.clearRect(0, 0, W, H);
  s.callouts?.forEach((c, k) => callout(c, t, W, H, k));
  s.draw?.(t, W, H);
  (dots.children[i] as HTMLElement)?.style.setProperty('--p', String(Math.min(1, t / s.dur))); // the current dot fills: one progress mark, not two
  if (t >= s.dur) go(i + 1);
}

export function play() {
  if (playing) return;
  playing = true;
  try { localStorage.setItem('penPatrolIntroSeen', '1'); } catch { /* ignore */ }
  for (const id of ['start', 'over']) $(id).classList.add('hidden');
  root.classList.remove('hidden');
  dots.replaceChildren(...SCENES.map(() => document.createElement('i')));
  D.begin();
  last = 0;
  go(0);
  raf = requestAnimationFrame(step);
}

export function stop() {
  if (!playing) return;
  playing = false;
  cancelAnimationFrame(raf);
  root.classList.add('hidden');
  ctx.clearRect(0, 0, cv.width, cv.height);
  D.end();
  $('start').classList.remove('hidden');
}

$('howBtn').addEventListener('click', play);
$('sSkip').addEventListener('click', (e) => { e.stopPropagation(); stop(); });
$('sNext').addEventListener('click', () => go(i + 1));

const Q = new URLSearchParams(location.search);
let seen = false;
try { seen = !!localStorage.getItem('penPatrolIntroSeen'); } catch { /* ignore */ }
if (Q.get('intro') === '1' || (!seen && Q.get('intro') !== '0' && !Q.get('mode') && Q.get('sim') !== '1')) setTimeout(play, 400);

(window as any).__explainer = { play, stop, go: (n: number) => go(n), get scene() { return i; }, get playing() { return playing; } };
