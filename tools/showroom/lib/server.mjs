// The showroom's local server (SPEC §6.9). Dependency-free. It serves the showroom page, the runtime every mock-up
// loads, and the project's .design/showroom/ folder, and it saves the user's choices. Nothing else is reachable.
import { createServer } from 'node:http';
import { existsSync, readFileSync, statSync } from 'node:fs';
import { join, extname, resolve, sep } from 'node:path';
import { fileURLToPath } from 'node:url';
import { checkShowroom, readManifest, showroomDir } from './check.mjs';
import { addEvent, readChoices } from './choices.mjs';
import { currentDraws, drawLabel } from './draws.mjs';
import { loadProject } from '../../roll/project.mjs';
import { seedName } from '../../roll/seed.mjs';

const HERE = fileURLToPath(new URL('..', import.meta.url));
const TYPES = {
  '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.mjs': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8', '.json': 'application/json; charset=utf-8', '.svg': 'image/svg+xml',
  '.png': 'image/png', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.webp': 'image/webp', '.avif': 'image/avif',
  '.gif': 'image/gif', '.woff2': 'font/woff2', '.woff': 'font/woff', '.mp4': 'video/mp4', '.webm': 'video/webm',
  '.txt': 'text/plain; charset=utf-8',
};
const MAX_BODY = 64 * 1024;

// Resolves a URL path under base, or null if it would leave base.
function inside(base, rel) {
  let decoded;
  try { decoded = decodeURIComponent(rel); } catch { return null; }
  if (decoded.includes('\0') || decoded.includes('\\')) return null;
  const root = resolve(base);
  const p = resolve(root, '.' + (decoded.startsWith('/') ? decoded : `/${decoded}`));
  return p === root || p.startsWith(root + sep) ? p : null;
}

function send(res, status, body, type = 'text/plain; charset=utf-8') {
  res.writeHead(status, { 'content-type': type, 'cache-control': 'no-store', 'x-content-type-options': 'nosniff' });
  res.end(body);
}
const json = (res, status, obj) => send(res, status, JSON.stringify(obj), 'application/json; charset=utf-8');

function file(res, path) {
  if (!path || !existsSync(path) || !statSync(path).isFile()) return send(res, 404, 'not found');
  send(res, 200, readFileSync(path), TYPES[extname(path).toLowerCase()] ?? 'application/octet-stream');
}

export function manifestPayload(projectDir) {
  const check = checkShowroom({ projectDir });
  const { manifest } = readManifest(projectDir);
  let seed = null; let shortlist = []; const draws = {};
  try {
    const p = loadProject(projectDir);
    seed = p.seedFile ? seedName(p.seedFile.current) : null;
    shortlist = p.rolls.shortlists?.at(-1)?.cards ?? [];
    for (const d of manifest?.directions ?? []) {
      const dr = d.game ? currentDraws(p.rolls.games[d.game]?.events ?? []) : {};
      draws[d.id] = Object.fromEntries(Object.entries(dr).map(([id, x]) => [id, { label: drawLabel(id, x), value: x.value }]));
    }
  } catch { /* the check already reports unreadable rolls */ }
  return { manifest, seed, shortlist, draws, check: { ok: check.ok, problems: check.problems } };
}

export function createShowroomServer({ projectDir }) {
  const pageDir = join(HERE, 'page');
  const runtimeDir = join(HERE, 'runtime');
  return createServer((req, res) => {
    const url = new URL(req.url, 'http://localhost');
    const path = url.pathname;
    if (req.method === 'POST') {
      if (path !== '/api/choices') return send(res, 405, 'POST only to /api/choices');
      let size = 0; const chunks = [];
      let tooBig = false;
      req.on('data', (c) => {
        size += c.length;
        if (size > MAX_BODY) { tooBig = true; return; }
        chunks.push(c);
      });
      req.on('end', () => {
        if (tooBig) return json(res, 413, { error: 'too large' });
        let ev;
        try { ev = JSON.parse(Buffer.concat(chunks).toString('utf8')); } catch { return json(res, 400, { error: 'not JSON' }); }
        try { return json(res, 200, { saved: addEvent(projectDir, ev) }); } catch (err) { return json(res, 400, { error: err.message }); }
      });
      return undefined;
    }
    if (req.method !== 'GET' && req.method !== 'HEAD') return send(res, 405, 'GET or POST');
    if (path === '/api/manifest') return json(res, 200, manifestPayload(projectDir));
    if (path === '/api/choices') return json(res, 200, readChoices(projectDir));
    if (path === '/') return file(res, join(pageDir, 'index.html'));
    if (path.startsWith('/m/')) return file(res, inside(showroomDir(projectDir), path.slice(3)));
    if (path.startsWith('/runtime/')) return file(res, inside(runtimeDir, path.slice(9)));
    if (path.startsWith('/api/')) return send(res, 404, 'not found');
    return file(res, inside(pageDir, path.slice(1)));
  });
}
