#!/usr/bin/env node
// Maintainer tool, not installed. Rebuilds the dated snapshots in dice/spaces/ from their public sources.
// This is the only script in the repo that touches the network; tools/roll.mjs never does.
//
//   node maintainer/build-spaces.mjs <download-dir>
//
// <download-dir> must already hold the three downloads (fetch them yourself, then check the hashes it prints):
//   fonts.json     https://fonts.google.com/metadata/fonts
//   cmudict.dict   https://raw.githubusercontent.com/cmusphinx/cmudict/<commit>/cmudict.dict
//   wn/            https://wordnetcode.princeton.edu/wn3.1.dict.tar.gz, unpacked so wn/data.noun exists
//
// Changing a snapshot changes the dice fingerprint, so old rounds no longer replay against the new files
// (SPEC §5.6). Commit snapshot changes on their own, with the date in the message.

import { readFileSync, writeFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const src = process.argv[2];
if (!src) { console.error('usage: node maintainer/build-spaces.mjs <download-dir>'); process.exit(2); }
const out = join(dirname(fileURLToPath(import.meta.url)), '..', 'dice', 'spaces');
const sha = (p) => createHash('sha256').update(readFileSync(p)).digest('hex');

// ---- Fonts: every family in the Google Fonts catalogue, nothing curated out. ----
let raw = readFileSync(join(src, 'fonts.json'), 'utf8');
if (raw.startsWith(")]}'")) raw = raw.slice(4);
const list = JSON.parse(raw).familyMetadataList;
const families = list.map((f) => {
  const keys = Object.keys(f.fonts);
  const weights = [...new Set(keys.filter((k) => !k.endsWith('i')).map(Number))].sort((a, b) => a - b);
  const wght = (f.axes || []).find((a) => a.tag === 'wght');
  return [
    f.family,
    f.category,
    f.subsets.filter((s) => s !== 'menu').sort(),
    weights,
    keys.some((k) => k.endsWith('i')),
    wght ? [wght.min, wght.max] : null,
  ];
}).sort((a, b) => (a[0] < b[0] ? -1 : a[0] > b[0] ? 1 : 0));
const today = new Date().toISOString().slice(0, 10);
const head = JSON.stringify({
  source: 'https://fonts.google.com/metadata/fonts',
  fetched: today,
  sha256: sha(join(src, 'fonts.json')),
  fields: ['family', 'category', 'subsets', 'weights', 'italic', 'wghtAxis'],
});
writeFileSync(join(out, 'fonts.json'),
  `${head.slice(0, -1)},"families":[\n${families.map((f) => JSON.stringify(f)).join(',\n')}\n]}\n`);
console.log(`fonts: ${families.length} families`);

// ---- Words: concrete nouns and action verbs from WordNet 3.1 that CMUdict can pronounce. ----
// WordNet lexicographer files kept (wndb(5)): things you can see, touch, eat, visit, or do with your body.
const NOUN_FILES = new Map([[5, 'animal'], [6, 'artifact'], [8, 'body'], [11, 'event'], [13, 'food'], [15, 'location'],
  [17, 'object'], [18, 'person'], [19, 'phenomenon'], [20, 'plant'], [25, 'shape'], [27, 'substance']]);
const VERB_FILES = new Map([[29, 'body'], [30, 'change'], [33, 'competition'], [34, 'consumption'], [35, 'contact'],
  [36, 'creation'], [38, 'motion'], [39, 'perception'], [43, 'weather']]);

const cmu = new Map();
for (const line of readFileSync(join(src, 'cmudict.dict'), 'utf8').split('\n')) {
  const m = line.match(/^([a-z]+) ([A-Z0-9 ]+?)\s*(#.*)?$/);
  if (m && !cmu.has(m[1])) cmu.set(m[1], m[2].replace(/[0-9]/g, ''));
}

const words = new Map();
for (const [pos, files] of [['n', NOUN_FILES], ['v', VERB_FILES]]) {
  const file = join(src, 'wn', pos === 'n' ? 'data.noun' : 'data.verb');
  for (const line of readFileSync(file, 'utf8').split('\n')) {
    if (!line || line[0] === ' ') continue;
    const p = line.split(' ');
    const lexfile = Number(p[1]);
    if (!files.has(lexfile)) continue;
    const count = parseInt(p[3], 16);
    for (let i = 0; i < count; i++) {
      const w = p[4 + i * 2].replace(/\(.*\)$/, '');
      if (!/^[a-z]+$/.test(w) || w.length < 3 || !cmu.has(w)) continue;
      const prev = words.get(w);
      const tag = `${pos}.${files.get(lexfile)}`;
      if (!prev) words.set(w, { phones: cmu.get(w), tags: new Set([tag]) });
      else prev.tags.add(tag);
    }
  }
}
const rows = [...words.entries()].sort((a, b) => (a[0] < b[0] ? -1 : 1))
  .map(([w, { phones, tags }]) => `${w}\t${[...tags].sort().join(',')}\t${phones}`);
writeFileSync(join(out, 'words.tsv'), [
  '# Concrete English nouns and action verbs with their pronunciations.',
  `# Built ${today} by maintainer/build-spaces.mjs from WordNet 3.1 (sha256 ${sha(join(src, 'wn', 'data.noun')).slice(0, 16)}… data.noun)`,
  `# and CMUdict (sha256 ${sha(join(src, 'cmudict.dict')).slice(0, 16)}… cmudict.dict). Licences: NOTICE.md.`,
  '# word<TAB>wordnet-categories<TAB>ARPAbet phonemes, stress removed',
  ...rows,
].join('\n') + '\n');
console.log(`words: ${rows.length}`);
console.log('source hashes (record these in sources.json):');
for (const f of ['fonts.json', 'cmudict.dict', join('wn', 'data.noun'), join('wn', 'data.verb')]) {
  console.log(`  ${f}  ${sha(join(src, f))}`);
}
