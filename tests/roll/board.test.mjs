import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { buildBoard } from '../../tools/roll/board.mjs';

const template = JSON.parse(readFileSync(new URL('../../dice/decisions.json', import.meta.url), 'utf8'));

test('the board is the globals plus a fixed set per section and per component', () => {
  const board = buildBoard(template, { sections: ['hero', 'pricing'], components: ['button'] });
  const ids = board.map((d) => d.id);
  assert.ok(ids.includes('accent'));
  assert.ok(ids.includes('hero.layout'));
  assert.ok(ids.includes('pricing.word'));
  assert.ok(ids.includes('button.press'));
  assert.equal(ids.length, template.global.length + 2 * template.section.length + template.component.length);
  assert.equal(new Set(ids).size, ids.length);
});

test('every decision carries its space', () => {
  for (const d of buildBoard(template, { sections: ['hero'] })) assert.ok(d.space && d.space.type, d.id);
});

test('the order sections are listed in doesn\'t change the board', () => {
  const a = buildBoard(template, { sections: ['hero', 'faq', 'footer'] }).map((d) => d.id);
  const b = buildBoard(template, { sections: ['footer', 'hero', 'faq'] }).map((d) => d.id);
  assert.deepEqual(a, b);
});

test('decisions limited to some modes leave the board in other modes', () => {
  const show = buildBoard(template, { sections: ['hero'], mode: 'show' }).map((d) => d.id);
  const operate = buildBoard(template, { sections: ['hero'], mode: 'operate' }).map((d) => d.id);
  assert.ok(show.includes('hero.off-grid'));
  assert.ok(!operate.includes('hero.off-grid'));
});

test('bad or duplicate names are refused', () => {
  assert.throws(() => buildBoard(template, { sections: ['Hero Section'] }));
  assert.throws(() => buildBoard(template, { sections: ['hero', 'hero'] }));
  assert.throws(() => buildBoard(template, { sections: ['hero'], components: ['hero'] }));
  assert.throws(() => buildBoard(template, { sections: ['accent'] }), /global/);
  assert.throws(() => buildBoard(template, { sections: [] }));
  assert.throws(() => buildBoard(template, { sections: ['hero'], mode: 'party' }));
});
