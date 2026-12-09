// A small but real showroom project for the tests: a seed, a drawn shortlist, one game per direction, a manifest
// and one mock-up file per direction that marks every decision its game drew.
import { mkdtempSync, mkdirSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { runRound, shortlist, loadProject } from '../../tools/roll/project.mjs';
import { solveAccent } from '../../tools/roll/color.mjs';
import { currentDraws } from '../../tools/showroom/lib/draws.mjs';

export const DICE = fileURLToPath(new URL('../../dice', import.meta.url));
export const NOW = '2026-12-09T10:00:00.000Z';
export const SECTIONS = ['hero', 'classes', 'footer'];

const neutral = (dark) => (dark
  ? { '--bg': '#141312', '--surface': '#1E1C1A', '--text': '#F2EFEA', '--muted': '#B8B2A8', '--line': '#3A3631' }
  : { '--bg': '#FAF8F5', '--surface': '#FFFFFF', '--text': '#1B1A18', '--muted': '#5C5850', '--line': '#E2DDD5' });

// A scheme whose accent is solved for its own grounds, at the drawn hue when there is one.
export function scheme(id, kind, hue = 25) {
  const set = (dark) => {
    const n = neutral(dark);
    const accent = solveAccent(hue, n['--bg']).hex;
    const onAccent = dark ? '#000000' : '#FFFFFF';
    return { ...n, '--accent': accent, '--on-accent': onAccent };
  };
  const light = set(false); const dark = set(true);
  // on-accent: whichever of black or white reads on the solved accent
  for (const s of [light, dark]) s['--on-accent'] = contrastPick(s['--accent']);
  return { id, kind, name: `${kind} scheme`, light, dark };
}

function contrastPick(hex) {
  const n = parseInt(hex.slice(1), 16);
  const lum = [16, 8, 0].map((s) => ((n >> s) & 255) / 255).map((c) => (c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4));
  const L = 0.2126 * lum[0] + 0.7152 * lum[1] + 0.0722 * lum[2];
  return (1.05 / (L + 0.05)) > ((L + 0.05) / 0.05) ? '#FFFFFF' : '#000000';
}

export function mockup({ drawn = [], extra = '', runtime = true, sections = SECTIONS } = {}) {
  const body = sections.map((s) => `<section data-gb-id="${s}"><h2>${s}</h2></section>`).join('\n');
  return `<!doctype html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>m</title></head>
<body data-gb-drawn="${drawn.join(' ')}">
${body}
${extra}
${runtime ? '<script src="/runtime/gb.js"></script>' : ''}
</body></html>`;
}

const APPROACHES = ['still', 'whole-screen opening', 'scroll scene', 'one moment', 'ambient', 'type in motion'];
const FAMILIES = ['print-and-craft', 'retro-computing', 'information', 'regional', 'motion-and-screen', 'digital-ui'];

export function makeProject({ count = 3, gate = 'direction' } = {}) {
  const projectDir = mkdtempSync(join(tmpdir(), 'gb-showroom-'));
  const sl = shortlist({ projectDir, diceDir: DICE, mode: 'show', seedPhrase: 'showroom fixture', quote: 'test fixture', now: NOW });
  const directions = [];
  mkdirSync(join(projectDir, '.design', 'showroom'), { recursive: true });
  for (let i = 1; i <= count; i++) {
    runRound({ projectDir, diceDir: DICE, args: { sections: SECTIONS, components: [], mode: 'show', pass: 'direction' }, direction: i, now: NOW });
    const game = `direction-${i}`;
    const draws = currentDraws(loadProject(projectDir).rolls.games[game].events);
    const hue = draws.accent ? draws.accent.value.hue : 25;
    const drawnMotion = draws['page-motion'] ? draws['page-motion'].value.split(':')[0] : null;
    const file = `d${i}.html`;
    writeFileSync(join(projectDir, '.design', 'showroom', file), mockup({ drawn: Object.keys(draws) }));
    const first = i === 1;
    directions.push({
      id: `d${i}`, name: `Direction ${i}`, file, game,
      card: first ? sl.cards[0].card : `Card ${i}`,
      family: first ? sl.cards[0].family : FAMILIES.filter((f) => f !== sl.cards[0].family)[i],
      fromShortlist: first,
      avoided: 'cream, serif and sage',
      pitch: 'a test direction',
      motion: { approach: drawnMotion ?? APPROACHES.filter((a) => !directions.some((x) => x.motion.approach === a))[0], idea: 'test motion' },
      schemes: [scheme('own', 'own', hue), scheme('warm', 'temperature', hue), scheme('wild', 'wild', hue)],
    });
  }
  const manifest = {
    v: 1, project: 'Test studio', gate, round: 1, sections: SECTIONS,
    feeling: { targets: { mood: 3, energy: 2, price: 5 }, anti: ['cheap'] },
    mirror: { bare: 'cream, serif and sage', atlas: 'split-flap board' },
    directions,
  };
  writeManifest(projectDir, manifest);
  return { projectDir, manifest };
}

export function writeManifest(projectDir, manifest) {
  writeFileSync(join(projectDir, '.design', 'showroom', 'manifest.json'), JSON.stringify(manifest, null, 2));
}

export function writeMockup(projectDir, file, html) {
  writeFileSync(join(projectDir, '.design', 'showroom', file), html);
}
