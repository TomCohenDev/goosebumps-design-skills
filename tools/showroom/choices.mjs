#!/usr/bin/env node
// What the user decided in the showroom (SPEC §6.9). Run it at the start of every design step, from the project folder.
import { parseArgs } from 'node:util';
import { summarise, aiPick } from './lib/choices.mjs';

const HELP = `node tools/showroom/choices.mjs — read the user's showroom choices

  (no flags)        print every decision, like, dislike and comment, flag what's new, and mark it as read
  --peek            the same without marking anything as read
  --ai-pick <id> --scheme <id> [--mode light|dark] --why "<reason>"
                    only after the user's latest decision is "you choose": the AI's pick, with its reason
  --project <dir>   the project folder (default: the current folder)`;

const fail = (msg) => { process.stderr.write(`choices.mjs: ${msg}\n`); process.exit(2); };
let o;
try {
  o = parseArgs({
    options: {
      peek: { type: 'boolean' }, 'ai-pick': { type: 'string' }, scheme: { type: 'string' }, mode: { type: 'string' },
      why: { type: 'string' }, project: { type: 'string' }, help: { type: 'boolean' },
    },
    strict: true, allowPositionals: false,
  }).values;
} catch (err) { fail(`${err.message}. Run --help.`); }
if (o.help) { process.stdout.write(HELP + '\n'); process.exit(0); }
const projectDir = o.project ?? process.cwd();

try {
  if (o['ai-pick']) {
    const e = aiPick(projectDir, { direction: o['ai-pick'], scheme: o.scheme, mode: o.mode ?? 'light', why: o.why });
    process.stdout.write(`AI pick saved: ${e.direction}, scheme ${e.scheme} (${e.mode}). Tell the user what you picked and why.\n`);
    process.exit(0);
  }
  process.stdout.write(summarise(projectDir, { markRead: !o.peek }) + '\n');
} catch (err) { fail(err.message); }
