const { chromium, devices } = require('playwright');
// Coach setup and the on-the-leg motion sensor (a synthetic DeviceMotionEvent stream plays the thigh).
//   PEN_URL=http://127.0.0.1:8790/pen-patrol.html node tools/pen-patrol/test/leg.cjs ['iPhone 13 landscape']
const out = require('os').tmpdir() + '/';
const URL0 = process.env.PEN_URL || 'http://127.0.0.1:8790/pen-patrol.html';
const ok = (c, m) => console.log((c ? 'PASS ' : 'FAIL ') + m);
(async () => {
  const b = await chromium.launch({ args: ['--use-gl=swiftshader', '--enable-unsafe-swiftshader'] });
  const dev = process.argv[2] || 'iPhone 13', tag = dev.replace(/\W+/g, '');
  const ctx = await b.newContext({ ...devices[dev], deviceScaleFactor: 1 });
  const p = await ctx.newPage(); const errs = [];
  p.on('pageerror', e => errs.push(String(e))); p.on('console', m => { if (m.type() === 'error') errs.push(m.text()); });
  await p.goto(URL0 + '?intro=0'); await p.waitForTimeout(700);
  await p.tap('#therapyBtn'); await p.waitForTimeout(2600);
  await p.screenshot({ path: `${out}c-${tag}-1move.png` });
  ok((await p.textContent('#exName')) === 'Seated knee extension', 'move: coach shows a movement, no drop-downs (' + await p.$$eval('#ob select', s => s.length) + ' selects)');
  await p.tap('#exNext'); await p.waitForTimeout(2200);
  console.log('   next:', await p.textContent('#exName'), '| cue:', await p.textContent('#obCue'));
  await p.screenshot({ path: `${out}c-${tag}-1move-march.png` });
  await p.tap('#moveGo'); await p.waitForTimeout(1800);
  await p.screenshot({ path: `${out}c-${tag}-2side.png` });
  await p.tap('[data-side="right"]'); await p.waitForTimeout(700);
  ok(await p.evaluate(() => __therapy.ob.step) === 'dose', 'side: one tap chooses and moves on');
  ok(await p.$eval('#doseGo', x => x.disabled), 'dose: Set up the phone waits for reps + approval: ' + await p.textContent('#doseErr'));
  for (let i = 0; i < 3; i++) await p.tap('#repsUp');
  await p.tap('#holdUp');
  await p.tap('#okCard'); await p.waitForTimeout(1500);
  await p.screenshot({ path: `${out}c-${tag}-3dose.png` });
  console.log('   dose:', await p.textContent('#repsVal'), await p.textContent('#holdVal'), '| cue:', await p.textContent('#obCue'));
  await p.tap('#doseGo'); await p.waitForTimeout(1500);
  const places = await p.$$eval('.placecard b', x => x.map(e => e.textContent));
  ok(places.length === 3 && places[0] === 'On my leg', 'place: hip flexion offers all three placements: ' + places.join(' / '));
  await p.screenshot({ path: `${out}c-${tag}-4place-leg.png` });
  await p.tap('.placecard[data-place="prop"]'); await p.waitForTimeout(1500);
  await p.screenshot({ path: `${out}c-${tag}-4place-prop.png` });
  await p.tap('.placecard[data-place="leg"]'); await p.waitForTimeout(300);
  // a phone's motion sensor, played from the test: angle of the thigh in degrees
  await p.evaluate(() => { window.__deg = 0; setInterval(() => { const a = window.__deg * Math.PI / 180; window.dispatchEvent(new DeviceMotionEvent('devicemotion', { accelerationIncludingGravity: { x: 0, y: 9.81 * Math.sin(a) + (Math.random() - .5) * .05, z: 9.81 * Math.cos(a) }, interval: 16 })); }, 33); });
  await p.tap('#placeGo');
  await p.waitForFunction(() => __therapy.ui.screen === 'cal', null, { timeout: 5000 });
  await p.waitForFunction(() => !calRec.disabled, null, { timeout: 10000 });
  await p.waitForTimeout(400);
  await p.screenshot({ path: `${out}c-${tag}-5cal-start.png` });
  await p.tap('#calRec');
  await p.evaluate(() => { window.__deg = 18; });
  await p.waitForTimeout(900);
  await p.waitForFunction(() => !calRec.disabled, null, { timeout: 10000 });
  await p.screenshot({ path: `${out}c-${tag}-5cal-end.png` });
  console.log('   coach live thigh:', await p.evaluate(() => __coach.st.live.toFixed(1)), 'deg');
  await p.tap('#calRec'); await p.waitForTimeout(300);
  ok(await p.evaluate(() => __therapy.ui.screen) === 'play', 'calibrated on the leg: start 0°, end 18°');
  // three reps with the thigh: rest, lift, hold 1 s, lower
  await p.evaluate(() => { let t0 = performance.now(); setInterval(() => { const t = ((performance.now() - t0) / 1000) % 4.6, e = x => x * x * (3 - 2 * x); window.__deg = 18 * (t < 1 ? 0 : t < 1.8 ? e((t - 1) / .8) : t < 3.2 ? 1 : t < 4 ? 1 - e((t - 3.2) / .8) : 0); }, 30); });
  await p.waitForTimeout(2600);
  await p.screenshot({ path: `${out}c-${tag}-6play.png` });
  await p.waitForFunction(() => __therapy.ui.screen === 'done', null, { timeout: 40000 }).catch(() => {});
  const fin = await p.evaluate(() => ({ screen: __therapy.ui.screen, count: __therapy.session.cycle?.count, score: __penPatrol.state.score, why: overWhy.textContent, dock: !document.getElementById('dock').classList.contains('hidden') }));
  ok(fin.screen === 'done' && fin.count === 3, `leg session: ${fin.count} / 3 reps counted from the motion sensor, score ${fin.score}, camera dock shown: ${fin.dock}`);
  // tilting the wrong way must not count
  await p.goto(URL0 + '?intro=0&mode=therapy&exercise=slide&side=left&reps=2&hold=0&place=leg');
  await p.tap('#okCard'); await p.tap('#doseGo'); await p.waitForTimeout(300);
  await p.evaluate(() => { window.__deg = 0; setInterval(() => { const a = window.__deg * Math.PI / 180; window.dispatchEvent(new DeviceMotionEvent('devicemotion', { accelerationIncludingGravity: { x: 0, y: 9.81 * Math.sin(a), z: 9.81 * Math.cos(a) } })); }, 33); });
  await p.tap('#placeGo'); await p.waitForFunction(() => !calRec.disabled, null, { timeout: 10000 }); await p.tap('#calRec');
  await p.evaluate(() => { window.__deg = 25; }); await p.waitForTimeout(900); await p.waitForFunction(() => !calRec.disabled); await p.tap('#calRec');
  await p.evaluate(() => { window.__deg = 0; }); await p.waitForTimeout(800);
  await p.evaluate(() => { let t0 = performance.now(); setInterval(() => { const t = ((performance.now() - t0) / 1000) % 3; window.__deg = t < 1 ? 0 : t < 2 ? -25 : 0; }, 30); });
  await p.waitForTimeout(7000);
  ok(await p.evaluate(() => __therapy.session.cycle.count) === 0, 'wrong-way tilt counts nothing (count ' + await p.evaluate(() => __therapy.session.cycle.count) + ')');
  // knee extension: the leg placement is not offered
  await p.goto(URL0 + '?intro=0&mode=therapy&exercise=knee&side=left&reps=2&hold=0');
  await p.tap('#okCard'); await p.tap('#doseGo'); await p.waitForTimeout(300);
  const kp = await p.$$eval('.placecard b', x => x.map(e => e.textContent));
  ok(!kp.includes('On my leg'), 'knee extension: only camera placements (' + kp.join(' / ') + ') · ' + await p.textContent('#placeNote'));
  console.log('errors', errs);
  await b.close();
})();
