#!/usr/bin/env node
// The critic's eyes (SPEC §6.4): renders any page at 375, 768 and 1440 px, in the reduced-motion rest state, in
// dark mode when the page has one, and as motion frames, and measures what a look can miss: near-miss alignments,
// text contrast, small tap targets, missing focus rings, dead links, page weight, endless loops, fade-ups, text
// hidden at rest, overflow and script errors. Needs Chrome or Edge and Node 22+.
import { parseArgs } from 'node:util';
import { createServer } from 'node:http';
import { existsSync, mkdirSync, readFileSync, statSync, writeFileSync } from 'node:fs';
import { basename, dirname, extname, join, resolve, sep } from 'node:path';
import { pathToFileURL } from 'node:url';
import { launch, newPage } from '../showroom/lib/cdp.mjs';
import { DEVICES, MAX_SEGMENTS, PROBE, RECORDER, errorsSince, open, scrollThrough, segments, settle, shot, sleep } from '../showroom/lib/look.mjs';

Object.assign(DEVICES, {
  mobile: { width: 375, height: 812, mobile: true },
  tablet: { width: 768, height: 1024, mobile: true },
  wide: { width: 1440, height: 900, mobile: false },
});
Object.assign(MAX_SEGMENTS, { mobile: 8, tablet: 6, wide: 5 });

// Runs in the page at rest. Measures; the critic decides.
const MEASURE = (W, mobile) => `(() => {
  const out = { misaligned: [], lowContrast: [], smallTargets: [], deadLinks: [] };
  const shown = (el) => { const r = el.getBoundingClientRect(); const cs = getComputedStyle(el); return r.width > 0 && r.height > 0 && cs.visibility !== 'hidden' && parseFloat(cs.opacity) > 0.1; };
  const label = (el) => (el.innerText || el.getAttribute('aria-label') || el.getAttribute('alt') || el.tagName.toLowerCase()).trim().replace(/\\s+/g, ' ').slice(0, 50);
  const where = (el) => { const s = el.closest('[data-gb-id],section,header,footer,nav,main'); return s ? (s.getAttribute('data-gb-id') || s.id || s.tagName.toLowerCase()) : 'page'; };

  // Near-miss alignment: left edges of block-level content 1-6 px apart.
  const blocks = [...document.querySelectorAll('h1,h2,h3,h4,h5,h6,p,ul,ol,li,img,svg,button,a,input,figure,table,blockquote,form,label')]
    .filter((e) => shown(e) && getComputedStyle(e).display !== 'inline' && !e.closest('[data-gb-overlay]'));
  const lefts = new Map();
  for (const e of blocks) {
    const x = Math.round(e.getBoundingClientRect().left + scrollX);
    if (x < 2 || x > ${W} - 40) continue;
    if (!lefts.has(x)) lefts.set(x, []);
    lefts.get(x).push(e);
  }
  const xs = [...lefts.keys()].sort((a, b) => a - b);
  for (let i = 1; i < xs.length; i++) {
    const d = xs[i] - xs[i - 1];
    if (d < 1 || d > 6) continue;
    const a = lefts.get(xs[i - 1]); const b = lefts.get(xs[i]);
    const [few, many, x, col] = a.length <= b.length ? [a, b, xs[i - 1], xs[i]] : [b, a, xs[i], xs[i - 1]];
    out.misaligned.push({ off: d, x, column: col, columnCount: many.length, el: label(few[0]), tag: few[0].tagName.toLowerCase(), where: where(few[0]) });
  }

  // Text contrast against the nearest solid background (skipped over images and gradients).
  const rgb = (c) => { const m = c.match(/^rgba?\\(([^)]+)\\)$/); if (!m) return null; const v = m[1].split(/[ ,\\/]+/).filter(Boolean).map(Number); return v.length >= 3 ? [v[0], v[1], v[2], v.length > 3 ? v[3] : 1] : null; };
  const lum = ([r, g, b]) => { const f = (c) => { c /= 255; return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4; }; return 0.2126 * f(r) + 0.7152 * f(g) + 0.0722 * f(b); };
  const bgOf = (el) => { for (let n = el; n; n = n.parentElement) { const cs = getComputedStyle(n); if (cs.backgroundImage !== 'none') return null; const c = rgb(cs.backgroundColor); if (c && c[3] > 0.95) return c; if (c === null && cs.backgroundColor !== 'transparent') return null; } return [255, 255, 255, 1]; };
  const seen = new Set();
  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  while (walker.nextNode()) {
    const el = walker.currentNode.parentElement;
    if (!el || seen.has(el) || !walker.currentNode.textContent.trim() || !shown(el) || el.closest('[data-gb-overlay],[aria-hidden="true"],script,style')) continue;
    seen.add(el);
    const cs = getComputedStyle(el);
    const fg = rgb(cs.color); const bg = bgOf(el);
    if (!fg || !bg || fg[3] < 0.95) continue;
    const L1 = lum(fg); const L2 = lum(bg);
    const ratio = (Math.max(L1, L2) + 0.05) / (Math.min(L1, L2) + 0.05);
    const size = parseFloat(cs.fontSize); const bold = parseInt(cs.fontWeight, 10) >= 700;
    const min = size >= 24 || (size >= 18.66 && bold) ? 3 : 4.5;
    if (ratio < min) out.lowContrast.push({ ratio: Math.round(ratio * 100) / 100, min, text: label(el), size: Math.round(size), where: where(el) });
  }

  // Tap targets under 24 x 24 px on small screens (WCAG 2.5.8), links inside running text excepted.
  if (${mobile}) {
    for (const el of document.querySelectorAll('a[href],button,input,select,textarea,[role="button"],[role="link"]')) {
      if (!shown(el)) continue;
      const cs = getComputedStyle(el);
      if (cs.display === 'inline' && el.closest('p,li,td,dd,blockquote')) continue;
      const r = el.getBoundingClientRect();
      if (r.width < 24 || r.height < 24) out.smallTargets.push({ size: Math.round(r.width) + 'x' + Math.round(r.height), el: label(el), where: where(el) });
    }
  }

  // Links that go nowhere.
  for (const a of document.querySelectorAll('a')) {
    const h = a.getAttribute('href');
    if (h === null || h === '' || h === '#') out.deadLinks.push({ el: label(a), href: h, where: where(a) });
    else if (h.startsWith('#') && !document.getElementById(decodeURIComponent(h.slice(1)))) out.deadLinks.push({ el: label(a), href: h, where: where(a) });
  }
  return out;
})()`;

// Focus: press Tab and compare each focused element with how it looked before.
async function focusCheck(page, n = 12) {
  await page.eval(`(() => {
    window.__gbBase = new Map();
    const keys = ['outlineStyle', 'outlineWidth', 'outlineColor', 'boxShadow', 'borderColor', 'backgroundColor', 'color', 'textDecorationLine'];
    for (const el of document.querySelectorAll('a[href],button,input,select,textarea,[tabindex]:not([tabindex="-1"])')) {
      const cs = getComputedStyle(el); window.__gbBase.set(el, keys.map((k) => cs[k]).join('|'));
    }
    window.__gbKeys = keys; document.activeElement && document.activeElement.blur && document.activeElement.blur();
  })()`);
  const missing = [];
  for (let i = 0; i < n; i++) {
    for (const type of ['keyDown', 'keyUp']) await page.send('Input.dispatchKeyEvent', { type, key: 'Tab', code: 'Tab', windowsVirtualKeyCode: 9, nativeVirtualKeyCode: 9 });
    await sleep(120);
    const r = await page.eval(`(() => {
      const el = document.activeElement; if (!el || el === document.body || !window.__gbBase.has(el)) return null;
      const cs = getComputedStyle(el); const now = window.__gbKeys.map((k) => cs[k]).join('|');
      return { same: now === window.__gbBase.get(el), el: (el.innerText || el.getAttribute('aria-label') || el.tagName).trim().replace(/\\s+/g, ' ').slice(0, 40) };
    })()`);
    if (r && r.same && !missing.some((m) => m === r.el)) missing.push(r.el);
  }
  return missing;
}

function mediaBudget(page, from) {
  const types = new Map(); const out = [];
  for (const e of page.events.slice(from)) if (e.method === 'Network.responseReceived') types.set(e.params.requestId, { url: e.params.response.url, type: e.params.type });
  let total = 0;
  for (const e of page.events.slice(from)) {
    if (e.method !== 'Network.loadingFinished') continue;
    total += e.params.encodedDataLength;
    const t = types.get(e.params.requestId);
    if (t) out.push({ ...t, bytes: e.params.encodedDataLength });
  }
  out.sort((a, b) => b.bytes - a.bytes);
  return { total, largest: out.slice(0, 5) };
}

const kb = (b) => `${Math.round(b / 1024)} KB`;

// "375 px: X", "768 px: X", "1440 px: X" become "375, 768 and 1440 px: X".
function mergeWidths(lines) {
  const groups = new Map(); const order = [];
  for (const l of lines) {
    const m = l.match(/^(\d+) px: (.*)$/s);
    const key = m ? m[2] : l;
    if (!groups.has(key)) { groups.set(key, []); order.push(key); }
    if (m) groups.get(key).push(m[1]);
  }
  return order.map((k) => {
    const w = groups.get(k);
    if (!w.length) return k;
    const list = w.length === 1 ? w[0] : `${w.slice(0, -1).join(', ')} and ${w.at(-1)}`;
    return `${list} px: ${k}`;
  });
}
const esc = (t) => String(t).replace(/&/g, '&amp;').replace(/</g, '&lt;');

function sheet(name, cols) {
  const img = (f, w) => `<img src="${basename(f)}" style="display:block;width:${w}px;margin:0 0 6px">`;
  return `<!doctype html><meta charset="utf-8"><style>body{margin:0;padding:16px;background:#d9d9d4;font:600 15px system-ui;display:flex;gap:14px;align-items:flex-start}h1{font-size:15px;margin:0 0 8px}</style>
${cols.map((c) => `<div><h1>${esc(c.title)}</h1>${c.files.map((f) => img(f, c.width)).join('')}</div>`).join('\n')}`;
}

// Serves a local file's folder so relative assets load.
function staticServer(dir) {
  const TYPES = { '.html': 'text/html', '.css': 'text/css', '.js': 'text/javascript', '.mjs': 'text/javascript', '.svg': 'image/svg+xml', '.png': 'image/png', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.webp': 'image/webp', '.avif': 'image/avif', '.gif': 'image/gif', '.woff2': 'font/woff2', '.json': 'application/json', '.mp4': 'video/mp4', '.webm': 'video/webm' };
  const root = resolve(dir);
  return createServer((req, res) => {
    let p;
    try { p = resolve(root, '.' + decodeURIComponent(new URL(req.url, 'http://x').pathname)); } catch { res.writeHead(400).end(); return; }
    if (!(p === root || p.startsWith(root + sep)) || !existsSync(p) || statSync(p).isDirectory()) { res.writeHead(404).end(); return; }
    res.writeHead(200, { 'content-type': TYPES[extname(p).toLowerCase()] ?? 'application/octet-stream' });
    res.end(readFileSync(p));
  });
}

export async function shoot({ target, out, deadlineMs = 300000 }) {
  const end = Date.now() + deadlineMs;
  const guard = (what) => { if (Date.now() > end) throw new Error(`shoot.mjs ran past ${deadlineMs / 1000} s (at ${what})`); };
  mkdirSync(out, { recursive: true });
  let server = null; let url = target;
  if (!/^https?:\/\//.test(target)) {
    const file = resolve(target);
    if (!existsSync(file)) throw new Error(`no such file or URL: ${target}`);
    server = staticServer(dirname(file));
    await new Promise((r) => server.listen(0, '127.0.0.1', r));
    url = `http://127.0.0.1:${server.address().port}/${encodeURIComponent(basename(file))}`;
  }
  const chrome = await launch();
  const r = { target, time: new Date().toISOString(), findings: [], checks: [], notes: [], files: { sheet: null, frames: [], dark: null } };
  try {
    const page = await newPage(chrome.browser);
    await page.send('Page.addScriptToEvaluateOnNewDocument', { source: RECORDER });
    const p = (s) => join(out, s);

    // Full motion, wide: frames, weight, loops, fade-ups.
    const from = page.events.length;
    const t0 = await open(page, url, 'wide', false);
    for (const [ms, label] of [[300, '0.3s'], [1000, '1s'], [3000, '3s']]) {
      await sleep(Math.max(0, ms - (Date.now() - t0)));
      const f = p(`motion-${label}.png`); await shot(page, f); r.files.frames.push(f);
    }
    const media = mediaBudget(page, from);
    r.media = media;
    if (media.total > 4 * 1024 * 1024) r.findings.push(`page weight ${kb(media.total)} (over 4 MB); largest: ${media.largest.slice(0, 3).map((x) => `${x.url.split('/').pop()} ${kb(x.bytes)}`).join(', ')}`);
    for (const x of media.largest) if (x.type === 'Image' && x.bytes > 400 * 1024) r.findings.push(`image ${x.url.split('/').pop()} is ${kb(x.bytes)} (over 400 KB)`);
    const loops = await page.eval(`(() => {
      const anims = document.getAnimations().filter((a) => a.effect && a.effect.getTiming().iterations === Infinity && a.playState === 'running');
      const videos = [...document.querySelectorAll('video[autoplay][loop]')];
      const pause = [...document.querySelectorAll('button,[role="button"]')].some((b) => /pause|stop|motion/i.test(b.innerText + ' ' + (b.getAttribute('aria-label') || '')));
      return { count: anims.length + videos.length, pause };
    })()`);
    if (loops.count && !loops.pause) r.checks.push(`${loops.count} endless loop(s) and no pause or stop control: fine if each stops within 5 s or is the page's essential content; otherwise add one (WCAG 2.2.2)`);
    const fades = await scrollThrough(page, 'wide');
    if (fades.length) r.findings.push(`fade-up entrance on ${fades.length} element(s), e.g. "${fades[0].text}" (${fades[0].how}): the AI's reflex (guidelines/ai-tells.md)`);
    guard('focus');
    await open(page, url, 'wide', true);
    await settle(page);
    const noFocus = await focusCheck(page);
    if (noFocus.length) r.findings.push(`no visible focus on ${noFocus.length} control(s) reached by Tab: ${noFocus.slice(0, 4).map((x) => `"${x}"`).join(', ')}`);

    // Rest state at three widths.
    const cols = [];
    for (const [device, title, w] of [['mobile', '375 px', 260], ['tablet', '768 px', 340], ['wide', '1440 px', 560]]) {
      guard(device);
      await open(page, url, device, true);
      await settle(page);
      const probe = await page.eval(PROBE(DEVICES[device].width));
      const m = await page.eval(MEASURE(DEVICES[device].width, device === 'mobile'));
      for (const x of probe.hidden.slice(0, 6)) r.findings.push(`${title}: hidden at rest (${x.why}): "${x.text}"`);
      if (probe.wide) r.findings.push(`${title}: the page is ${probe.wide} px wide, wider than the screen`);
      if (device === 'mobile' && !probe.viewportMeta) r.findings.push('no viewport meta tag: phones show the desktop layout zoomed out');
      for (const s of probe.broken) r.findings.push(`${title}: broken image ${s}`);
      if (device === 'wide' && probe.missingFonts.length) r.notes.push(`fonts not loaded: ${probe.missingFonts.join(', ')}`);
      for (const x of m.misaligned.slice(0, 5)) r.checks.push(`${title}: near-miss alignment, ${x.off} px: <${x.tag}> "${x.el}" in ${x.where} starts at x=${x.x}, ${x.columnCount} block(s) share x=${x.column}. Look: a real misalignment, or two columns?`);
      for (const x of m.lowContrast.slice(0, 6)) r.findings.push(`${title}: contrast ${x.ratio}:1 (needs ${x.min}:1) on "${x.text}" (${x.size} px) in ${x.where}`);
      for (const x of m.smallTargets.slice(0, 6)) r.findings.push(`${title}: tap target ${x.size} px (under 24x24) "${x.el}" in ${x.where}`);
      if (device === 'wide') for (const x of m.deadLinks.slice(0, 6)) r.findings.push(`dead link "${x.el}" (href ${x.href === null ? 'missing' : `"${x.href}"`}) in ${x.where}`);
      const seg = await segments(page, p(`rest-${device}`), device);
      cols.push({ title: `${title}, rest state`, width: w, files: seg.files });
    }

    // Dark mode, when the page has one.
    await page.send('Emulation.setEmulatedMedia', { features: [{ name: 'prefers-color-scheme', value: 'dark' }, { name: 'prefers-reduced-motion', value: 'reduce' }] });
    await page.send('Page.reload');
    await sleep(600);
    await settle(page);
    const darkBg = await page.eval('getComputedStyle(document.body).backgroundColor + "|" + getComputedStyle(document.documentElement).backgroundColor');
    await page.send('Emulation.setEmulatedMedia', { features: [{ name: 'prefers-color-scheme', value: 'light' }, { name: 'prefers-reduced-motion', value: 'reduce' }] });
    await page.send('Page.reload');
    await sleep(600);
    const lightBg = await page.eval('getComputedStyle(document.body).backgroundColor + "|" + getComputedStyle(document.documentElement).backgroundColor');
    if (darkBg !== lightBg) {
      await page.send('Emulation.setEmulatedMedia', { features: [{ name: 'prefers-color-scheme', value: 'dark' }, { name: 'prefers-reduced-motion', value: 'reduce' }] });
      await page.send('Page.reload');
      await sleep(600);
      await settle(page);
      const m = await page.eval(MEASURE(DEVICES.wide.width, false));
      for (const x of m.lowContrast.slice(0, 6)) r.findings.push(`dark mode: contrast ${x.ratio}:1 (needs ${x.min}:1) on "${x.text}" in ${x.where}`);
      r.files.dark = p('dark-wide.png'); await shot(page, r.files.dark);
      cols.push({ title: 'dark, 1440 px', width: 400, files: [r.files.dark] });
    } else r.notes.push('no dark mode (prefers-color-scheme: dark changes nothing)');
    cols.push({ title: 'motion 0.3 s / 1 s / 3 s', width: 300, files: r.files.frames });

    for (const e of errorsSince(page, from)) (/failed to load/.test(e) && /font|stylesheet/i.test(e) ? r.notes : r.findings).push(e);
    writeFileSync(p('sheet.html'), sheet(target, cols));
    const sl = staticServer(out);
    await new Promise((res) => sl.listen(0, '127.0.0.1', res));
    try {
      await page.send('Emulation.setDeviceMetricsOverride', { width: 1600, height: 900, deviceScaleFactor: 1, mobile: false });
      const loaded = page.waitFor('Page.loadEventFired', 20000);
      await page.send('Page.navigate', { url: `http://127.0.0.1:${sl.address().port}/sheet.html` });
      await loaded; await sleep(400);
      const { height } = await page.eval('({ height: document.documentElement.scrollHeight })');
      await page.send('Emulation.setDeviceMetricsOverride', { width: 1600, height: Math.min(height, 14000), deviceScaleFactor: 1, mobile: false });
      await sleep(250);
      r.files.sheet = p('sheet.png'); await shot(page, r.files.sheet);
    } finally { sl.close(); }
    await page.close();
  } finally {
    await chrome.close();
    if (server) server.close();
  }
  r.findings = mergeWidths(r.findings);
  r.checks = mergeWidths(r.checks);
  writeFileSync(join(out, 'shoot.json'), JSON.stringify(r, null, 2) + '\n');
  return r;
}

const HELP = `node tools/critic/shoot.mjs <url or html file> [--out <dir>]

Writes <dir>/sheet.png (375, 768, 1440 px at rest, dark mode, motion frames: look at it first), the single shots
and shoot.json, and prints FINDINGS (measured, fix or justify), CHECKS (measured, confirm by looking) and notes.
Default <dir>: .design/critic/<page name> in the current folder.`;

if (process.argv[1] && import.meta.url === pathToFileURL(resolve(process.argv[1])).href) {
  let o;
  try { o = parseArgs({ options: { out: { type: 'string' }, help: { type: 'boolean' } }, allowPositionals: true, strict: true }); } catch (err) { process.stderr.write(`shoot.mjs: ${err.message}\n`); process.exit(2); }
  if (o.values.help || !o.positionals[0]) { process.stdout.write(HELP + '\n'); process.exit(o.values.help ? 0 : 2); }
  const target = o.positionals[0];
  const name = basename(target.replace(/[?#].*$/, '').replace(/\/$/, '')).replace(/[^a-z0-9._-]+/gi, '-') || 'page';
  const out = resolve(o.values.out ?? join('.design', 'critic', name));
  try {
    const r = await shoot({ target, out });
    process.stdout.write(`look at: ${r.files.sheet}\n`);
    for (const f of r.findings) process.stdout.write(`FINDING: ${f}\n`);
    for (const c of r.checks) process.stdout.write(`CHECK: ${c}\n`);
    for (const n of r.notes) process.stdout.write(`note: ${n}\n`);
    process.stdout.write(`page weight ${kb(r.media.total)}. ${r.findings.length} finding(s), ${r.checks.length} check(s).\n`);
  } catch (err) { process.stderr.write(`shoot.mjs: ${err.message}\n`); process.exit(2); }
}
