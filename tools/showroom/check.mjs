#!/usr/bin/env node
// The showroom check (SPEC §6.9): run before showing anything. Exit 0 when ready, 1 with problems.
import { parseArgs } from 'node:util';
import { checkShowroom } from './lib/check.mjs';
import { solveAccent } from '../roll/color.mjs';

const HELP = `node tools/showroom/check.mjs [--project <dir>]
  checks .design/showroom/manifest.json and the mock-ups: counts, families, the shortlist rule, 3-5 schemes with
  light and dark sets passing contrast, the drawn accent hue, die marks, shared sections and the runtime

node tools/showroom/check.mjs --solve-accent <hue> --ground <hex> [--min 4.5]
  the most vivid accent at that hue that passes the contrast minimum on that ground, for re-solving a drawn hue
  per scheme (guidelines/color.md)`;

const fail = (msg) => { process.stderr.write(`check.mjs: ${msg}\n`); process.exit(2); };
let o;
try {
  o = parseArgs({ options: { project: { type: 'string' }, 'solve-accent': { type: 'string' }, ground: { type: 'string' }, min: { type: 'string' }, help: { type: 'boolean' } }, strict: true }).values;
} catch (err) { fail(`${err.message}. Run --help.`); }
if (o.help) { process.stdout.write(HELP + '\n'); process.exit(0); }

if (o['solve-accent'] !== undefined) {
  const hue = Number(o['solve-accent']);
  if (!Number.isFinite(hue) || hue < 0 || hue >= 360) fail('--solve-accent takes a hue from 0 to 359');
  if (!/^#[0-9a-fA-F]{6}$/.test(o.ground ?? '')) fail('--ground takes a six-digit hex like #F5F1EA');
  const a = solveAccent(hue, o.ground.toUpperCase(), o.min ? Number(o.min) : 4.5);
  if (!a) fail('no accent at that hue reaches the contrast minimum on that ground');
  process.stdout.write(`${a.hex}  (oklch ${a.l.toFixed(3)} ${a.c} ${hue}, ${a.contrast}:1 on ${o.ground.toUpperCase()})\n`);
  process.exit(0);
}

const r = checkShowroom({ projectDir: o.project ?? process.cwd() });
for (const p of r.problems) process.stdout.write(`PROBLEM: ${p}\n`);
process.stdout.write(r.ok ? `showroom check: ready (${r.manifest.directions.length} at the ${r.manifest.gate} gate)\n` : `showroom check: ${r.problems.length} problem(s)\n`);
process.exit(r.ok ? 0 : 1);
