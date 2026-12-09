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
import { drawFigure } from '../figure';
import { coach, type Place } from '../coach';
import { tilt, tiltStart, tiltRead, tiltMark, tiltReset, TILT_EXERCISES } from './tilt';

const INFER_MS = 115, MAX_SESSION_MS = 30 * 60 * 1000, MAX_IDLE_MS = 5 * 60 * 1000;
const $ = <E extends HTMLElement = HTMLElement>(id: string) => document.getElementById(id) as E;
const Q = new URLSearchParams(location.search);

const video = $<HTMLVideoElement>('video');
const poseCv = $<HTMLCanvasElement>('poseCv');
const pc = poseCv.getContext('2d')!;
const sensor = createSensor(video);

type Screen = 'none' | 'ob' | 'cal' | 'play' | 'done';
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

const PANELS = ['start', 'ob', 'cal', 'over'];
function show(screen: Screen) {
  ui.screen = screen;
  const panel = screen === 'ob' ? 'ob' : screen === 'cal' ? 'cal' : screen === 'done' ? 'over' : '';
  for (const id of PANELS) $(id).classList.toggle('hidden', id !== panel);
  $('tbar').classList.toggle('hidden', screen !== 'play');
  $('dock').classList.toggle('hidden', screen !== 'play' || SIM || onLeg());
  coach.mount(screen === 'ob' ? $('obView') : screen === 'cal' ? $('calCoach') : null);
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

// ---------- setup: shown by the coach, chosen with big taps ------------------------------------------------
// Four steps, each a single question over the coach doing the movement: which movement, which leg, how many
// (and the clinician's approval), and where the phone goes. Nothing is typed; nothing is a drop-down.
type Step = 'move' | 'side' | 'dose' | 'place';
const STEPS: Step[] = ['move', 'side', 'dose', 'place'];
const ORDER: T.ExerciseId[] = ['knee', 'march', 'slide', 'ankle'];
const HOW: Record<T.ExerciseId, string> = {
  knee: 'Sitting. Straighten the knee, hold if prescribed, lower it.',
  march: 'Sitting. Lift the thigh off the chair, hold if prescribed, lower it.',
  slide: 'Lying on your back. Slide the heel in, then back out.',
  ankle: 'Sitting. Lift the toes, hold if prescribed, lower them.',
};
const CUE: Record<T.ExerciseId, [string, string, string, string]> = {
  knee: ['Rest', 'Straighten the knee', 'Hold', 'Lower it'],
  march: ['Rest', 'Lift the thigh', 'Hold', 'Lower it'],
  slide: ['Rest', 'Slide the heel in', 'Hold', 'Slide it back out'],
  ankle: ['Rest', 'Lift the toes', 'Hold', 'Lower them'],
};
const PHASE_I = { START: 0, OUT: 1, HOLD: 2, RETURN: 3 } as const;
const PLACES: { id: Place; title: string; text: string }[] = [
  { id: 'leg', title: 'On my leg', text: 'Hold it flat on your thigh. It feels your leg move. No camera.' },
  { id: 'prop', title: 'Propped up', text: 'Lean it up about three big steps away, side-on. The front camera watches.' },
  { id: 'help', title: 'Someone holds it', text: 'A helper points the back camera at you from the side.' },
];
const ob = { step: 'move' as Step, exercise: 'knee' as T.ExerciseId, side: null as T.Side | null, reps: 0, hold: 0, ok: false, place: null as Place | null };
function onLeg() { return ob.place === 'leg'; }
function placesFor(ex: T.ExerciseId) { return PLACES.filter((p) => p.id !== 'leg' || (TILT_EXERCISES as readonly string[]).includes(ex)); }

function openSetup() {
  game.stopRound();
  cameraOff();
  show('ob');
  goStep(ob.step);
}

function goStep(step: Step) {
  ob.step = step;
  for (const sec of document.querySelectorAll<HTMLElement>('#ob [data-step]')) sec.hidden = sec.dataset.step !== step;
  [...$('obSteps').children].forEach((d, i) => d.classList.toggle('on', i <= STEPS.indexOf(step)));
  const ex = T.EXERCISES[ob.exercise];
  if (step === 'move') {
    setText('obTitle', 'Which movement was prescribed?');
    setText('exName', ex.label);
    setText('exHow', HOW[ob.exercise]);
    coach.set({ exercise: ob.exercise, side: ob.side || 'left', holdS: 1, place: null, mode: 'demo', highlight: true });
    say(`${ex.label}. ${HOW[ob.exercise]}`);
  } else if (step === 'side') {
    setText('obTitle', 'Which leg?');
    coach.set({ exercise: ob.exercise, side: ob.side || 'left', place: null, mode: 'demo' });
    for (const b of document.querySelectorAll<HTMLElement>('[data-side]')) b.classList.toggle('sel', b.dataset.side === ob.side);
    say('Which leg?');
  } else if (step === 'dose') {
    setText('obTitle', 'How many, and how long a hold?');
    coach.set({ exercise: ob.exercise, side: ob.side!, holdS: Math.max(0.5, ob.hold), place: null, mode: 'demo' });
    renderDose();
    say('Set the repetitions and hold your clinician prescribed.');
  } else {
    setText('obTitle', 'Where will the phone be?');
    const list = placesFor(ob.exercise);
    if (!ob.place || !list.some((p) => p.id === ob.place)) ob.place = list[0].id;
    $('places').replaceChildren(...list.map((p) => {
      const b = document.createElement('button');
      b.className = 'placecard' + (p.id === ob.place ? ' sel' : '');
      b.dataset.place = p.id;
      b.setAttribute('aria-pressed', String(p.id === ob.place));
      b.innerHTML = `<b></b>`;
      b.querySelector('b')!.textContent = p.title;
      b.setAttribute('aria-label', `${p.title}. ${p.text}`);
      b.addEventListener('click', () => { ob.place = p.id; goStep('place'); });
      return b;
    }));
    setText('placeHow', PLACES.find((p) => p.id === ob.place)!.text);
    setText('placeNote', list.length < PLACES.length ? `${ex.label} doesn’t move the thigh, so it needs a camera.` : '');
    setText('placeErr', '');
    coach.set({ exercise: ob.exercise, side: ob.side!, holdS: Math.max(0.5, ob.hold), place: ob.place, mode: 'demo' });
    say(PLACES.find((p) => p.id === ob.place)!.text);
  }
  phaseCue();
}

function renderDose() {
  setText('repsVal', ob.reps ? String(ob.reps) : '–');
  setText('holdVal', ob.hold ? `${ob.hold} s` : 'None');
  ($('repsDown') as HTMLButtonElement).disabled = ob.reps <= 1;
  ($('repsUp') as HTMLButtonElement).disabled = ob.reps >= T.LIMITS.maxReps;
  ($('holdDown') as HTMLButtonElement).disabled = ob.hold <= 0;
  ($('holdUp') as HTMLButtonElement).disabled = ob.hold >= 10;
  $('okCard').classList.toggle('sel', ob.ok);
  $('okCard').setAttribute('aria-pressed', String(ob.ok));
  const miss = [!ob.reps && 'repetitions', !ob.ok && 'clinician approval'].filter(Boolean);
  ($('doseGo') as HTMLButtonElement).disabled = miss.length > 0;
  setText('doseErr', miss.length ? 'Still needed: ' + miss.join(', ') + '.' : '');
}

// The caption under the coach reads like subtitles on an exercise video.
function phaseCue() {
  if (ui.screen !== 'ob') return;
  const i = PHASE_I[coach.phase];
  let cue = CUE[ob.exercise][i];
  if (i === 2 && ob.step === 'dose') cue = ob.hold ? `Hold ${ob.hold} s` : 'No hold';
  if (ob.step === 'dose' && ob.reps) cue += ` · rep ${Math.min(ob.reps, coach.cycle + 1)} of ${ob.reps}`;
  if (ob.step === 'side' && !ob.side) cue = (coach.cycle % 2 ? 'Right leg' : 'Left leg') + ' · ' + cue;
  setText('obCue', cue);
}
coach.onPhase((phase, cycle) => {
  // before a leg is chosen the coach alternates legs, one repetition each
  if (ui.screen === 'ob' && ob.step === 'side' && !ob.side) coach.set({ side: cycle % 2 ? 'right' : 'left' });
  phaseCue();
});

// steppers: tap, or hold to run
function stepper(id: string, f: () => void) {
  const b = $(id);
  let timer = 0, delay = 0;
  const stop = () => { clearTimeout(timer); timer = 0; };
  b.addEventListener('pointerdown', (e) => {
    e.preventDefault();
    f(); delay = 420;
    const run = () => { timer = window.setTimeout(() => { f(); delay = Math.max(70, delay * 0.7); run(); }, delay); };
    run();
  });
  for (const ev of ['pointerup', 'pointerleave', 'pointercancel']) b.addEventListener(ev, stop);
  b.addEventListener('keydown', (e) => { if ((e as KeyboardEvent).key === 'Enter' || (e as KeyboardEvent).key === ' ') { e.preventDefault(); f(); } });
}
stepper('repsUp', () => { ob.reps = Math.min(T.LIMITS.maxReps, ob.reps + 1); renderDose(); phaseCue(); });
stepper('repsDown', () => { ob.reps = Math.max(1, ob.reps - 1); renderDose(); phaseCue(); });
stepper('holdUp', () => { ob.hold = Math.min(10, ob.hold + 1); coach.set({ holdS: Math.max(0.5, ob.hold) }); renderDose(); });
stepper('holdDown', () => { ob.hold = Math.max(0, ob.hold - 1); coach.set({ holdS: Math.max(0.5, ob.hold) }); renderDose(); });
$('okCard').addEventListener('click', () => { ob.ok = !ob.ok; renderDose(); });

function pickExercise(d: number) {
  const i = (ORDER.indexOf(ob.exercise) + d + ORDER.length) % ORDER.length;
  ob.exercise = ORDER[i];
  goStep('move');
}
$('exPrev').addEventListener('click', () => pickExercise(-1));
$('exNext').addEventListener('click', () => pickExercise(1));
// swipe the coach to change movement
{
  let x0 = 0;
  $('obView').addEventListener('pointerdown', (e) => { x0 = e.clientX; });
  $('obView').addEventListener('pointerup', (e) => { if (ob.step === 'move' && Math.abs(e.clientX - x0) > 50) pickExercise(e.clientX < x0 ? 1 : -1); });
}
$('moveGo').addEventListener('click', () => goStep('side'));
for (const b of document.querySelectorAll<HTMLElement>('[data-side]')) b.addEventListener('click', () => {
  ob.side = b.dataset.side as T.Side;
  coach.set({ side: ob.side });
  for (const o of document.querySelectorAll<HTMLElement>('[data-side]')) o.classList.toggle('sel', o === b);
  setTimeout(() => { if (ob.step === 'side') goStep('dose'); }, 350);
});
$('doseGo').addEventListener('click', () => { if (!($('doseGo') as HTMLButtonElement).disabled) goStep('place'); });
$('obBack').addEventListener('click', () => {
  const i = STEPS.indexOf(ob.step);
  if (i <= 0) goHome(); else goStep(STEPS[i - 1]);
});
$('obVoice').addEventListener('click', () => {
  ui.voice = !ui.voice;
  $('obVoice').setAttribute('aria-pressed', String(ui.voice));
  $('obVoice').classList.toggle('sel', ui.voice);
  if (ui.voice) say($('obTitle').textContent || '', true); else stopSpeech();
});

// "Start": the motion-sensor permission must be asked inside this tap
$('placeGo').addEventListener('click', async () => {
  const config = T.prescription(ob.exercise, ob.side || '', ob.reps, ob.hold * 1000);
  if (!config || !ob.ok) { goStep('dose'); return; }
  if (ob.place === 'leg' && !(await tiltStart())) {
    ob.place = 'prop';
    goStep('place');
    setText('placeErr', 'This phone won’t share its motion sensor. Prop it up instead.');
    return;
  }
  session.config = config;
  sim.exercise = config.exercise;
  sim.side = config.side;
  ui.preserve = 0;
  openCalibration(0);
});

// ---------- calibration --------------------------------------------------------------------------
function openCalibration(preserve: number) {
  const c = session.config!;
  ui.preserve = preserve;
  ui.calStage = 'start';
  sim.pose = 'start';
  Object.assign(session, { start: null, cycle: null, samples: [], measure: null, manualRest: false, needsReframe: false, background: null, anchor: null });
  ($('calRec') as HTMLButtonElement).disabled = true;
  $('calRetry').hidden = true;
  const leg = onLeg();
  $('cal').classList.toggle('leg', leg);
  setText('calTitle', leg ? 'Rest your leg, phone flat on your thigh.' : 'Show the coach’s start position.');
  setText('calText', leg
    ? 'Hold the phone with one hand, screen up. The coach moves with your leg. Then record the start.'
    : `Helper: aim at the ${T.EXERCISES[c.exercise].jointNames.join(', ').toLowerCase()}. ${T.EXERCISES[c.exercise].view}. Then record the start.`);
  setText('calRec', 'Record start');
  setText('calErr', '');
  renderJoints(null);
  show('cal');
  coach.set({ exercise: c.exercise, side: c.side, place: ob.place, mode: leg ? 'live' : 'pose', pose: 0, live: 0, highlight: true });
  if (leg) { tiltReset(); session.modelReady = true; session.started = performance.now(); session.lastActivity = session.started; wake(); loop(); }
  else if (!session.modelReady) openCamera(); else loop();
}

async function openCamera() {
  const g = sensor.generation + 1;
  setText('camLabel', SIM ? 'Simulated body' : 'Allow camera');
  setText('calErr', '');
  $('calRetry').hidden = true;
  session.started = performance.now();
  session.lastActivity = session.started;
  try {
    const facing = ob.place === 'help' ? 'environment' : 'user';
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
  const names = onLeg() ? ['Motion sensor'] : session.config ? T.EXERCISES[session.config.exercise].jointNames : [];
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
    // on the leg, the start re-zeroes the sensor: from here the value is degrees of tilt from this position
    if (onLeg()) { tiltMark('start'); session.start = { value: 0, spread: reading.spread }; } else session.start = reading;
    ui.calStage = 'end';
    sim.pose = 'end';
    session.samples = [];
    ($('calRec') as HTMLButtonElement).disabled = true;
    if (!onLeg()) coach.set({ pose: 1 });
    setText('calTitle', onLeg() ? 'Now move to your prescribed end point.' : 'Now the coach’s end position.');
    setText('calText', 'Only as far as prescribed. Never farther to satisfy the game.');
    setText('calRec', 'Record endpoint');
    say('Record the approved endpoint. Do not move farther for the camera.');
    return;
  }
  if (onLeg()) tiltMark('end');
  const cal = T.calibration(session.start, reading);
  if (!cal) {
    if (onLeg()) { tiltReset(); ui.calStage = 'start'; sim.pose = 'start'; session.start = null; session.samples = []; setText('calRec', 'Record start'); setText('calTitle', 'Rest your leg, phone flat on your thigh.'); }
    setText('calErr', onLeg() ? 'The phone barely tilted between the two positions. Keep it flat on the thigh and record again; do not increase the range.' : 'The two positions look the same to the camera. Reposition the camera or play by touch; do not increase the range.');
    return;
  }
  const cycle = T.create(session.config, cal);
  if (!cycle) { setText('calErr', 'The prescription or calibration is invalid.'); return; }
  cycle.count = ui.preserve;
  session.cycle = cycle;
  session.samples = [];
  session.lastActivity = performance.now();
  sim.pose = 'cycle';
  sim.t0 = performance.now();
  // who fires: the player taps the phone on their thigh, or the helper taps; propped up, nobody can, so a full lock fires
  game.therapy.trigger = ob.place === 'prop' ? 'auto' : 'tap';
  game.therapy.holdS = session.config!.holdMs / 1000;
  if (ui.preserve === 0) game.startRound('therapy');
  game.therapy.resting = false;
  show('play');
  renderPlay();
  say(ob.place === 'prop' ? 'Lift to aim the robot at the louse. Hold it there and the laser fires. Lower to reload.' : 'Lift to aim the robot at the louse. Hold, then tap to fire. Lower to reload.');
}

// ---------- play -----------------------------------------------------------------------------------
function requireReframe(reason: string) {
  if (!session.cycle) return;
  session.cycle = T.reset(session.cycle, 'camera');
  session.needsReframe = true;
  session.manualRest = true;
  ui.notice = reason + (onLeg() ? ' Record the start and end positions again.' : ' Ask your helper to reframe and record the positions again.');
  renderPlay();
}

function renderPlay() {
  if (ui.screen !== 'play' || !session.cycle || !session.config) return;
  const s = session.cycle, ex = T.EXERCISES[session.config.exercise];
  const title = session.needsReframe ? (onLeg() ? 'Record the positions again' : 'Camera needs adjustment') : session.manualRest ? 'Resting'
    : s.phase === 'START' ? 'Return to start' : s.phase === 'OUT' ? ex.out : s.phase === 'HOLD' ? 'Hold as prescribed' : s.phase === 'RETURN' ? ex.back : 'Session complete';
  setText('tTitle', title);
  setText('tCount', `${s.count} / ${s.limit}`);
  setText('tText', ui.notice || (session.manualRest ? 'Completed repetitions are saved.' : (game.therapy.trigger === 'auto' ? 'Lift to aim, hold, and it fires. Lower to reload. Only within your approved range.' : 'Lift to aim, hold, tap to fire. Lower to reload. Only within your approved range.')));
  const stages = ['START', 'OUT', 'HOLD', 'RETURN'];
  const chips = $('phases').children;
  for (let i = 0; i < 4; i++) {
    chips[i].classList.toggle('active', !session.manualRest && stages[i] === s.phase);
    chips[i].classList.toggle('past', stages.indexOf(s.phase) > i);
    if (i === 2) (chips[i] as HTMLElement).hidden = s.holdMs === 0;
  }
  setText('tRest', session.needsReframe ? (onLeg() ? 'Record again' : 'Reframe camera') : session.manualRest ? 'Resume' : 'Rest');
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
    game.therapyRep(session.cycle!.count);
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
  if (onLeg()) {
    const r = tiltRead(t);
    session.lastInfer = t;
    const m: T.Measure = { valid: r.valid, reason: r.valid ? '' : 'sensor', ids: [], visible: [r.valid], value: r.valid ? r.deg : undefined };
    session.measure = m;
    if (r.valid && Math.abs(r.deg - (session.anchor?.x ?? r.deg)) > 1.5) session.lastActivity = t;
    session.anchor = r.valid ? { x: r.deg, y: 0 } : null;
    if (ui.screen === 'cal') {
      coach.set({ live: Math.max(0, r.deg) }); // the coach's thigh follows the player's, live
      calibrateFrame(m, false);
      if (!r.valid) setText('calErr', tilt.on ? 'No motion reading yet. Keep the phone flat on the thigh, or go back and prop it up.' : 'The motion sensor is off.');
    } else if (ui.screen === 'play') processCycle(m, t, false);
    return;
  }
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
    if (ui.screen === 'play') finish(false); else cameraError(onLeg() ? 'Paused after inactivity. Retry when ready.' : 'The camera turned off after inactivity. Retry when ready.');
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
type SessionRecord = { at: string; exercise: T.ExerciseId; side: T.Side; done: number; reps: number; place?: Place | null };
function logSession(done: number) {
  if (!session.config) return;
  try {
    const list: SessionRecord[] = JSON.parse(localStorage.getItem('penPatrolSessions') || '[]');
    list.push({ at: new Date().toISOString(), exercise: session.config.exercise, side: session.config.side, done, reps: session.config.reps, place: ob.place });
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
  const th = game.therapy;
  setText('overWhy', `${done} / ${total} game-detected repetitions of ${session.config ? T.EXERCISES[session.config.exercise].label.toLowerCase() : 'the exercise'}. Lice zapped: ${th.hits} of ${th.shots} shots. This is not a medical assessment. Rest comfortably.`);
  setText('overTrace', 'Saved on this phone only: date, exercise, side, phone placement and count.');
  setText('overScoreLabel', 'Repetitions');
  setText('overScore', `${done} / ${total}`);
  document.body.classList.add('therapy-done');
  show('done');
  say(complete ? 'Session complete. Rest comfortably.' : (onLeg() ? 'Rest comfortably.' : 'Camera off. Rest comfortably.'), ui.voice);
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
$('therapyBtn').addEventListener('click', () => { ob.step = 'move'; openSetup(); });
$('calRec').addEventListener('click', recordPosition);
$('calRetry').addEventListener('click', () => { if (onLeg()) { openCalibration(ui.preserve); return; } ui.calStage = 'start'; sim.pose = 'start'; session.start = null; session.samples = []; setText('calRec', 'Record start'); openCamera(); });
$('calBack').addEventListener('click', () => { if (ui.preserve > 0) finish(false); else { cameraOff(); show('ob'); goStep('place'); } });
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
  else if (ui.screen === 'cal' && session.modelReady) cameraError(onLeg() ? 'The app was interrupted. Record the positions again.' : 'The app was interrupted. Retry the camera.');
});
window.addEventListener('pagehide', () => { stopSpeech(); cameraOff(); });

// Links from the suite can preselect: ?mode=therapy&exercise=march&side=left&reps=8&hold=0&place=leg.
// The approval is never preselected: a person confirms it every time, so a full link opens on that step.
if (Q.get('mode') === 'therapy') {
  const ex = Q.get('exercise'), side = Q.get('side'), reps = Number(Q.get('reps')), hold = Number(Q.get('hold')), place = Q.get('place');
  if (ex && ex in T.EXERCISES) ob.exercise = ex as T.ExerciseId;
  if (side === 'left' || side === 'right') ob.side = side;
  if (Number.isInteger(reps) && reps >= 1 && reps <= T.LIMITS.maxReps) ob.reps = reps;
  if (Number.isInteger(hold) && hold >= 0 && hold <= 10) ob.hold = hold;
  if (place === 'leg' || place === 'prop' || place === 'help') ob.place = place;
  ob.step = !Q.get('exercise') ? 'move' : !ob.side ? 'side' : 'dose';
  openSetup();
}

(window as any).__therapy = { ui, session, sim, ob, tilt };
