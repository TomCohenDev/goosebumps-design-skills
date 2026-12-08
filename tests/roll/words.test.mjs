import { test } from 'node:test';
import assert from 'node:assert/strict';
import { randomBytes } from 'node:crypto';
import { fileURLToPath } from 'node:url';
import { loadDice } from '../../tools/roll/dice.mjs';
import { drawString, closestWords, soundProfile, drawWord } from '../../tools/roll/words.mjs';

const dice = loadDice(fileURLToPath(new URL('../../dice', import.meta.url)));
const key = Buffer.from('0102030405060708090a0b0c0d0e0f', 'hex');
const P = (s) => s.split(' ');

test('a drawn string has exactly the asked length, for every length from 4 to 8', () => {
  for (let n = 4; n <= 8; n++) {
    for (let i = 0; i < 200; i++) {
      const s = drawString(key, `w/${n}/${i}`, n, dice.phonemes);
      assert.equal(s.text.length, n, `${s.text} should be ${n} letters`);
      assert.match(s.text, /^[a-z]+$/);
    }
  }
});

test('a drawn string is built only from the phoneme table, and its phonemes match its parts', () => {
  const vowels = new Set(dice.phonemes.vowelPhonemes);
  for (let i = 0; i < 300; i++) {
    const s = drawString(key, `parts/${i}`, 6, dice.phonemes);
    assert.equal(s.parts.map((p) => p[1]).join(''), s.text);
    assert.deepEqual(s.parts.flatMap((p) => p[0]), s.phonemes);
    assert.ok(s.phonemes.some((p) => vowels.has(p)), `${s.text} has no vowel`);
  }
});

test('strings spread across the table: every onset appears as a first sound over many fresh seeds', () => {
  const seen = new Set();
  for (let i = 0; i < 6000; i++) {
    const s = drawString(randomBytes(15), 'spread', 6, dice.phonemes);
    seen.add(s.parts[0][1]);
  }
  for (const [, spell] of dice.phonemes.onsets) assert.ok(seen.has(spell), `onset ${spell} never drawn`);
});

test('the same key and label give the same string', () => {
  assert.deepEqual(drawString(key, 'same', 7, dice.phonemes), drawString(key, 'same', 7, dice.phonemes));
});

test('a string that is exactly a listed word\'s pronunciation finds that word at distance 0', () => {
  const sample = dice.words.filter((_, i) => i % 290 === 0).slice(0, 50);
  assert.equal(sample.length, 50);
  for (const w of sample) {
    const r = closestWords(key, 'exact', w.phones, dice);
    assert.equal(r[0].distance, 0, w.word);
    // Homophones share distance 0; the word itself must be among them.
    assert.ok(r.filter((x) => x.distance === 0).some((x) => x.word === w.word), w.word);
  }
});

test('hand-checked near misses land on the word a person would hear', () => {
  const cases = [
    ['L AE N T ER M', 'lantern'],
    ['S K AE L P EH L', 'scalpel'],
    ['T R AE V EH L', 'travel'],
    ['V EH L OW D R OW N', 'velodrome'],
    ['K AE T ER P IH L ER', 'caterpillar'],
    ['P EH NG G W IH N', 'penguin'],
  ];
  for (const [phones, expected] of cases) {
    const r = closestWords(key, 'near', P(phones), dice);
    assert.equal(r[0].word, expected, `${phones} → ${r.map((x) => x.word).join(', ')}`);
  }
});

test('closestWords returns five, ranked by distance', () => {
  const r = closestWords(key, 'five', P('V EH L OW M AA R'), dice);
  assert.equal(r.length, 5);
  for (let i = 1; i < 5; i++) assert.ok(r[i].distance >= r[i - 1].distance);
});

test('sound profile: kiki and takete read sharp and small; bouba and maluma read round and large', () => {
  const kiki = soundProfile(P('K IY K IY'), dice.phonemes);
  const takete = soundProfile(P('T AH K EY T EY'), dice.phonemes);
  const bouba = soundProfile(P('B UW B AH'), dice.phonemes);
  const maluma = soundProfile(P('M AH L UW M AH'), dice.phonemes);
  assert.equal(kiki.sharp, 1); assert.equal(kiki.size, -1);
  assert.equal(takete.sharp, 1); assert.equal(takete.size, -1);
  assert.equal(bouba.sharp, -1); assert.equal(bouba.size, 1);
  assert.equal(maluma.sharp, -1); assert.equal(maluma.size, 1);
  assert.equal(kiki.label, 'sharp, small and quick');
  assert.equal(bouba.label, 'round, large and slow');
});

test('sound profile of velomar reads round and leaning slow, as in the spec', () => {
  const p = soundProfile(P('V EH L OW M AA R'), dice.phonemes);
  assert.equal(p.sharp, -0.6);
  assert.ok(p.size > 0);
  assert.equal(p.label, 'round, leaning large and slow');
});

test('drawWord puts it together and is deterministic', () => {
  const a = drawWord(key, 'value/hero.word/0', dice, {});
  assert.deepEqual(a, drawWord(key, 'value/hero.word/0', dice, {}));
  assert.ok(a.string.length >= 4 && a.string.length <= 8);
  assert.equal(typeof a.closest, 'string');
  assert.equal(a.next.length, 4);
  assert.ok(a.profile.label);
  assert.equal(drawWord(key, 'value/hero.word/0', dice, { wordLength: 6 }).string.length, 6);
});
