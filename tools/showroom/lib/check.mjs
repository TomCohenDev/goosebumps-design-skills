// What has to be true before a showroom is shown (SPEC §6.9, §3.1, §5.5-5.7). Objective checks only: counts,
// contrast, the game's marks and the files. Whether the directions are any good is the critic's job and the user's.
import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { loadProject } from '../../roll/project.mjs';
import { currentDraws } from './draws.mjs';
import { checkScheme, KINDS } from './scheme.mjs';

export const AXES = ['mood', 'temperature', 'energy', 'make', 'price', 'voice', 'hand', 'novelty', 'risk', 'age'];
export const GATES = {
  feeling: { min: 0, max: 0, schemes: [0, 0] },
  direction: { min: 3, max: 6, schemes: [3, 5] },
  goosebump: { min: 2, max: 3, schemes: [1, 5] },
  sections: { min: 1, max: 20, schemes: [1, 5] },
};
// The motion approaches, named before the colon in dice/pools/page-motions.json.
const PAGE_MOTIONS = fileURLToPath(new URL('../../../dice/pools/page-motions.json', import.meta.url));
export const motionApproaches = () => JSON.parse(readFileSync(PAGE_MOTIONS, 'utf8')).entries.map((e) => e.split(':')[0]);
const ID = /^[a-z0-9][a-z0-9-]{0,23}$/;
const FILE = /^[a-z0-9][a-z0-9._-]{0,79}\.html$/;

export const showroomDir = (projectDir) => join(projectDir, '.design', 'showroom');

export function readManifest(projectDir) {
  const p = join(showroomDir(projectDir), 'manifest.json');
  if (!existsSync(p)) return { manifest: null, error: `no .design/showroom/manifest.json in ${projectDir}` };
  try {
    return { manifest: JSON.parse(readFileSync(p, 'utf8')), error: null };
  } catch (err) {
    return { manifest: null, error: `manifest.json isn't valid JSON: ${err.message}` };
  }
}

function checkAxes(obj, where, problems) {
  if (obj === undefined || obj === null) return;
  if (typeof obj !== 'object') { problems.push(`${where} should be an object of axis: 1-7`); return; }
  for (const [k, v] of Object.entries(obj)) {
    if (!AXES.includes(k)) problems.push(`${where}: "${k}" isn't one of the ten axes (${AXES.join(', ')})`);
    else if (!Number.isFinite(v) || v < 1 || v > 7) problems.push(`${where}: ${k} is ${JSON.stringify(v)}, should be 1-7`);
  }
}

// Ids in data-gb-drawn="a b c" and data-gb-id="x" attributes on real elements: comments, CSS and inline scripts
// don't count.
function marks(source) {
  const html = source.replace(/<!--[\s\S]*?-->/g, '')
    .replace(/<style\b[\s\S]*?<\/style>/gi, '')
    .replace(/(<script\b[^>]*>)[\s\S]*?<\/script>/gi, '$1</script>');
  const tags = [...html.matchAll(/<[a-zA-Z][^>]*>/g)].map((m) => m[0]);
  const drawn = new Set(); const ids = new Set();
  for (const t of tags) {
    for (const m of t.matchAll(/\sdata-gb-drawn\s*=\s*["']([^"']*)["']/g)) for (const id of m[1].split(/\s+/).filter(Boolean)) drawn.add(id);
    for (const m of t.matchAll(/\sdata-gb-id\s*=\s*["']([^"']+)["']/g)) ids.add(m[1]);
  }
  return { drawn, ids, runtime: tags.some((t) => /^<script\b[^>]*\ssrc=["']\/runtime\/gb\.js["']/i.test(t)) };
}

export function checkShowroom({ projectDir }) {
  const problems = []; const notes = [];
  const { manifest: m, error } = readManifest(projectDir);
  if (!m) return { ok: false, problems: [error], notes, manifest: null };
  const done = () => ({ ok: problems.length === 0, problems, notes, manifest: m });

  if (m.v !== 1) problems.push('manifest.json needs "v": 1');
  const gate = GATES[m.gate];
  if (!gate) { problems.push(`gate is ${JSON.stringify(m.gate)}; one of ${Object.keys(GATES).join(', ')}`); return done(); }
  checkAxes(m.feeling?.targets, 'feeling.targets', problems);
  if (m.gate === 'direction') {
    const mi = m.mirror;
    if (!mi || typeof mi !== 'object') problems.push('record the mirror test (atlas README rule 5): "mirror": { "bare": what a fresh agent without the atlas answered, "atlas": what a fresh agent with the atlas answered }');
    else for (const k of ['bare', 'atlas']) if (typeof mi[k] !== 'string' || !mi[k].trim()) problems.push(`mirror.${k}: say what the ${k === 'bare' ? 'bare agent (no atlas)' : 'atlas agent'} answered`);
  }
  const dirs = Array.isArray(m.directions) ? m.directions : [];
  if (dirs.length < gate.min || dirs.length > gate.max) {
    const what = m.gate === 'direction' ? 'directions' : m.gate === 'goosebump' ? 'finalists' : 'items';
    problems.push(`the ${m.gate} gate shows ${gate.min}-${gate.max} ${what}; this has ${dirs.length}`);
  }
  const sections = Array.isArray(m.sections) ? m.sections : [];
  if (m.gate !== 'feeling' && !sections.length) problems.push('"sections" should list the sections every mock-up shares (for comparing and mixing)');

  let project;
  try { project = loadProject(projectDir); } catch (err) { problems.push(`can't read .design/rolls.json: ${err.message}`); return done(); }
  const shortlist = project.rolls.shortlists?.at(-1)?.cards ?? [];
  const seen = { id: new Set(), game: new Set(), family: new Map(), motion: new Map() };
  const approaches = motionApproaches();

  for (const d of dirs) {
    const w = d.id && ID.test(d.id) ? d.id : JSON.stringify(d.id);
    if (!d.id || !ID.test(d.id)) problems.push(`direction ${w}: id should be short lowercase letters, digits, hyphens`);
    else if (seen.id.has(d.id)) problems.push(`${w}: id used twice`);
    seen.id.add(d.id);
    if (!d.name) problems.push(`${w}: needs a name`);

    if (m.gate === 'direction') {
      if (!d.card) problems.push(`${w}: name the atlas card it's built from ("card")`);
      if (!d.family) problems.push(`${w}: name the atlas family ("family")`);
      if (!d.avoided) problems.push(`${w}: name the obvious answer it avoided ("avoided", SPEC §3.1)`);
      if (d.family) {
        if (seen.family.has(d.family)) problems.push(`${w}: same family as ${seen.family.get(d.family)} (${d.family}); directions come from different families`);
        else seen.family.set(d.family, w);
      }
      if (!d.game) problems.push(`${w}: play its own game first (roll.mjs --direction <n>) and name it ("game": "direction-<n>")`);
    }
    if (d.game) {
      if (seen.game.has(d.game)) problems.push(`${w}: ${d.game} is already used by another direction; each direction plays its own game`);
      seen.game.add(d.game);
      if (!project.rolls.games[d.game]) problems.push(`${w}: game ${d.game} has no rounds in .design/rolls.json`);
    }

    // Motion approach (guidelines/tom.md, Motion): named, real, different per direction, and the drawn one if the game drew it.
    if (m.gate === 'direction') {
      const a = d.motion?.approach;
      if (!a || !d.motion?.idea) problems.push(`${w}: name its motion approach and idea ("motion": { "approach": one of ${approaches.join(', ')}; "idea": one line })`);
      else if (!approaches.includes(a)) problems.push(`${w}: motion approach "${a}" isn't one of ${approaches.join(', ')}`);
    }

    // Schemes
    const schemes = Array.isArray(d.schemes) ? d.schemes : [];
    const [lo, hi] = gate.schemes;
    if (schemes.length < lo || schemes.length > hi) problems.push(`${w}: needs ${lo}-${hi} colour schemes; has ${schemes.length}`);
    if (m.gate === 'direction' && !schemes.some((s) => s.kind === 'own')) problems.push(`${w}: one scheme has to be the direction's own (kind "own")`);
    const kinds = new Set(); const sids = new Set();
    const events = d.game ? project.rolls.games[d.game]?.events ?? [] : [];
    const draws = currentDraws(events);
    const drawnHue = draws.accent ? draws.accent.value.hue : null;
    const drawnMotion = draws['page-motion'] ? String(draws['page-motion'].value).split(':')[0] : null;
    if (m.gate === 'direction' && d.motion?.approach) {
      if (!seen.motion.has(d.motion.approach)) seen.motion.set(d.motion.approach, []);
      seen.motion.get(d.motion.approach).push({ w, drawn: drawnMotion === d.motion.approach });
    }
    if (drawnMotion && d.motion?.approach && d.motion.approach !== drawnMotion) problems.push(`${w}: ${d.game} drew the motion approach "${drawnMotion}", so that's the approach (not "${d.motion.approach}")`);
    for (const s of schemes) {
      if (!KINDS.includes(s.kind)) problems.push(`${w}: scheme ${s.id} kind is ${JSON.stringify(s.kind)}; one of ${KINDS.join(', ')}`);
      else if (kinds.has(s.kind)) problems.push(`${w}: scheme kind ${s.kind} used twice`);
      kinds.add(s.kind);
      if (!s.id || !ID.test(s.id) || sids.has(s.id)) problems.push(`${w}: scheme id ${JSON.stringify(s.id)} missing, malformed or used twice`);
      sids.add(s.id);
      for (const p of checkScheme(s, { pairs: d.pairs ?? [], drawnHue })) problems.push(`${w} scheme ${s.id}: ${p}`);
      checkAxes(s.panel, `${w} scheme ${s.id} panel`, problems);
    }

    // The file
    if (!d.file || !FILE.test(d.file)) { problems.push(`${w}: file name ${JSON.stringify(d.file)} should be a plain .html name inside .design/showroom/`); continue; }
    const path = join(showroomDir(projectDir), d.file);
    if (!existsSync(path)) { problems.push(`${w}: ${d.file} is missing from .design/showroom/`); continue; }
    const mk = marks(readFileSync(path, 'utf8'));
    if (!mk.runtime) problems.push(`${w}: ${d.file} doesn't load the showroom runtime (<script src="/runtime/gb.js"></script>)`);
    for (const s of sections) if (!mk.ids.has(s)) problems.push(`${w}: ${d.file} has no element with data-gb-id="${s}" (the shared sections are ${sections.join(', ')})`);
    for (const id of Object.keys(draws)) if (!mk.drawn.has(id)) problems.push(`${w}: ${id} was drawn by ${d.game} but has no die mark (data-gb-drawn="${id}") in ${d.file}`);
    for (const id of mk.drawn) if (!draws[id]) problems.push(`${w}: ${d.file} marks ${id} as drawn, but ${id} wasn't drawn by ${d.game ?? 'any game'}`);
  }

  // Each direction moves differently; only draws may repeat an approach.
  for (const [a, list] of seen.motion) {
    if (list.length < 2) continue;
    for (const x of list) {
      if (x.drawn) continue;
      const other = list.find((y) => y !== x);
      problems.push(`${x.w}: same motion approach as ${other.w} (${a}); each direction moves differently`);
    }
  }

  if (m.gate === 'direction') {
    if (!shortlist.length) problems.push('no shortlist drawn yet: run roll.mjs --shortlist before choosing directions (SPEC §3.1 rule 8)');
    else {
      const names = new Set(shortlist.map((c) => c.card));
      const from = dirs.filter((d) => d.fromShortlist);
      for (const d of from) if (!names.has(d.card)) problems.push(`${d.id}: says it's from the shortlist, but "${d.card}" isn't on the drawn shortlist`);
      if (!from.some((d) => names.has(d.card))) problems.push(`at least one direction has to be built from a card on the drawn shortlist (${shortlist.map((c) => c.card).join(', ')})`);
    }
  }
  return done();
}
