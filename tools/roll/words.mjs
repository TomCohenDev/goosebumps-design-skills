// Drawn words (SPEC §5.7): a random pronounceable string, the listed word that sounds closest to it, and the
// string's sound profile. The script finds the closest word; the AI only builds an idea from it.
import { uniformInt, score } from './rng.mjs';

export function drawString(key, label, n, ph) {
  const firstOnsets = ph.firstSyllableMayStartWithVowel ? [[[], ''], ...ph.onsets] : ph.onsets;
  for (let attempt = 0; attempt < 10000; attempt++) {
    const parts = [];
    let text = '';
    for (let i = 0; text.length < n; i++) {
      const at = `${label}/${attempt}/${i}`;
      const onsets = i === 0 ? firstOnsets : ph.onsets;
      const syllable = [
        onsets[uniformInt(key, `${at}/onset`, onsets.length)],
        ph.vowels[uniformInt(key, `${at}/vowel`, ph.vowels.length)],
        ph.codas[uniformInt(key, `${at}/coda`, ph.codas.length)],
      ];
      for (const part of syllable) {
        if (!part[1]) continue;
        parts.push(part);
        text += part[1];
      }
    }
    if (text.length === n) return { text, parts, phonemes: parts.flatMap((p) => p[0]) };
  }
  throw new Error(`couldn't build a ${n}-letter string`);
}

function substitutionCost(a, b, ph, vowels) {
  if (a === b) return 0;
  const va = vowels.has(a); const vb = vowels.has(b);
  if (va && vb) return ph.costs.vowelForVowel;
  if (va || vb) return ph.costs.vowelForConsonant;
  const fa = ph.consonants[a]; const fb = ph.consonants[b];
  if (!fa || !fb) return ph.costs.consonantForConsonant;
  if (fa[0] === fb[0] && fa[2] === fb[2] && fa[1] !== fb[1]) return ph.costs.voicingOnly;
  if (fa[0] === fb[0]) return ph.costs.sameManner;
  return ph.costs.consonantForConsonant;
}

export function phoneticDistance(a, b, ph, vowels = new Set(ph.vowelPhonemes)) {
  let prev = Array.from({ length: b.length + 1 }, (_, j) => j * ph.costs.insert);
  for (let i = 1; i <= a.length; i++) {
    const cur = [i * ph.costs.delete];
    for (let j = 1; j <= b.length; j++) {
      cur[j] = Math.min(
        prev[j] + ph.costs.delete,
        cur[j - 1] + ph.costs.insert,
        prev[j - 1] + substitutionCost(a[i - 1], b[j - 1], ph, vowels),
      );
    }
    prev = cur;
  }
  return Math.round(prev[b.length] * 1000) / 1000;
}

// The five listed words that sound closest, ties broken by the seed.
export function closestWords(key, label, phones, dice) {
  const ph = dice.phonemes;
  const vowels = new Set(ph.vowelPhonemes);
  const scored = dice.words.map((w) => ({ word: w.word, distance: phoneticDistance(phones, w.phones, ph, vowels) }));
  scored.sort((x, y) => x.distance - y.distance);
  const cut = scored[Math.min(4, scored.length - 1)].distance;
  const near = scored.filter((x) => x.distance <= cut)
    .map((x) => ({ ...x, tie: score(key, `${label}/tie/${x.word}`) }))
    .sort((x, y) => x.distance - y.distance || (x.tie < y.tie ? -1 : 1));
  return near.slice(0, 5).map(({ word, distance }) => ({ word, distance }));
}

function axis(plus, minus) {
  return plus + minus ? Math.round(((plus - minus) / (plus + minus)) * 100) / 100 : 0;
}

function words(v, pos, neg, mid) {
  if (v >= 0.5) return pos;
  if (v <= -0.5) return neg;
  if (v >= 0.2) return `leaning ${pos}`;
  if (v <= -0.2) return `leaning ${neg}`;
  return mid;
}

export function soundProfile(phones, ph) {
  const s = ph.soundSymbolism;
  const count = (list) => phones.filter((p) => list.includes(p)).length;
  const sharp = axis(count(s.sharp), count(s.round));
  const size = axis(count(s.large), count(s.small));
  const label = `${words(sharp, 'sharp', 'round', 'neither sharp nor round')}, ${words(size, 'large and slow', 'small and quick', 'medium')}`;
  return { sharp, size, label };
}

export function drawWord(key, label, dice, ctx = {}) {
  const n = ctx.wordLength ?? 4 + uniformInt(key, `${label}/length`, 5);
  const s = drawString(key, `${label}/string`, n, dice.phonemes);
  const top = closestWords(key, `${label}/closest`, s.phonemes, dice);
  return {
    string: s.text,
    phonemes: s.phonemes.join(' '),
    closest: top[0].word,
    distance: top[0].distance,
    next: top.slice(1).map((x) => x.word),
    profile: soundProfile(s.phonemes, dice.phonemes),
  };
}
