#!/usr/bin/env node
// The 16.6% game (SPEC §5.5-5.7). Dependency-free; no network; nothing the AI types can choose a decision or a value.
import { parseArgs } from 'node:util';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { runRound, veto, reseed, verify, show, productSeed, shortlist } from './roll/project.mjs';

const HELP = `node tools/roll.mjs — the 16.6% game

Play a round (run from the project folder; state goes in .design/):
  --sections a,b,c        the page's sections (required for a round)
  --components x,y        its components
  --mode show|explain|operate|native     surface mode (default show)
  --pass <name>           label for the log, e.g. direction or build
  --scripts hebrew,...    scripts every font must cover; --rtl adds hebrew
  --ground <hex>          light ground for the accent's contrast (default #FFFFFF)
  --dark-ground <hex>     dark ground (default #121212)
  --direction <n>         play showroom direction n on its own sub-seed
  --word-length <n>       length of drawn strings, only when Tom sets it (default: drawn, 4-8)

Tom's moves (only Tom can make these; quote his message):
  --seed "<phrase>" --quote "<Tom's message>"     his phrase as the project seed (first round only)
  --veto <decision> --quote "<Tom's message>"     hand a random decision back to the AI; a replacement is drawn
  --reseed --quote "<Tom's message>" [--seed "<phrase>"]   new seed; the whole board is redrawn

Shortlist (before choosing directions):
  --shortlist [--mode m] [--rtl] [--count n]   draw atlas cards that fit; at least one direction must use one
  --shortlist --another --quote "<Tom's message>"   a new set, never repeating earlier cards (Tom asks)

Checks:
  --show                  print the current board without drawing
  --verify                recompute every draw from the seed and check .design/rolls.md
  --product-seed <element>  a stable 32-bit seed for randomness inside the product
  --dice <dir>            use another copy of dice/ (to verify old rounds)

Rules: the AI never makes up a seed, never reruns to fish for other draws (reruns give the same draws), and never
asks for a reseed or a veto on its own. Only Tom vetoes. The floor is the only reason a value is redrawn.`;

const options = {
  sections: { type: 'string' }, components: { type: 'string' }, mode: { type: 'string' }, pass: { type: 'string' },
  scripts: { type: 'string' }, rtl: { type: 'boolean' }, ground: { type: 'string' }, 'dark-ground': { type: 'string' },
  direction: { type: 'string' }, 'word-length': { type: 'string' },
  seed: { type: 'string' }, quote: { type: 'string' }, veto: { type: 'string' }, reseed: { type: 'boolean' },
  shortlist: { type: 'boolean' }, another: { type: 'boolean' }, count: { type: 'string' },
  show: { type: 'boolean' }, verify: { type: 'boolean' }, 'product-seed': { type: 'string' },
  dice: { type: 'string' }, project: { type: 'string' }, help: { type: 'boolean' },
};

function fail(message, code = 2) {
  process.stderr.write(`roll.mjs: ${message}\n`);
  process.exit(code);
}

let o;
try {
  o = parseArgs({ options, strict: true, allowPositionals: false }).values;
} catch (err) {
  fail(`${err.message}: not an option of roll.mjs. Run --help.`);
}

if (o.help) { process.stdout.write(HELP + '\n'); process.exit(0); }

const projectDir = o.project ?? process.cwd();
const diceDir = o.dice ?? join(dirname(fileURLToPath(import.meta.url)), '..', 'dice');
const list = (s) => (s ? s.split(',').map((x) => x.trim()).filter(Boolean) : []);
const int = (s, name) => {
  if (s === undefined) return undefined;
  const n = Number(s);
  if (!Number.isInteger(n) || n < 1) fail(`--${name} must be a whole number from 1`);
  return n;
};
const direction = int(o.direction, 'direction');

try {
  if (o.verify) {
    const v = verify({ projectDir, diceDir });
    for (const n of v.notes) process.stdout.write(`note: ${n}\n`);
    for (const p of v.problems) process.stdout.write(`PROBLEM: ${p}\n`);
    process.stdout.write(v.ok ? 'verify: every draw matches the seed, and rolls.md matches the record\n' : `verify: ${v.problems.length} problem(s)\n`);
    process.exit(v.ok ? 0 : 1);
  }
  if (o['product-seed']) {
    process.stdout.write(`${productSeed({ projectDir, element: o['product-seed'] })}\n`);
    process.exit(0);
  }
  if (o.shortlist) {
    const r = shortlist({
      projectDir, diceDir, mode: o.mode ?? 'show', rtl: Boolean(o.rtl || list(o.scripts).includes('hebrew')),
      count: int(o.count, 'count') ?? 6, another: Boolean(o.another), quote: o.quote, seedPhrase: o.seed,
    });
    const lines = [`shortlist ${r.n}${r.event ? '' : ' (already drawn; only Tom can ask for another)'}`];
    r.cards.forEach((c, i) => lines.push(`  ${i + 1}. ${c.card}  (guidelines/styles/${c.family}.md)`));
    lines.push('Rule: at least one direction shown to Tom comes from a card on this list, and directions still come from different families.');
    lines.push(r.event ? '→ logged in .design/rolls.md' : '→ nothing new drawn');
    process.stdout.write(`${lines.join('\n')}\n`);
    process.exit(0);
  }
  if (o.show) {
    const t = show({ projectDir, diceDir, direction });
    process.stdout.write((t ?? 'no rounds yet') + '\n');
    process.exit(0);
  }
  if (o.veto) {
    const r = veto({ projectDir, diceDir, id: o.veto, quote: o.quote, direction });
    process.stdout.write(`${r.table}\n→ veto logged in .design/rolls.md\n`);
    process.exit(0);
  }
  if (o.reseed) {
    const r = reseed({ projectDir, diceDir, quote: o.quote, seedPhrase: o.seed, direction });
    process.stdout.write(`${r.table}\n→ reseeded; appended to .design/rolls.md\n`);
    process.exit(0);
  }
  if (!o.sections) fail('a round needs --sections. Run --help.');
  if (o.seed !== undefined && !o.quote) fail('--seed needs Tom\'s message quoted with --quote');
  const scripts = [...list(o.scripts), ...(o.rtl ? ['hebrew'] : [])];
  const args = {
    sections: list(o.sections), components: list(o.components), mode: o.mode, pass: o.pass, scripts,
    ground: o.ground, darkGround: o['dark-ground'], wordLength: int(o['word-length'], 'word-length'),
  };
  const r = runRound({ projectDir, diceDir, args, direction, seedPhrase: o.seed, quote: o.quote });
  const share = r.event ? r.event.share : null;
  process.stdout.write(`${r.table}\n${r.event
    ? `→ appended to .design/rolls.md (running share ${((100 * share.random) / share.board).toFixed(1)}%)`
    : '→ board unchanged: nothing drawn, nothing logged'}\n`);
} catch (err) {
  fail(err.message);
}
