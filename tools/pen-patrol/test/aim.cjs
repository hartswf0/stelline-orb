const { chromium, devices } = require('playwright');
// Therapy aim-and-fire: the leg's angle aims the robot, a tap fires (a synthetic DeviceMotionEvent stream plays the thigh).
//   PEN_URL=http://127.0.0.1:8790/pen-patrol.html node tools/pen-patrol/test/aim.cjs ['iPhone 13 landscape']
const out = require('os').tmpdir() + '/';
const ok = (c, m) => console.log((c ? 'PASS ' : 'FAIL ') + m);
const U = (process.env.PEN_URL || 'http://127.0.0.1:8790/pen-patrol.html') + '?intro=0&mode=therapy';
(async () => {
  const b = await chromium.launch({ args: ['--use-gl=swiftshader', '--enable-unsafe-swiftshader'] });
  const ctx = await b.newContext({ ...devices[process.argv[2] || 'iPhone 13'], deviceScaleFactor: 1 });
  const p = await ctx.newPage(); const errs = []; p.on('pageerror', e => errs.push(String(e)));
  const motion = () => p.evaluate(() => { window.__deg = 0; setInterval(() => { const a = window.__deg * Math.PI / 180; window.dispatchEvent(new DeviceMotionEvent('devicemotion', { accelerationIncludingGravity: { x: 0, y: 9.81 * Math.sin(a), z: 9.81 * Math.cos(a) } })); }, 33); });
  const deg = (d) => p.evaluate((d) => { window.__deg = d; }, d);
  const th = () => p.evaluate(() => { const t = __penPatrol.therapy; return { armed: t.armed, lock: +t.lockT.toFixed(2), shots: t.shots, hits: t.hits, prog: +t.progress.toFixed(2), score: __penPatrol.state.score, count: __therapy.session.cycle?.count, target: !!t.target }; });
  await p.goto(U + '&exercise=march&side=left&reps=4&hold=1&place=leg');
  await p.tap('#okCard'); await p.tap('#doseGo'); await motion();
  await p.tap('#placeGo'); await p.waitForFunction(() => !calRec.disabled); await p.tap('#calRec');
  await deg(20); await p.waitForTimeout(900); await p.waitForFunction(() => !calRec.disabled); await p.tap('#calRec');
  await deg(0); await p.waitForTimeout(1500);
  await p.screenshot({ path: out + 'aim-1rest.png' });
  // tap at rest: a miss
  await p.touchscreen.tap(150, 300); await p.waitForTimeout(300);
  let s = await th(); ok(s.shots === 1 && s.hits === 0, 'tap with the leg down misses (no penalty): ' + JSON.stringify(s));
  // lift halfway: not on target
  await deg(9); await p.waitForTimeout(1200); s = await th();
  await p.screenshot({ path: out + 'aim-2half.png' });
  ok(s.lock === 0, 'halfway: sight below the louse, no lock (prog ' + s.prog + ')');
  // lift to the endpoint and hold
  await deg(19); await p.waitForTimeout(700);
  await p.screenshot({ path: out + 'aim-3locking.png' });
  await p.touchscreen.tap(150, 300); await p.waitForTimeout(200);
  s = await th(); ok(s.hits === 0, 'tap before the prescribed 1 s hold: no shot, "Hold it…" (' + JSON.stringify(s) + ')');
  await p.waitForTimeout(900);
  await p.screenshot({ path: out + 'aim-4locked.png' });
  await p.touchscreen.tap(150, 300); await p.waitForTimeout(250);
  await p.screenshot({ path: out + 'aim-5hit.png' });
  s = await th(); ok(s.hits === 1 && !s.armed, 'locked + tap: hit, robot needs reloading: ' + JSON.stringify(s));
  await p.touchscreen.tap(150, 300); await p.waitForTimeout(500); s = await th();
  ok(s.hits === 1 && s.shots === 2, 'tap again without lowering: "Lower to reload", nothing fired');
  // overshoot: the robot does not go higher than at the endpoint
  const y1 = await p.evaluate(() => __penPatrol.robot.position.y);
  await deg(23); await p.waitForTimeout(1200);
  const y2 = await p.evaluate(() => __penPatrol.robot.position.y);
  const yTop = await p.evaluate(() => __penPatrol.yAt(1));
  ok(y2 <= yTop + 0.03, `15% past the endpoint aims no higher than the endpoint (${y1.toFixed(2)} → ${y2.toFixed(2)}, cap ${yTop.toFixed(2)})`);
  await deg(30); await p.waitForTimeout(800);
  const y3 = await p.evaluate(() => __penPatrol.robot.position.y);
  ok(y3 < (await p.evaluate(() => __penPatrol.yAt(0.5))), `50% past: the rep machine resets and the robot drops (${y3.toFixed(2)}): ` + await p.textContent('#tText'));
  await deg(0); await p.waitForTimeout(1500); s = await th();
  ok(s.armed && s.target, 'lowered to the start: reloaded, new mark: ' + JSON.stringify(s));
  // three more reps, with taps once locked
  for (let i = 0; i < 6 && (await p.evaluate(() => __therapy.ui.screen)) === "play"; i++) {
    await deg(19); await p.waitForTimeout(1900);
    await p.touchscreen.tap(150, 300); await p.waitForTimeout(300);
    await deg(0); await p.waitForTimeout(1800);
  }
  await p.waitForTimeout(500);
  const fin = await p.evaluate(() => ({ screen: __therapy.ui.screen, why: overWhy.textContent }));
  ok(fin.screen === 'done', 'session done: ' + fin.why);
  // propped up (camera sim): nobody taps, a full lock fires
  await p.goto(U + '&sim=1&exercise=knee&side=left&reps=2&hold=0&place=prop');
  await p.tap('#okCard'); await p.tap('#doseGo'); await p.tap('#placeGo');
  for (const k of [0, 1]) { await p.waitForFunction(() => !calRec.disabled, null, { timeout: 15000 }); await p.tap('#calRec'); await p.waitForTimeout(200); }
  await p.waitForFunction(() => __therapy.ui.screen === 'done', null, { timeout: 30000 }).catch(() => {});
  ok(await p.evaluate(() => __penPatrol.therapy.hits) >= 1, 'propped up: auto-fire on a full lock: ' + await p.textContent('#overWhy'));
  console.log('errors', errs);
  await b.close();
})();
