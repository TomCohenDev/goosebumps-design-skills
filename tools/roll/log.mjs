// How draws are written down: one-line summaries of values, the terminal table, and .design/rolls.md.
// rolls.md is rendered from rolls.json alone, so --verify can check it was never edited by hand.
import { seedName } from './seed.mjs';

const unit = (space, v) => `${v}${space.unit && space.unit !== 'x' ? space.unit : space.unit === 'x' ? '×' : ''}`;

export function formatValue(space, value) {
  switch (space.type) {
    case 'range': return unit(space, value);
    case 'ordinal': return String(value);
    case 'bezier': return value;
    case 'pool': return `pools/${space.pool}: "${value}"`;
    case 'hue': return `hue ${value.hue}° → ${value.light} on light · ${value.dark} on dark`;
    case 'font': return `"${value.family}" (${value.category.toLowerCase()})`;
    case 'word': return `"${value.string}" → ${value.closest} (${value.profile.label}) · also: ${value.next.join(', ')}`;
    case 'compound':
      return Object.keys(space.parts).sort()
        .map((k) => `${k} ${space.parts[k].type === 'pool' ? value[k] : formatValue(space.parts[k], value[k])}`).join(' · ');
    default: return JSON.stringify(value);
  }
}

export function formatRedraws(redraws) {
  if (!redraws.length) return '';
  const counts = {};
  for (const r of redraws) counts[r.reason] = (counts[r.reason] || 0) + 1;
  const parts = Object.entries(counts).sort((a, b) => b[1] - a[1]).map(([why, n]) => (n > 1 ? `${why} ×${n}` : why));
  return `redrawn ${redraws.length}× (${parts.join(', ')})`;
}

const pct = (a, b) => `${((100 * a) / b).toFixed(1)}%`;
const esc = (s) => String(s).replace(/\|/g, '\\|');
const when = (iso) => `${iso.slice(0, 10)} ${iso.slice(11, 16)} UTC`;

// The latest draw for every decision that is random now.
export function currentDraws(events, status) {
  const out = new Map();
  for (const e of events) {
    if (e.type === 'round') for (const [id, d] of Object.entries(e.draws)) out.set(id, d);
    if (e.type === 'veto' && e.replacement) out.set(e.replacement, e.draw);
  }
  for (const id of [...out.keys()]) if (!status.random.has(id)) out.delete(id);
  return out;
}

export function table({ seed, fingerprint, version, status, events }) {
  const board = status.board ?? [];
  const draws = currentDraws(events, status);
  const width = Math.max(10, ...board.map((id) => id.length)) + 2;
  const lines = [
    `seed: ${seedName(seed)} (${seed.source}, ${seed.created.slice(0, 10)}) · dice: ${fingerprint} · roll.mjs ${version}`,
    `board: ${board.length} decisions · random: ${status.random.size} (${pct(status.random.size, board.length)}, nearest to 16.6%)`,
  ];
  for (const id of board) {
    const d = draws.get(id);
    const tag = d ? 'RANDOM' : status.vetoed.has(id) ? 'VETOED' : 'AI';
    const extra = d ? `  ${d.text}${d.redraws.length ? `  (${formatRedraws(d.redraws)})` : ''}` : '';
    lines.push(`${id.padEnd(width)}${tag}${extra}`);
  }
  return lines.join('\n');
}

export function render(rolls, seedFile) {
  const out = [
    '# Rolls',
    '',
    'The log of the 16.6% game (SPEC §5.5). Written by `tools/roll.mjs`; don\'t edit it by hand.',
    '`node tools/roll.mjs --verify` recomputes every draw from the seed and checks this file.',
    '',
    `**Seed:** ${seedName(seedFile.current)} (${seedFile.current.source}, ${seedFile.current.created.slice(0, 10)})` +
      (seedFile.current.source === 'tom' ? `, from Tom: "${esc(seedFile.current.quote)}"` : ''),
  ];
  for (const p of seedFile.previous) {
    out.push(`**Earlier seed:** ${seedName(p.seed)} (${p.seed.source}), retired ${p.retired.slice(0, 10)}. Tom: "${esc(p.quote)}"`);
  }
  for (const s of rolls.shortlists ?? []) {
    out.push('', `## Shortlist ${s.n} · ${when(s.time)} · mode ${s.args.mode}${s.args.rtl ? ' · RTL' : ''}`, '');
    if (s.quote) out.push(`Another round, asked for by Tom: "${esc(s.quote)}"`, '');
    out.push(`seed ${s.seed} · dice ${s.dice} · roll.mjs ${s.roll}`, '');
    s.cards.forEach((c, i) => out.push(`${i + 1}. ${c.card} (\`guidelines/styles/${c.family}.md\`)`));
    out.push('', 'At least one direction shown to Tom comes from a card on this list (SPEC §3.1 rule 8).');
  }
  for (const game of Object.keys(rolls.games).sort((a, b) => (a === 'main' ? -1 : b === 'main' ? 1 : a < b ? -1 : 1))) {
    out.push('', `## ${game === 'main' ? 'Main game' : `Showroom ${game.replace('-', ' ')}`}`);
    for (const e of rolls.games[game].events) {
      out.push('');
      if (e.type === 'round') {
        const a = e.args;
        out.push(`### Round ${e.n} · ${when(e.time)}${a.pass ? ` · pass ${a.pass}` : ''} · mode ${a.mode}`);
        if (e.reseed) out.push('', `Reseeded from ${e.reseed.from} to ${e.reseed.to}. Tom: "${esc(e.reseed.quote)}"`);
        out.push('', `seed ${e.seed} · dice ${e.dice} · roll.mjs ${e.roll} · sections ${a.sections.join(', ')}` +
          (a.components.length ? ` · components ${a.components.join(', ')}` : '') +
          (a.scripts.length ? ` · scripts ${a.scripts.join(', ')}` : '') +
          ` · grounds ${a.ground} / ${a.darkGround}` + (a.wordLength ? ` · word length ${a.wordLength}` : ''));
        if (e.picked.length) {
          out.push('', '| Decision | Drawn | Floor redraws |', '|---|---|---|');
          for (const id of e.picked) {
            const d = e.draws[id];
            out.push(`| ${id} | ${d ? esc(d.text) : '(no draw recorded)'} | ${d ? esc(formatRedraws(d.redraws ?? [])) : ''} |`);
          }
        } else {
          out.push('', 'Nothing new drawn.');
        }
        if (e.left.length) out.push('', `Left with their sections: ${e.left.join(', ')}.`);
        if (e.released.length) out.push('', `Handed back to the AI to stay at 16.6%: ${e.released.join(', ')}.`);
      } else if (e.type === 'veto') {
        out.push(`### Veto · ${when(e.time)}`, '', `Tom: "${esc(e.quote)}"`, '');
        out.push(`${e.id} goes back to the AI. ` + (e.replacement
          ? `Replacement: ${e.replacement} → ${esc(e.draw.text)}${e.draw.redraws.length ? ` (${esc(formatRedraws(e.draw.redraws))})` : ''}`
          : 'Nothing left to draw in its place.'));
      }
      out.push('', `Running share: ${e.share.random} of ${e.share.board} (${pct(e.share.random, e.share.board)})`);
    }
  }
  return out.join('\n') + '\n';
}
