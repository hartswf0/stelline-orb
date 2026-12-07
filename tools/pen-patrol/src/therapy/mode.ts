// Therapy mode: Pen Patrol played with a prescribed movement instead of a finger.
//
// The flow and its safeguards follow the momsaic suite's Creekkeeper (creekkeeper/final/app.js):
//   prescription  - a helper enters the clinician's exercise, side, repetitions and hold, and confirms approval;
//   calibration   - the helper frames the joints, then records the player's start and approved endpoint;
//   play          - each repetition (START -> MOVE -> HOLD -> RETURN, theory.ts) fires the laser at a louse;
//   done          - "n / N game-detected repetitions. This is not a medical assessment."
// Lost tracking, a moved camera or an interrupted app pause counting and never cost anything. The camera turns
// off after 5 idle minutes or 30 minutes in all. Nothing is uploaded; a short session record stays on the phone.
import { game } from '../game';
import * as T from './theory';
import { SIM, sim, createSensor, startCamera, stopCamera, detect, drawPose } from './sensor';
import { drawFigure, repAt } from '../figure';

const INFER_MS = 115, MAX_SESSION_MS = 30 * 60 * 1000, MAX_IDLE_MS = 5 * 60 * 1000;
const $ = <E extends HTMLElement = HTMLElement>(id: string) => document.getElementById(id) as E;
const Q = new URLSearchParams(location.search);

const video = $<HTMLVideoElement>('video');
const poseCv = $<HTMLCanvasElement>('poseCv');
const pc = poseCv.getContext('2d')!;
const sensor = createSensor(video);

type Screen = 'none' | 'rx' | 'cal' | 'play' | 'done';
const ui = { screen: 'none' as Screen, calStage: 'start' as 'start' | 'end', voice: false, preserve: 0, notice: '' };
const session = {
  config: null as T.Prescription | null,
  start: null as T.Reading | null,
  cycle: null as T.Cycle | null,
  samples: [] as number[],
  measure: null as T.Measure | null,
  manualRest: false,
  needsReframe: false,
  lastInfer: -1,
  started: 0,
  lastActivity: 0,
  lastSpeech: -1e9,
  background: null as number[] | null,
  bgCheckAt: 0,
  anchor: null as { x: number; y: number } | null,
  modelReady: false,
};
let raf = 0;

// ---------- small helpers ------------------------------------------------------------------------
function setText(id: string, text: string) { const e = $(id); if (e.textContent !== text) e.textContent = text; }
function say(text: string, force = false) {
  if (!force && !ui.voice) return;
  if (!force && performance.now() - session.lastSpeech < 2500) return;
  try {
    const api = window.speechSynthesis;
    if (!api || !window.SpeechSynthesisUtterance) return;
    if (force) api.cancel(); else if (api.speaking) return;
    const u = new SpeechSynthesisUtterance(text);
    u.lang = 'en-US'; u.rate = 0.86; u.volume = 0.8;
    api.speak(u);
    session.lastSpeech = performance.now();
  } catch { /* speech unavailable: the screen still says it */ }
}
function stopSpeech() { try { window.speechSynthesis?.cancel(); } catch { /* ignore */ } }

const PANELS = ['start', 'rx', 'cal', 'over'];
function show(screen: Screen) {
  ui.screen = screen;
  const panel = screen === 'rx' ? 'rx' : screen === 'cal' ? 'cal' : screen === 'done' ? 'over' : '';
  for (const id of PANELS) $(id).classList.toggle('hidden', id !== panel);
  $('tbar').classList.toggle('hidden', screen !== 'play');
  $('dock').classList.toggle('hidden', screen !== 'play' || SIM);
  // the camera preview lives in the calibration card, then in the corner dock during play
  const stage = $('camStage');
  const home = screen === 'play' ? $('dock') : $('calStageHome');
  if (stage.parentElement !== home) home.appendChild(stage);
}

let wakeLock: { release(): Promise<void> } | null = null;
async function wake() {
  try { if (!wakeLock && (navigator as any).wakeLock?.request && !document.hidden) wakeLock = await (navigator as any).wakeLock.request('screen'); } catch { /* not supported */ }
}
function cameraOff() {
  stopCamera(sensor);
  cancelAnimationFrame(raf);
  raf = 0;
  session.modelReady = false;
  session.lastInfer = -1;
  pc.clearRect(0, 0, poseCv.width, poseCv.height);
  wakeLock?.release().catch(() => {});
  wakeLock = null;
}

// ---------- prescription -------------------------------------------------------------------------
// The prescription card shows the chosen exercise as a looping motion graphic: start ghost, endpoint ghost,
// the tracked joints in green and the phase chip that is active.
const rxFig = $<HTMLCanvasElement>('rxFig');
let rxRaf = 0;
function animateRx() {
  cancelAnimationFrame(rxRaf);
  const t0 = performance.now();
  const step = (ms: number) => {
    if (ui.screen !== 'rx') return;
    rxRaf = requestAnimationFrame(step);
    const ex = (($('rxEx') as HTMLSelectElement).value || 'knee') as T.ExerciseId;
    const hold = Math.min(3, Number(($('rxHold') as HTMLInputElement).value) || 0);
    const r = repAt((ms - t0) / 1000, hold);
    const dpr = Math.min(devicePixelRatio || 1, 2), w = rxFig.clientWidth, h = rxFig.clientHeight;
    if (rxFig.width !== Math.round(w * dpr)) { rxFig.width = Math.round(w * dpr); rxFig.height = Math.round(h * dpr); }
    const c = rxFig.getContext('2d')!;
    c.setTransform(dpr, 0, 0, dpr, 0, 0);
    c.clearRect(0, 0, w, h);
    drawFigure(c, 0, 0, w * 0.62, h, ex, r.k);
    const labels: [string, string][] = [['START', 'Start'], ['OUT', 'Move'], ['HOLD', 'Hold'], ['RETURN', 'Return']];
    c.textAlign = 'left';
    labels.forEach(([id, label], i) => {
      const on = id === r.phase, y = 10 + i * (h - 14) / 4;
      c.fillStyle = on ? '#5dff8c' : 'rgba(255,255,255,.08)';
      c.beginPath(); c.roundRect(w * 0.66, y, w * 0.32, (h - 14) / 4 - 5, 7); c.fill();
      c.fillStyle = on ? '#062a12' : 'rgba(234,252,255,.75)';
      c.font = `${on ? 800 : 600} 12px system-ui`;
      c.fillText(label, w * 0.66 + 10, y + (h - 14) / 8 + 1);
    });
  };
  rxRaf = requestAnimationFrame(step);
}

function openPrescription() {
  game.stopRound();
  cameraOff();
  show('rx');
  checkRx();
  animateRx();
  say('Helper: choose the exercise and repetitions already prescribed.');
}

// "Open camera" exists as an action only once the sheet is complete; until then the line beside it says
// exactly what is still missing.
function missingRx(): string[] {
  const v = (id: string) => ($(id) as HTMLInputElement).value;
  const reps = Number(v('rxReps')), hold = Number(v('rxHold'));
  const miss: string[] = [];
  if (!v('rxEx')) miss.push('exercise');
  if (!v('rxSide')) miss.push('side');
  if (!v('rxReps') || !Number.isInteger(reps) || reps < 1 || reps > T.LIMITS.maxReps) miss.push('repetitions (1–30)');
  if (v('rxHold') === '' || !Number.isInteger(hold) || hold < 0 || hold > 10) miss.push('hold (0–10 s)');
  if (!($('rxOk') as HTMLInputElement).checked) miss.push('clinician approval');
  return miss;
}
function checkRx() {
  const miss = missingRx();
  ($('rxGo') as HTMLButtonElement).disabled = miss.length > 0;
  setText('rxErr', miss.length ? 'Still needed: ' + miss.join(', ') + '.' : '');
}
for (const id of ['rxEx', 'rxSide', 'rxReps', 'rxHold', 'rxOk']) { $(id).addEventListener('input', checkRx); $(id).addEventListener('change', checkRx); }

function readPrescription() {
  if (missingRx().length) { checkRx(); return; }
  const ex = ($('rxEx') as HTMLSelectElement).value, side = ($('rxSide') as HTMLSelectElement).value;
  const config = T.prescription(ex, side, Number(($('rxReps') as HTMLInputElement).value), Number(($('rxHold') as HTMLInputElement).value) * 1000);
  if (!config) { checkRx(); return; }
  ui.voice = ($('rxVoice') as HTMLInputElement).checked;
  session.config = config;
  sim.exercise = config.exercise;
  sim.side = config.side;
  ui.preserve = 0;
  openCalibration(0);
}

// ---------- calibration --------------------------------------------------------------------------
function openCalibration(preserve: number) {
  const c = session.config!;
  ui.preserve = preserve;
  ui.calStage = 'start';
  sim.pose = 'start';
  Object.assign(session, { start: null, cycle: null, samples: [], measure: null, manualRest: false, needsReframe: false, background: null, anchor: null });
  ($('calRec') as HTMLButtonElement).disabled = true;
  $('calRetry').hidden = true;
  setText('calTitle', 'Frame the movement.');
  setText('calText', `Helper: aim at the ${T.EXERCISES[c.exercise].jointNames.join(', ').toLowerCase()}. ${T.EXERCISES[c.exercise].view}. Then record the start position.`);
  setText('calRec', 'Record start');
  setText('calErr', '');
  renderJoints(null);
  show('cal');
  if (!session.modelReady) openCamera(); else loop();
}

async function openCamera() {
  const g = sensor.generation + 1;
  setText('camLabel', SIM ? 'Simulated body' : 'Allow camera');
  setText('calErr', '');
  $('calRetry').hidden = true;
  session.started = performance.now();
  session.lastActivity = session.started;
  try {
    const facing = ($('rxCam') as HTMLSelectElement).value === 'environment' ? 'environment' : 'user';
    setText('camLabel', SIM ? 'Simulated body' : 'Live camera · loading tracking');
    await startCamera(sensor, facing, () => {
      if (ui.screen === 'play') { requireReframe('Camera disconnected.'); cameraOff(); } else cameraError('Camera disconnected. Retry with your helper.');
    });
    if (g !== sensor.generation) return;
    session.modelReady = true;
    setText('camLabel', 'Find the required joints');
    say('Camera on. Ask your helper to aim the phone at the required joints.');
    wake();
    loop();
  } catch (e: any) {
    cameraError(String(e?.message || 'The camera could not start.'));
  }
}

function cameraError(msg: string) {
  cameraOff();
  setText('camLabel', 'Camera off');
  setText('calErr', msg);
  $('calRetry').hidden = false;
  ($('calRec') as HTMLButtonElement).disabled = true;
  if (ui.screen !== 'cal') show('cal');
  say('The camera is unavailable. Ask your helper to check the setup.');
}

function renderJoints(m: T.Measure | null) {
  const names = session.config ? T.EXERCISES[session.config.exercise].jointNames : [];
  const row = $('joints');
  const key = names.map((n, i) => n + String(!!m?.visible?.[i])).join('|');
  if (row.dataset.key === key) return;
  row.dataset.key = key;
  row.replaceChildren(...names.map((n, i) => {
    const s = document.createElement('span');
    s.className = 'joint' + (m?.visible?.[i] ? ' ok' : '');
    s.textContent = (m?.visible?.[i] ? '✓ ' : '') + n;
    return s;
  }));
}

function recordPosition() {
  if (ui.screen !== 'cal' || !session.measure?.valid || performance.now() - session.lastInfer > 350) return;
  const reading = T.capture(session.samples);
  if (!reading) { setText('calErr', 'Wait for a stable view.'); return; }
  if (ui.calStage === 'start') {
    session.start = reading;
    ui.calStage = 'end';
    sim.pose = 'end';
    session.samples = [];
    ($('calRec') as HTMLButtonElement).disabled = true;
    setText('calTitle', 'Record the approved endpoint.');
    setText('calText', 'Helper: record only the endpoint prescribed for this player. Never extend farther to satisfy the game.');
    setText('calRec', 'Record endpoint');
    say('Record the approved endpoint. Do not move farther for the camera.');
    return;
  }
  const cal = T.calibration(session.start, reading);
  if (!cal) { setText('calErr', 'The two positions look the same to the camera. Reposition the camera or play by touch; do not increase the range.'); return; }
  const cycle = T.create(session.config, cal);
  if (!cycle) { setText('calErr', 'The prescription or calibration is invalid.'); return; }
  cycle.count = ui.preserve;
  session.cycle = cycle;
  session.samples = [];
  session.lastActivity = performance.now();
  sim.pose = 'cycle';
  sim.t0 = performance.now();
  if (ui.preserve === 0) game.startRound('therapy');
  game.therapy.resting = false;
  show('play');
  renderPlay();
  say('Return to your recorded starting position. The robot fires each time you finish a repetition.');
}

// ---------- play -----------------------------------------------------------------------------------
function requireReframe(reason: string) {
  if (!session.cycle) return;
  session.cycle = T.reset(session.cycle, 'camera');
  session.needsReframe = true;
  session.manualRest = true;
  ui.notice = reason + ' Ask your helper to reframe and record the positions again.';
  renderPlay();
}

function renderPlay() {
  if (ui.screen !== 'play' || !session.cycle || !session.config) return;
  const s = session.cycle, ex = T.EXERCISES[session.config.exercise];
  const title = session.needsReframe ? 'Camera needs adjustment' : session.manualRest ? 'Resting'
    : s.phase === 'START' ? 'Return to start' : s.phase === 'OUT' ? ex.out : s.phase === 'HOLD' ? 'Hold as prescribed' : s.phase === 'RETURN' ? ex.back : 'Session complete';
  setText('tTitle', title);
  setText('tCount', `${s.count} / ${s.limit}`);
  setText('tText', ui.notice || (session.manualRest ? 'Completed repetitions are saved.' : 'Move only within your approved range. Rest whenever you need.'));
  const stages = ['START', 'OUT', 'HOLD', 'RETURN'];
  const chips = $('phases').children;
  for (let i = 0; i < 4; i++) {
    chips[i].classList.toggle('active', !session.manualRest && stages[i] === s.phase);
    chips[i].classList.toggle('past', stages.indexOf(s.phase) > i);
    if (i === 2) (chips[i] as HTMLElement).hidden = s.holdMs === 0;
  }
  setText('tRest', session.needsReframe ? 'Reframe camera' : session.manualRest ? 'Resume' : 'Rest');
  // the player's own movement, live, as the figure
  const tf = $<HTMLCanvasElement>('tFig');
  const dpr = Math.min(devicePixelRatio || 1, 2);
  if (tf.width !== tf.clientWidth * dpr) { tf.width = tf.clientWidth * dpr; tf.height = tf.clientHeight * dpr; }
  const c = tf.getContext('2d')!;
  c.setTransform(dpr, 0, 0, dpr, 0, 0);
  c.clearRect(0, 0, tf.clientWidth, tf.clientHeight);
  drawFigure(c, 0, 0, tf.clientWidth, tf.clientHeight, session.config.exercise, session.manualRest ? 0 : s.progress, { color: s.phase === 'HOLD' ? '#b8ffcf' : '#5dff8c' });
  game.therapy.resting = session.manualRest || session.needsReframe || !session.measure?.valid;
  game.therapy.progress = game.therapy.resting ? 0 : s.progress;
}

function processCycle(m: T.Measure, t: number, changed: boolean) {
  if (!session.cycle || session.needsReframe || session.manualRest) { renderPlay(); return; }
  if (changed) { requireReframe('The camera view or lighting changed.'); return; }
  const r = T.update(session.cycle, m.value, t, m.valid);
  session.cycle = r.state;
  if (r.event === 'lost') ui.notice = 'Tracking paused. Start again from the recorded position.';
  else if (r.event === 'reset') ui.notice = 'Return to your recorded start. Do not increase the movement.';
  else if (r.event === 'hold-interrupted') ui.notice = 'Hold interrupted. Rest, or return to your starting position.';
  else if (r.event !== 'none' || m.valid) ui.notice = '';
  const ex = T.EXERCISES[session.config!.exercise];
  if (r.event === 'ready') say(ex.out);
  if (r.event === 'endpoint') { session.lastActivity = t; game.tone(700, 900, 0.12, 'sine', 0.05); say(session.cycle!.phase === 'HOLD' ? 'Hold only as prescribed.' : 'Return to your starting position.'); }
  if (r.event === 'return') say('Return to your starting position.');
  if (r.event === 'rep' || r.event === 'complete') {
    session.lastActivity = t;
    game.therapyFire();
    say(r.event === 'complete' ? 'Session complete. Rest comfortably.' : `${session.cycle!.count}.`);
  }
  renderPlay();
  if (r.event === 'complete') finish(true);
}

// A conservative "did the camera move?" check on the frame border (Creekkeeper's heuristic). Not a measurement.
const border = document.createElement('canvas');
border.width = 32; border.height = 24;
const bctx = border.getContext('2d', { willReadFrequently: true })!;
function backgroundShift(now: number): boolean {
  if (SIM || now - session.bgCheckAt < 300) return false;
  session.bgCheckAt = now;
  try {
    bctx.drawImage(video, 0, 0, 32, 24);
    const raw = bctx.getImageData(0, 0, 32, 24).data, edge: number[] = [];
    for (let y = 0; y < 24; y++) for (let x = 0; x < 32; x++) {
      if (x > 3 && x < 28 && y > 3 && y < 20) continue;
      const k = (y * 32 + x) * 4;
      edge.push((raw[k] * 0.299 + raw[k + 1] * 0.587 + raw[k + 2] * 0.114) | 0);
    }
    const prev = session.background;
    session.background = edge;
    if (!prev || prev.length !== edge.length) return false;
    let n = 0;
    for (let i = 0; i < edge.length; i++) if (Math.abs(edge[i] - prev[i]) > 32) n++;
    return n / edge.length > 0.48;
  } catch { return false; }
}

function calibrateFrame(m: T.Measure, changed: boolean) {
  renderJoints(m);
  const ok = m.valid && !changed;
  $('camStage').classList.toggle('ready', ok);
  if (!ok) {
    session.samples = [];
    ($('calRec') as HTMLButtonElement).disabled = true;
    setText('camLabel', changed ? 'Camera view changed' : m.reason === 'small' ? 'Move phone closer' : 'Show required joints');
    setText('calErr', changed ? 'Keep the phone stationary.' : m.reason === 'small' ? 'Ask the helper to bring the phone closer.' : 'Adjust the phone, not your body.');
    if (changed && ui.calStage === 'end') { session.start = null; ui.calStage = 'start'; sim.pose = 'start'; setText('calRec', 'Record start'); setText('calTitle', 'Record the starting position.'); }
    return;
  }
  session.samples.push(m.value!);
  if (session.samples.length > T.LIMITS.maxSamples) session.samples.shift();
  const reading = T.capture(session.samples);
  ($('calRec') as HTMLButtonElement).disabled = !reading;
  setText('camLabel', reading ? 'Steady · ready to record' : 'Hold the position comfortably');
  setText('calErr', '');
}

function infer(t: number) {
  if (!session.modelReady || !session.config || t - session.lastInfer < INFER_MS) return;
  let r;
  try { r = detect(sensor, t); } catch (e) {
    if (ui.screen === 'play') { requireReframe('Body tracking failed.'); cameraOff(); } else cameraError('Body tracking failed. Retry the camera.');
    return;
  }
  if (!r) return;
  session.lastInfer = t;
  const m = T.measure(r.landmarks, session.config.exercise, session.config.side, r.w, r.h);
  const changed = backgroundShift(t);
  session.measure = m;
  if (poseCv.width !== r.w || poseCv.height !== r.h) { poseCv.width = r.w; poseCv.height = r.h; }
  drawPose(pc, r.w, r.h, r.landmarks, m.ids, sensor.mirror, T.good);
  if (m.valid && m.anchor && session.anchor && Math.hypot(m.anchor.x - session.anchor.x, m.anchor.y - session.anchor.y) > 0.006) session.lastActivity = t;
  session.anchor = m.valid ? m.anchor! : null;
  if (ui.screen === 'cal') calibrateFrame(m, changed);
  else if (ui.screen === 'play') {
    setText('camLabel', m.valid && !changed ? 'Joints tracked' : changed ? 'View changed' : 'Tracking lost');
    $('camStage').classList.toggle('ready', m.valid && !changed);
    processCycle(m, t, changed);
  }
}

function loop() {
  cancelAnimationFrame(raf);
  const g = sensor.generation;
  const step = (t: number) => {
    if (g !== sensor.generation || (ui.screen !== 'cal' && ui.screen !== 'play')) return;
    if (!document.hidden) {
      if (t - session.started > MAX_SESSION_MS || t - session.lastActivity > MAX_IDLE_MS) {
        if (ui.screen === 'play') finish(false); else cameraError('The camera turned off after inactivity. Retry when ready.');
        return;
      }
      if (ui.screen === 'play' && session.lastInfer >= 0 && t - session.lastInfer > 700 && session.cycle && !session.manualRest) {
        session.cycle = T.reset(session.cycle, 'gap');
        session.measure = null;
        ui.notice = 'Tracking paused. Return to the recorded starting position.';
        renderPlay();
      }
      infer(t);
    }
    raf = requestAnimationFrame(step);
  };
  raf = requestAnimationFrame(step);
}

function rest() {
  if (!session.cycle) return;
  if (session.needsReframe) { openCalibration(session.cycle.count); return; }
  session.manualRest = !session.manualRest;
  session.cycle = T.reset(session.cycle, 'rest');
  ui.notice = '';
  if (!session.manualRest) { session.lastActivity = performance.now(); sim.t0 = performance.now(); say('Return to your recorded starting position.'); } else say('Rest comfortably.');
  renderPlay();
}

// ---------- done ------------------------------------------------------------------------------------
type Record = { at: string; exercise: T.ExerciseId; side: T.Side; done: number; reps: number };
function logSession(done: number) {
  if (!session.config) return;
  try {
    const list: Record[] = JSON.parse(localStorage.getItem('penPatrolSessions') || '[]');
    list.push({ at: new Date().toISOString(), exercise: session.config.exercise, side: session.config.side, done, reps: session.config.reps });
    localStorage.setItem('penPatrolSessions', JSON.stringify(list.slice(-60)));
  } catch { /* storage unavailable */ }
}

function finish(complete: boolean) {
  const done = session.cycle?.count ?? ui.preserve;
  const total = session.config?.reps ?? 0;
  cameraOff();
  game.stopRound();
  game.therapy.resting = true;
  logSession(done);
  setText('overTitle', complete ? 'Pen clear.' : 'Enough for now.');
  setText('overWhy', `${done} / ${total} game-detected repetitions of ${session.config ? T.EXERCISES[session.config.exercise].label.toLowerCase() : 'the exercise'}. This is not a medical assessment. Rest comfortably.`);
  setText('overTrace', 'Saved on this phone only: date, exercise, side and count.');
  setText('overScoreLabel', 'Repetitions');
  setText('overScore', `${done} / ${total}`);
  document.body.classList.add('therapy-done');
  show('done');
  say(complete ? 'Session complete. Rest comfortably.' : 'Camera off. Rest comfortably.', ui.voice);
}

function goHome() {
  cameraOff();
  stopSpeech();
  game.stopRound();
  document.body.classList.remove('therapy', 'therapy-done');
  session.cycle = null;
  for (const id of PANELS) $(id).classList.toggle('hidden', id !== 'start');
  $('tbar').classList.add('hidden');
  $('dock').classList.add('hidden');
  ui.screen = 'none';
}

// ---------- wiring --------------------------------------------------------------------------------
$('therapyBtn').addEventListener('click', openPrescription);
$('rxBack').addEventListener('click', goHome);
$('rxGo').addEventListener('click', readPrescription);
$('calRec').addEventListener('click', recordPosition);
$('calRetry').addEventListener('click', () => { ui.calStage = 'start'; sim.pose = 'start'; session.start = null; session.samples = []; setText('calRec', 'Record start'); openCamera(); });
$('calBack').addEventListener('click', () => { if (ui.preserve > 0) finish(false); else { cameraOff(); show('rx'); } });
$('tRest').addEventListener('click', rest);
// Ending can't be undone (a resumed session would need recalibrating), so it takes a second tap within 3 s.
let endArmed = 0;
$('tEnd').addEventListener('click', () => {
  if (performance.now() - endArmed < 3000) { endArmed = 0; finish(false); return; }
  endArmed = performance.now();
  setText('tEnd', 'Tap again to end');
  setTimeout(() => { if (performance.now() - endArmed >= 2900) setText('tEnd', 'End'); }, 3000);
});
$('overHome').addEventListener('click', goHome);
$('again').addEventListener('click', () => document.body.classList.remove('therapy', 'therapy-done'));

document.addEventListener('visibilitychange', () => {
  if (!document.hidden) { if (sensor.stream) wake(); return; }
  stopSpeech();
  if (ui.screen === 'play') { requireReframe('The app was interrupted.'); cameraOff(); }
  else if (ui.screen === 'cal' && session.modelReady) cameraError('The app was interrupted. Retry the camera.');
});
window.addEventListener('pagehide', () => { stopSpeech(); cameraOff(); });

// Links from the suite can prefill the sheet: ?mode=therapy&exercise=knee&side=left&reps=8&hold=0.
// The approval box is never prefilled: a person confirms it every time.
if (Q.get('mode') === 'therapy') {
  const set = (id: string, v: string | null) => { if (v !== null) ($(id) as HTMLInputElement).value = v; };
  set('rxEx', Q.get('exercise')); set('rxSide', Q.get('side')); set('rxReps', Q.get('reps')); set('rxHold', Q.get('hold'));
  openPrescription();
}

(window as any).__therapy = { ui, session, sim };
