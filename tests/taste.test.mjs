// taste-log's tool (SPEC §6.8): Tom's words go to the project's .design/notes.md and to his own taste record
// (~/.goosebumps/taste.json, outside the plugin so updates never wipe it). Every design step starts with the briefing.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { mkdtempSync, mkdirSync, readFileSync, writeFileSync, existsSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const TASTE = fileURLToPath(new URL('../tools/taste.mjs', import.meta.url));
const tmp = (p) => mkdtempSync(join(tmpdir(), p));
function setup() {
  const home = tmp('gb-home-');
  const a = tmp('gb-proj-a-'); const b = tmp('gb-proj-b-');
  const run = (cwd, ...args) => spawnSync(process.execPath, [TASTE, ...args], { cwd, encoding: 'utf8', env: { ...process.env, GOOSEBUMPS_HOME: home } });
  return { home, a, b, run };
}
const QUOTE = 'kill those little uppercase labels above every heading, I hate them';

test('a note lands in the project\'s notes.md in Tom\'s exact words, dated, and in his taste record', () => {
  const { home, a, run } = setup();
  const r = run(a, '--note', QUOTE, '--tag', 'eyebrow-labels', '--scope', 'general', '--now', '2026-12-09T10:00:00Z');
  assert.equal(r.status, 0, r.stderr);
  const notes = readFileSync(join(a, '.design', 'notes.md'), 'utf8');
  assert.match(notes, /2026-12-09/);
  assert.ok(notes.includes(`"${QUOTE}"`));
  assert.match(notes, /eyebrow-labels/);
  const t = JSON.parse(readFileSync(join(home, 'taste.json'), 'utf8'));
  assert.equal(t.notes[0].quote, QUOTE);
  assert.equal(t.notes[0].scope, 'general');
});

test('the briefing in another project carries general notes but not project-only ones', () => {
  const { a, b, run } = setup();
  run(a, '--note', QUOTE, '--tag', 'eyebrow-labels', '--scope', 'general');
  run(a, '--note', 'use the studio green for the buttons here', '--tag', 'button-colour', '--scope', 'project');
  const r = run(b);
  assert.equal(r.status, 0, r.stderr);
  assert.ok(r.stdout.includes(QUOTE));
  assert.ok(!r.stdout.includes('studio green'));
  assert.match(r.stdout, /guidelines\/tom\.md/);
});

test('the briefing in the same project shows its own notes, including the showroom\'s', () => {
  const { a, run } = setup();
  mkdirSync(join(a, '.design'), { recursive: true });
  writeFileSync(join(a, '.design', 'notes.md'), '# Notes\n\n- 2026-12-08 · liked Roll Up (d4) · hero: "the unrolling fern is the one"\n');
  run(a, '--note', 'use the studio green for the buttons here', '--tag', 'button-colour', '--scope', 'project');
  const r = run(a);
  assert.match(r.stdout, /the unrolling fern is the one/);
  assert.match(r.stdout, /studio green/);
});

test('the same tag in two projects becomes a promotion candidate, until Tom approves a rule', () => {
  const { a, b, run } = setup();
  run(a, '--note', 'no pill shapes, give me square corners', '--tag', 'button-shape', '--scope', 'general');
  assert.doesNotMatch(run(a).stdout, /propose/i);
  run(b, '--note', 'again with the pills. square buttons please', '--tag', 'button-shape', '--scope', 'general');
  const r = run(b);
  assert.match(r.stdout, /button-shape.*2 projects/);
  assert.match(r.stdout, /propose/i);
  const refused = run(b, '--rule', 'Buttons have square or near-square corners (radius 0-4 px); no pills.', '--tag', 'button-shape');
  assert.equal(refused.status, 2);
  assert.match(refused.stderr, /--quote/);
  const ok = run(b, '--rule', 'Buttons have square or near-square corners (radius 0-4 px); no pills.', '--tag', 'button-shape', '--quote', 'yes make it a rule');
  assert.equal(ok.status, 0, ok.stderr);
  const after = run(a).stdout;
  assert.match(after, /radius 0-4 px/);
  assert.doesNotMatch(after.split('Promotion')[1] ?? '', /button-shape/);
});

test('with nothing recorded yet, the briefing says so and still points to the house taste', () => {
  const { a, run } = setup();
  const r = run(a);
  assert.equal(r.status, 0);
  assert.match(r.stdout, /nothing recorded yet/i);
  assert.match(r.stdout, /guidelines\/tom\.md/);
  assert.equal(existsSync(join(a, '.design')), false);
});

test('a note needs words, a tag and a scope', () => {
  const { a, run } = setup();
  for (const args of [['--note', '', '--tag', 'x', '--scope', 'general'], ['--note', 'x', '--scope', 'general'], ['--note', 'x', '--tag', 'x'], ['--note', 'x', '--tag', 'Bad Tag', '--scope', 'general'], ['--note', 'x', '--tag', 'x', '--scope', 'galaxy']]) {
    assert.equal(run(a, ...args).status, 2, JSON.stringify(args));
  }
});
