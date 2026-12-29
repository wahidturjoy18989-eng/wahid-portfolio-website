import test from 'node:test';
import assert from 'node:assert/strict';
import {
  computeStackDepthTarget,
  computeStickyTopPx,
  getStackRecedeRange,
} from './cardStack';

test('computeStickyTopPx increments by stepPx and caps at maxStackOffsetPx', () => {
  assert.equal(computeStickyTopPx(0, {baseTopPx: 96, stepPx: 16, maxStackOffsetPx: 64}), 96);
  assert.equal(computeStickyTopPx(2, {baseTopPx: 96, stepPx: 16, maxStackOffsetPx: 64}), 128);
  assert.equal(computeStickyTopPx(10, {baseTopPx: 96, stepPx: 16, maxStackOffsetPx: 64}), 160);
  assert.equal(computeStickyTopPx(-3, {baseTopPx: 80, stepPx: 12, maxStackOffsetPx: 48}), 80);
});

test('computeStackDepthTarget keeps final card unscaled and bounds buried cards', () => {
  assert.deepEqual(computeStackDepthTarget(0, 1), {
    scale: 1,
    overlayOpacity: 0,
    translateY: 0,
  });
  assert.deepEqual(computeStackDepthTarget(5, 6), {
    scale: 1,
    overlayOpacity: 0,
    translateY: 0,
  });

  const firstOfSix = computeStackDepthTarget(0, 6);
  assert.ok(firstOfSix.scale < 1 && firstOfSix.scale >= 0.84);
  assert.ok(firstOfSix.overlayOpacity > 0 && firstOfSix.overlayOpacity <= 0.28);

  const deepClamped = computeStackDepthTarget(0, 20, 0.05, 0.88);
  assert.equal(deepClamped.scale, 0.88);
  assert.equal(deepClamped.overlayOpacity, 0.28);
});

test('getStackRecedeRange partitions stack progress monotonically', () => {
  assert.deepEqual(getStackRecedeRange(0, 1), [1, 1]);
  assert.deepEqual(getStackRecedeRange(1, 2), [1, 1]);
  assert.deepEqual(getStackRecedeRange(0, 2), [0, 1]);

  const [s0, e0] = getStackRecedeRange(0, 6);
  const [s1, e1] = getStackRecedeRange(1, 6);
  const [s4, e4] = getStackRecedeRange(4, 6);
  assert.equal(s0, 0);
  assert.equal(e0, 1);
  assert.ok(s1 > s0 && s1 < s4);
  assert.equal(e1, 1);
  assert.equal(e4, 1);
});
