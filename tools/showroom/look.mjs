#!/usr/bin/env node
// The designer's own look (SPEC §6.9): render every mock-up, write the screenshots, report floor findings.
// Look at the sheet images (and the motion frames) before showing anything. Needs Chrome and Node 22+.
import { parseArgs } from 'node:util';
import { look } from './lib/look.mjs';

const HELP = `node tools/showroom/look.mjs [--project <dir>] [--only d1,d2] [--no-showroom]

Writes to .design/showroom/look/: <id>-sheet.png (desktop and phone, reduced-motion rest state: look at this first),
<id>-motion-0.3s.png and <id>-motion-1s.png (full motion), the single segments, showroom.png (the page the user will
see) and look.json. Exit 1 when a floor finding needs fixing.`;

const fail = (msg) => { process.stderr.write(`look.mjs: ${msg}\n`); process.exit(2); };
let o;
try {
  o = parseArgs({ options: { project: { type: 'string' }, only: { type: 'string' }, 'no-showroom': { type: 'boolean' }, help: { type: 'boolean' } }, strict: true }).values;
} catch (err) { fail(`${err.message}. Run --help.`); }
if (o.help) { process.stdout.write(HELP + '\n'); process.exit(0); }

try {
  const r = await look({ projectDir: o.project ?? process.cwd(), only: o.only ? o.only.split(',').map((s) => s.trim()) : null, showroom: !o['no-showroom'] });
  for (const d of r.directions) {
    process.stdout.write(`\n${d.id} · ${d.name}\n  look at: ${d.files[0]}\n  motion: ${d.files.filter((f) => /motion-/.test(f)).join(' , ')}\n`);
    for (const f of d.findings) process.stdout.write(`  FINDING: ${f}\n`);
    for (const n of d.notes) process.stdout.write(`  note: ${n}\n`);
  }
  if (r.showroom) process.stdout.write(`\nthe showroom page: ${r.showroom}\n`);
  process.stdout.write(r.ok ? '\nlook: no floor findings. Now look at the images yourself.\n' : '\nlook: fix the findings above, then run it again.\n');
  process.exit(r.ok ? 0 : 1);
} catch (err) { fail(err.message); }
