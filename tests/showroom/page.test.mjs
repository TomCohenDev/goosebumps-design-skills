// The showroom page in a real browser (SPEC §6.9): picks, mixes, likes and pinned comments land in
// .design/choices.json; schemes, speed, reduced motion and scrolling together reach the mock-ups. Needs Chrome.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { createShowroomServer } from '../../tools/showroom/lib/server.mjs';
import { findChrome, launch, newPage } from '../../tools/showroom/lib/cdp.mjs';
import { currentDraws } from '../../tools/showroom/lib/draws.mjs';
import { loadProject } from '../../tools/roll/project.mjs';
import { makeProject, writeManifest } from './helpers.mjs';

const skip = !findChrome() || typeof WebSocket === 'undefined' ? 'needs Chrome and Node 22+' : false;
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const TEMPLATE = new URL('../../tools/showroom/template/direction.html', import.meta.url);

test('the showroom page records choices and drives the mock-ups', { skip, timeout: 120000 }, async () => {
  const { projectDir, manifest } = makeProject();
  const tpl = readFileSync(TEMPLATE, 'utf8');
  for (const d of manifest.directions) {
    const drawn = Object.keys(currentDraws(loadProject(projectDir).rolls.games[d.game].events));
    writeFileSync(join(projectDir, '.design', 'showroom', d.file), tpl.replace("</style>", "section { min-height: 900px; }</style>").replace('<body data-gb-drawn="">', `<body data-gb-drawn="${drawn.join(' ')}">`));
    d.tokens = { type: { '--font-display': `"Courier New", monospace` } };
  }
  writeManifest(projectDir, manifest);
  const server = createShowroomServer({ projectDir });
  await new Promise((r) => server.listen(0, '127.0.0.1', r));
  const chrome = await launch();
  const choices = () => JSON.parse(readFileSync(join(projectDir, '.design', 'choices.json'), 'utf8')).events;
  try {
    const page = await newPage(chrome.browser);
    await page.send('Emulation.setDeviceMetricsOverride', { width: 1440, height: 1000, deviceScaleFactor: 1, mobile: false });
    const loaded = page.waitFor('Page.loadEventFired');
    await page.send('Page.navigate', { url: `http://127.0.0.1:${server.address().port}/` });
    await loaded;
    const ev = (js) => page.eval(js, true);
    const until = async (js, what, ms = 15000) => {
      const end = Date.now() + ms;
      while (Date.now() < end) { if (await ev(js)) return; await sleep(100); }
      throw new Error(`waited ${ms} ms for ${what}`);
    };
    await until(`[...document.querySelectorAll('iframe')].length === 3 && [...document.querySelectorAll('iframe')].every((f) => f.contentWindow.gb)`, 'three mock-ups with the runtime');
    await sleep(300);
    const btn = (card, text) => `[...document.querySelectorAll('[data-id="${card}"] button')].find((b) => b.textContent.trim() === '${text}')`;
    const frame = (id) => `document.querySelector('[data-id="${id}"] iframe').contentWindow`;

    // Recolour: the second swatch of B, then dark mode.
    await ev(`document.querySelectorAll('[data-id="d2"] .swatch')[1].click()`);
    const warmLight = manifest.directions[1].schemes[1].light['--accent'];
    assert.equal(await ev(`${frame('d2')}.document.documentElement.style.getPropertyValue('--accent').trim()`), warmLight);
    await ev(`[...document.querySelectorAll('.seg button')].find((b) => b.textContent === 'Dark').click()`);
    assert.equal(await ev(`${frame('d2')}.document.documentElement.dataset.mode`), 'dark');
    assert.equal(await ev(`${frame('d2')}.document.documentElement.style.getPropertyValue('--bg').trim()`), manifest.directions[1].schemes[1].dark['--bg']);

    // Watch: 10% speed and reduced motion reach every frame.
    await ev(`[...document.querySelectorAll('.seg button')].find((b) => b.textContent === '10%').click()`);
    await ev(`[...document.querySelectorAll('.seg button')].find((b) => b.textContent === 'Reduced').click()`);
    assert.equal(await ev(`${frame('d1')}.gb.state.speed`), 0.1);
    assert.equal(await ev(`${frame('d3')}.document.documentElement.dataset.motion`), 'reduce');

    // Scroll together: scrolling A to "classes" brings B and C to "classes".
    await ev(`${frame('d1')}.gb.scrollToSection('classes', 0.1)`);
    await until(`${frame('d2')}.gb.sectionAtTop()?.id === 'classes' && ${frame('d3')}.gb.sectionAtTop()?.id === 'classes'`, 'the other frames to follow');

    // Pick B in its current scheme.
    await ev(`${btn('d2', 'Pick this')}.click()`);
    await until(`document.querySelector('[data-id="d2"]').classList.contains('picked')`, 'the pick');
    let c = choices();
    assert.deepEqual({ type: c[0].type, direction: c[0].direction, scheme: c[0].scheme, mode: c[0].mode }, { type: 'pick', direction: 'd2', scheme: manifest.directions[1].schemes[1].id, mode: 'dark' });

    // Mark an element in A and pin a comment to it.
    await ev(`${btn('d1', 'Mark an element')}.click()`);
    await sleep(100);
    await ev(`${frame('d1')}.document.querySelector('[data-gb-id="hero"] h1').dispatchEvent(new MouseEvent('click', { bubbles: true, cancelable: true }))`);
    await until(`document.querySelector('#mark').open`, 'the comment dialog');
    await ev(`document.querySelector('#mark-text').value = 'the headline feels like a bank'`);
    await ev(`document.querySelector('#mark [data-kind="comment"]').click()`);
    await until(`!document.querySelector('#mark').open`, 'the dialog to close');
    c = choices();
    const comment = c.find((e) => e.type === 'comment');
    assert.equal(comment.direction, 'd1');
    assert.equal(comment.element.id, 'hero');
    assert.match(comment.element.selector, /\[data-gb-id="hero"\]/);
    assert.equal(comment.text, 'the headline feels like a bank');
    assert.match(readFileSync(join(projectDir, '.design', 'notes.md'), 'utf8'), /"the headline feels like a bank"/);
    // Picking reloads nothing, so A is still scrolled to "classes"; pins show while their element is on screen.
    assert.equal(await ev(`${frame('d1')}.gb.sectionAtTop()?.id`), 'classes');
    await ev(`${frame('d1')}.scrollTo(0, 0)`);
    await until(`${frame('d1')}.document.querySelector('[data-gb-overlay]')?.children.length >= 1`, 'the pin in the frame');

    // Mix: hero from C, type from B, saved.
    await ev(`(() => { const s = document.querySelectorAll('#decide .mix select'); s[0].value = 'd3'; s[5].value = 'd2'; })()`);
    await ev(`[...document.querySelectorAll('#decide button')].find((b) => b.textContent === 'Save this mix').click()`);
    await until(`document.querySelector('#decide .decision').textContent.startsWith('Mix')`, 'the mix');
    const mix = choices().find((e) => e.type === 'mix');
    assert.equal(mix.sections.hero, 'd3');
    assert.equal(mix.tokens.type, 'd2');

    // "You choose", with a note.
    await ev(`[...document.querySelectorAll('#decide button')].find((b) => b.textContent.startsWith('You choose')).click()`);
    await ev(`document.querySelector('#ask-text').value = 'go with the calmest'`);
    await ev(`document.querySelector('#ask-ok').click()`);
    await until(`document.querySelector('#decide .decision').textContent.includes('AI to choose')`, '"you choose"');
    assert.equal(choices().at(-1).type, 'you-choose');
    assert.equal(choices().at(-1).note, 'go with the calmest');

    const errors = page.events.filter((e) => e.method === 'Runtime.exceptionThrown');
    assert.deepEqual(errors.map((e) => e.params.exceptionDetails.exception?.description), []);
  } finally {
    await chrome.close();
    server.close();
  }
});
