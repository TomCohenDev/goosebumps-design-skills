// A project's game (SPEC §5.5-5.7). State lives in the project's .design/ folder:
//   seed        the project seed and any retired ones
//   rolls.json  every round, veto and reseed, with inputs and results (the record --verify replays)
//   rolls.md    the same, for people; rendered from rolls.json
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { loadDice } from './dice.mjs';
import { buildBoard } from './board.mjs';
import { pickRound, pickReplacement } from './picks.mjs';
import { drawValue } from './values.mjs';
import { newOsSeed, phraseSeed, seedKey, seedName } from './seed.mjs';
import { hmac, subKey } from './rng.mjs';
import { formatValue, render, table } from './log.mjs';
import { drawShortlist } from './shortlist.mjs';

export const ROLL_VERSION = '1.0.0';
const read = (p) => readFileSync(p, 'utf8').replace(/\r\n/g, '\n');

function paths(projectDir) {
  const d = join(projectDir, '.design');
  return { d, seed: join(d, 'seed'), json: join(d, 'rolls.json'), md: join(d, 'rolls.md') };
}

export function statusOf(events) {
  const st = { random: new Map(), vetoed: new Set(), seen: new Set(), board: null, args: null, round: 0 };
  for (const e of events) {
    if (e.type === 'round') {
      if (e.reseed) { st.random.clear(); st.seen.clear(); }
      for (const id of [...e.left, ...e.released]) st.random.delete(id);
      for (const id of e.picked) st.random.set(id, e.n);
      for (const id of e.boardIds) st.seen.add(id);
      st.board = e.boardIds; st.args = e.args; st.round = e.n;
    } else if (e.type === 'veto') {
      st.random.delete(e.id);
      st.vetoed.add(e.id);
      if (e.replacement) st.random.set(e.replacement, e.round);
    }
  }
  return st;
}

const cloneStatus = (s) => ({ ...s, random: new Map(s.random), vetoed: new Set(s.vetoed), seen: new Set(s.seen) });

export function loadProject(projectDir) {
  const P = paths(projectDir);
  const seedFile = existsSync(P.seed) ? JSON.parse(read(P.seed)) : null;
  const rolls = existsSync(P.json) ? JSON.parse(read(P.json)) : { v: 1, games: {} };
  return { P, seedFile, rolls, status: (game = 'main') => statusOf(rolls.games[game]?.events ?? []) };
}

function save(P, seedFile, rolls) {
  mkdirSync(P.d, { recursive: true });
  writeFileSync(P.seed, JSON.stringify(seedFile, null, 2) + '\n');
  writeFileSync(P.json, JSON.stringify(rolls, null, 2) + '\n');
  writeFileSync(P.md, render(rolls, seedFile));
}

function findSeed(seedFile, name) {
  for (const s of [seedFile.current, ...seedFile.previous.map((p) => p.seed)]) if (seedName(s) === name) return s;
  return null;
}

function gameKey(seed, game) {
  const key = seedKey(seed);
  return game === 'main' ? key : subKey(key, game.replace('-', '/'));
}

function normalise(args) {
  return {
    sections: [...new Set(args.sections ?? [])].sort(),
    components: [...new Set(args.components ?? [])].sort(),
    mode: args.mode ?? 'show',
    pass: args.pass ?? null,
    scripts: [...new Set(args.scripts ?? [])].sort(),
    ground: (args.ground ?? '#FFFFFF').toUpperCase(),
    darkGround: (args.darkGround ?? '#121212').toUpperCase(),
    wordLength: args.wordLength ?? null,
  };
}

const ctxOf = (args) => ({ scripts: args.scripts, grounds: { light: args.ground, dark: args.darkGround }, wordLength: args.wordLength });

function draw(key, decision, dice, args) {
  const { value, redraws } = drawValue(key, decision, dice, ctxOf(args));
  return { value, redraws, text: formatValue(decision.space, value) };
}

// The pure part of a round: what the seed gives for this board.
function computeRound(key, n, args, status, dice, reseeding) {
  const board = buildBoard(dice.template, args);
  const boardIds = board.map((d) => d.id);
  const onBoard = new Set(boardIds);
  const st = cloneStatus(status);
  if (reseeding) { st.random.clear(); st.seen.clear(); }
  const left = [...st.random.keys()].filter((id) => !onBoard.has(id)).sort();
  for (const id of left) st.random.delete(id);
  const { picked, released } = pickRound(key, n, boardIds, st);
  const byId = new Map(board.map((d) => [d.id, d]));
  const draws = {};
  for (const id of [...picked].sort()) draws[id] = draw(key, byId.get(id), dice, args);
  const random = st.random.size - released.length + picked.length;
  return { boardIds, left, released: released.sort(), picked: [...picked].sort(), draws, share: { random, board: boardIds.length } };
}

const gameName = (direction) => (direction ? `direction-${direction}` : 'main');

function finish(P, seedFile, rolls, game, dice, event) {
  if (event) {
    rolls.games[game] ??= { events: [] };
    rolls.games[game].events.push(event);
  }
  save(P, seedFile, rolls);
  const events = rolls.games[game].events;
  return { event, game, table: table({ seed: seedFile.current, fingerprint: dice.fingerprint, version: ROLL_VERSION, status: statusOf(events), events }) };
}

export function runRound({ projectDir, diceDir, args, direction, seedPhrase, quote, now = new Date().toISOString() }) {
  const dice = loadDice(diceDir);
  const { P, rolls } = loadProject(projectDir);
  let { seedFile } = loadProject(projectDir);
  if (seedPhrase !== undefined) {
    if (seedFile) throw new Error('this project already has a seed; only Tom can ask for a new one (--reseed)');
    if (!quote) throw new Error('a phrase seed needs Tom\'s message quoted (--quote)');
  }
  seedFile ??= { v: 1, current: seedPhrase !== undefined ? phraseSeed(seedPhrase, quote, now) : newOsSeed(now), previous: [] };
  const game = gameName(direction);
  const status = statusOf(rolls.games[game]?.events ?? []);
  const a = normalise(args);
  const n = status.round + 1;
  const r = computeRound(gameKey(seedFile.current, game), n, a, status, dice, false);
  const boardChanged = !status.board || status.board.join() !== r.boardIds.join();
  const changed = boardChanged || r.left.length || r.picked.length || r.released.length;
  const event = changed
    ? { type: 'round', n, time: now, seed: seedName(seedFile.current), dice: dice.fingerprint, roll: ROLL_VERSION, args: a, ...r }
    : null;
  return finish(P, seedFile, rolls, game, dice, event);
}

export function veto({ projectDir, diceDir, id, quote, direction, now = new Date().toISOString() }) {
  if (!quote) throw new Error('only Tom can veto: quote his message (--quote)');
  const dice = loadDice(diceDir);
  const { P, seedFile, rolls } = loadProject(projectDir);
  const game = gameName(direction);
  const status = statusOf(rolls.games[game]?.events ?? []);
  if (!status.random.has(id)) throw new Error(`${id} isn't random right now, so there's nothing to veto`);
  const round = status.random.get(id);
  const key = gameKey(seedFile.current, game);
  const st = cloneStatus(status);
  st.random.delete(id); st.vetoed.add(id);
  const replacement = pickReplacement(key, id, round, status.board, st);
  const byId = new Map(buildBoard(dice.template, status.args).map((d) => [d.id, d]));
  const drawn = replacement ? draw(key, byId.get(replacement), dice, status.args) : null;
  const event = {
    type: 'veto', n: status.round, time: now, seed: seedName(seedFile.current), dice: dice.fingerprint, roll: ROLL_VERSION,
    id, quote, round, replacement, draw: drawn,
    share: { random: status.random.size - (replacement ? 0 : 1), board: status.board.length },
  };
  return finish(P, seedFile, rolls, game, dice, event);
}

export function reseed({ projectDir, diceDir, quote, seedPhrase, direction, now = new Date().toISOString() }) {
  if (!quote) throw new Error('only Tom can ask for a new seed: quote his message (--quote)');
  const dice = loadDice(diceDir);
  const { P, seedFile, rolls } = loadProject(projectDir);
  if (!seedFile) throw new Error('this project has no seed yet; run a round first');
  const game = gameName(direction);
  const status = statusOf(rolls.games[game]?.events ?? []);
  if (!status.args) throw new Error(`no rounds yet in ${game}`);
  const from = seedName(seedFile.current);
  seedFile.previous.unshift({ seed: seedFile.current, retired: now, quote });
  seedFile.current = seedPhrase !== undefined ? phraseSeed(seedPhrase, quote, now) : newOsSeed(now);
  const n = status.round + 1;
  const r = computeRound(gameKey(seedFile.current, game), n, status.args, status, dice, true);
  const event = {
    type: 'round', n, time: now, seed: seedName(seedFile.current), dice: dice.fingerprint, roll: ROLL_VERSION,
    args: status.args, reseed: { from, to: seedName(seedFile.current), quote }, ...r,
  };
  return finish(P, seedFile, rolls, game, dice, event);
}

export function show({ projectDir, diceDir, direction }) {
  const dice = loadDice(diceDir);
  const { seedFile, rolls } = loadProject(projectDir);
  const game = gameName(direction);
  const events = rolls.games[game]?.events;
  if (!seedFile || !events) return null;
  return table({ seed: seedFile.current, fingerprint: dice.fingerprint, version: ROLL_VERSION, status: statusOf(events), events });
}

const stable = (v) => JSON.stringify(v, (k, x) => (x && typeof x === 'object' && !Array.isArray(x)
  ? Object.fromEntries(Object.keys(x).sort().map((q) => [q, x[q]])) : x));

export function verify({ projectDir, diceDir }) {
  const dice = loadDice(diceDir);
  const { P, seedFile, rolls } = loadProject(projectDir);
  const problems = []; const notes = [];
  if (!seedFile) return { ok: false, problems: ['no .design/seed'], notes };
  for (const [game, { events }] of Object.entries(rolls.games)) {
    let status = statusOf([]);
    events.forEach((e, i) => {
      const where = `${game} ${e.type === 'veto' ? `veto ${e.id}` : `round ${e.n}`}`;
      const seed = findSeed(seedFile, e.seed);
      if (!seed) { problems.push(`${where}: seed ${e.seed} isn't in .design/seed`); status = statusOf(events.slice(0, i + 1)); return; }
      const key = gameKey(seed, game);
      const sameDice = e.dice === dice.fingerprint;
      if (!sameDice) notes.push(`${where}: dice changed since this round (recorded ${e.dice}, now ${dice.fingerprint}); picks checked, values not. To check the values, run --verify --dice <a copy of dice/ at ${e.dice}>.`);
      if (e.type === 'round') {
        const st = cloneStatus(status);
        if (e.reseed) { st.random.clear(); st.seen.clear(); }
        if (sameDice) {
          const ids = buildBoard(dice.template, e.args).map((d) => d.id);
          if (ids.join() !== e.boardIds.join()) problems.push(`${where}: the board doesn't match its sections and the template`);
        }
        const left = [...st.random.keys()].filter((id) => !e.boardIds.includes(id)).sort();
        if (left.join() !== e.left.join()) problems.push(`${where}: "left" list doesn't match`);
        for (const id of left) st.random.delete(id);
        const { picked, released } = pickRound(key, e.n, e.boardIds, st);
        if ([...picked].sort().join() !== e.picked.join()) problems.push(`${where}: picked list doesn't match the seed`);
        if ([...released].sort().join() !== e.released.join()) problems.push(`${where}: released list doesn't match the seed`);
        if (Object.keys(e.draws).sort().join() !== e.picked.join()) problems.push(`${where}: draws don't match the picked list`);
        if (sameDice) {
          const byId = new Map(buildBoard(dice.template, e.args).map((d) => [d.id, d]));
          for (const id of e.picked) {
            if (!byId.has(id) || !e.draws[id]) continue;
            if (stable(draw(key, byId.get(id), dice, e.args)) !== stable(e.draws[id])) problems.push(`${where}: ${id} doesn't match what the seed draws`);
          }
        }
      } else if (e.type === 'veto') {
        const st = cloneStatus(status);
        if (!st.random.has(e.id)) problems.push(`${where}: ${e.id} wasn't random`);
        st.random.delete(e.id); st.vetoed.add(e.id);
        const rep = pickReplacement(key, e.id, e.round, status.board, st);
        if (rep !== e.replacement) problems.push(`${where}: replacement doesn't match the seed`);
        if (sameDice && rep) {
          const byId = new Map(buildBoard(dice.template, status.args).map((d) => [d.id, d]));
          if (stable(draw(key, byId.get(rep), dice, status.args)) !== stable(e.draw)) problems.push(`${where}: ${rep} doesn't match what the seed draws`);
        }
      }
      status = statusOf(events.slice(0, i + 1));
    });
  }
  (rolls.shortlists ?? []).forEach((s, i) => {
    const where = `shortlist ${s.n}`;
    const seed = findSeed(seedFile, s.seed);
    if (!seed) { problems.push(`${where}: seed ${s.seed} isn't in .design/seed`); return; }
    if (s.dice !== dice.fingerprint) {
      notes.push(`${where}: dice changed since it was drawn (recorded ${s.dice}, now ${dice.fingerprint}); not checked. Run --verify --dice <a copy of dice/ at ${s.dice}>.`);
      return;
    }
    const exclude = rolls.shortlists.slice(0, i).flatMap((x) => x.cards);
    const cards = drawShortlist(seedKey(seed), s.n, dice.atlas, { ...s.args, exclude });
    if (stable(cards) !== stable(s.cards)) problems.push(`${where}: cards don't match what the seed draws`);
  });
  if (!existsSync(P.md) || read(P.md) !== render(rolls, seedFile)) problems.push('rolls.md doesn\'t match rolls.json (edited by hand?)');
  return { ok: problems.length === 0, problems, notes };
}

// A seeded shortlist of atlas cards (SPEC §3.1 rule 8). One per project until Tom asks for another round.
export function shortlist({ projectDir, diceDir, mode = 'show', rtl = false, count = 6, another = false, quote, seedPhrase, now = new Date().toISOString() }) {
  const dice = loadDice(diceDir);
  const { P, rolls } = loadProject(projectDir);
  let { seedFile } = loadProject(projectDir);
  if (another && !quote) throw new Error('only Tom can ask for another shortlist: quote his message (--quote)');
  if (seedPhrase !== undefined) {
    if (seedFile) throw new Error('this project already has a seed; only Tom can ask for a new one (--reseed)');
    if (!quote) throw new Error('a phrase seed needs Tom\'s message quoted (--quote)');
  }
  seedFile ??= { v: 1, current: seedPhrase !== undefined ? phraseSeed(seedPhrase, quote, now) : newOsSeed(now), previous: [] };
  rolls.shortlists ??= [];
  const last = rolls.shortlists.at(-1);
  if (last && !another) {
    save(P, seedFile, rolls);
    return { event: null, cards: last.cards, n: last.n };
  }
  const n = rolls.shortlists.length + 1;
  const args = { mode, rtl: Boolean(rtl), count };
  const exclude = rolls.shortlists.flatMap((s) => s.cards);
  const cards = drawShortlist(seedKey(seedFile.current), n, dice.atlas, { ...args, exclude });
  const event = { n, time: now, seed: seedName(seedFile.current), dice: dice.fingerprint, roll: ROLL_VERSION, args, quote: another ? quote : null, cards };
  rolls.shortlists.push(event);
  save(P, seedFile, rolls);
  return { event, cards, n };
}

// A stable 32-bit seed for randomness inside the product (wobble, boil, loop offsets), per element (SPEC §5.6).
export function productSeed({ projectDir, element }) {
  const { seedFile } = loadProject(projectDir);
  if (!seedFile) throw new Error('this project has no seed yet; run a round first');
  return hmac(seedKey(seedFile.current), `product/${element}`).readUInt32BE(0);
}
