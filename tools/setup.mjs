#!/usr/bin/env node
// Run by the AI that sets Goosebumps up (SETUP.md), not by people. Copies each skill in skills/ into the harness's
// skills folder with $GB replaced by this folder's path, and marks each copy so updates and removal touch only ours.
import { parseArgs } from 'node:util';
import { cpSync, existsSync, mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { execFileSync } from 'node:child_process';
import { findChrome } from './showroom/lib/cdp.mjs';

const HELP = `node tools/setup.mjs --skills-dir <dir> [--check | --remove]

  (default)   copy every skill in skills/ into <dir>, with $GB set to this folder, and mark it as a Goosebumps skill
  --check     report what's set up in <dir> and what this machine is missing; changes nothing
  --remove    delete the Goosebumps skills from <dir> (only folders with the .goosebumps mark)

Never overwrites a skill folder that isn't a Goosebumps one: it stops and names it, so the person can decide.`;

const fail = (msg, code = 2) => { process.stderr.write(`setup.mjs: ${msg}\n`); process.exit(code); };
let o;
try {
  o = parseArgs({ options: { 'skills-dir': { type: 'string' }, check: { type: 'boolean' }, remove: { type: 'boolean' }, help: { type: 'boolean' } }, strict: true }).values;
} catch (err) { fail(`${err.message}. Run --help.`); }
if (o.help) { process.stdout.write(HELP + '\n'); process.exit(0); }
if (!o['skills-dir']) fail('--skills-dir <dir> is required (Claude Code: ~/.claude/skills). Run --help.');

const GB = resolve(fileURLToPath(new URL('..', import.meta.url))).replace(/\\/g, '/').replace(/\/$/, '');
const dir = resolve(o['skills-dir']);
const MARK = '.goosebumps';
const skills = readdirSync(join(GB, 'skills'), { withFileTypes: true }).filter((d) => d.isDirectory()).map((d) => d.name).sort();
const ours = (name) => existsSync(join(dir, name, MARK));
const commit = (() => { try { return execFileSync('git', ['-C', GB, 'rev-parse', '--short', 'HEAD'], { encoding: 'utf8' }).trim(); } catch { return null; } })();

if (o.check) {
  const major = Number(process.versions.node.split('.')[0]);
  const chrome = findChrome();
  const lines = [
    `Goosebumps folder ($GB): ${GB}${commit ? ` at ${commit}` : ''}`,
    `node ${process.version}: ${major >= 22 ? 'ok' : major >= 20 ? 'ok for everything except the showroom\'s look step, which needs Node 22+' : 'too old: Node 20 or newer is needed'}`,
    `browser for the showroom's look step: ${chrome ?? 'none found (Chrome, Chromium or Edge); the look step and its tests will be skipped'}`,
    `skills folder: ${dir}${existsSync(dir) ? '' : ' (doesn\'t exist yet)'}`,
    ...skills.map((s) => `${s}: ${!existsSync(join(dir, s)) ? 'not set up' : ours(s) ? `set up (${JSON.parse(readFileSync(join(dir, s, MARK), 'utf8')).commit ?? 'unknown version'})` : 'a different skill with this name is there'}`),
  ];
  process.stdout.write(lines.join('\n') + '\n');
  process.exit(0);
}

if (o.remove) {
  const removed = [];
  for (const s of skills) if (ours(s)) { rmSync(join(dir, s), { recursive: true, force: true }); removed.push(s); }
  process.stdout.write(removed.length ? `removed: ${removed.join(', ')}\n` : 'no Goosebumps skills found there\n');
  process.exit(0);
}

const conflicts = skills.filter((s) => existsSync(join(dir, s)) && !ours(s));
if (conflicts.length) fail(conflicts.map((s) => `${join(dir, s)} isn't a Goosebumps skill; nothing was changed. Ask the person whether to rename or remove it.`).join('\n'), 1);

mkdirSync(dir, { recursive: true });
const TEXT = /\.(md|txt|json|mjs|js|html|css)$/i;
function fill(path) {
  for (const e of readdirSync(path, { withFileTypes: true })) {
    const p = join(path, e.name);
    if (e.isDirectory()) fill(p);
    else if (TEXT.test(e.name)) {
      const s = readFileSync(p, 'utf8');
      if (s.includes('$GB')) writeFileSync(p, s.split('$GB').join(GB));
    }
  }
}
for (const s of skills) {
  const target = join(dir, s);
  rmSync(target, { recursive: true, force: true });
  cpSync(join(GB, 'skills', s), target, { recursive: true });
  fill(target);
  writeFileSync(join(target, MARK), JSON.stringify({ source: GB, commit, copied: new Date().toISOString() }, null, 2) + '\n');
}
process.stdout.write(`set up in ${dir}: ${skills.join(', ')}\n$GB is ${GB}. A new session picks the skills up.\n`);
