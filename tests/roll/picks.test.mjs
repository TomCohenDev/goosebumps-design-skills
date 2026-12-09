// The share rules of the game (SPEC §5.5): exactly the share nearest 16.6% (ties round down: never more), every
// decision equally likely, earlier draws kept when the UI grows, and the share restored after removals and vetoes.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { randomBytes } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { buildBoard } from '../../tools/roll/board.mjs';
import { targetCount, pickRound, pickReplacement } from '../../tools/roll/picks.mjs';

const template = JSON.parse(readFileSync(new URL('../../dice/decisions.json', import.meta.url), 'utf8'));
const ids = (sections, components = []) => buildBoard(template, { sections, components }).map((d) => d.id);
const names = (n, p = 's') => Array.from({ length: n }, (_, i) => `${p}${i + 1}`);
const empty = () => ({ random: new Map(), vetoed: new Set(), seen: new Set() });

// Apply a pick result to a status the way the round runner will.
function apply(status, board, result, round) {
  for (const id of result.released) status.random.delete(id);
  for (const id of result.picked) status.random.set(id, round);
  for (const id of board) status.seen.add(id);
  return status;
}

test('targetCount is the whole number nearest 16.6% of the board, rounding ties down', () => {
  assert.equal(targetCount(60), 10);
  assert.equal(targetCount(58), 10);
  assert.equal(targetCount(20), 3);
  for (let n = 1; n <= 400; n++) {
    const k = targetCount(n);
    for (const other of [k - 1, k + 1]) {
      if (other < 0) continue;
      const dk = Math.abs(k * 1000 - 166 * n);
      const dOther = Math.abs(other * 1000 - 166 * n);
      assert.ok(dk < dOther || (dk === dOther && k < other), `n=${n}: ${k} is not nearest (vs ${other})`);
    }
  }
});

test('10,000 boards of 20-200 decisions, each on a fresh seed, all land exactly on the target', () => {
  let min = Infinity; let max = 0;
  for (let i = 0; i < 10000; i++) {
    const key = randomBytes(15);
    const s = 1 + (i % 20);
    const c = i % 3;
    const board = ids(names(s), names(c, 'c'));
    min = Math.min(min, board.length); max = Math.max(max, board.length);
    const r = pickRound(key, 1, board, empty());
    assert.equal(r.picked.length, targetCount(board.length));
    assert.equal(new Set(r.picked).size, r.picked.length);
    for (const id of r.picked) assert.ok(board.includes(id));
  }
  assert.ok(min <= 22 && max >= 190, `board sizes covered ${min}-${max}`); // the smallest board is one section: 13 globals + 9
});

test('each decision on a board is equally likely to be drawn', () => {
  const board = ids(names(4), names(2, 'c'));
  const k = targetCount(board.length);
  const N = 20000;
  const counts = new Map(board.map((id) => [id, 0]));
  for (let i = 0; i < N; i++) {
    for (const id of pickRound(randomBytes(15), 1, board, empty()).picked) counts.set(id, counts.get(id) + 1);
  }
  const p = k / board.length;
  const sd = Math.sqrt(N * p * (1 - p));
  for (const [id, c] of counts) assert.ok(Math.abs(c - N * p) < 5 * sd, `${id}: ${c} vs ${(N * p).toFixed(0)}`);
});

test('the same seed and board give the same picks, whatever order the sections were listed in', () => {
  const key = randomBytes(15);
  const a = pickRound(key, 1, ids(['hero', 'faq', 'pricing']), empty()).picked;
  const b = pickRound(key, 1, ids(['pricing', 'hero', 'faq']), empty()).picked;
  assert.deepEqual([...a].sort(), [...b].sort());
});

test('a rerun on an unchanged board draws nothing new', () => {
  const key = randomBytes(15);
  const board = ids(['hero', 'faq']);
  const st = apply(empty(), board, pickRound(key, 1, board, empty()), 1);
  const again = pickRound(key, 2, board, st);
  assert.deepEqual(again.picked, []);
  assert.deepEqual(again.released, []);
});

test('when the UI grows, earlier draws stay and the share is topped up from the new decisions', () => {
  for (let i = 0; i < 300; i++) {
    const key = randomBytes(15);
    const b1 = ids(['hero', 'faq', 'pricing']);
    const st = apply(empty(), b1, pickRound(key, 1, b1, empty()), 1);
    const before = new Set(st.random.keys());
    const b2 = ids(['hero', 'faq', 'pricing', 'team', 'footer', 'press', 'blog']);
    const r2 = pickRound(key, 2, b2, st);
    for (const id of r2.picked) assert.ok(!b1.includes(id), `round 2 redrew old decision ${id}`);
    assert.deepEqual(r2.released, []);
    apply(st, b2, r2, 2);
    for (const id of before) assert.ok(st.random.has(id));
    assert.equal(st.random.size, targetCount(b2.length));
  }
});

test('after sections are removed, the share is brought back down: never more than the target', () => {
  for (let i = 0; i < 300; i++) {
    const key = randomBytes(15);
    const b1 = ids(names(8));
    const st = apply(empty(), b1, pickRound(key, 1, b1, empty()), 1);
    const b2 = ids(names(3));
    // Random decisions in removed sections leave with them.
    for (const id of [...st.random.keys()]) if (!b2.includes(id)) st.random.delete(id);
    const r2 = pickRound(key, 2, b2, st);
    apply(st, b2, r2, 2);
    assert.equal(st.random.size, targetCount(b2.length), `share after removal: ${st.random.size}/${b2.length}`);
    for (const id of r2.released) assert.ok(b2.includes(id));
  }
});

test('if the new decisions are too few, older AI decisions are drawn to reach the target', () => {
  const key = randomBytes(15);
  const b1 = ids(names(6));
  const st = apply(empty(), b1, pickRound(key, 1, b1, empty()), 1);
  // Remove everything random from the board's status, as if those sections were deleted and re-added under new names.
  st.random.clear();
  const r2 = pickRound(key, 2, b1, st);
  assert.equal(r2.picked.length, targetCount(b1.length));
});

test('vetoed decisions are never drawn again', () => {
  const key = randomBytes(15);
  const board = ids(['hero']);
  const st = empty();
  for (const id of board.slice(0, board.length - 3)) st.vetoed.add(id);
  const r = pickRound(key, 1, board, st);
  for (const id of r.picked) assert.ok(!st.vetoed.has(id));
  assert.equal(r.picked.length, Math.min(3, targetCount(board.length)));
});

test('a veto\'s replacement is deterministic, not yet random, not vetoed, and on the board', () => {
  const key = randomBytes(15);
  const board = ids(['hero', 'faq', 'pricing']);
  const st = apply(empty(), board, pickRound(key, 1, board, empty()), 1);
  const victim = [...st.random.keys()][0];
  const round = st.random.get(victim);
  st.random.delete(victim);
  st.vetoed.add(victim);
  const a = pickReplacement(key, victim, round, board, st);
  const b = pickReplacement(key, victim, round, board, st);
  assert.equal(a, b);
  assert.ok(board.includes(a));
  assert.ok(!st.random.has(a));
  assert.notEqual(a, victim);
});

test('a veto with nothing left to draw returns null', () => {
  const key = randomBytes(15);
  const board = ids(['hero']);
  const st = empty();
  for (const id of board) st.vetoed.add(id);
  assert.equal(pickReplacement(key, board[0], 1, board, st), null);
});

test('Tom\'s phrase seeds spread as evenly as os seeds', async () => {
  const { phraseSeed, seedKey } = await import('../../tools/roll/seed.mjs');
  const board = ids(names(4), names(2, 'c'));
  const k = targetCount(board.length);
  const N = 20000;
  const counts = new Map(board.map((id) => [id, 0]));
  for (let i = 0; i < N; i++) {
    const key = seedKey(phraseSeed(`tom phrase ${i}`, 'q', '2026-12-08T00:00:00.000Z'));
    for (const id of pickRound(key, 1, board, empty()).picked) counts.set(id, counts.get(id) + 1);
  }
  const p = k / board.length;
  const sd = Math.sqrt(N * p * (1 - p));
  for (const [id, c] of counts) assert.ok(Math.abs(c - N * p) < 5 * sd, `${id}: ${c} vs ${(N * p).toFixed(0)}`);
});
