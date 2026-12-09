// The critic's eyes (SPEC §6.4): a page with planted problems gets every one of them measured. Needs Chrome.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, mkdtempSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { shoot } from '../../tools/critic/shoot.mjs';
import { findChrome } from '../../tools/showroom/lib/cdp.mjs';

const skip = !findChrome() || typeof WebSocket === 'undefined' ? 'needs Chrome and Node 22+' : false;

test('planted problems are all measured: alignment, contrast, tap target, dead link, focus', { skip, timeout: 150000 }, async () => {
  const out = mkdtempSync(join(tmpdir(), 'gb-shoot-'));
  const r = await shoot({ target: fileURLToPath(new URL('planted.html', import.meta.url)), out });
  const all = [...r.findings, ...r.checks].join('\n');
  assert.match(all, /near-miss alignment, 3 px: <h2> "How it works"/);
  assert.match(all, /contrast 1\.\d+:1 \(needs 4\.5:1\) on "Faint grey/);
  assert.match(all, /375 px: tap target 14x14/);
  assert.match(all, /dead link "tiny" \(href "#pricing"\)/);
  assert.match(all, /no visible focus on 1 control.*"Start free"/);
  assert.match(all, /375, 768 and 1440 px: contrast/);
  assert.ok(existsSync(r.files.sheet));
});
