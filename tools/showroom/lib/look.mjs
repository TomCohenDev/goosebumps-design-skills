// The designer's own look (SPEC §6.9, §9 row 0d): before anything is shown, every mock-up is rendered and seen at
// desktop and phone size in the reduced-motion rest state, plus two motion frames, and checked for what a screenshot
// can hide: text invisible at rest, pages wider than a phone, script errors, broken images, missing fonts.
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { createShowroomServer } from './server.mjs';
import { readManifest, showroomDir } from './check.mjs';
import { launch, newPage } from './cdp.mjs';

export const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
export const DEVICES = { desktop: { width: 1280, height: 800, mobile: false }, phone: { width: 390, height: 844, mobile: true } };
export const MAX_SEGMENTS = { desktop: 6, phone: 10 };

// Runs in the page, in the rest state.
export const PROBE = (W) => `(() => {
  const W = ${W};
  const hidden = [];
  const seen = new Set();
  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  while (walker.nextNode()) {
    const t = walker.currentNode;
    const text = t.textContent.trim();
    if (!text) continue;
    const el = t.parentElement;
    if (!el || seen.has(el)) continue;
    seen.add(el);
    if (el.closest('[data-gb-overlay],script,style,noscript,template,[aria-hidden="true"],[hidden]')) continue;
    let op = 1; let gone = false; let vis = getComputedStyle(el).visibility;
    for (let n = el; n && n.nodeType === 1; n = n.parentElement) {
      const s = getComputedStyle(n);
      if (s.display === 'none') { gone = true; break; }
      op *= parseFloat(s.opacity);
    }
    if (gone) continue;
    const cs = getComputedStyle(el);
    const r = el.getBoundingClientRect();
    const srOnly = r.width <= 1 && r.height <= 1 && cs.position === 'absolute';
    if (srOnly) continue;
    let why = null;
    if (vis === 'hidden') why = 'visibility hidden';
    else if (op < 0.15) why = 'opacity ' + op.toFixed(2);
    else if (r.width < 1 || r.height < 1) why = 'zero size';
    else if (r.right < 0 || r.left > W) why = 'off the side of the page';
    if (why) hidden.push({ text: text.slice(0, 60), why, section: el.closest('[data-gb-id]')?.getAttribute('data-gb-id') ?? null });
  }
  const broken = [...document.images].filter((i) => i.complete && i.naturalWidth === 0 && i.getAttribute('src')).map((i) => i.getAttribute('src').slice(0, 80));
  const families = new Set();
  for (const el of document.querySelectorAll('body, body *')) {
    const f = getComputedStyle(el).fontFamily.split(',')[0].trim().replace(/^["']|["']$/g, '');
    if (f) families.add(f);
  }
  const generic = new Set(['serif','sans-serif','monospace','cursive','fantasy','system-ui','ui-sans-serif','ui-serif','ui-monospace','-apple-system','BlinkMacSystemFont','Segoe UI','Arial','Helvetica','Georgia','Times New Roman','Courier New','Menlo','Consolas']);
  const loaded = new Set([...document.fonts].filter((f) => f.status === 'loaded').map((f) => f.family.replace(/^["']|["']$/g, '')));
  const missingFonts = [...families].filter((f) => !generic.has(f) && !loaded.has(f) && !document.fonts.check('16px "' + f + '"'));
  const docW = document.documentElement.scrollWidth;
  const viewportMeta = Boolean(document.querySelector('meta[name="viewport"]'));
  return { hidden, broken, missingFonts, viewportMeta, wide: docW > W + 1 ? docW : 0, height: document.documentElement.scrollHeight };
})()`;

// Loaded before every page: records fade-up entrances (opacity from near 0 plus a slide), the AI's motion reflex
// that Tom ruled out on 2026-12-09, from CSS animations, CSS transitions and element.animate().
export const RECORDER = `(() => {
  const seen = new Map();
  const num = (v) => (v === undefined || v === null || v === '' ? null : parseFloat(v));
  const moves = (t) => {
    if (!t || t === 'none') return false;
    if (/translate/i.test(t)) return true;
    const m = String(t).match(/^matrix\\(([^)]+)\\)$/);
    if (m) {
      const v = m[1].split(',').map(Number);
      return (Math.abs(v[4]) > 0.5 || Math.abs(v[5]) > 0.5) && Math.abs(v[0] - 1) < 0.15 && Math.abs(v[3] - 1) < 0.15;
    }
    return /^matrix3d/.test(t);
  };
  const fadeUp = (f) => f && num(f.opacity) !== null && num(f.opacity) < 0.5 && moves(f.transform ?? f.translate);
  const rec = (el, how) => {
    if (!el || el.nodeType !== 1 || seen.has(el) || el.closest('[data-gb-overlay]')) return;
    seen.set(el, { how, section: el.closest('[data-gb-id]')?.getAttribute('data-gb-id') ?? null, text: (el.innerText || el.tagName).trim().replace(/\\s+/g, ' ').slice(0, 50) });
  };
  document.addEventListener('animationstart', (e) => {
    for (const a of e.target.getAnimations()) if (a.animationName === e.animationName && fadeUp(a.effect.getKeyframes()[0])) rec(e.target, 'CSS animation ' + e.animationName);
  }, true);
  document.addEventListener('transitionrun', (e) => {
    let op = null; let tr = false;
    for (const a of e.target.getAnimations()) {
      if (!a.transitionProperty) continue;
      const k = a.effect.getKeyframes()[0] || {};
      if (a.transitionProperty === 'opacity') op = num(k.opacity);
      if (a.transitionProperty === 'transform' || a.transitionProperty === 'translate') tr = moves(k.transform ?? k.translate);
    }
    if (op !== null && op < 0.5 && tr) rec(e.target, 'CSS transition');
  }, true);
  const animate = Element.prototype.animate;
  Element.prototype.animate = function (kf, opts) {
    try {
      let first = Array.isArray(kf) ? kf[0] : null;
      if (!first && kf && typeof kf === 'object') { first = {}; for (const [k, v] of Object.entries(kf)) first[k] = Array.isArray(v) ? v[0] : v; }
      if (fadeUp(first)) rec(this, 'element.animate()');
    } catch (err) { /* never break the page */ }
    return animate.call(this, kf, opts);
  };
  window.__gbFadeUps = () => [...seen.values()];
})()`;

// Scrolls the page down in full motion so scroll-triggered entrances run, then reads the recorder.
export async function scrollThrough(page, device) {
  await page.eval("document.documentElement.style.setProperty('scroll-behavior', 'auto', 'important')");
  const { height } = await page.eval('({ height: document.documentElement.scrollHeight })');
  const step = Math.round(DEVICES[device].height * 0.6);
  for (let y = 0; y <= height; y += step) {
    await page.eval(`scrollTo(0, ${y})`);
    await sleep(180);
  }
  await sleep(700);
  return page.eval('window.__gbFadeUps ? window.__gbFadeUps() : []');
}

export async function open(page, url, device, reduce) {
  const d = DEVICES[device];
  await page.send('Emulation.setDeviceMetricsOverride', { width: d.width, height: d.height, deviceScaleFactor: 1, mobile: d.mobile });
  await page.send('Emulation.setEmulatedMedia', { features: [{ name: 'prefers-reduced-motion', value: reduce ? 'reduce' : 'no-preference' }] });
  const loaded = page.waitFor('Page.loadEventFired', 20000);
  await page.send('Page.navigate', { url });
  await loaded;
  return Date.now();
}

export async function settle(page) {
  try { await Promise.race([page.eval('document.fonts.ready.then(() => true)', true), sleep(4000)]); } catch { /* fine */ }
  await sleep(250);
}

export async function shot(page, path) {
  const { data } = await page.send('Page.captureScreenshot', { format: 'png' });
  const buf = Buffer.from(data, 'base64');
  writeFileSync(path, buf);
  return buf;
}

// Viewport-sized shots down the page, scrolling between them (no stitching library needed).
export async function segments(page, base, device) {
  const files = [];
  await page.eval("document.documentElement.style.setProperty('scroll-behavior', 'auto', 'important'), document.body && document.body.style.setProperty('scroll-behavior', 'auto', 'important')");
  const { height } = await page.eval('({ height: document.documentElement.scrollHeight })');
  const step = Math.round(DEVICES[device].height * 0.9);
  const count = Math.min(MAX_SEGMENTS[device], Math.max(1, Math.ceil((height - DEVICES[device].height) / step) + 1));
  let lastY = -1;
  for (let i = 0; i < count; i++) {
    const y = await page.eval(`(scrollTo(0, ${i * step}), scrollY)`);
    if (lastY >= 0 && y - lastY < DEVICES[device].height * 0.25) break;
    lastY = y;
    await sleep(150);
    const f = `${base}-${i + 1}.png`;
    await shot(page, f);
    files.push(f);
  }
  await page.eval('scrollTo(0, 0)');
  return { files, truncated: Math.ceil((height - DEVICES[device].height) / step) + 1 > MAX_SEGMENTS[device] };
}

export function errorsSince(page, from) {
  const out = [];
  for (const e of page.events.slice(from)) {
    if (e.method === 'Runtime.exceptionThrown') out.push(`script error: ${(e.params.exceptionDetails.exception?.description ?? e.params.exceptionDetails.text).split('\n')[0]}`);
    else if (e.method === 'Log.entryAdded' && e.params.entry.level === 'error' && e.params.entry.source !== 'network') out.push(`console error: ${e.params.entry.text.slice(0, 160)}`);
    else if (e.method === 'Runtime.consoleAPICalled' && e.params.type === 'error') out.push(`console error: ${e.params.args.map((a) => a.value ?? a.description ?? '').join(' ').slice(0, 160)}`);
    else if (e.method === 'Network.loadingFailed' && !e.params.canceled) out.push(`failed to load: ${e.params.errorText}${e.params.type ? ` (${e.params.type})` : ''}`);
  }
  return [...new Set(out)];
}

// One tall image per direction: the rest-state segments (desktop, phone) and the top of the page in every scheme.
const esc = (t) => String(t).replace(/&/g, '&amp;').replace(/</g, '&lt;');
function sheetHtml(name, desktop, phone, schemes) {
  const img = (f, w) => `<img src="${f.split(/[\\/]/).pop()}" style="display:block;width:${w}px;margin:0 0 6px">`;
  return `<!doctype html><meta charset="utf-8"><style>body{margin:0;padding:16px;background:#d9d9d4;font:600 16px system-ui;display:flex;gap:16px;align-items:flex-start}h1{font-size:16px;margin:0 0 8px}p{font:500 13px system-ui;margin:0 0 3px}</style>
<div><h1>${esc(name)} · desktop, rest state</h1>${desktop.map((f) => img(f, 640)).join('')}</div>
<div><h1>phone, rest state</h1>${phone.map((f) => img(f, 260)).join('')}</div>
<div><h1>schemes</h1>${schemes.map((x) => `<p>${esc(x.label)}</p>${img(x.file, 300)}`).join('')}</div>`;
}

export async function look({ projectDir, only = null, showroom = true, deadlineMs = 300000 }) {
  const end = Date.now() + deadlineMs;
  const guard = (what) => { if (Date.now() > end) throw new Error(`look.mjs ran past its ${deadlineMs / 1000} s limit (at ${what}); the machine may be busy, so run it again`); };
  const { manifest, error } = readManifest(projectDir);
  if (!manifest) throw new Error(error);
  const outDir = join(showroomDir(projectDir), 'look');
  mkdirSync(outDir, { recursive: true });
  const server = createShowroomServer({ projectDir });
  await new Promise((r) => server.listen(0, '127.0.0.1', r));
  const base = `http://127.0.0.1:${server.address().port}`;
  const chrome = await launch();
  const report = { time: new Date().toISOString(), ok: true, directions: [], showroom: null };
  try {
    const page = await newPage(chrome.browser);
    await page.send('Page.addScriptToEvaluateOnNewDocument', { source: RECORDER });
    const dirs = (manifest.directions ?? []).filter((d) => !only || only.includes(d.id));
    for (const d of dirs) {
      guard(d.id);
      const own = d.schemes?.[0]?.id;
      const plain = `${base}/m/${encodeURIComponent(d.file)}`;
      const url = own ? `${plain}?scheme=${encodeURIComponent(own)}&mode=light` : plain;
      const r = { id: d.id, name: d.name, files: [], findings: [], notes: [], moved: null };
      const p = (s) => join(outDir, `${d.id}-${s}`);

      // Motion frames: full motion, top of the page.
      const from = page.events.length;
      const t0 = await open(page, url, 'desktop', false);
      const at = async (ms, label) => { await sleep(Math.max(0, ms - (Date.now() - t0))); const f = p(`motion-${label}.png`); r.files.push(f); return shot(page, f); };
      const a = await at(300, '0.3s');
      const b = await at(1000, '1s');
      await at(3000, '3s');
      r.moved = !a.equals(b);
      if (!r.moved) r.notes.push('nothing moved at the top of the page between 0.3 s and 1 s after the load event');
      const fades = await scrollThrough(page, 'desktop');
      if (fades.length) {
        const where = [...new Set(fades.map((f) => f.section ?? 'page'))].join(', ');
        r.findings.push(`fade-up entrance (opacity from near 0 plus a slide) on ${fades.length} element${fades.length === 1 ? '' : 's'}, in ${where}, e.g. "${fades[0].text}" (${fades[0].how}): the AI's motion reflex, which Tom ruled out (2026-12-09). Use the direction's motion approach instead`);
      }

      guard(`${d.id} rest state`);
      // Rest state, desktop and phone.
      const rest = {};
      for (const device of ['desktop', 'phone']) {
        await open(page, url, device, true);
        await settle(page);
        const probe = await page.eval(PROBE(DEVICES[device].width));
        for (const x of probe.hidden.slice(0, 8)) r.findings.push(`${device}: hidden at rest (${x.why}${x.section ? `, in ${x.section}` : ''}): "${x.text}"`);
        if (probe.hidden.length > 8) r.findings.push(`${device}: ${probe.hidden.length - 8} more hidden text elements`);
        if (device === 'phone' && !probe.viewportMeta) r.findings.push('phone: no <meta name="viewport" content="width=device-width, initial-scale=1">, so phones show the desktop layout zoomed out');
        if (probe.wide) r.findings.push(`${device}: the page is ${probe.wide}px wide, wider than the screen (${DEVICES[device].width}px)`);
        for (const s of probe.broken) r.findings.push(`${device}: broken image ${s}`);
        if (device === 'desktop' && probe.missingFonts.length) r.notes.push(`fonts not loaded (offline, or a wrong name): ${probe.missingFonts.join(', ')}`);
        const seg = await segments(page, p(`rest-${device}`), device);
        rest[device] = seg.files;
        r.files.push(...seg.files);
        if (seg.truncated) r.notes.push(`${device}: page longer than ${MAX_SEGMENTS[device]} screens; only the first ${MAX_SEGMENTS[device]} were captured`);
      }
      for (const e of errorsSince(page, from)) {
        if (/failed to load/.test(e) && /font|Font|stylesheet/i.test(e)) r.notes.push(e); else r.findings.push(e);
      }

      guard(`${d.id} schemes`);
      // Every scheme, light and dark: the top of the page at rest.
      const schemeShots = [];
      for (const s of d.schemes ?? []) {
        for (const mode of ['light', 'dark']) {
          await open(page, `${plain}?scheme=${encodeURIComponent(s.id)}&mode=${mode}`, 'desktop', true);
          await settle(page);
          await sleep(200);
          const f = p(`scheme-${s.id}-${mode}.png`);
          await shot(page, f);
          r.files.push(f);
          schemeShots.push({ label: `${s.name ?? s.id} (${s.kind}) · ${mode}`, file: f });
        }
      }

      // The contact sheet: one image to look at first.
      const sheet = `${d.id}-sheet.html`;
      writeFileSync(join(outDir, sheet), sheetHtml(`${d.id} · ${d.name}`, rest.desktop, rest.phone, schemeShots));
      await open(page, `${base}/m/look/${sheet}`, 'desktop', true);
      await settle(page);
      const { height } = await page.eval('({ height: document.documentElement.scrollHeight })');
      await page.send('Emulation.setDeviceMetricsOverride', { width: 1300, height: Math.min(height, 12000), deviceScaleFactor: 1, mobile: false });
      await sleep(200);
      const sf = p('sheet.png');
      await shot(page, sf);
      r.files.unshift(sf);

      if (r.findings.length) report.ok = false;
      report.directions.push(r);
    }
    if (showroom) {
      await page.send('Emulation.setDeviceMetricsOverride', { width: 1440, height: 1000, deviceScaleFactor: 1, mobile: false });
      await page.send('Emulation.setEmulatedMedia', { features: [{ name: 'prefers-reduced-motion', value: 'no-preference' }] });
      const loaded = page.waitFor('Page.loadEventFired', 20000);
      await page.send('Page.navigate', { url: `${base}/` });
      await loaded;
      await sleep(2500);
      const f = join(outDir, 'showroom.png');
      await shot(page, f);
      report.showroom = f;
    }
    await page.close();
  } finally {
    await chrome.close();
    server.close();
  }
  writeFileSync(join(outDir, 'look.json'), JSON.stringify(report, null, 2) + '\n');
  return report;
}
