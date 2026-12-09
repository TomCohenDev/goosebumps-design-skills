// The setup script an AI runs (SETUP.md): copies the skills into a skills folder with $GB filled in, marks them as
// Goosebumps skills, never overwrites a skill that isn't one, and removes only its own.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { mkdtempSync, mkdirSync, readFileSync, writeFileSync, existsSync, readdirSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const ROOT = fileURLToPath(new URL('..', import.meta.url));
const SETUP = join(ROOT, 'tools', 'setup.mjs');
const run = (...args) => spawnSync(process.execPath, [SETUP, ...args], { encoding: 'utf8' });
const skillsIn = () => readdirSync(join(ROOT, 'skills'), { withFileTypes: true }).filter((d) => d.isDirectory()).map((d) => d.name);
const home = () => ROOT.replace(/\\/g, '/').replace(/\/$/, '');

test('every skill is copied with $GB replaced by this folder, and marked', () => {
  const dir = mkdtempSync(join(tmpdir(), 'gb-skills-'));
  const r = run('--skills-dir', dir);
  assert.equal(r.status, 0, r.stderr);
  for (const name of skillsIn()) {
    const md = readFileSync(join(dir, name, 'SKILL.md'), 'utf8');
    assert.ok(md.startsWith('---\n'), 'frontmatter stays first');
    assert.ok(!md.includes('$GB'), `${name} still has $GB`);
    assert.ok(md.includes(`${home()}/tools/`), `${name} points at ${home()}`);
    const mark = JSON.parse(readFileSync(join(dir, name, '.goosebumps'), 'utf8'));
    assert.equal(mark.source, home());
  }
  assert.match(r.stdout, /showroom/);
});

test('running it again updates its own skills', () => {
  const dir = mkdtempSync(join(tmpdir(), 'gb-skills-'));
  run('--skills-dir', dir);
  writeFileSync(join(dir, 'showroom', 'SKILL.md'), 'stale');
  const r = run('--skills-dir', dir);
  assert.equal(r.status, 0, r.stderr);
  assert.notEqual(readFileSync(join(dir, 'showroom', 'SKILL.md'), 'utf8'), 'stale');
});

test('a skill folder of the same name that isn\'t ours is never overwritten', () => {
  const dir = mkdtempSync(join(tmpdir(), 'gb-skills-'));
  mkdirSync(join(dir, 'showroom'));
  writeFileSync(join(dir, 'showroom', 'SKILL.md'), 'someone else\'s skill');
  const r = run('--skills-dir', dir);
  assert.equal(r.status, 1);
  assert.match(r.stderr, /showroom.*isn't a Goosebumps skill/);
  assert.equal(readFileSync(join(dir, 'showroom', 'SKILL.md'), 'utf8'), 'someone else\'s skill');
});

test('--remove takes out only the marked skills', () => {
  const dir = mkdtempSync(join(tmpdir(), 'gb-skills-'));
  run('--skills-dir', dir);
  mkdirSync(join(dir, 'other'));
  writeFileSync(join(dir, 'other', 'SKILL.md'), 'keep me');
  const r = run('--skills-dir', dir, '--remove');
  assert.equal(r.status, 0, r.stderr);
  for (const name of skillsIn()) assert.ok(!existsSync(join(dir, name)), `${name} left behind`);
  assert.ok(existsSync(join(dir, 'other', 'SKILL.md')));
});

test('--check reports what is set up and what the machine is missing, without changing anything', () => {
  const dir = mkdtempSync(join(tmpdir(), 'gb-skills-'));
  const r = run('--skills-dir', dir, '--check');
  assert.equal(r.status, 0, r.stderr);
  assert.match(r.stdout, /node/i);
  assert.match(r.stdout, /chrome|edge|chromium/i);
  assert.match(r.stdout, /showroom: not set up/);
  assert.equal(readdirSync(dir).length, 0);
});

test('a skills folder is required', () => {
  const r = run();
  assert.equal(r.status, 2);
  assert.match(r.stderr, /--skills-dir/);
});
