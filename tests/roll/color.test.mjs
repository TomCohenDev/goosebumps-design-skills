import { test } from 'node:test';
import assert from 'node:assert/strict';
import { oklchToHex, contrast, solveAccent } from '../../tools/roll/color.mjs';

test('contrast matches WCAG 2 for black and white and for equal colours', () => {
  assert.equal(contrast('#000000', '#FFFFFF').toFixed(1), '21.0');
  assert.equal(contrast('#777777', '#777777'), 1);
  assert.equal(contrast('#767676', '#FFFFFF').toFixed(2), '4.54');
});

test('oklch white, black and a known blue convert to the expected hex', () => {
  assert.equal(oklchToHex(1, 0, 0), '#FFFFFF');
  assert.equal(oklchToHex(0, 0, 0), '#000000');
  // sRGB blue is oklch(0.452 0.313 264.05).
  assert.equal(oklchToHex(0.452, 0.313, 264.05), '#0000FF');
});

test('every hue gets an accent that passes 4.5:1 on the light and the dark ground', () => {
  for (let h = 0; h < 360; h += 1) {
    const light = solveAccent(h, '#FFFFFF');
    const dark = solveAccent(h, '#121212');
    assert.ok(contrast(light.hex, '#FFFFFF') >= 4.5, `hue ${h} light ${light.hex}`);
    assert.ok(contrast(dark.hex, '#121212') >= 4.5, `hue ${h} dark ${dark.hex}`);
    assert.match(light.hex, /^#[0-9A-F]{6}$/);
  }
});

test('the accent keeps its hue and isn\'t washed out to grey', () => {
  const a = solveAccent(212, '#F6F4EF');
  assert.ok(a.c > 0.08, `chroma ${a.c}`);
  assert.ok(Math.abs(a.h - 212) < 1e-9);
});

test('solveAccent is deterministic', () => {
  assert.deepEqual(solveAccent(37, '#F6F4EF'), solveAccent(37, '#F6F4EF'));
});
