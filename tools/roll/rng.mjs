// Every draw in the game is HMAC-SHA256(key, label): a pure function of the seed and a fixed label (SPEC §5.6).
import { createHmac } from 'node:crypto';

export function hmac(key, label) {
  return createHmac('sha256', key).update(label, 'utf8').digest();
}

export const subKey = hmac;

// Hex string of the HMAC; comparing two scores as strings compares them as numbers.
export function score(key, label) {
  return hmac(key, label).toString('hex');
}

// Unbiased integer in [0, n), by rejection sampling over 48-bit blocks. Rejected blocks move to `label#1`, `#2`...
const SPAN = 2 ** 48;
export function uniformInt(key, label, n) {
  if (!Number.isSafeInteger(n) || n < 1 || n > SPAN) throw new RangeError(`uniformInt: bad range ${n}`);
  const limit = SPAN - (SPAN % n);
  for (let i = 0; ; i++) {
    const block = hmac(key, i === 0 ? label : `${label}#${i}`);
    for (let off = 0; off + 6 <= block.length; off += 6) {
      const x = block.readUIntBE(off, 6);
      if (x < limit) return x % n;
    }
  }
}
