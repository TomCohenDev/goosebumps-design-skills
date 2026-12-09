// The repo is a Claude Code plugin and its own marketplace (SETUP.md): Claude Code pulls it from GitHub, so nothing
// is copied by hand. Skills reach the repo's tools through ${CLAUDE_PLUGIN_ROOT}, which Claude Code fills in.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = fileURLToPath(new URL('..', import.meta.url));
const json = (p) => JSON.parse(readFileSync(join(ROOT, p), 'utf8'));
const skills = () => readdirSync(join(ROOT, 'skills'), { withFileTypes: true }).filter((d) => d.isDirectory()).map((d) => d.name);
const files = (dir) => readdirSync(dir, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? files(join(dir, e.name)) : [join(dir, e.name)]));

test('the plugin manifest names it goosebumps and pins no version, so every push is an update', () => {
  const p = json('.claude-plugin/plugin.json');
  assert.equal(p.name, 'goosebumps');
  assert.ok(p.description);
  assert.equal(p.version, undefined);
});

test('the repo is its own marketplace, with the plugin at its root', () => {
  const m = json('.claude-plugin/marketplace.json');
  assert.equal(m.name, 'goosebumps-design-skills');
  assert.ok(m.owner?.name);
  assert.equal(m.plugins.length, 1);
  assert.equal(m.plugins[0].name, 'goosebumps');
  assert.equal(m.plugins[0].source, './');
});

test('skills use ${CLAUDE_PLUGIN_ROOT}, never the old $GB, and every path they name exists', () => {
  for (const s of skills()) {
    for (const f of files(join(ROOT, 'skills', s))) {
      const text = readFileSync(f, 'utf8');
      assert.ok(!text.includes('$GB'), `${f} still says $GB`);
      for (const m of text.matchAll(/\$\{CLAUDE_PLUGIN_ROOT\}\/([A-Za-z0-9_./-]+)/g)) {
        const rel = m[1].replace(/[.,;:]+$/, '');
        assert.ok(existsSync(join(ROOT, rel)), `${f} names ${rel}, which doesn't exist`);
      }
    }
  }
});

test('commands quote the plugin path (on Windows it holds backslashes a shell would eat)', () => {
  for (const s of skills()) {
    const text = readFileSync(join(ROOT, 'skills', s, 'SKILL.md'), 'utf8');
    const unquoted = [...text.matchAll(/node \$\{CLAUDE_PLUGIN_ROOT\}/g)];
    assert.equal(unquoted.length, 0, `${s}: write node "\${CLAUDE_PLUGIN_ROOT}/..." with quotes`);
  }
});
