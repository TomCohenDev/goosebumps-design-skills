#!/usr/bin/env node
// The showroom's local server (SPEC §6.9). Run from the project folder; open the printed address in the T3 preview.
// Local only (127.0.0.1). Publishing a showroom anywhere else is outward-facing: ask first.
import { parseArgs } from 'node:util';
import { createShowroomServer } from './lib/server.mjs';
import { checkShowroom } from './lib/check.mjs';

const HELP = `node tools/showroom/serve.mjs [--project <dir>] [--port <n>]

Serves the showroom for the project's .design/showroom/ (default port 4317, the next free one if it's taken).
Choices made on the page are saved to .design/choices.json.`;

const fail = (msg) => { process.stderr.write(`serve.mjs: ${msg}\n`); process.exit(2); };
let o;
try {
  o = parseArgs({ options: { project: { type: 'string' }, port: { type: 'string' }, help: { type: 'boolean' } }, strict: true }).values;
} catch (err) { fail(`${err.message}. Run --help.`); }
if (o.help) { process.stdout.write(HELP + '\n'); process.exit(0); }
const projectDir = o.project ?? process.cwd();
const first = o.port ? Number(o.port) : 4317;
if (!Number.isInteger(first) || first < 1 || first > 65535) fail('--port must be a port number');

const check = checkShowroom({ projectDir });
const server = createShowroomServer({ projectDir });
let port = first;
server.on('error', (err) => {
  if (err.code === 'EADDRINUSE' && !o.port && port < first + 20) { port += 1; server.listen(port, '127.0.0.1'); } else fail(err.message);
});
server.on('listening', () => {
  process.stdout.write(`showroom: http://127.0.0.1:${port}/\n`);
  if (!check.ok) process.stdout.write(`not ready to show: ${check.problems.length} problem(s). Run node tools/showroom/check.mjs\n`);
});
server.listen(port, '127.0.0.1');
