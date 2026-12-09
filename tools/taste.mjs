#!/usr/bin/env node
// taste-log's record (SPEC §6.8). Tom's words go to the project's .design/notes.md (verbatim, dated) and to his own
// taste record, ~/.goosebumps/taste.json, which lives outside the plugin so updates never wipe it. Run with no flags
// at the start of any design step: the briefing says what Tom already told you.
import { parseArgs } from 'node:util';
import { appendFileSync, existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { homedir } from 'node:os';
import { basename, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const HELP = `node tools/taste.mjs — what Tom told you, and where it's kept

  (no flags)   the briefing for this project: Tom's rules, this project's notes, his general notes from other
               projects, and notes that came up in two projects (propose a rule to Tom)
  --note "<Tom's exact words>" --tag <short-tag> --scope general|project [--where "<element>"]
               record a piece of feedback; general = his taste anywhere, project = only this product
  --rule "<rule>" --tag <tag> --quote "<Tom's OK>"
               a rule Tom approved (only with his words agreeing to it)
  --project <dir>   the project folder (default: the current folder)

His record lives in $GOOSEBUMPS_HOME or ~/.goosebumps/taste.json.`;

const fail = (m) => { process.stderr.write(`taste.mjs: ${m}\n`); process.exit(2); };
let o;
try {
  o = parseArgs({ options: {
    note: { type: 'string' }, tag: { type: 'string' }, scope: { type: 'string' }, where: { type: 'string' },
    rule: { type: 'string' }, quote: { type: 'string' }, project: { type: 'string' }, now: { type: 'string' }, help: { type: 'boolean' },
  }, strict: true }).values;
} catch (err) { fail(`${err.message}. Run --help.`); }
if (o.help) { process.stdout.write(HELP + '\n'); process.exit(0); }

const ROOT = resolve(fileURLToPath(new URL('..', import.meta.url))).replace(/\\/g, '/');
const HOME = process.env.GOOSEBUMPS_HOME || join(homedir(), '.goosebumps');
const RECORD = join(HOME, 'taste.json');
const project = resolve(o.project ?? process.cwd());
const projectName = basename(project);
const now = o.now ? new Date(o.now).toISOString() : new Date().toISOString();
const TAG = /^[a-z0-9][a-z0-9-]{0,39}$/;

const load = () => (existsSync(RECORD) ? JSON.parse(readFileSync(RECORD, 'utf8')) : { v: 1, notes: [], rules: [] });
const save = (t) => { mkdirSync(HOME, { recursive: true }); writeFileSync(RECORD, JSON.stringify(t, null, 2) + '\n'); };
const notesPath = join(project, '.design', 'notes.md');
const NOTES_HEAD = '# Notes\n\nLikes, dislikes, comments and corrections in the user\'s own words, oldest first (SPEC §6.8). Written by the showroom and by taste-log.\n\n';

if (o.note !== undefined) {
  const quote = o.note.trim();
  if (!quote) fail('--note needs Tom\'s words');
  if (!o.tag || !TAG.test(o.tag)) fail('--tag is a short lowercase tag like button-shape (letters, digits, hyphens)');
  if (o.scope !== 'general' && o.scope !== 'project') fail('--scope is general (his taste anywhere) or project (this product only)');
  mkdirSync(join(project, '.design'), { recursive: true });
  if (!existsSync(notesPath)) writeFileSync(notesPath, NOTES_HEAD);
  appendFileSync(notesPath, `- ${now.slice(0, 10)} · [${o.tag}${o.scope === 'general' ? ', general' : ''}]${o.where ? ` · ${o.where}` : ''}: "${quote}"\n`);
  const t = load();
  t.notes.push({ time: now, project, projectName, tag: o.tag, scope: o.scope, where: o.where ?? null, quote });
  save(t);
  process.stdout.write(`noted [${o.tag}, ${o.scope}] in .design/notes.md and ${RECORD}\n`);
  process.exit(0);
}

if (o.rule !== undefined) {
  if (!o.rule.trim()) fail('--rule needs the rule');
  if (!o.tag || !TAG.test(o.tag)) fail('--rule needs --tag');
  if (!o.quote || !o.quote.trim()) fail('a rule needs Tom\'s approval in his words: --quote "<his message>"');
  const t = load();
  t.rules = t.rules.filter((r) => r.tag !== o.tag);
  t.rules.push({ time: now, tag: o.tag, rule: o.rule.trim(), quote: o.quote.trim() });
  save(t);
  process.stdout.write(`rule [${o.tag}] saved. It applies everywhere now; to make it part of the house taste for everyone, add it to guidelines/tom.md in the repo.\n`);
  process.exit(0);
}

// The briefing.
const t = load();
const out = [`What Tom already told you (read before designing; follow it over your defaults):`, '', `House taste: ${ROOT}/guidelines/tom.md (read it), with the floor in guidelines/floor.md.`];
if (t.rules.length) {
  out.push('', 'Rules Tom approved since (they apply everywhere):');
  for (const r of t.rules) out.push(`  - [${r.tag}] ${r.rule}  (his OK: "${r.quote}", ${r.time.slice(0, 10)})`);
}
const here = existsSync(notesPath) ? readFileSync(notesPath, 'utf8').split('\n').filter((l) => l.startsWith('- ')) : [];
if (here.length) out.push('', `This project's notes (${notesPath.replace(/\\/g, '/')}), in his words:`, ...here.map((l) => `  ${l}`));
const elsewhere = t.notes.filter((n) => n.scope === 'general' && n.project !== project);
if (elsewhere.length) {
  out.push('', 'His general notes from other projects:');
  for (const n of elsewhere.slice(-30)) out.push(`  - ${n.time.slice(0, 10)} · ${n.projectName} · [${n.tag}]: "${n.quote}"`);
}
const ruled = new Set(t.rules.map((r) => r.tag));
const byTag = new Map();
for (const n of t.notes) {
  if (ruled.has(n.tag)) continue;
  if (!byTag.has(n.tag)) byTag.set(n.tag, new Set());
  byTag.get(n.tag).add(n.project);
}
const candidates = [...byTag].filter(([, ps]) => ps.size >= 2);
if (candidates.length) {
  out.push('', 'Promotion: the same note came up in more than one project. Propose a rule to Tom in one line; save it only with his OK (--rule ... --quote):');
  for (const [tag, ps] of candidates) out.push(`  - [${tag}] in ${ps.size} projects`);
}
if (!t.rules.length && !here.length && !elsewhere.length) out.push('', 'Nothing recorded yet beyond the house taste.');
process.stdout.write(out.join('\n') + '\n');
