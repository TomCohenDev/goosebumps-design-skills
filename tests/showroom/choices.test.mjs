// Where the user's choices go (SPEC §6.9): .design/choices.json, read back by the agent without being told,
// and likes, dislikes and comments copied into .design/notes.md in the user's words.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
import { join } from 'node:path';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { addEvent, readChoices, summarise, aiPick } from '../../tools/showroom/lib/choices.mjs';
import { makeProject, NOW } from './helpers.mjs';

const CLI = fileURLToPath(new URL('../../tools/showroom/choices.mjs', import.meta.url));
const el = { id: 'hero', selector: '[data-gb-id="hero"] > h2', text: 'hero' };

test('a pick is saved with the gate, the round and the time', () => {
  const { projectDir } = makeProject();
  const e = addEvent(projectDir, { type: 'pick', direction: 'd2', scheme: 'warm', mode: 'dark' }, { now: NOW });
  assert.equal(e.gate, 'direction');
  assert.equal(e.round, 1);
  assert.equal(e.by, 'user');
  const c = readChoices(projectDir);
  assert.equal(c.events.length, 1);
  assert.equal(c.events[0].time, NOW);
});

test('events that don\'t fit the showroom are refused', () => {
  const { projectDir } = makeProject();
  const bad = [
    { type: 'delete-everything' },
    { type: 'pick', direction: 'd9', scheme: 'own', mode: 'light' },
    { type: 'pick', direction: 'd1', scheme: 'nope', mode: 'light' },
    { type: 'pick', direction: 'd1', scheme: 'own', mode: 'sepia' },
    { type: 'comment', direction: 'd1', element: el, text: '' },
    { type: 'comment', direction: 'd1', element: el, text: 'x'.repeat(5000) },
    { type: 'like', direction: 'd1', element: { id: 'hero', selector: 'x'.repeat(1000) } },
    { type: 'mix', sections: { hero: 'd1', pricing: 'd2' }, tokens: {} },
    { type: 'mix', sections: { hero: 'd1' }, tokens: { colour: { direction: 'd2', scheme: 'zzz' } } },
    { type: 'ai-pick', direction: 'd1', scheme: 'own', why: 'because' },
  ];
  for (const b of bad) assert.throws(() => addEvent(projectDir, b, { now: NOW }), Error, JSON.stringify(b));
  assert.equal(readChoices(projectDir).events.length, 0);
});

test('likes, dislikes and comments also go to notes.md in the user\'s own words', () => {
  const { projectDir } = makeProject();
  addEvent(projectDir, { type: 'like', direction: 'd1', element: el }, { now: NOW });
  addEvent(projectDir, { type: 'comment', direction: 'd2', element: el, text: 'the hero feels like a bank, make it breathe' }, { now: NOW });
  addEvent(projectDir, { type: 'dislike', direction: 'd3', note: 'too loud' }, { now: NOW });
  const notes = readFileSync(join(projectDir, '.design', 'notes.md'), 'utf8');
  assert.match(notes, /2026-12-09/);
  assert.match(notes, /liked.*Direction 1.*hero/i);
  assert.ok(notes.includes('"the hero feels like a bank, make it breathe"'));
  assert.match(notes, /disliked.*Direction 3.*"too loud"/i);
});

test('the summary gives the current decision per gate, newest wins, and flags what is new', () => {
  const { projectDir } = makeProject();
  addEvent(projectDir, { type: 'pick', direction: 'd1', scheme: 'own', mode: 'light' }, { now: NOW });
  addEvent(projectDir, { type: 'mix', sections: { hero: 'd2', classes: 'd1', footer: 'd1' }, tokens: { type: 'd3', colour: { direction: 'd1', scheme: 'wild' } } }, { now: NOW });
  addEvent(projectDir, { type: 'comment', direction: 'd2', element: el, text: 'love the slow ease' }, { now: NOW });
  const s = summarise(projectDir);
  assert.match(s, /direction gate/i);
  assert.match(s, /mix/i);
  assert.doesNotMatch(s.split('Earlier')[0], /^\s*Decision: pick/m);
  assert.match(s, /hero from d2 "Direction 2"/);
  assert.match(s, /type from d3/);
  assert.match(s, /love the slow ease/);
  assert.match(s, /3 new/);
});

test('reading marks the events as seen; peeking doesn\'t', () => {
  const { projectDir } = makeProject();
  addEvent(projectDir, { type: 'pick', direction: 'd1', scheme: 'own', mode: 'light' }, { now: NOW });
  const peek = spawnSync(process.execPath, [CLI, '--peek'], { cwd: projectDir, encoding: 'utf8' });
  assert.equal(peek.status, 0, peek.stderr);
  assert.match(peek.stdout, /1 new/);
  const read = spawnSync(process.execPath, [CLI], { cwd: projectDir, encoding: 'utf8' });
  assert.match(read.stdout, /1 new/);
  const again = spawnSync(process.execPath, [CLI], { cwd: projectDir, encoding: 'utf8' });
  assert.match(again.stdout, /nothing new/);
});

test('no choices yet says so plainly', () => {
  const { projectDir } = makeProject();
  const r = spawnSync(process.execPath, [CLI], { cwd: projectDir, encoding: 'utf8' });
  assert.equal(r.status, 0);
  assert.match(r.stdout, /no choices yet/i);
  assert.equal(existsSync(join(projectDir, '.design', 'choices.json')), false);
});

test('the AI picks only after the user said "you choose", and has to say why', () => {
  const { projectDir } = makeProject();
  assert.throws(() => aiPick(projectDir, { direction: 'd1', scheme: 'own', mode: 'light', why: 'best fit' }, { now: NOW }), /you choose/);
  addEvent(projectDir, { type: 'you-choose' }, { now: NOW });
  assert.throws(() => aiPick(projectDir, { direction: 'd1', scheme: 'own', mode: 'light', why: '' }, { now: NOW }), /why/);
  const e = aiPick(projectDir, { direction: 'd1', scheme: 'own', mode: 'light', why: 'closest to the calm 2 target' }, { now: NOW });
  assert.equal(e.by, 'ai');
  assert.throws(() => aiPick(projectDir, { direction: 'd2', scheme: 'own', mode: 'light', why: 'changed my mind' }, { now: NOW }), /you choose/);
  assert.match(summarise(projectDir), /AI picked d1.*closest to the calm 2 target/);
});

test('the AI pick from the command line', () => {
  const { projectDir } = makeProject();
  addEvent(projectDir, { type: 'you-choose' }, { now: NOW });
  const r = spawnSync(process.execPath, [CLI, '--ai-pick', 'd3', '--scheme', 'warm', '--why', 'warmest of the three'], { cwd: projectDir, encoding: 'utf8' });
  assert.equal(r.status, 0, r.stderr);
  assert.equal(readChoices(projectDir).events.at(-1).type, 'ai-pick');
});

test('the feeling gate saves slider positions and anti-feelings', () => {
  const { projectDir } = makeProject();
  addEvent(projectDir, { type: 'feeling', gate: 'feeling', targets: { mood: 2, energy: 3 }, anti: ['cheap', 'clinical'] }, { now: NOW });
  assert.throws(() => addEvent(projectDir, { type: 'feeling', gate: 'feeling', targets: { mood: 8 }, anti: [] }, { now: NOW }));
  assert.match(summarise(projectDir), /mood 2.*energy 3/);
  assert.match(summarise(projectDir), /never: cheap, clinical/);
});
