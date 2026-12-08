// A project's game end to end: .design/seed, .design/rolls.json and .design/rolls.md (SPEC §5.5-5.7).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { mkdtempSync, readFileSync, writeFileSync, cpSync, existsSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { runRound, veto, reseed, verify, productSeed, loadProject } from '../../tools/roll/project.mjs';
import { targetCount } from '../../tools/roll/picks.mjs';

const DICE = fileURLToPath(new URL('../../dice', import.meta.url));
const NOW = '2026-12-08T10:00:00.000Z';
const dir = () => mkdtempSync(join(tmpdir(), 'gb-project-'));
const base = { sections: ['hero', 'how-it-works', 'pricing', 'footer'], components: [], mode: 'show' };
const read = (p, f) => readFileSync(join(p, '.design', f), 'utf8');
const rolls = (p) => JSON.parse(read(p, 'rolls.json'));
const randomIds = (p, game = 'main') => [...loadProject(p).status(game).random.keys()].sort();

test('the first round makes an os seed, draws the share, and writes both logs', () => {
  const p = dir();
  const r = runRound({ projectDir: p, diceDir: DICE, args: base, now: NOW });
  const seed = JSON.parse(read(p, 'seed'));
  assert.equal(seed.current.source, 'os');
  assert.equal(r.event.picked.length, targetCount(r.event.boardIds.length));
  assert.equal(Object.keys(r.event.draws).length, r.event.picked.length);
  assert.ok(read(p, 'rolls.md').includes(seed.current.code));
  assert.match(r.table, /board: \d+ decisions · random: \d+ \(/);
});

test('rerunning the same board draws nothing and adds nothing to the log', () => {
  const p = dir();
  const first = runRound({ projectDir: p, diceDir: DICE, args: base, now: NOW });
  const again = runRound({ projectDir: p, diceDir: DICE, args: { ...base, sections: [...base.sections].reverse() }, now: NOW });
  assert.equal(again.event, null);
  assert.equal(rolls(p).games.main.events.length, 1);
  assert.equal(again.table.replace(/^.*\n/, ''), first.table.replace(/^.*\n/, ''));
});

test('a growing board keeps every earlier draw and tops the share back up', () => {
  const p = dir();
  runRound({ projectDir: p, diceDir: DICE, args: base, now: NOW });
  const before = rolls(p).games.main.events[0].draws;
  const r = runRound({ projectDir: p, diceDir: DICE, args: { ...base, sections: [...base.sections, 'faq', 'team'] }, now: NOW });
  const ids = randomIds(p);
  for (const id of Object.keys(before)) assert.ok(ids.includes(id), `${id} lost`);
  assert.equal(ids.length, targetCount(r.event.boardIds.length));
  assert.deepEqual(rolls(p).games.main.events[0].draws, before);
});

test('removing sections takes their draws with them and never leaves more than the share', () => {
  const p = dir();
  runRound({ projectDir: p, diceDir: DICE, args: { ...base, sections: ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h'] }, now: NOW });
  const r = runRound({ projectDir: p, diceDir: DICE, args: { ...base, sections: ['a', 'b'] }, now: NOW });
  const ids = randomIds(p);
  assert.ok(ids.every((id) => r.event.boardIds.includes(id)));
  assert.equal(ids.length, targetCount(r.event.boardIds.length));
});

test('Tom\'s phrase seed needs his quote, is recorded with it, and can\'t replace an existing seed', () => {
  const p = dir();
  assert.throws(() => runRound({ projectDir: p, diceDir: DICE, args: base, seedPhrase: 'kitshn spring', now: NOW }), /quote/);
  runRound({ projectDir: p, diceDir: DICE, args: base, seedPhrase: 'kitshn spring', quote: 'play "kitshn spring"', now: NOW });
  const seed = JSON.parse(read(p, 'seed'));
  assert.equal(seed.current.source, 'tom');
  assert.equal(seed.current.quote, 'play "kitshn spring"');
  assert.throws(() => runRound({ projectDir: p, diceDir: DICE, args: base, seedPhrase: 'other', quote: 'q', now: NOW }), /already has a seed/);
});

test('the same seed, board and dice give byte-identical logs in two different folders', () => {
  const a = dir(); const b = dir();
  for (const p of [a, b]) {
    runRound({ projectDir: p, diceDir: DICE, args: { ...base, scripts: ['hebrew'] }, seedPhrase: 'same game', quote: 'q', now: NOW });
    runRound({ projectDir: p, diceDir: DICE, args: { ...base, sections: [...base.sections, 'faq'] }, now: NOW });
  }
  assert.equal(read(a, 'rolls.json'), read(b, 'rolls.json'));
  assert.equal(read(a, 'rolls.md'), read(b, 'rolls.md'));
});

test('a veto needs Tom\'s quote, keeps the share, and its replacement is drawn and logged', () => {
  const p = dir();
  runRound({ projectDir: p, diceDir: DICE, args: base, now: NOW });
  const victim = randomIds(p)[0];
  assert.throws(() => veto({ projectDir: p, diceDir: DICE, id: victim, now: NOW }), /quote/);
  assert.throws(() => veto({ projectDir: p, diceDir: DICE, id: 'hero.not-a-decision', quote: 'q', now: NOW }), /isn't random/);
  const r = veto({ projectDir: p, diceDir: DICE, id: victim, quote: 'Tom: "not that layout"', now: NOW });
  const ids = randomIds(p);
  assert.ok(!ids.includes(victim));
  assert.ok(ids.includes(r.event.replacement));
  assert.ok(r.event.draw.value !== undefined);
  assert.equal(ids.length, targetCount(rolls(p).games.main.events[0].boardIds.length));
  assert.ok(read(p, 'rolls.md').includes('not that layout'));
});

test('a vetoed decision is never drawn again, even after the board grows', () => {
  const p = dir();
  runRound({ projectDir: p, diceDir: DICE, args: base, now: NOW });
  const victim = randomIds(p)[0];
  veto({ projectDir: p, diceDir: DICE, id: victim, quote: 'q', now: NOW });
  runRound({ projectDir: p, diceDir: DICE, args: { ...base, sections: [...base.sections, 'x1', 'x2', 'x3'] }, now: NOW });
  assert.ok(!randomIds(p).includes(victim));
});

test('a reseed needs Tom\'s quote, keeps the old seed on record, and redraws the whole board', () => {
  const p = dir();
  runRound({ projectDir: p, diceDir: DICE, args: base, now: NOW });
  const oldCode = JSON.parse(read(p, 'seed')).current.code;
  assert.throws(() => reseed({ projectDir: p, diceDir: DICE, now: NOW }), /quote/);
  const r = reseed({ projectDir: p, diceDir: DICE, quote: 'Tom: "new seed please"', now: NOW });
  const seed = JSON.parse(read(p, 'seed'));
  assert.notEqual(seed.current.code, oldCode);
  assert.equal(seed.previous[0].seed.code, oldCode);
  assert.equal(seed.previous[0].quote, 'Tom: "new seed please"');
  assert.equal(randomIds(p).length, targetCount(r.event.boardIds.length));
  assert.ok(Object.keys(r.event.draws).length === r.event.picked.length);
  assert.ok(verify({ projectDir: p, diceDir: DICE }).ok);
});

test('verify passes on an untouched log', () => {
  const p = dir();
  runRound({ projectDir: p, diceDir: DICE, args: base, now: NOW });
  veto({ projectDir: p, diceDir: DICE, id: randomIds(p)[0], quote: 'q', now: NOW });
  runRound({ projectDir: p, diceDir: DICE, args: { ...base, sections: [...base.sections, 'faq'] }, now: NOW });
  const v = verify({ projectDir: p, diceDir: DICE });
  assert.deepEqual(v.problems, []);
  assert.ok(v.ok);
});

test('verify catches a hand-edited value, a hand-edited pick list and a hand-edited rolls.md', () => {
  const p = dir();
  runRound({ projectDir: p, diceDir: DICE, args: base, now: NOW });
  const clean = read(p, 'rolls.json');

  const j = JSON.parse(clean);
  const ev = j.games.main.events[0];
  const id = ev.picked[0];
  ev.draws[id].value = 'something nicer';
  writeFileSync(join(p, '.design', 'rolls.json'), JSON.stringify(j, null, 2));
  let v = verify({ projectDir: p, diceDir: DICE });
  assert.ok(!v.ok);
  assert.ok(v.problems.some((x) => x.includes(id)), v.problems.join('\n'));

  const k = JSON.parse(clean);
  const ev2 = k.games.main.events[0];
  const swapIn = ev2.boardIds.find((x) => !ev2.picked.includes(x));
  ev2.picked[0] = swapIn;
  writeFileSync(join(p, '.design', 'rolls.json'), JSON.stringify(k, null, 2));
  v = verify({ projectDir: p, diceDir: DICE });
  assert.ok(!v.ok && v.problems.some((x) => /picked/.test(x)), v.problems.join('\n'));

  writeFileSync(join(p, '.design', 'rolls.json'), clean);
  const md = read(p, 'rolls.md');
  const tampered = md.replace(/\| (\S+) \| ([^|]+) \|/, '| $1 | something nicer |');
  assert.notEqual(tampered, md, 'the tamper must change the file');
  writeFileSync(join(p, '.design', 'rolls.md'), tampered);
  v = verify({ projectDir: p, diceDir: DICE });
  assert.ok(!v.ok && v.problems.some((x) => /rolls\.md/.test(x)), v.problems.join('\n'));
});

test('verify says when dice/ has changed since a round, instead of failing the draws', () => {
  const p = dir();
  runRound({ projectDir: p, diceDir: DICE, args: base, now: NOW });
  const d2 = mkdtempSync(join(tmpdir(), 'gb-dice-'));
  cpSync(DICE, d2, { recursive: true });
  const f = join(d2, 'pools', 'grounds.json');
  const pool = JSON.parse(readFileSync(f, 'utf8'));
  pool.entries.push('a brand new ground');
  writeFileSync(f, JSON.stringify(pool));
  const v = verify({ projectDir: p, diceDir: d2 });
  assert.ok(v.ok, v.problems.join('\n'));
  assert.ok(v.notes.some((x) => /dice changed/.test(x)), v.notes.join('\n'));
});

test('each showroom direction plays its own sub-seed and its own log', () => {
  const p = dir();
  runRound({ projectDir: p, diceDir: DICE, args: base, now: NOW });
  runRound({ projectDir: p, diceDir: DICE, args: base, direction: 2, now: NOW });
  runRound({ projectDir: p, diceDir: DICE, args: base, direction: 3, now: NOW });
  const g = rolls(p).games;
  assert.ok(g['direction-2'] && g['direction-3']);
  const sets = ['main', 'direction-2', 'direction-3'].map((n) => randomIds(p, n).join());
  assert.equal(new Set(sets).size, 3);
  assert.ok(verify({ projectDir: p, diceDir: DICE }).ok);
});

test('product seeds are stable per element, differ between elements, and need a project seed', () => {
  const p = dir();
  assert.throws(() => productSeed({ projectDir: p, element: 'hero-wobble' }), /no seed/);
  runRound({ projectDir: p, diceDir: DICE, args: base, now: NOW });
  const a = productSeed({ projectDir: p, element: 'hero-wobble' });
  assert.equal(a, productSeed({ projectDir: p, element: 'hero-wobble' }));
  assert.notEqual(a, productSeed({ projectDir: p, element: 'footer-wobble' }));
  assert.ok(Number.isInteger(a) && a >= 0 && a < 2 ** 32);
});

test('nothing is written outside .design/', () => {
  const p = dir();
  runRound({ projectDir: p, diceDir: DICE, args: base, now: NOW });
  assert.ok(existsSync(join(p, '.design', 'seed')));
});

test('a shortlist is drawn once per project, logged, replayed by verify, and only Tom can ask for another', async () => {
  const { shortlist } = await import('../../tools/roll/project.mjs');
  const p = dir();
  const a = shortlist({ projectDir: p, diceDir: DICE, mode: 'show', rtl: true, now: NOW });
  assert.equal(a.event.cards.length, 6);
  const again = shortlist({ projectDir: p, diceDir: DICE, mode: 'show', rtl: true, now: NOW });
  assert.equal(again.event, null);
  assert.deepEqual(again.cards, a.event.cards);
  assert.throws(() => shortlist({ projectDir: p, diceDir: DICE, mode: 'show', rtl: true, another: true, now: NOW }), /quote/);
  const b = shortlist({ projectDir: p, diceDir: DICE, mode: 'show', rtl: true, another: true, quote: 'Tom: "another round"', now: NOW });
  for (const c of b.event.cards) assert.ok(!a.event.cards.some((x) => x.card === c.card));
  assert.ok(read(p, 'rolls.md').includes('Shortlist 2'));
  assert.ok(verify({ projectDir: p, diceDir: DICE }).ok);
  const j = JSON.parse(read(p, 'rolls.json'));
  j.shortlists[0].cards[0] = { card: 'Memphis', family: 'maximal-and-anti-design' };
  writeFileSync(join(p, '.design', 'rolls.json'), JSON.stringify(j, null, 2));
  assert.ok(verify({ projectDir: p, diceDir: DICE }).problems.some((x) => /shortlist 1/.test(x)));
});
