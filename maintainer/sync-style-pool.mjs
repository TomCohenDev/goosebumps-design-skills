#!/usr/bin/env node
// Maintainer tool, not installed. Rewrites dice/pools/styles.json from the style atlas (guidelines/styles/), so the
// game's "style influence" draw covers every card and nothing else (SPEC §3.1 rule 6).
//
//   node maintainer/sync-style-pool.mjs
//
// Changing the pool changes the dice fingerprint, so rounds drawn before the change replay only against the old
// dice/ (SPEC §5.6). Commit the atlas change and the pool together.

import { readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const atlas = join(root, 'guidelines', 'styles');
const MODES = ['show', 'explain', 'operate', 'native'];
const entries = [];
const meta = [];
const noMode = [];
for (const f of readdirSync(atlas).filter((n) => n.endsWith('.md') && n !== 'README.md').sort()) {
  const family = f.replace(/\.md$/, '');
  const text = readFileSync(join(atlas, f), 'utf8').replace(/\r\n/g, '\n');
  for (const block of text.split(/\n## /).slice(1)) {
    const card = block.split('\n')[0].replace(/ \(added\)$/, '').trim();
    const flat = block.replace(/\n\s+/g, ' ');
    // Modes named in the card's Fits text (before Fails). A card that names none fits every mode.
    const fits = (flat.match(/\*\*Fits:\*\*([\s\S]*?)\*\*Fails:\*\*/) || [])[1] ?? '';
    let modes = MODES.filter((m) => new RegExp(`\\b${m}\\b`, 'i').test(fits));
    if (!modes.length) { noMode.push(`${family}: ${card}`); modes = [...MODES]; }
    // RTL rating from the first words of the card's RTL line.
    const rtlText = ((flat.match(/\*\*RTL:\*\*\s*(.{0,40})/) || [])[1] ?? '').toLowerCase();
    const rtl = rtlText.startsWith('poor') ? 'poor' : /^works with care|^care/.test(rtlText) ? 'care' : 'works';
    entries.push(`${card} (${family})`);
    meta.push({ card, family, modes, rtl });
  }
}
writeFileSync(join(root, 'dice', 'spaces', 'atlas.json'), `${JSON.stringify({
  about: 'Generated from guidelines/styles/ by maintainer/sync-style-pool.mjs: each card\'s surface modes (from its Fits line) and RTL rating, for shortlist draws (SPEC §3.1 rule 8).',
  cards: [],
}, null, 2).replace('"cards": []', `"cards": [\n${meta.map((m) => `    ${JSON.stringify(m)}`).join(',\n')}\n  ]`)}\n`);
if (noMode.length) console.log(`cards naming no mode (treated as fitting all): ${noMode.join('; ')}`);
const pool = {
  name: 'styles',
  status: 'generated from the style atlas by maintainer/sync-style-pool.mjs; edit the atlas, not this file',
  about: 'A style the design has to show a trace of (SPEC §3.1 rule 6). Each entry names its card and family file in guidelines/styles/.',
  entries,
};
writeFileSync(join(root, 'dice', 'pools', 'styles.json'),
  `${JSON.stringify({ ...pool, entries: [] }, null, 2).replace('"entries": []', `"entries": [\n${entries.map((e) => `    ${JSON.stringify(e)}`).join(',\n')}\n  ]`)}\n`);
console.log(`styles pool: ${entries.length} cards`);
