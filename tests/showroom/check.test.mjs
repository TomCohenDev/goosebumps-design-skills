// The showroom check (SPEC §6.9): what has to be true before a showroom is shown to anyone.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { checkShowroom } from '../../tools/showroom/lib/check.mjs';
import { checkScheme } from '../../tools/showroom/lib/scheme.mjs';
import { currentDraws } from '../../tools/showroom/lib/draws.mjs';
import { loadProject } from '../../tools/roll/project.mjs';
import { makeProject, writeManifest, writeMockup, mockup, scheme } from './helpers.mjs';

const has = (r, re) => r.problems.some((p) => re.test(p));
const clone = (x) => JSON.parse(JSON.stringify(x));

test('a well-formed showroom passes', () => {
  const { projectDir } = makeProject();
  const r = checkShowroom({ projectDir });
  assert.deepEqual(r.problems, []);
  assert.equal(r.ok, true);
});

test('no manifest is a problem, not a crash', async () => {
  const { mkdtempSync } = await import('node:fs');
  const { tmpdir } = await import('node:os');
  const r = checkShowroom({ projectDir: mkdtempSync(join(tmpdir(), 'gb-empty-')) });
  assert.equal(r.ok, false);
  assert.ok(has(r, /manifest\.json/));
});

test('the direction gate needs 3-6 directions, each on its own game and from its own family', () => {
  const { projectDir, manifest } = makeProject();
  const two = clone(manifest); two.directions = two.directions.slice(0, 2);
  writeManifest(projectDir, two);
  assert.ok(has(checkShowroom({ projectDir }), /3-6 directions/));

  const sameGame = clone(manifest); sameGame.directions[2].game = sameGame.directions[1].game;
  writeManifest(projectDir, sameGame);
  assert.ok(has(checkShowroom({ projectDir }), /own game/));

  const noGame = clone(manifest); delete noGame.directions[1].game;
  writeManifest(projectDir, noGame);
  assert.ok(has(checkShowroom({ projectDir }), /d2.*game/));

  const sameFamily = clone(manifest); sameFamily.directions[2].family = sameFamily.directions[1].family;
  writeManifest(projectDir, sameFamily);
  assert.ok(has(checkShowroom({ projectDir }), /same family/));
});

test('at least one direction has to come from a card on the drawn shortlist', () => {
  const { projectDir, manifest } = makeProject();
  const m = clone(manifest);
  m.directions[0].fromShortlist = false;
  writeManifest(projectDir, m);
  assert.ok(has(checkShowroom({ projectDir }), /shortlist/));
  m.directions[0].fromShortlist = true; m.directions[0].card = 'A card that was never drawn';
  writeManifest(projectDir, m);
  assert.ok(has(checkShowroom({ projectDir }), /isn't on the drawn shortlist/));
});

test('each direction names the obvious answer it avoided and its atlas card', () => {
  const { projectDir, manifest } = makeProject();
  const m = clone(manifest); delete m.directions[1].avoided; delete m.directions[2].card;
  writeManifest(projectDir, m);
  const r = checkShowroom({ projectDir });
  assert.ok(has(r, /d2.*avoided/));
  assert.ok(has(r, /d3.*card/));
});

test('a direction needs 3-5 schemes with "own" among them and no kind twice', () => {
  const { projectDir, manifest } = makeProject();
  const m = clone(manifest);
  m.directions[0].schemes = m.directions[0].schemes.slice(0, 2);
  writeManifest(projectDir, m);
  assert.ok(has(checkShowroom({ projectDir }), /d1.*3-5 colour schemes/));
  const n = clone(manifest);
  n.directions[1].schemes = [scheme('a', 'harmony'), scheme('b', 'value'), scheme('c', 'wild')];
  writeManifest(projectDir, n);
  assert.ok(has(checkShowroom({ projectDir }), /d2.*own/));
  const k = clone(manifest);
  k.directions[2].schemes[2].kind = 'temperature';
  writeManifest(projectDir, k);
  assert.ok(has(checkShowroom({ projectDir }), /d3.*temperature.*twice/));
});

test('every scheme passes contrast in light and in dark, and the failing pair is named with its ratio', () => {
  const ok = scheme('own', 'own', 200);
  assert.deepEqual(checkScheme(ok), []);
  const bad = clone(ok);
  bad.dark['--muted'] = '#4A4743';
  const p = checkScheme(bad);
  assert.equal(p.length >= 1, true);
  assert.match(p[0], /dark.*--muted on --bg.*\d\.\d\d:1.*4\.5/);
  const btn = clone(ok); btn.light['--on-accent'] = btn.light['--accent'];
  assert.match(checkScheme(btn).join('\n'), /light.*--on-accent on --accent/);
});

test('a scheme needs every required token as a six-digit hex', () => {
  const s = scheme('own', 'own');
  delete s.light['--surface'];
  s.dark['--text'] = 'white';
  const p = checkScheme(s).join('\n');
  assert.match(p, /light.*--surface.*missing/);
  assert.match(p, /dark.*--text.*hex/);
});

test('extra pairs a direction declares are checked too', () => {
  const s = scheme('own', 'own');
  s.light['--ink-2'] = '#BBBBBB'; s.dark['--ink-2'] = '#BBBBBB';
  const p = checkScheme(s, { pairs: [['--ink-2', '--bg', 4.5]] });
  assert.match(p.join('\n'), /light.*--ink-2 on --bg/);
});

test('when the game drew the accent, every scheme keeps that hue', () => {
  const s = scheme('own', 'own', 140);
  assert.deepEqual(checkScheme(s, { drawnHue: 140 }), []);
  assert.match(checkScheme(s, { drawnHue: 300 }).join('\n'), /drawn hue 300/);
  const grey = scheme('own', 'own', 140);
  grey.light['--accent'] = '#595959';
  assert.match(checkScheme(grey, { drawnHue: 140 }).join('\n'), /too grey/);
});

test('every decision the direction\'s game drew carries a die mark, and nothing else does', () => {
  const { projectDir, manifest } = makeProject();
  const d = manifest.directions[0];
  const drawn = Object.keys(currentDraws(loadProject(projectDir).rolls.games[d.game].events));
  assert.ok(drawn.length > 0);
  writeMockup(projectDir, d.file, mockup({ drawn: drawn.slice(1) }));
  assert.ok(has(checkShowroom({ projectDir }), new RegExp(`d1.*${drawn[0].replace('.', '\\.')}.*die mark`)));
  writeMockup(projectDir, d.file, mockup({ drawn: [...drawn, 'hero.press'].filter((x, i, a) => a.indexOf(x) === i) }));
  const r = checkShowroom({ projectDir });
  if (!drawn.includes('hero.press')) assert.ok(has(r, /d1.*hero\.press.*wasn't drawn/));
});

test('a mock-up loads the showroom runtime and marks every shared section for comments and mixing', () => {
  const { projectDir, manifest } = makeProject();
  const d = manifest.directions[1];
  const drawn = Object.keys(currentDraws(loadProject(projectDir).rolls.games[d.game].events));
  writeMockup(projectDir, d.file, mockup({ drawn, runtime: false }));
  assert.ok(has(checkShowroom({ projectDir }), /d2.*runtime/));
  writeMockup(projectDir, d.file, mockup({ drawn, sections: ['hero', 'footer'] }));
  assert.ok(has(checkShowroom({ projectDir }), /d2.*classes/));
});

test('a mock-up file outside .design/showroom or missing is refused', () => {
  const { projectDir, manifest } = makeProject();
  const m = clone(manifest);
  m.directions[0].file = '../seed';
  m.directions[1].file = 'nope.html';
  writeManifest(projectDir, m);
  const r = checkShowroom({ projectDir });
  assert.ok(has(r, /d1.*file name/));
  assert.ok(has(r, /d2.*nope\.html.*missing/));
});

test('feeling targets and panel ratings stay on the ten 1-7 axes', () => {
  const { projectDir, manifest } = makeProject();
  const m = clone(manifest);
  m.feeling.targets.vibe = 4;
  m.feeling.targets.mood = 9;
  m.directions[0].schemes[0].panel = { energy: 0 };
  writeManifest(projectDir, m);
  const r = checkShowroom({ projectDir });
  assert.ok(has(r, /vibe/));
  assert.ok(has(r, /mood.*1-7/));
  assert.ok(has(r, /d1.*panel.*energy/));
});

test('the goosebump gate takes 2-3 finalists and doesn\'t need five schemes', () => {
  const { projectDir, manifest } = makeProject();
  const m = clone(manifest);
  m.gate = 'goosebump';
  m.directions = m.directions.slice(0, 2).map((d) => ({ ...d, schemes: d.schemes.slice(0, 1) }));
  writeManifest(projectDir, m);
  assert.deepEqual(checkShowroom({ projectDir }).problems, []);
});

test('the check reads the manifest file as it is on disk (no caching)', () => {
  const { projectDir } = makeProject();
  const path = join(projectDir, '.design', 'showroom', 'manifest.json');
  assert.ok(readFileSync(path, 'utf8').includes('"gate": "direction"'));
  writeManifest(projectDir, { v: 1, gate: 'nonsense', directions: [] });
  assert.ok(has(checkShowroom({ projectDir }), /gate/));
});

test('marks inside HTML comments don\'t count', () => {
  const { projectDir, manifest } = makeProject();
  const d = manifest.directions[0];
  const drawn = Object.keys(currentDraws(loadProject(projectDir).rolls.games[d.game].events));
  writeMockup(projectDir, d.file, mockup({ drawn, extra: '<!-- e.g. data-gb-drawn="made.up" data-gb-id="x" <script src="/runtime/gb.js"></script> -->' }));
  assert.deepEqual(checkShowroom({ projectDir }).problems, []);
  writeMockup(projectDir, d.file, mockup({ drawn: [], runtime: false, extra: `<!-- data-gb-drawn="${drawn.join(' ')}" <script src="/runtime/gb.js"></script> -->` }));
  const r = checkShowroom({ projectDir });
  assert.ok(has(r, /d1.*runtime/));
  assert.ok(has(r, /d1.*die mark/));
});

test('ids and marks count only on real elements, not in CSS selectors or scripts', () => {
  const { projectDir, manifest } = makeProject();
  const d = manifest.directions[0];
  const drawn = Object.keys(currentDraws(loadProject(projectDir).rolls.games[d.game].events));
  const html = mockup({ drawn, sections: ['hero', 'footer'], extra: `<style>[data-gb-id="classes"] { color: red; }</style><script>document.querySelector('[data-gb-drawn="x.y"]')</script>` });
  writeMockup(projectDir, d.file, html);
  const r = checkShowroom({ projectDir });
  assert.ok(has(r, /d1.*data-gb-id="classes"/));
  assert.ok(!has(r, /x\.y/));
});

test('each direction names its motion approach, and no two directions share one', () => {
  const { projectDir, manifest } = makeProject();
  const m = clone(manifest);
  delete m.directions[0].motion;
  writeManifest(projectDir, m);
  assert.ok(has(checkShowroom({ projectDir }), /d1.*motion/));
  const same = clone(manifest);
  same.directions[2].motion = { ...same.directions[1].motion };
  writeManifest(projectDir, same);
  assert.ok(has(checkShowroom({ projectDir }), /d3.*same motion approach as d2/));
  const bad = clone(manifest);
  bad.directions[0].motion = { approach: 'fade up everything', idea: 'x' };
  writeManifest(projectDir, bad);
  assert.ok(has(checkShowroom({ projectDir }), /d1.*fade up everything.*one of/));
});

test('the direction gate records the mirror test: what a bare agent and an atlas agent answered', () => {
  const { projectDir, manifest } = makeProject();
  const m = clone(manifest);
  delete m.mirror;
  writeManifest(projectDir, m);
  assert.ok(has(checkShowroom({ projectDir }), /mirror/));
  m.mirror = { bare: 'quiet linen', atlas: '' };
  writeManifest(projectDir, m);
  assert.ok(has(checkShowroom({ projectDir }), /mirror.*atlas/));
});
