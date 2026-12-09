// Colour schemes on every mock-up (SPEC §6.9, guidelines/color.md): each scheme has a light and a dark token set,
// and both pass the contrast floor before anyone sees them. If the game drew the accent, every scheme keeps its hue.
import { contrast, hexToOklch } from '../../roll/color.mjs';

export const KINDS = ['own', 'harmony', 'value', 'temperature', 'wild'];
export const REQUIRED = ['--bg', '--surface', '--text', '--muted', '--accent', '--on-accent', '--line'];
// [foreground, background, minimum ratio]. Text pairs need 4.5:1 (WCAG 1.4.3); the accent against the page needs
// 3:1 as a UI colour (1.4.11). An accent used for small text needs a 4.5:1 pair of its own, declared by the direction.
export const PAIRS = [
  ['--text', '--bg', 4.5], ['--text', '--surface', 4.5],
  ['--muted', '--bg', 4.5], ['--muted', '--surface', 4.5],
  ['--on-accent', '--accent', 4.5], ['--accent', '--bg', 3],
];
const HEX = /^#[0-9a-fA-F]{6}$/;
const HUE_TOLERANCE = 6;
const MIN_CHROMA = 0.04;

const hueGap = (a, b) => Math.abs(((a - b + 540) % 360) - 180);

export function checkScheme(scheme, { pairs = [], drawnHue = null } = {}) {
  const problems = [];
  for (const mode of ['light', 'dark']) {
    const t = scheme[mode];
    if (!t || typeof t !== 'object') { problems.push(`${mode}: token set missing`); continue; }
    const bad = new Set();
    for (const k of REQUIRED) {
      if (t[k] === undefined) { problems.push(`${mode}: ${k} is missing`); bad.add(k); }
    }
    for (const [k, v] of Object.entries(t)) {
      if (!/^--[a-z0-9-]+$/.test(k)) { problems.push(`${mode}: "${k}" isn't a CSS custom property name`); bad.add(k); continue; }
      if (typeof v !== 'string' || !HEX.test(v)) { problems.push(`${mode}: ${k} should be a six-digit hex like #1A2B3C, not ${JSON.stringify(v)}`); bad.add(k); }
    }
    for (const [fg, bg, min] of [...PAIRS, ...pairs]) {
      if (bad.has(fg) || bad.has(bg)) continue;
      if (t[fg] === undefined || t[bg] === undefined) { problems.push(`${mode}: pair ${fg} on ${bg} names a token that isn't set`); continue; }
      const r = contrast(t[fg], t[bg]);
      if (r < min) problems.push(`${mode}: ${fg} on ${bg} is ${r.toFixed(2)}:1 (${t[fg]} on ${t[bg]}), needs ${min}:1`);
    }
    if (drawnHue !== null && !bad.has('--accent') && t['--accent']) {
      const { c, h } = hexToOklch(t['--accent']);
      if (c < MIN_CHROMA) problems.push(`${mode}: --accent ${t['--accent']} is too grey to carry the drawn hue ${drawnHue} (chroma ${c.toFixed(3)})`);
      else if (hueGap(h, drawnHue) > HUE_TOLERANCE) problems.push(`${mode}: --accent ${t['--accent']} has hue ${h.toFixed(0)}, not the drawn hue ${drawnHue}; keep the hue and re-solve lightness and chroma (check.mjs --solve-accent)`);
    }
  }
  return problems;
}
