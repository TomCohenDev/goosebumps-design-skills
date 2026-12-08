// Seeds (SPEC §5.6). An `os` seed is 120 bits from the operating system's cryptographic random source, shown as
// gb1-xxxx-xxxx-xxxx-xxxx-xxxx-xxxx (Crockford base32). A `tom` seed is a phrase Tom typed, kept with his quote.
import { randomBytes, createHash } from 'node:crypto';

const ALPHABET = '0123456789abcdefghjkmnpqrstvwxyz';
const PREFIX = 'gb1';
const BYTES = 15;

export function encodeCode(bytes) {
  if (bytes.length !== BYTES) throw new RangeError(`a seed is ${BYTES} bytes`);
  let bits = '';
  for (const b of bytes) bits += b.toString(2).padStart(8, '0');
  let chars = '';
  for (let i = 0; i < bits.length; i += 5) chars += ALPHABET[parseInt(bits.slice(i, i + 5), 2)];
  return [PREFIX, ...chars.match(/.{4}/g)].join('-');
}

export function decodeCode(code) {
  const parts = String(code).trim().toLowerCase().split('-');
  if (parts[0] !== PREFIX) throw new Error(`not a ${PREFIX} seed code: ${code}`);
  const body = parts.slice(1).join('').replace(/[il]/g, '1').replace(/o/g, '0');
  if (body.length !== (BYTES * 8) / 5) throw new Error(`a seed code has ${(BYTES * 8) / 5} characters: ${code}`);
  let bits = '';
  for (const c of body) {
    const v = ALPHABET.indexOf(c);
    if (v < 0) throw new Error(`bad character "${c}" in seed code ${code}`);
    bits += v.toString(2).padStart(5, '0');
  }
  return Buffer.from(bits.match(/.{8}/g).map((b) => parseInt(b, 2)));
}

export function newOsSeed(now = new Date().toISOString()) {
  return { v: 1, source: 'os', code: encodeCode(randomBytes(BYTES)), created: now };
}

export function phraseSeed(phrase, quote, now = new Date().toISOString()) {
  const p = String(phrase ?? '').normalize('NFC').trim().replace(/\s+/g, ' ');
  if (!p) throw new Error('a seed phrase cannot be empty');
  if (!String(quote ?? '').trim()) throw new Error('a phrase seed needs Tom\'s message quoted (--seed-quote)');
  return { v: 1, source: 'tom', phrase: p, quote: String(quote).trim(), created: now };
}

export function seedKey(seed) {
  if (seed.source === 'os') return decodeCode(seed.code);
  if (seed.source === 'tom') return createHash('sha256').update(`goosebumps/phrase/v1/${seed.phrase}`, 'utf8').digest();
  throw new Error(`unknown seed source ${seed.source}`);
}

export function seedName(seed) {
  return seed.source === 'os' ? seed.code : `"${seed.phrase}"`;
}
