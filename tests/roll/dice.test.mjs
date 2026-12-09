import { test } from 'node:test';
import assert from 'node:assert/strict';
import { mkdtempSync, cpSync, readFileSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { loadDice } from '../../tools/roll/dice.mjs';

const DICE = fileURLToPath(new URL('../../dice', import.meta.url));

test('loads the template, every pool, the font snapshot, the word list and the phoneme table', () => {
  const d = loadDice(DICE);
  assert.ok(d.template.global.length > 0);
  for (const name of ['layouts', 'grounds', 'section-backgrounds', 'image-treatments', 'entrances', 'icon-styles', 'styles']) {
    assert.ok(d.pools[name]?.entries.length >= 10, name);
  }
  assert.ok(d.fonts.length > 1500);
  assert.ok(d.words.length > 10000);
  assert.ok(d.phonemes.onsets.length > 10);
  assert.match(d.fingerprint, /^[0-9a-f]{12}$/);
});

test('every pool the template refers to exists', () => {
  const d = loadDice(DICE);
  const walk = (space) => {
    if (space.type === 'pool') assert.ok(d.pools[space.pool], `missing pool ${space.pool}`);
    if (space.type === 'compound') Object.values(space.parts).forEach(walk);
  };
  for (const scope of ['global', 'section', 'component']) d.template[scope].forEach((x) => walk(x.space));
});

test('pool entries are unique', () => {
  const d = loadDice(DICE);
  for (const [name, pool] of Object.entries(d.pools)) {
    assert.equal(new Set(pool.entries).size, pool.entries.length, `duplicate in ${name}`);
  }
});

test('the fingerprint ignores line endings, so Windows and Linux checkouts agree', () => {
  const a = mkdtempSync(join(tmpdir(), 'dice-'));
  cpSync(DICE, a, { recursive: true });
  const f = join(a, 'pools', 'layouts.json');
  writeFileSync(f, readFileSync(f, 'utf8').replace(/\r?\n/g, '\r\n'));
  assert.equal(loadDice(a).fingerprint, loadDice(DICE).fingerprint);
});

test('the fingerprint changes when any dice file changes', () => {
  const a = mkdtempSync(join(tmpdir(), 'dice-'));
  cpSync(DICE, a, { recursive: true });
  const f = join(a, 'pools', 'grounds.json');
  const j = JSON.parse(readFileSync(f, 'utf8'));
  j.entries.push('a new ground');
  writeFileSync(f, JSON.stringify(j));
  assert.notEqual(loadDice(a).fingerprint, loadDice(DICE).fingerprint);
});

test('the style pool is exactly the atlas: one entry per card, naming its family file', async () => {
  const { readdirSync } = await import('node:fs');
  const atlas = fileURLToPath(new URL('../../guidelines/styles', import.meta.url));
  const expected = [];
  for (const f of readdirSync(atlas).filter((n) => n.endsWith('.md') && n !== 'README.md').sort()) {
    for (const m of readFileSync(join(atlas, f), 'utf8').matchAll(/^## (.*)$/gm)) {
      expected.push(`${m[1].replace(/ \(added\)$/, '')} (${f.replace(/\.md$/, '')})`);
    }
  }
  assert.ok(expected.length > 150);
  assert.deepEqual(loadDice(DICE).pools.styles.entries, expected);
});

test('atlas metadata covers every style card with its surface modes and RTL rating', () => {
  const d = loadDice(DICE);
  assert.equal(d.atlas.length, d.pools.styles.entries.length);
  assert.deepEqual(d.atlas.map((c) => `${c.card} (${c.family})`), d.pools.styles.entries);
  for (const c of d.atlas) {
    assert.ok(c.modes.length >= 1, `${c.card} has no modes`);
    for (const m of c.modes) assert.ok(['show', 'explain', 'operate', 'native'].includes(m), `${c.card}: ${m}`);
    assert.ok(['works', 'care', 'poor'].includes(c.rtl), `${c.card}: rtl ${c.rtl}`);
  }
  const card = (name) => d.atlas.find((c) => c.card === name);
  assert.ok(card('Precision dark SaaS (the "Linear look")').modes.includes('operate'));
  assert.ok(card('Liquid Glass (Apple, 2025)').modes.includes('native'));
  assert.ok(card('Aurora and mesh gradients').modes.includes('show'));
});

test('page motion is a global decision with real alternatives, and the fade-up rise is gone (Tom, 2026-12-09)', () => {
  const d = loadDice(DICE);
  const pm = d.template.global.find((x) => x.id === 'page-motion');
  assert.ok(pm, 'page-motion on the board');
  assert.equal(pm.space.pool, 'page-motions');
  const keys = d.pools['page-motions'].entries.map((e) => e.split(':')[0]);
  assert.ok(keys.length >= 10);
  for (const k of ['still', 'whole-screen opening', 'scroll scene', 'one moment']) assert.ok(keys.includes(k), k);
  assert.ok(!d.pools.entrances.entries.some((e) => /^rise\b/i.test(e)), 'no rise in the entrance pool');
});
