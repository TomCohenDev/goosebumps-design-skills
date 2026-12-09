// The showroom's local server (SPEC §6.9): serves the page, the runtime and the project's mock-ups, and saves choices.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { createShowroomServer } from '../../tools/showroom/lib/server.mjs';
import { makeProject } from './helpers.mjs';

async function withServer(fn) {
  const { projectDir, manifest } = makeProject();
  const server = createShowroomServer({ projectDir });
  await new Promise((r) => server.listen(0, '127.0.0.1', r));
  const base = `http://127.0.0.1:${server.address().port}`;
  try { await fn({ base, projectDir, manifest }); } finally { server.close(); }
}

test('serves the showroom page, its script and the runtime', () => withServer(async ({ base }) => {
  const page = await fetch(`${base}/`);
  assert.equal(page.status, 200);
  assert.match(page.headers.get('content-type'), /text\/html/);
  assert.match(await page.text(), /showroom\.js/);
  const rt = await fetch(`${base}/runtime/gb.js`);
  assert.equal(rt.status, 200);
  assert.match(rt.headers.get('content-type'), /javascript/);
}));

test('serves mock-ups from .design/showroom and nothing outside it', () => withServer(async ({ base }) => {
  const m = await fetch(`${base}/m/d1.html`);
  assert.equal(m.status, 200);
  assert.match(await m.text(), /data-gb-id="hero"/);
  for (const p of ['/m/../seed', '/m/..%2fseed', '/m/%2e%2e/rolls.json', '/m/..%5cseed', '/../package.json']) {
    const r = await fetch(`${base}${p}`);
    assert.ok(r.status === 404 || r.status === 400, `${p} gave ${r.status}`);
  }
}));

test('the manifest API adds the seed, each direction\'s draws, the shortlist and the check', () => withServer(async ({ base }) => {
  const j = await (await fetch(`${base}/api/manifest`)).json();
  assert.equal(j.manifest.project, 'Test studio');
  assert.match(j.seed, /^phrase:|^gb1-|.+/);
  assert.ok(j.draws.d1 && typeof j.draws.d1 === 'object');
  assert.ok(Array.isArray(j.shortlist) && j.shortlist.length === 6);
  assert.equal(j.check.ok, true);
}));

test('a posted choice is saved to .design/choices.json; a bad one is refused', () => withServer(async ({ base, projectDir }) => {
  const ok = await fetch(`${base}/api/choices`, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ type: 'pick', direction: 'd2', scheme: 'own', mode: 'light' }) });
  assert.equal(ok.status, 200);
  const saved = JSON.parse(readFileSync(join(projectDir, '.design', 'choices.json'), 'utf8'));
  assert.equal(saved.events[0].direction, 'd2');
  const bad = await fetch(`${base}/api/choices`, { method: 'POST', body: JSON.stringify({ type: 'ai-pick', direction: 'd1', scheme: 'own', why: 'x' }) });
  assert.equal(bad.status, 400);
  assert.match((await bad.json()).error, /.+/);
  const huge = await fetch(`${base}/api/choices`, { method: 'POST', body: 'x'.repeat(200000) });
  assert.equal(huge.status, 413);
  const list = await (await fetch(`${base}/api/choices`)).json();
  assert.equal(list.events.length, 1);
}));

test('only GET and POST, and POST only to the choices API', () => withServer(async ({ base }) => {
  assert.equal((await fetch(`${base}/api/choices`, { method: 'DELETE' })).status, 405);
  assert.equal((await fetch(`${base}/m/d1.html`, { method: 'POST', body: 'x' })).status, 405);
}));
