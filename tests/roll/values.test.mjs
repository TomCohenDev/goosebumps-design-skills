import { test } from 'node:test';
import assert from 'node:assert/strict';
import { randomBytes } from 'node:crypto';
import { fileURLToPath } from 'node:url';
import { loadDice } from '../../tools/roll/dice.mjs';
import { buildBoard } from '../../tools/roll/board.mjs';
import { drawValue } from '../../tools/roll/values.mjs';
import { contrast } from '../../tools/roll/color.mjs';

const dice = loadDice(fileURLToPath(new URL('../../dice', import.meta.url)));
const board = buildBoard(dice.template, { sections: ['hero'], components: ['button'] });
const D = (id) => board.find((d) => d.id === id);
const ctx = { scripts: [], grounds: { light: '#F6F4EF', dark: '#121212' } };
const key = Buffer.from('0102030405060708090a0b0c0d0e0f', 'hex');

test('every decision on the board can be drawn, deterministically', () => {
  for (const d of board) {
    const a = drawValue(key, d, dice, ctx);
    assert.deepEqual(a, drawValue(key, d, dice, ctx), d.id);
    assert.ok(a.value !== undefined, d.id);
  }
});

test('ranges stay on their step grid and inside their bounds, and spread across them', () => {
  const d = D('radius');
  const counts = new Array(29).fill(0);
  for (let i = 0; i < 5800; i++) {
    const v = drawValue(randomBytes(15), d, dice, ctx).value;
    assert.ok(Number.isInteger(v) && v >= 0 && v <= 28, `radius ${v}`);
    counts[v]++;
  }
  for (const c of counts) assert.ok(c > 120 && c < 290, `radius counts ${counts}`);
  const t = drawValue(key, D('type-scale'), dice, ctx).value;
  assert.ok(t >= 1.067 && t <= 1.618);
  assert.equal(Number(t.toFixed(3)), t);
});

test('easing curves are valid CSS cubic-bezier with x inside 0-1', () => {
  for (let i = 0; i < 500; i++) {
    const v = drawValue(randomBytes(15), D('motion-easing'), dice, ctx).value;
    const m = v.match(/^cubic-bezier\((-?[\d.]+), (-?[\d.]+), (-?[\d.]+), (-?[\d.]+)\)$/);
    assert.ok(m, v);
    assert.ok(+m[1] >= 0 && +m[1] <= 1 && +m[3] >= 0 && +m[3] <= 1, v);
  }
});

test('pool draws reach every entry', () => {
  const seen = new Set();
  for (let i = 0; i < 3000; i++) seen.add(drawValue(randomBytes(15), D('hero.layout'), dice, ctx).value);
  assert.equal(seen.size, dice.pools.layouts.entries.length);
});

test('compound decisions draw each part', () => {
  const v = drawValue(key, D('hero.entrance'), dice, ctx).value;
  assert.ok(dice.pools.entrances.entries.includes(v.kind));
  assert.ok(v.duration >= 200 && v.duration <= 900);
  assert.match(v.easing, /^cubic-bezier/);
});

test('accent hues spread evenly over the wheel and pass contrast on both grounds', () => {
  const buckets = new Array(12).fill(0);
  for (let i = 0; i < 6000; i++) {
    const v = drawValue(randomBytes(15), D('accent'), dice, ctx).value;
    assert.ok(Number.isInteger(v.hue) && v.hue >= 0 && v.hue < 360);
    buckets[Math.floor(v.hue / 30)]++;
    if (i < 300) {
      assert.ok(contrast(v.light, ctx.grounds.light) >= 4.5);
      assert.ok(contrast(v.dark, ctx.grounds.dark) >= 4.5);
    }
  }
  for (const b of buckets) assert.ok(b > 400 && b < 600, `hue buckets ${buckets}`);
});

test('fonts come from the whole catalogue', () => {
  const seen = new Set();
  for (let i = 0; i < 3000; i++) seen.add(drawValue(randomBytes(15), D('display-font'), dice, ctx).value.family);
  assert.ok(seen.size > 1200, `only ${seen.size} distinct display families in 3000 draws`);
});

test('a font missing a required script is redrawn, and the redraw is logged with the reason', () => {
  const rtl = { ...ctx, scripts: ['hebrew'] };
  let hebrew = 0;
  for (let i = 0; i < 40; i++) {
    const r = drawValue(randomBytes(15), D('display-font'), dice, rtl);
    const fam = dice.fonts.find((f) => f.family === r.value.family);
    assert.ok(fam.subsets.includes('hebrew') && fam.subsets.includes('latin'), r.value.family);
    for (const x of r.redraws) {
      assert.match(x.reason, /^missing (latin|hebrew)$/);
      const drawn = dice.fonts.find((f) => f.family === x.value);
      assert.ok(!drawn.subsets.includes(x.reason.split(' ')[1]), `${x.value} was redrawn but has ${x.reason}`);
      if (x.reason === 'missing hebrew') hebrew++;
    }
  }
  assert.ok(hebrew > 0, 'expected some Hebrew redraws to be logged');
});

test('a body font always has regular and bold and is a text face', () => {
  for (let i = 0; i < 300; i++) {
    const r = drawValue(randomBytes(15), D('body-font'), dice, ctx);
    const fam = dice.fonts.find((f) => f.family === r.value.family);
    assert.ok(['Sans Serif', 'Serif', 'Monospace'].includes(fam.category), fam.family);
    const has = (w) => fam.weights.includes(w) || (fam.wght && fam.wght[0] <= w && fam.wght[1] >= w);
    assert.ok(has(400) && has(700), fam.family);
  }
});

test('word decisions draw a word with its closest match and sound', () => {
  const v = drawValue(key, D('hero.word'), dice, ctx).value;
  assert.ok(v.string && v.closest && v.next.length === 4 && v.profile);
});
