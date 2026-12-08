// Drawing a decision's value (SPEC §5.5 step 3): from the whole space where one exists, from a pool where not.
// A value that fails an objective floor check is redrawn (attempt + 1) and the reason is logged. Taste is not a check.
import { uniformInt } from './rng.mjs';
import { solveAccent } from './color.mjs';
import { drawWord } from './words.mjs';

const decimals = (x) => (String(x).split('.')[1] || '').length;
const TEXT_FACES = ['Sans Serif', 'Serif', 'Monospace'];

function drawSpace(key, label, space, dice, ctx) {
  switch (space.type) {
    case 'range': {
      const steps = Math.round((space.max - space.min) / space.step);
      const v = space.min + uniformInt(key, label, steps + 1) * space.step;
      return Number(v.toFixed(Math.max(decimals(space.step), decimals(space.min))));
    }
    case 'bezier': {
      const x = (part) => uniformInt(key, `${label}/${part}`, 101) / 100;
      const y = (part) => (uniformInt(key, `${label}/${part}`, 221) - 60) / 100;
      return `cubic-bezier(${x('x1')}, ${y('y1')}, ${x('x2')}, ${y('y2')})`;
    }
    case 'pool': {
      const entries = dice.pools[space.pool].entries;
      return entries[uniformInt(key, label, entries.length)];
    }
    case 'ordinal':
      return space.min + uniformInt(key, label, space.max - space.min + 1);
    case 'hue': {
      const hue = uniformInt(key, label, 360);
      return { hue, light: solveAccent(hue, ctx.grounds.light).hex, dark: solveAccent(hue, ctx.grounds.dark).hex };
    }
    case 'font': {
      const f = dice.fonts[uniformInt(key, label, dice.fonts.length)];
      return { family: f.family, category: f.category };
    }
    case 'word':
      return drawWord(key, label, dice, ctx);
    case 'compound': {
      const out = {};
      for (const part of Object.keys(space.parts).sort()) out[part] = drawSpace(key, `${label}/${part}`, space.parts[part], dice, ctx);
      return out;
    }
    default:
      throw new Error(`unknown space type ${space.type}`);
  }
}

// Returns the reason a value fails the floor, or null.
function floorCheck(space, value, dice, ctx) {
  if (space.type !== 'font') return null;
  const f = dice.fonts.find((x) => x.family === value.family);
  for (const script of ['latin', ...ctx.scripts]) {
    if (!f.subsets.includes(script)) return `missing ${script}`;
  }
  if (space.role === 'body') {
    if (!TEXT_FACES.includes(f.category)) return `${f.category.toLowerCase()} face at body size`;
    const has = (w) => f.weights.includes(w) || (f.wght && f.wght[0] <= w && f.wght[1] >= w);
    if (!has(400) || !has(700)) return 'no regular and bold weights';
  }
  return null;
}

export function drawValue(key, decision, dice, ctx) {
  const redraws = [];
  for (let attempt = 0; attempt < 100000; attempt++) {
    const value = drawSpace(key, `value/${decision.id}/${attempt}`, decision.space, dice, ctx);
    const reason = floorCheck(decision.space, value, dice, ctx);
    if (!reason) return { value, redraws };
    redraws.push({ attempt, value: value.family ?? value, reason });
  }
  throw new Error(`no value for ${decision.id} passes the floor`);
}
