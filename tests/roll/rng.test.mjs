import { test } from 'node:test';
import assert from 'node:assert/strict';
import { randomBytes } from 'node:crypto';
import { hmac, uniformInt, score, subKey } from '../../tools/roll/rng.mjs';

const key = Buffer.from('000102030405060708090a0b0c0d0e', 'hex');

test('hmac is deterministic for the same key and label', () => {
  assert.deepEqual(hmac(key, 'value/accent/0'), hmac(key, 'value/accent/0'));
  assert.equal(hmac(key, 'x').length, 32);
});

test('different labels and different keys give different output', () => {
  assert.notDeepEqual(hmac(key, 'value/accent/0'), hmac(key, 'value/accent/1'));
  assert.notDeepEqual(hmac(key, 'a'), hmac(Buffer.from('ff', 'hex'), 'a'));
});

test('uniformInt stays in range, including n = 1 and large n', () => {
  for (let i = 0; i < 2000; i++) {
    const v = uniformInt(key, `t/${i}`, 7);
    assert.ok(Number.isInteger(v) && v >= 0 && v < 7);
  }
  assert.equal(uniformInt(key, 'one', 1), 0);
  const big = uniformInt(key, 'big', 2 ** 40);
  assert.ok(big >= 0 && big < 2 ** 40);
  assert.throws(() => uniformInt(key, 'zero', 0));
});

test('uniformInt is unbiased: chi-square over 10 buckets across 50,000 fresh keys', () => {
  const n = 10;
  const counts = new Array(n).fill(0);
  const N = 50000;
  for (let i = 0; i < N; i++) counts[uniformInt(randomBytes(15), 'bucket', n)]++;
  const e = N / n;
  const chi = counts.reduce((s, c) => s + (c - e) ** 2 / e, 0);
  // 9 degrees of freedom: p = 0.001 critical value is 27.88.
  assert.ok(chi < 27.88, `chi-square ${chi.toFixed(2)} too high: ${counts}`);
});

test('uniformInt spreads a non-power-of-two range evenly (n = 3)', () => {
  const counts = [0, 0, 0];
  for (let i = 0; i < 30000; i++) counts[uniformInt(key, `three/${i}`, 3)]++;
  for (const c of counts) assert.ok(Math.abs(c - 10000) < 400, `counts ${counts}`);
});

test('score is a 64-char hex string and orders like the underlying bytes', () => {
  const s = score(key, 'pick/1/hero.layout');
  assert.match(s, /^[0-9a-f]{64}$/);
  assert.equal(s, hmac(key, 'pick/1/hero.layout').toString('hex'));
});

test('subKey derives a stable 32-byte key distinct from the parent', () => {
  const k = subKey(key, 'direction/2');
  assert.equal(k.length, 32);
  assert.deepEqual(k, subKey(key, 'direction/2'));
  assert.notDeepEqual(k, subKey(key, 'direction/3'));
});
