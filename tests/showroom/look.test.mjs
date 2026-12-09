// The designer looks at its own pages before anyone else does (SPEC §9 row 0d): desktop, phone, the reduced-motion
// rest state and two motion frames, plus floor findings a screenshot can miss. Needs Chrome; skipped without it.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { look } from '../../tools/showroom/lib/look.mjs';
import { findChrome } from '../../tools/showroom/lib/cdp.mjs';
import { currentDraws } from '../../tools/showroom/lib/draws.mjs';
import { loadProject } from '../../tools/roll/project.mjs';
import { makeProject, writeMockup, mockup } from './helpers.mjs';

const chrome = findChrome();
const skip = !chrome || typeof WebSocket === 'undefined' ? 'needs Chrome and Node 22+' : false;

const css = `<style>
  :root { --bg:#FAF8F5; --text:#1B1A18; }
  html { scroll-behavior: smooth; }
  body { margin:0; font: 18px/1.5 system-ui; background: var(--bg); color: var(--text); }
  section { min-height: 70vh; padding: 40px; }
  .rise { animation: rise .8s ease-out both; }
  @keyframes rise { from { opacity: 0; transform: translateY(30px); } }
  .iris { animation: iris .8s ease-out both; }
  @keyframes iris { from { clip-path: circle(0% at 50% 50%); } }
  .sway { animation: sway .37s linear infinite alternate; }
  @keyframes sway { to { transform: translateX(120px); } }
  :root[data-motion="reduce"] .rise, :root[data-motion="reduce"] .sway, :root[data-motion="reduce"] .iris { animation: none; }
</style>`;

test('a sound page gets its screenshots and no floor findings; a broken one is caught', { skip, timeout: 120000 }, async () => {
  const { projectDir, manifest } = makeProject();
  const drawnOf = (d) => Object.keys(currentDraws(loadProject(projectDir).rolls.games[d.game].events));
  const [good, bad] = manifest.directions;
  writeMockup(projectDir, good.file, mockup({ drawn: drawnOf(good), extra: `${css}<p class="iris">Opens on load, still at rest</p><p class="sway" style="position:fixed;top:12px;left:12px;margin:0">Keeps moving, still at rest</p>` }));
  writeMockup(projectDir, bad.file, mockup({
    drawn: drawnOf(bad),
    extra: `${css}<style>.reveal{opacity:0}.wide{width:900px;height:20px;background:#000}</style>
      <p class="reveal">Waits for a script that never runs</p><p class="rise">The default rise</p><p class="io">Rises when seen</p><style>.io{opacity:0;transform:translateY(20px);transition:opacity .5s,transform .5s}.io.in{opacity:1;transform:none}:root[data-motion="reduce"] .io{opacity:1;transform:none;transition:none}</style><script>new IntersectionObserver((es)=>es.forEach((e)=>e.isIntersecting&&e.target.classList.add('in'))).observe(document.querySelector('.io'))</script><div class="wide"></div>
      <script>throw new Error('boom')</script>`,
  }));
  const r = await look({ projectDir, only: [good.id, bad.id], showroom: false });
  const g = r.directions.find((d) => d.id === good.id);
  const b = r.directions.find((d) => d.id === bad.id);

  for (const f of g.files) assert.ok(existsSync(f), f);
  assert.ok(g.files.some((f) => /rest-desktop/.test(f)) && g.files.some((f) => /rest-phone/.test(f)));
  assert.ok(g.files.some((f) => /motion-0\.3s/.test(f)) && g.files.some((f) => /motion-1s/.test(f)) && g.files.some((f) => /motion-3s/.test(f)));
  assert.ok(g.files.some((f) => /sheet/.test(f)));
  const desk = g.files.filter((f) => /rest-desktop-\d/.test(f));
  assert.ok(desk.length >= 2, 'a tall page gets more than one desktop segment, even with smooth scrolling');
  assert.ok(!readFileSync(desk[0]).equals(readFileSync(desk[1])), 'segments show different parts of the page');
  assert.deepEqual(g.findings, [], JSON.stringify(g.findings));
  assert.equal(g.moved, true);

  const all = b.findings.join('\n');
  assert.match(all, /hidden at rest.*Waits for a script/);
  assert.match(all, /phone.*wider than the screen/);
  assert.match(all, /boom/);
  assert.match(all, /fade-up.*2 elements/);
  assert.doesNotMatch(g.findings.join(' | '), /fade-up/);
  assert.equal(r.ok, false);
  const report = JSON.parse(readFileSync(join(projectDir, '.design', 'showroom', 'look', 'look.json'), 'utf8'));
  assert.equal(report.directions.length, 2);
});
