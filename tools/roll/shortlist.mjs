// Seeded shortlists (SPEC §3.1 rule 8). The script draws cards from the atlas styles that fit the surface, and at
// least one direction shown to Tom must come from a drawn card. Chance in the search, so runs of the same brief stop
// agreeing on one answer; the 16.6% game still runs on the UI's decisions.
import { score } from './rng.mjs';

export function fittingCards(atlas, { mode, rtl }) {
  return atlas.filter((c) => c.modes.includes(mode) && !(rtl && c.rtl === 'poor'));
}

export function drawShortlist(key, n, atlas, { mode, rtl, count = 6, exclude = [] }) {
  const out = new Set(exclude.map((c) => `${c.card}|${c.family}`));
  return fittingCards(atlas, { mode, rtl })
    .filter((c) => !out.has(`${c.card}|${c.family}`))
    .map((c) => [score(key, `shortlist/${n}/${c.family}/${c.card}`), c])
    .sort((a, b) => (a[0] < b[0] ? -1 : 1))
    .slice(0, count)
    .map(([, c]) => ({ card: c.card, family: c.family }));
}
