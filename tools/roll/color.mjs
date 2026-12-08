// OKLCH to sRGB, WCAG 2 contrast, and the accent solver: the game draws a hue, and the script finds the most vivid
// lightness and chroma at that hue that still passes 4.5:1 on the given ground (SPEC §5.5 step 3).

function oklchToLinear(L, C, h) {
  const a = C * Math.cos((h * Math.PI) / 180);
  const b = C * Math.sin((h * Math.PI) / 180);
  const l = (L + 0.3963377774 * a + 0.2158037573 * b) ** 3;
  const m = (L - 0.1055613458 * a - 0.0638541728 * b) ** 3;
  const s = (L - 0.0894841775 * a - 1.291485548 * b) ** 3;
  return [
    4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s,
    -1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s,
    -0.0041960863 * l - 0.7034186147 * m + 1.707614701 * s,
  ];
}

const gamma = (v) => (v <= 0.0031308 ? 12.92 * v : 1.055 * v ** (1 / 2.4) - 0.055);
const inGamut = (rgb) => rgb.every((v) => v >= -1e-7 && v <= 1 + 1e-7);

export function oklchToHex(L, C, h) {
  return '#' + oklchToLinear(L, C, h)
    .map((v) => Math.round(Math.min(1, Math.max(0, gamma(Math.min(1, Math.max(0, v))))) * 255))
    .map((n) => n.toString(16).padStart(2, '0').toUpperCase()).join('');
}

function luminance(hex) {
  const n = hex.replace('#', '');
  const [r, g, b] = [0, 2, 4].map((i) => parseInt(n.slice(i, i + 2), 16) / 255)
    .map((c) => (c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4));
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

export function contrast(a, b) {
  const [x, y] = [luminance(a), luminance(b)].sort((p, q) => q - p);
  return (x + 0.05) / (y + 0.05);
}

function maxChroma(L, h) {
  let lo = 0; let hi = 0.4;
  for (let i = 0; i < 24; i++) {
    const mid = (lo + hi) / 2;
    if (inGamut(oklchToLinear(L, mid, h))) lo = mid; else hi = mid;
  }
  return lo;
}

export function solveAccent(h, ground, min = 4.5) {
  let best = null;
  for (let i = 0; i <= 200; i++) {
    const L = i / 200;
    const c = maxChroma(L, h);
    const hex = oklchToHex(L, c, h);
    const ratio = contrast(hex, ground);
    if (ratio < min) continue;
    const cr = Math.round(c * 1e4) / 1e4;
    if (!best || cr > best.c) best = { h, l: L, c: cr, hex, contrast: Math.round(ratio * 100) / 100 };
  }
  return best;
}
