// The command line: what the AI actually runs. No flag may let a caller choose a decision or a value.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { mkdtempSync, readFileSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROLL = fileURLToPath(new URL('../../tools/roll.mjs', import.meta.url));
const run = (cwd, ...args) => spawnSync(process.execPath, [ROLL, ...args], { cwd, encoding: 'utf8' });
const dir = () => mkdtempSync(join(tmpdir(), 'gb-cli-'));

test('a round from the command line prints the board and writes the logs in the current folder', () => {
  const p = dir();
  const r = run(p, '--pass', 'direction', '--mode', 'show', '--rtl', '--sections', 'hero,how-it-works,pricing,footer');
  assert.equal(r.status, 0, r.stderr);
  assert.match(r.stdout, /^seed: gb1-/m);
  assert.match(r.stdout, /board: \d+ decisions · random: \d+/);
  assert.match(r.stdout, /RANDOM/);
  assert.match(r.stdout, /appended to \.design\/rolls\.md/);
  assert.ok(readFileSync(join(p, '.design', 'rolls.md'), 'utf8').length > 0);
});

test('flags that would let a caller choose are refused', () => {
  const p = dir();
  for (const bad of [['--pick', 'hero.layout'], ['--value', 'x'], ['--set', 'accent=200'], ['--force']]) {
    const r = run(p, '--sections', 'hero', ...bad);
    assert.equal(r.status, 2, `${bad} was accepted`);
    assert.match(r.stderr, /unknown|not an option/i);
  }
});

test('--verify exits 0 on a clean log and 1 on a tampered one', () => {
  const p = dir();
  run(p, '--sections', 'hero,pricing');
  assert.equal(run(p, '--verify').status, 0);
  const f = join(p, '.design', 'rolls.md');
  writeFileSync(f, readFileSync(f, 'utf8') + '\nextra line\n');
  const v = run(p, '--verify');
  assert.equal(v.status, 1);
  assert.match(v.stdout + v.stderr, /rolls\.md/);
});

test('--seed without --quote is refused', () => {
  const r = run(dir(), '--sections', 'hero', '--seed', 'kitshn spring');
  assert.equal(r.status, 2);
  assert.match(r.stderr, /quote/);
});

test('--show prints the current board without drawing', () => {
  const p = dir();
  run(p, '--sections', 'hero');
  const before = readFileSync(join(p, '.design', 'rolls.json'), 'utf8');
  const r = run(p, '--show');
  assert.equal(r.status, 0, r.stderr);
  assert.match(r.stdout, /board: \d+ decisions/);
  assert.equal(readFileSync(join(p, '.design', 'rolls.json'), 'utf8'), before);
});

test('--help explains the rules', () => {
  const r = run(dir(), '--help');
  assert.equal(r.status, 0);
  assert.match(r.stdout, /only Tom/i);
});

test('--shortlist prints the drawn cards and the rule that goes with them', () => {
  const p = dir();
  const r = run(p, '--shortlist', '--mode', 'show', '--rtl');
  assert.equal(r.status, 0, r.stderr);
  assert.match(r.stdout, /shortlist 1/i);
  assert.match(r.stdout, /at least one direction/i);
  assert.equal((r.stdout.match(/^\s+\d\. /gm) || []).length, 6);
});
