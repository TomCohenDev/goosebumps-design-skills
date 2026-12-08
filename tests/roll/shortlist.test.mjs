// Seeded shortlists (SPEC §3.1 rule 8): cards drawn from the atlas styles that fit, to steer the search for directions.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { randomBytes } from 'node:crypto';
import { fileURLToPath } from 'node:url';
import { loadDice } from '../../tools/roll/dice.mjs';
import { drawShortlist, fittingCards } from '../../tools/roll/shortlist.mjs';

const dice = loadDice(fileURLToPath(new URL('../../dice', import.meta.url)));
const key = Buffer.from('0102030405060708090a0b0c0d0e0f', 'hex');

test('only cards that fit the surface mode, and not poor in RTL when the page is RTL', () => {
  const fit = fittingCards(dice.atlas, { mode: 'operate', rtl: true });
  assert.ok(fit.length > 20);
  for (const c of fit) assert.ok(c.modes.includes('operate') && c.rtl !== 'poor', c.card);
  for (let i = 0; i < 200; i++) {
    for (const c of drawShortlist(randomBytes(15), 1, dice.atlas, { mode: 'operate', rtl: true, count: 6 })) {
      assert.ok(fit.some((f) => f.card === c.card && f.family === c.family));
    }
  }
});

test('draws the asked number of distinct cards, deterministically', () => {
  const a = drawShortlist(key, 1, dice.atlas, { mode: 'show', rtl: false, count: 6 });
  assert.equal(a.length, 6);
  assert.equal(new Set(a.map((c) => c.card)).size, 6);
  assert.deepEqual(a, drawShortlist(key, 1, dice.atlas, { mode: 'show', rtl: false, count: 6 }));
  assert.notDeepEqual(a, drawShortlist(key, 2, dice.atlas, { mode: 'show', rtl: false, count: 6 }));
});

test('a later shortlist never repeats cards already drawn', () => {
  const first = drawShortlist(key, 1, dice.atlas, { mode: 'show', rtl: false, count: 6 });
  const second = drawShortlist(key, 2, dice.atlas, { mode: 'show', rtl: false, count: 6, exclude: first });
  for (const c of second) assert.ok(!first.some((f) => f.card === c.card));
});

test('asks for more than fit returns every fitting card', () => {
  const fit = fittingCards(dice.atlas, { mode: 'native', rtl: true });
  assert.equal(drawShortlist(key, 1, dice.atlas, { mode: 'native', rtl: true, count: 999 }).length, fit.length);
});

test('every fitting card is equally likely to be drawn', () => {
  const fit = fittingCards(dice.atlas, { mode: 'show', rtl: false });
  const counts = new Map(fit.map((c) => [c.card, 0]));
  const N = 6000;
  for (let i = 0; i < N; i++) {
    for (const c of drawShortlist(randomBytes(15), 1, dice.atlas, { mode: 'show', rtl: false, count: 6 })) counts.set(c.card, counts.get(c.card) + 1);
  }
  const p = 6 / fit.length;
  const sd = Math.sqrt(N * p * (1 - p));
  for (const [card, c] of counts) assert.ok(Math.abs(c - N * p) < 5 * sd, `${card}: ${c} vs ${(N * p).toFixed(0)}`);
});
