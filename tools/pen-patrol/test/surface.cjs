const { chromium, devices } = require('playwright');
// Surface-contract test (docs/pen-patrol-surface.md). Serve the repo root, then:
//   PEN_URL=http://127.0.0.1:8790/pen-patrol.html node tools/pen-patrol/test/surface.cjs
const out = require('os').tmpdir() + '/';
const URL0 = process.env.PEN_URL || 'http://127.0.0.1:8790/pen-patrol.html';
const ok = (c, m) => console.log((c ? 'PASS ' : 'FAIL ') + m);
(async () => {
  const b = await chromium.launch({ args: ['--use-gl=swiftshader'] });
  const ctx = await b.newContext({ ...devices['iPhone 13'], deviceScaleFactor: 1 });
  const p = await ctx.newPage(); const errs = []; p.on('pageerror', e => errs.push(String(e)));
  const vis = (sel) => p.$eval(sel, e => { const s = getComputedStyle(e); return s.display !== 'none' && s.visibility !== 'hidden' && !e.closest('.hidden') && !e.closest('[hidden]'); });
  await p.goto(URL0 + '?intro=0'); await p.waitForTimeout(900);
  // REST
  ok(!(await vis('.hud')), 'REST: no HUD (no round, no score to claim)');
  ok(!(await vis('.hint')), 'REST: no play hint');
  ok(!(await vis('#startBest')), 'REST: no best score before one exists');
  await p.screenshot({ path: out + 'v-rest.png' });
  // READY (setup: the coach shows each choice; no drop-downs)
  await p.tap('#therapyBtn');
  ok(await p.$$eval('#ob select, #ob input', x => x.length) === 0, 'SETUP: no form fields; the coach and big buttons carry every choice');
  await p.tap('#moveGo'); await p.tap('[data-side="left"]');
  ok(await p.$eval('#doseGo', x => x.disabled), 'SETUP: Set up the phone absent as an action until valid');
  console.log('   ', await p.textContent('#doseErr'));
  await p.tap('#repsUp'); await p.tap('#repsUp');
  console.log('   ', await p.textContent('#doseErr'));
  await p.tap('#okCard');
  ok(!(await p.$eval('#doseGo', x => x.disabled)) && (await p.textContent('#doseErr')) === '', 'SETUP: reps + approval enable Set up the phone, message clears');
  await p.screenshot({ path: out + 'v-rx.png' });
  await p.tap('#obBack'); await p.tap('#obBack'); await p.tap('#obBack');
  // WORKING (arcade)
  await p.tap('#play'); await p.waitForTimeout(600);
  ok(await vis('.hud') && await vis('#pauseBtn'), 'PLAY: HUD and Pause shown');
  ok(await vis('.hint'), 'PLAY: hint shown until the first zap');
  ok(!(await vis('#welfareBox')), 'PLAY: welfare hidden while untouched (100%)');
  await p.screenshot({ path: out + 'v-play.png' });
  // fish hit -> welfare appears beside consequence
  for (let k = 0; k < 6 && !(await p.evaluate(() => __penPatrol.state.welfare < 100)); k++) {
    await p.evaluate((k) => { const P = __penPatrol; const c = P.fishes.filter(f => { if (f.lice.some(l => l.on)) return false; const s = P.screenOf(f.root); return s.x > 40 && s.x < innerWidth - 90 && s.y > 120 && s.y < innerHeight - 80; }); const f = c[k % Math.max(1, c.length)]; if (!f) return; const s = P.screenOf(f.root); P.onTap(s.x, s.y); }, k);
    await p.waitForTimeout(1500);
  }
  await p.waitForTimeout(200);
  ok(await vis('#welfareBox'), 'CHANGED: welfare appears once it changed (' + await p.textContent('#welfare') + ')');
  // zap -> hint gone
  for (let tries = 0; tries < 6 && !(await p.evaluate(() => __penPatrol.state.score > 0)); tries++) {
    await p.evaluate(() => { const P = __penPatrol; P.spawnLouse(); for (const f of P.fishes) { const side = f.dir > 0 ? -1 : 1; for (const l of f.lice) if (l.on && l.side === side) { const s = P.screenOf(l.mesh); if (s.x > 20 && s.x < innerWidth - 80 && s.y > 100 && s.y < innerHeight - 60) { P.onTap(s.x, s.y); return; } } } });
    await p.waitForTimeout(1500);
  }
  await p.waitForFunction(() => __penPatrol.state.score > 0, null, { timeout: 8000 }).catch(() => {});
  await p.waitForTimeout(200);
  ok(!(await vis('.hint')), 'PLAY: hint removed after the first zap (score ' + await p.evaluate(() => __penPatrol.state.score) + ')');
  // Stop: pause freezes
  await p.tap('#pauseBtn');
  const x0 = await p.evaluate(() => __penPatrol.fishes.map(f => f.root.position.x.toFixed(4)).join());
  await p.waitForTimeout(900);
  const x1 = await p.evaluate(() => __penPatrol.fishes.map(f => f.root.position.x.toFixed(4)).join());
  console.log('    frozen', x0 === x1, 'panel', await vis('#pause'), 'pauseBtn hidden', !(await vis('#pauseBtn')));
  ok(x0 === x1 && await vis('#pause') && !(await vis('#pauseBtn')), 'STOP: Pause freezes the pen; Pause replaced by Resume / End round');
  await p.screenshot({ path: out + 'v-pause.png' });
  await p.tap('#resume'); await p.waitForTimeout(500);
  const x2 = await p.evaluate(() => __penPatrol.fishes.map(f => f.root.position.x.toFixed(4)).join());
  ok(x2 !== x1 && !(await vis('#pause')), 'RECOVERY: Resume returns to the same round');
  // auto-pause on interruption
  await p.evaluate(() => { Object.defineProperty(document, 'hidden', { value: true, configurable: true }); document.dispatchEvent(new Event('visibilitychange')); });
  ok(await p.evaluate(() => __penPatrol.state.paused), 'FAULT: leaving the app pauses the round, nothing lost');
  await p.evaluate(() => { Object.defineProperty(document, 'hidden', { value: false, configurable: true }); });
  await p.tap('#quit'); await p.waitForTimeout(400);
  ok(await vis('#over') && await vis('#overHome') && await vis('#again'), 'COMPLETE: result with Again and Home (exit)');
  console.log('   ', await p.textContent('#overTitle'), '|', await p.textContent('#overWhy'), '|', await p.textContent('#overBestBox'));
  await p.screenshot({ path: out + 'v-over.png' });
  await p.tap('#overHome'); await p.waitForTimeout(400);
  ok(await vis('#start') && await vis('#startBest') && !(await vis('.hud')), 'REST again: best now exists and is shown; HUD gone: ' + await p.textContent('#startBest'));
  // therapy: End needs two taps; trace on done; no arcade HUD
  await p.goto(URL0 + '?sim=1&mode=therapy&exercise=knee&side=left&reps=5&hold=0');
  await p.tap('#okCard'); await p.tap('#doseGo'); await p.tap('#placeGo');
  for (const k of [0, 1]) { await p.waitForFunction(() => !calRec.disabled, null, { timeout: 15000 }); await p.tap('#calRec'); await p.waitForTimeout(200); }
  await p.waitForTimeout(800);
  ok(!(await vis('.hud')), 'THERAPY: no arcade score/wave claims');
  await p.tap('#tEnd'); await p.waitForTimeout(300);
  ok(await p.evaluate(() => __therapy.ui.screen) === 'play' && (await p.textContent('#tEnd')) === 'Tap again to end', 'THERAPY: first End tap only arms');
  await p.tap('#tEnd'); await p.waitForTimeout(400);
  ok(await p.evaluate(() => __therapy.ui.screen) === 'done', 'THERAPY: second tap ends');
  console.log('   ', await p.textContent('#overTrace'));
  // explainer: Next advances, empty space does not
  await p.goto(URL0 + '?intro=1'); await p.waitForFunction(() => __explainer.playing);
  await p.mouse.click(200, 300); await p.waitForTimeout(300);
  ok(await p.evaluate(() => __explainer.scene) === 0, 'EXPLAINER: empty region inactive');
  await p.tap('#sNext'); await p.waitForTimeout(300);
  ok(await p.evaluate(() => __explainer.scene) === 1, 'EXPLAINER: Next advances');
  await p.waitForTimeout(1500); await p.screenshot({ path: out + 'v-explainer.png' });
  await p.tap('#sSkip'); await p.waitForTimeout(300);
  ok(!(await p.evaluate(() => __explainer.playing)) && await vis('#start'), 'EXPLAINER: Skip exits to start');
  console.log('errors', errs);
  await b.close();
})();
