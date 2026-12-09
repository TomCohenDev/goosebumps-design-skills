// The user's choices (SPEC §6.9): every pick, mix, like, dislike and pinned comment goes to .design/choices.json, and
// likes, dislikes and comments also go to .design/notes.md in the user's own words (taste-log, §6.8). The agent
// reads them back with tools/showroom/choices.mjs at the start of every step, so nothing has to be retyped.
import { existsSync, mkdirSync, readFileSync, writeFileSync, appendFileSync } from 'node:fs';
import { join } from 'node:path';
import { readManifest, AXES, GATES } from './check.mjs';

const MAX_TEXT = 2000;
const DECISIONS = new Set(['pick', 'mix', 'you-choose', 'ai-pick', 'another-round', 'approve', 'skip-gate', 'feeling']);
export const USER_TYPES = ['pick', 'mix', 'like', 'dislike', 'comment', 'you-choose', 'another-round', 'approve', 'skip-gate', 'feeling'];
export const TOKEN_GROUPS = ['colour', 'type', 'shape', 'motion'];

const paths = (projectDir) => ({
  dir: join(projectDir, '.design'),
  json: join(projectDir, '.design', 'choices.json'),
  notes: join(projectDir, '.design', 'notes.md'),
});

export function readChoices(projectDir) {
  const p = paths(projectDir).json;
  return existsSync(p) ? JSON.parse(readFileSync(p, 'utf8')) : { v: 1, events: [], read: 0 };
}

function writeChoices(projectDir, c) {
  const P = paths(projectDir);
  mkdirSync(P.dir, { recursive: true });
  writeFileSync(P.json, JSON.stringify(c, null, 2) + '\n');
}

const str = (v, name, { required = false, max = MAX_TEXT } = {}) => {
  if (v === undefined || v === null || v === '') {
    if (required) throw new Error(`${name} is required`);
    return undefined;
  }
  if (typeof v !== 'string') throw new Error(`${name} should be text`);
  if (v.length > max) throw new Error(`${name} is longer than ${max} characters`);
  return v;
};

function direction(m, id, name = 'direction') {
  const d = m.directions?.find((x) => x.id === id);
  if (!d) throw new Error(`${name} ${JSON.stringify(id)} isn't in the showroom`);
  return d;
}

function schemeOf(d, id) {
  if (!d.schemes?.some((s) => s.id === id)) throw new Error(`scheme ${JSON.stringify(id)} isn't one of ${d.id}'s schemes`);
  return id;
}

const mode = (v) => {
  if (v !== 'light' && v !== 'dark') throw new Error('mode is light or dark');
  return v;
};

function element(v) {
  if (v === undefined) return undefined;
  if (!v || typeof v !== 'object') throw new Error('element should be an object');
  return {
    id: str(v.id, 'element.id', { max: 60 }),
    selector: str(v.selector, 'element.selector', { max: 400 }),
    text: str(v.text, 'element.text', { max: 200 }),
  };
}

// Returns a clean copy of the event with only known fields, or throws.
export function validateEvent(ev, m) {
  if (!ev || typeof ev !== 'object') throw new Error('an event is an object');
  const out = { type: ev.type };
  switch (ev.type) {
    case 'pick': {
      const d = direction(m, ev.direction);
      Object.assign(out, { direction: d.id, scheme: schemeOf(d, ev.scheme), mode: mode(ev.mode) });
      break;
    }
    case 'ai-pick': {
      const d = direction(m, ev.direction);
      Object.assign(out, { direction: d.id, scheme: schemeOf(d, ev.scheme), mode: mode(ev.mode ?? 'light'), why: str(ev.why, 'why', { required: true }) });
      break;
    }
    case 'mix': {
      const sections = ev.sections ?? {};
      const tokens = ev.tokens ?? {};
      if (typeof sections !== 'object' || typeof tokens !== 'object') throw new Error('mix needs sections and tokens objects');
      const known = new Set(m.sections ?? []);
      out.sections = {};
      for (const [s, id] of Object.entries(sections)) {
        if (!known.has(s)) throw new Error(`section ${JSON.stringify(s)} isn't one of ${[...known].join(', ')}`);
        out.sections[s] = direction(m, id, `section ${s}'s direction`).id;
      }
      out.tokens = {};
      for (const [g, v] of Object.entries(tokens)) {
        if (!TOKEN_GROUPS.includes(g)) throw new Error(`token group ${JSON.stringify(g)} isn't one of ${TOKEN_GROUPS.join(', ')}`);
        if (g === 'colour') {
          const d = direction(m, v?.direction, 'colour direction');
          out.tokens.colour = { direction: d.id, scheme: schemeOf(d, v.scheme), mode: mode(v.mode ?? 'light') };
        } else out.tokens[g] = direction(m, v, `${g} direction`).id;
      }
      if (!Object.keys(out.sections).length && !Object.keys(out.tokens).length) throw new Error('an empty mix');
      out.note = str(ev.note, 'note');
      break;
    }
    case 'like': case 'dislike':
      out.direction = direction(m, ev.direction).id;
      out.element = element(ev.element);
      out.note = str(ev.note, 'note');
      out.scheme = ev.scheme === undefined ? undefined : schemeOf(direction(m, ev.direction), ev.scheme);
      break;
    case 'comment':
      out.direction = direction(m, ev.direction).id;
      out.element = element(ev.element);
      if (!out.element) throw new Error('a comment is pinned to an element');
      out.text = str(ev.text, 'text', { required: true });
      out.scheme = ev.scheme === undefined ? undefined : schemeOf(direction(m, ev.direction), ev.scheme);
      break;
    case 'approve':
      out.direction = direction(m, ev.direction).id;
      out.note = str(ev.note, 'note');
      break;
    case 'you-choose': case 'another-round':
      out.note = str(ev.note, 'note');
      break;
    case 'skip-gate':
      if (!GATES[ev.gate]) throw new Error(`gate ${JSON.stringify(ev.gate)} unknown`);
      out.note = str(ev.note, 'note');
      break;
    case 'feeling': {
      out.targets = {};
      for (const [k, v] of Object.entries(ev.targets ?? {})) {
        if (!AXES.includes(k)) throw new Error(`"${k}" isn't one of the ten axes`);
        if (!Number.isInteger(v) || v < 1 || v > 7) throw new Error(`${k} should be a whole number 1-7`);
        out.targets[k] = v;
      }
      if (!Array.isArray(ev.anti ?? [])) throw new Error('anti should be a list');
      out.anti = (ev.anti ?? []).map((a, i) => str(a, `anti[${i}]`, { required: true, max: 80 }));
      out.note = str(ev.note, 'note');
      break;
    }
    default:
      throw new Error(`unknown choice type ${JSON.stringify(ev.type)}`);
  }
  for (const k of Object.keys(out)) if (out[k] === undefined) delete out[k];
  return out;
}

const nameOf = (m, id) => {
  const d = m?.directions?.find((x) => x.id === id);
  return d ? `${id} "${d.name}"` : id;
};
const where = (e) => (e.element ? ` · ${e.element.id ?? 'page'}${e.element.text ? ` › "${e.element.text.slice(0, 60)}"` : ''}` : '');

function appendNote(projectDir, m, e) {
  const P = paths(projectDir);
  if (!existsSync(P.notes)) writeFileSync(P.notes, '# Notes\n\nLikes, dislikes and comments in the user\'s own words, oldest first (SPEC §6.8). Written by the showroom.\n\n');
  const day = e.time.slice(0, 10);
  const d = m.directions.find((x) => x.id === e.direction);
  const label = `${d ? d.name : e.direction} (${e.direction})`;
  let line;
  if (e.type === 'comment') line = `- ${day} · ${label}${where(e)}: "${e.text}"`;
  else line = `- ${day} · ${e.type === 'like' ? 'liked' : 'disliked'} ${label}${where(e)}${e.note ? `: "${e.note}"` : ''}`;
  appendFileSync(P.notes, line + '\n');
}

function append(projectDir, m, clean, by, now) {
  const c = readChoices(projectDir);
  const e = { time: now, by, gate: m.gate, round: m.round ?? 1, ...clean };
  c.events.push(e);
  writeChoices(projectDir, c);
  if (['like', 'dislike', 'comment'].includes(e.type)) appendNote(projectDir, m, e);
  return e;
}

function manifestOrThrow(projectDir) {
  const { manifest, error } = readManifest(projectDir);
  if (!manifest) throw new Error(error);
  return manifest;
}

// A choice from the user (the showroom page). The AI's only move is aiPick, and only when asked.
export function addEvent(projectDir, ev, { now = new Date().toISOString() } = {}) {
  const m = manifestOrThrow(projectDir);
  if (ev?.type === 'ai-pick') throw new Error('only the agent makes an AI pick, from the command line, after "you choose"');
  const clean = validateEvent(ev, m);
  if (ev.type === 'skip-gate') clean.gate = ev.gate;
  if (ev.type === 'feeling') clean.gate = 'feeling';
  return append(projectDir, m, clean, 'user', now);
}

const decisionsFor = (events, gate, round) => events.filter((e) => e.gate === gate && e.round === round && DECISIONS.has(e.type));

export function aiPick(projectDir, ev, { now = new Date().toISOString() } = {}) {
  const m = manifestOrThrow(projectDir);
  const { events } = readChoices(projectDir);
  const last = decisionsFor(events, m.gate, m.round ?? 1).at(-1);
  if (!last || last.type !== 'you-choose') throw new Error('the AI picks only when the user\'s latest decision at this gate is "you choose"');
  const clean = validateEvent({ ...ev, type: 'ai-pick' }, m);
  return append(projectDir, m, clean, 'ai', now);
}

function describe(m, e) {
  switch (e.type) {
    case 'pick': return `pick ${nameOf(m, e.direction)} in scheme ${e.scheme} (${e.mode})`;
    case 'ai-pick': return `AI picked ${nameOf(m, e.direction)} in scheme ${e.scheme} (${e.mode}), because: ${e.why}`;
    case 'you-choose': return `"you choose": the AI has to pick and log why (choices.mjs --ai-pick)${e.note ? `; note: "${e.note}"` : ''}`;
    case 'another-round': return `another round asked${e.note ? `: "${e.note}"` : ''}`;
    case 'approve': return `approved ${nameOf(m, e.direction)}${e.note ? `: "${e.note}"` : ''}`;
    case 'skip-gate': return `skip this gate${e.note ? `: "${e.note}"` : ''}`;
    case 'feeling': return `feeling brief: ${Object.entries(e.targets).map(([k, v]) => `${k} ${v}`).join(', ')}${e.anti.length ? `; never: ${e.anti.join(', ')}` : ''}`;
    case 'mix': {
      const parts = [
        ...Object.entries(e.sections).map(([s, id]) => `${s} from ${nameOf(m, id)}`),
        ...Object.entries(e.tokens).map(([g, v]) => (g === 'colour' ? `colour from ${nameOf(m, v.direction)} scheme ${v.scheme} (${v.mode})` : `${g} from ${nameOf(m, v)}`)),
      ];
      return `mix: ${parts.join('; ')}${e.note ? `; note: "${e.note}"` : ''}`;
    }
    default: return e.type;
  }
}

export function summarise(projectDir, { markRead = false } = {}) {
  const { manifest: m } = readManifest(projectDir);
  const c = readChoices(projectDir);
  if (!c.events.length) return 'No choices yet (.design/choices.json is empty or missing).';
  const fresh = c.events.length - (c.read ?? 0);
  const isNew = (i) => i >= (c.read ?? 0);
  const out = [`Choices from .design/choices.json: ${c.events.length} event(s), ${fresh > 0 ? `${fresh} new since the agent last read them` : 'nothing new since the agent last read them'}.`];
  const groups = new Map();
  c.events.forEach((e, i) => {
    const k = `${e.gate}|${e.round}`;
    if (!groups.has(k)) groups.set(k, []);
    groups.get(k).push([e, i]);
  });
  for (const [k, list] of groups) {
    const [gate, round] = k.split('|');
    out.push('', `${gate[0].toUpperCase()}${gate.slice(1)} gate, round ${round}:`);
    const decisions = list.filter(([e]) => DECISIONS.has(e.type));
    if (decisions.length) {
      const [e, i] = decisions.at(-1);
      out.push(`  Decision: ${describe(m, e)}${isNew(i) ? '  (NEW)' : ''}`);
      if (decisions.length > 1) out.push(`  Earlier, replaced by the decision above: ${decisions.slice(0, -1).map(([x]) => describe(m, x)).join(' | ')}`);
    } else out.push('  Decision: none yet');
    for (const [type, label] of [['like', 'Likes'], ['dislike', 'Dislikes'], ['comment', 'Comments']]) {
      const items = list.filter(([e]) => e.type === type);
      if (!items.length) continue;
      out.push(`  ${label}:`);
      for (const [e, i] of items) {
        const body = type === 'comment' ? `: "${e.text}"` : e.note ? `: "${e.note}"` : '';
        out.push(`    - ${nameOf(m, e.direction)}${e.scheme ? ` (scheme ${e.scheme})` : ''}${where(e)}${body}${isNew(i) ? '  (NEW)' : ''}`);
      }
    }
  }
  if (markRead && fresh > 0) {
    c.read = c.events.length;
    writeChoices(projectDir, c);
  }
  return out.join('\n');
}
