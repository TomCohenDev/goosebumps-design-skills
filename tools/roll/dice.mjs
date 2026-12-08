// Loads dice/: the decision template, the pools and the snapshots of whole spaces, plus a fingerprint of all of it
// so the log can tell whether a round can still be replayed exactly (SPEC §5.6).
import { readFileSync, readdirSync, statSync } from 'node:fs';
import { join, relative, sep } from 'node:path';
import { createHash } from 'node:crypto';

const text = (p) => readFileSync(p, 'utf8').replace(/\r\n/g, '\n');
const json = (p) => JSON.parse(text(p));

function files(dir) {
  const out = [];
  for (const name of readdirSync(dir)) {
    const p = join(dir, name);
    if (statSync(p).isDirectory()) out.push(...files(p));
    else out.push(p);
  }
  return out;
}

export function fingerprint(dir) {
  const h = createHash('sha256');
  const all = files(dir).map((p) => [relative(dir, p).split(sep).join('/'), p]).sort((a, b) => (a[0] < b[0] ? -1 : 1));
  for (const [rel, p] of all) h.update(rel).update('\0').update(text(p)).update('\0');
  return h.digest('hex').slice(0, 12);
}

export function loadDice(dir) {
  const template = json(join(dir, 'decisions.json'));
  const pools = {};
  for (const name of readdirSync(join(dir, 'pools')).filter((n) => n.endsWith('.json')).sort()) {
    const pool = json(join(dir, 'pools', name));
    pools[pool.name] = pool;
  }
  const fontSnap = json(join(dir, 'spaces', 'fonts.json'));
  const fonts = fontSnap.families.map(([family, category, subsets, weights, italic, wght]) =>
    ({ family, category, subsets, weights, italic, wght }));
  const words = [];
  for (const line of text(join(dir, 'spaces', 'words.tsv')).split('\n')) {
    if (!line || line.startsWith('#')) continue;
    const [word, tags, phones] = line.split('\t');
    words.push({ word, tags: tags.split(','), phones: phones.split(' ') });
  }
  const phonemes = json(join(dir, 'spaces', 'phonemes.json'));
  const atlas = json(join(dir, 'spaces', 'atlas.json')).cards;
  return { dir, template, pools, fonts, fontsFetched: fontSnap.fetched, words, phonemes, atlas, fingerprint: fingerprint(dir) };
}
