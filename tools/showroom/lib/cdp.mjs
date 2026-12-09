// A minimal Chrome DevTools Protocol client over Node's built-in WebSocket (Node 22+). No dependencies.
import { spawn, spawnSync } from 'node:child_process';
import { existsSync, mkdtempSync, readFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { delimiter, join } from 'node:path';

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

export function findChrome() {
  if (process.env.CHROME_PATH && existsSync(process.env.CHROME_PATH)) return process.env.CHROME_PATH;
  const pf = [process.env.PROGRAMFILES, process.env['PROGRAMFILES(X86)'], process.env.LOCALAPPDATA].filter(Boolean);
  const candidates = process.platform === 'win32'
    ? pf.flatMap((p) => [join(p, 'Google', 'Chrome', 'Application', 'chrome.exe'), join(p, 'Microsoft', 'Edge', 'Application', 'msedge.exe'), join(p, 'Chromium', 'Application', 'chrome.exe')])
    : process.platform === 'darwin'
      ? ['/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', '/Applications/Chromium.app/Contents/MacOS/Chromium', '/Applications/Microsoft Edge.app/Contents/MacOS/Microsoft Edge']
      : (process.env.PATH || '').split(delimiter).flatMap((d) => ['google-chrome', 'google-chrome-stable', 'chromium', 'chromium-browser', 'microsoft-edge'].map((n) => join(d, n)));
  return candidates.find((p) => existsSync(p)) ?? null;
}

class Cdp {
  constructor(ws) {
    this.ws = ws; this.seq = 0; this.pending = new Map(); this.listeners = new Set();
    ws.addEventListener('message', (m) => {
      const msg = JSON.parse(typeof m.data === 'string' ? m.data : Buffer.from(m.data).toString('utf8'));
      if (msg.id && this.pending.has(msg.id)) {
        const { resolve, reject, timer } = this.pending.get(msg.id);
        clearTimeout(timer);
        this.pending.delete(msg.id);
        if (msg.error) reject(new Error(`${msg.error.message} (${msg.error.code})`)); else resolve(msg.result);
      } else for (const fn of this.listeners) fn(msg);
    });
  }
  send(method, params = {}, sessionId) {
    const id = ++this.seq;
    this.ws.send(JSON.stringify(sessionId ? { id, method, params, sessionId } : { id, method, params }));
    return new Promise((resolve, reject) => {
      const timer = setTimeout(() => { if (this.pending.delete(id)) reject(new Error(`${method} timed out`)); }, 15000);
      this.pending.set(id, { resolve, reject, timer });
    });
  }
  // Chrome went away: fail every waiting request now instead of letting each one time out.
  failAll(reason) {
    for (const [id, { reject, timer }] of this.pending) { clearTimeout(timer); this.pending.delete(id); reject(new Error(reason)); }
  }
}

export async function launch({ chrome = findChrome() } = {}) {
  if (!chrome) throw new Error('no Chrome, Chromium or Edge found; set CHROME_PATH');
  if (typeof WebSocket === 'undefined') throw new Error(`look.mjs needs Node 22 or newer (this is ${process.version})`);
  const dir = mkdtempSync(join(tmpdir(), 'gb-chrome-'));
  const proc = spawn(chrome, [
    '--headless=new', '--remote-debugging-port=0', `--user-data-dir=${dir}`, '--no-first-run', '--no-default-browser-check',
    '--disable-gpu', '--hide-scrollbars', '--mute-audio', '--disable-extensions', '--force-color-profile=srgb', 'about:blank',
  ], { stdio: 'ignore' });
  const portFile = join(dir, 'DevToolsActivePort');
  for (let i = 0; i < 300 && !existsSync(portFile); i++) await sleep(50);
  if (!existsSync(portFile)) { proc.kill(); throw new Error('Chrome didn\'t start'); }
  let port; let path;
  for (let i = 0; i < 50; i++) {
    [port, path] = readFileSync(portFile, 'utf8').trim().split(/\r?\n/);
    if (port && path) break;
    await sleep(50);
  }
  const ws = new WebSocket(`ws://127.0.0.1:${port}${path}`);
  try {
    await new Promise((resolve, reject) => {
      const t = setTimeout(() => reject(new Error('Chrome didn\'t accept the connection within 10 s')), 10000);
      ws.addEventListener('open', () => { clearTimeout(t); resolve(); }, { once: true });
      ws.addEventListener('error', () => { clearTimeout(t); reject(new Error('can\'t connect to Chrome')); }, { once: true });
    });
  } catch (err) { try { proc.kill(); } catch { /* gone */ } throw err; }
  const browser = new Cdp(ws);
  const exited = new Promise((r) => proc.once('exit', r));
  proc.once('exit', () => browser.failAll('Chrome exited'));
  ws.addEventListener('close', () => browser.failAll('the connection to Chrome closed'));
  proc.unref(); // a Chrome that won't quit must never keep Node running
  return {
    browser,
    async close() {
      try { await Promise.race([browser.send('Browser.close'), sleep(2000)]); } catch { /* already gone */ }
      await Promise.race([exited, sleep(3000)]);
      if (proc.exitCode === null) {
        try { if (process.platform === 'win32') spawnSync('taskkill', ['/pid', String(proc.pid), '/T', '/F'], { stdio: 'ignore' }); else proc.kill('SIGKILL'); } catch { /* gone */ }
      }
      try { ws.close(); } catch { /* gone */ }
      try { rmSync(dir, { recursive: true, force: true, maxRetries: 5, retryDelay: 200 }); } catch { /* temp dir; the OS cleans it */ }
    },
  };
}

export async function newPage(browser) {
  const { targetId } = await browser.send('Target.createTarget', { url: 'about:blank' });
  const { sessionId } = await browser.send('Target.attachToTarget', { targetId, flatten: true });
  const events = [];
  const waiters = new Set();
  browser.listeners.add((msg) => {
    if (msg.sessionId !== sessionId) return;
    events.push(msg);
    for (const w of waiters) if (w.test(msg)) { waiters.delete(w); w.resolve(msg); }
  });
  const page = {
    events,
    send: (m, p) => browser.send(m, p, sessionId),
    waitFor(method, ms = 15000) {
      return new Promise((resolve, reject) => {
        const timer = setTimeout(() => { if (waiters.delete(w)) reject(new Error(`waited ${ms} ms for ${method}`)); }, ms);
        const w = { test: (msg) => msg.method === method, resolve: (msg) => { clearTimeout(timer); resolve(msg); } };
        waiters.add(w);
      });
    },
    async eval(expression, awaitPromise = false) {
      const r = await page.send('Runtime.evaluate', { expression, awaitPromise, returnByValue: true });
      if (r.exceptionDetails) throw new Error(r.exceptionDetails.exception?.description ?? r.exceptionDetails.text);
      return r.result.value;
    },
    close: () => browser.send('Target.closeTarget', { targetId }),
  };
  await page.send('Page.enable');
  await page.send('Runtime.enable');
  await page.send('Network.enable');
  await page.send('Log.enable');
  return page;
}
