// Export Pen Patrol into a checkout of the momsaic suite as <momsaic>/penpatrol/.
//   npm run export:momsaic -- /path/to/momsaic
// Writes penpatrol/index.html (this repo's pen-patrol.html with the bundle path and suite links made
// relative), penpatrol/game.js (the bundle) and penpatrol/README.md (provenance). Source stays in
// hartswf0/stelline-orb under tools/pen-patrol; do not edit the exported files by hand.
import { readFileSync, writeFileSync, mkdirSync, copyFileSync, existsSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { execSync } from 'node:child_process';

const dest = process.argv[2];
if (!dest || !existsSync(join(dest, 'lousewatch')) || !existsSync(join(dest, 'creekkeeper'))) {
  console.error('usage: npm run export:momsaic -- <path to a momsaic checkout>');
  process.exit(1);
}
const repo = resolve(new URL('../../..', import.meta.url).pathname);
const out = join(dest, 'penpatrol');
mkdirSync(out, { recursive: true });

let html = readFileSync(join(repo, 'pen-patrol.html'), 'utf8');
const swap = (a, b) => { if (!html.includes(a)) throw new Error('export: expected text not found: ' + a); html = html.split(a).join(b); };
swap('src="assets/pen-patrol/game.js"', 'src="game.js"');
swap('https://hartswf0.github.io/momsaic/creekkeeper/final/?scene=lousewatch', '../creekkeeper/final/?scene=lousewatch');
swap('https://hartswf0.github.io/momsaic/riffle.html?world=lousewatch', '../riffle.html?world=lousewatch');
swap('<p class="fine">Inspired by', '<p class="fine"><a href="../lousewatch/">Lousewatch</a> · <a href="../creekkeeper/final/?scene=lousewatch">Creekkeeper</a> · <a href="../riffle.html?world=lousewatch">Riffle</a></p>\n    <p class="fine">Inspired by');
let rev = 'unknown';
try { rev = execSync('git rev-parse --short HEAD', { cwd: repo }).toString().trim(); } catch { /* not a checkout */ }
html = html.replace('<head>', `<head>\n<!-- Exported from hartswf0/stelline-orb @ ${rev} (tools/pen-patrol). Do not edit here: change the source and re-export. -->`);
writeFileSync(join(out, 'index.html'), html);
copyFileSync(join(repo, 'assets/pen-patrol/game.js'), join(out, 'game.js'));
writeFileSync(join(out, 'README.md'), `# Pen Patrol

Laser robot vs sea lice, for phones, in the Lousewatch world. Two ways to play:

- **Arcade (touch).** Tap a louse; the robot rides its cable to that depth and fires. Hit the fish and its welfare drops.
- **Therapy (camera).** A clinician-prescribed exercise, counted by MediaPipe pose on the phone, fires the laser. It counts a repetition exactly as Creekkeeper does: its rep logic is a port of \`creekkeeper/final/theory.js\`, checked by a parity test that runs both on randomized movement traces.

Links in: \`penpatrol/\` (arcade; plays a 40 s "How it works" explainer on the first visit), \`penpatrol/?mode=therapy&exercise=knee&side=left&reps=8&hold=0\` (therapy, sheet prefilled; the clinician-approval box is never prefilled).

**Exported build.** \`index.html\` and \`game.js\` are generated. The source, the salmon model's img2threejs provenance, the source frames and the tests are in [hartswf0/stelline-orb](https://github.com/hartswf0/stelline-orb) under \`tools/pen-patrol/\` (exported from \`${rev}\`); the write-up is \`docs/pen-patrol.md\` there. To update: \`cd tools/pen-patrol && npm test && npm run export:momsaic -- <this checkout>\`.

Nothing leaves the phone: video goes from the camera to the pose model in the page. A short session record (date, exercise, side, n / N) is kept in the browser's local storage. This is not a medical device or assessment.
`);
console.log('exported to', out, 'from', rev);
