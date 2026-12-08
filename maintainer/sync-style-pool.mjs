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
const entries = [];
for (const f of readdirSync(atlas).filter((n) => n.endsWith('.md') && n !== 'README.md').sort()) {
  for (const m of readFileSync(join(atlas, f), 'utf8').matchAll(/^## (.*)$/gm)) {
    entries.push(`${m[1].replace(/ \(added\)$/, '').trim()} (${f.replace(/\.md$/, '')})`);
  }
}
const pool = {
  name: 'styles',
  status: 'generated from the style atlas by maintainer/sync-style-pool.mjs; edit the atlas, not this file',
  about: 'A style the design has to show a trace of (SPEC §3.1 rule 6). Each entry names its card and family file in guidelines/styles/.',
  entries,
};
writeFileSync(join(root, 'dice', 'pools', 'styles.json'),
  `${JSON.stringify({ ...pool, entries: [] }, null, 2).replace('"entries": []', `"entries": [\n${entries.map((e) => `    ${JSON.stringify(e)}`).join(',\n')}\n  ]`)}\n`);
console.log(`styles pool: ${entries.length} cards`);
