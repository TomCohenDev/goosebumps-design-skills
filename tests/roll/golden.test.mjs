// A fixed game whose logs were checked byte for byte on Windows (Node 22), Linux (Node 24) and macOS (Node 25) on 2026-12-08, re-recorded 2026-12-09 after the style pool became the atlas and its metadata joined the dice.
// If this fails while dice/ is unchanged, the derivation changed: every recorded game would stop replaying.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { mkdtempSync, readFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { createHash } from 'node:crypto';
import { fileURLToPath } from 'node:url';
import { runRound, veto, loadProject } from '../../tools/roll/project.mjs';
import { loadDice } from '../../tools/roll/dice.mjs';

const DICE = fileURLToPath(new URL('../../dice', import.meta.url));
const GOLDEN = { dice: '47320b17247c', json: '1b7b1c6c56fc631c', md: '6e528da022142d2e' };

test('the golden game replays byte for byte', (t) => {
  if (loadDice(DICE).fingerprint !== GOLDEN.dice) {
    t.skip(`dice/ changed since the golden game (${GOLDEN.dice}); re-record it on two OSes`);
    return;
  }
  const p = mkdtempSync(join(tmpdir(), 'golden-'));
  const NOW = '2026-12-08T12:00:00.000Z';
  const args = (extra = []) => ({ sections: ['hero', 'how-it-works', 'pricing', 'footer', 'faq', ...extra], components: ['button', 'toast'], scripts: ['hebrew'], ground: '#F6F4EF' });
  runRound({ projectDir: p, diceDir: DICE, args: args(), seedPhrase: 'cross machine check', quote: 'test', now: NOW });
  const first = [...loadProject(p).status().random.keys()].sort()[0];
  veto({ projectDir: p, diceDir: DICE, id: first, quote: 'test veto', now: NOW });
  runRound({ projectDir: p, diceDir: DICE, args: args(['team', 'blog']), now: NOW });
  const h = (f) => createHash('sha256').update(readFileSync(join(p, '.design', f))).digest('hex').slice(0, 16);
  assert.equal(h('rolls.json'), GOLDEN.json);
  assert.equal(h('rolls.md'), GOLDEN.md);
});
