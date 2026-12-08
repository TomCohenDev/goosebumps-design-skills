import { test } from 'node:test';
import assert from 'node:assert/strict';
import { newOsSeed, phraseSeed, seedKey, encodeCode, decodeCode, seedName } from '../../tools/roll/seed.mjs';

const NOW = '2026-12-08T10:00:00.000Z';

test('an os seed has 120 bits shown as gb1- plus six groups of four', () => {
  const s = newOsSeed(NOW);
  assert.equal(s.v, 1);
  assert.equal(s.source, 'os');
  assert.equal(s.created, NOW);
  assert.match(s.code, /^gb1(-[0-9a-hjkmnp-tv-z]{4}){6}$/);
});

test('two os seeds differ', () => {
  assert.notEqual(newOsSeed(NOW).code, newOsSeed(NOW).code);
});

test('codes round-trip to the same 15 bytes', () => {
  const bytes = Buffer.from('00ff10203040506070809aabbccdde', 'hex');
  const code = encodeCode(bytes);
  assert.deepEqual(decodeCode(code), bytes);
});

test('decoding is forgiving about case and look-alike letters, strict about length and prefix', () => {
  const code = encodeCode(Buffer.from('0102030405060708090a0b0c0d0e0f', 'hex'));
  assert.deepEqual(decodeCode(code.toUpperCase()), decodeCode(code));
  assert.throws(() => decodeCode('gb1-abcd'));
  assert.throws(() => decodeCode(code.replace('gb1', 'gb9')));
});

test('the key of an os seed is its decoded bytes', () => {
  const s = newOsSeed(NOW);
  assert.deepEqual(seedKey(s), decodeCode(s.code));
});

test('a phrase seed is Tom\'s, keeps his quote, and hashes the phrase', () => {
  const s = phraseSeed('  kitshn spring ', 'use the seed "kitshn spring"', NOW);
  assert.equal(s.source, 'tom');
  assert.equal(s.phrase, 'kitshn spring');
  assert.equal(s.quote, 'use the seed "kitshn spring"');
  assert.equal(seedKey(s).length, 32);
  assert.deepEqual(seedKey(s), seedKey(phraseSeed('kitshn spring', 'q', NOW)));
  assert.notDeepEqual(seedKey(s), seedKey(phraseSeed('kitshn summer', 'q', NOW)));
});

test('a phrase seed needs a phrase and Tom\'s quote', () => {
  assert.throws(() => phraseSeed('', 'q', NOW));
  assert.throws(() => phraseSeed('kitshn', '', NOW));
});

test('seedName shows the code or the quoted phrase', () => {
  const os = newOsSeed(NOW);
  assert.equal(seedName(os), os.code);
  assert.equal(seedName(phraseSeed('kitshn spring', 'q', NOW)), '"kitshn spring"');
});
