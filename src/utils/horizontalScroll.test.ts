import test from 'node:test';
import assert from 'node:assert/strict';
import {
  computeHorizontalActiveIndex,
  computeHorizontalPinScrollDistance,
  computeHorizontalTrackDistance,
  computePanelDepthState,
  computePanelTargetProgress,
} from './horizontalScroll';

test('computeHorizontalTrackDistance computes non-negative horizontal travel', () => {
  assert.equal(computeHorizontalTrackDistance(2400, 1100), 1300);
  assert.equal(computeHorizontalTrackDistance(900, 1200), 0);
  assert.equal(computeHorizontalTrackDistance(Number.NaN, 1200), 0);
});

test('computeHorizontalPinScrollDistance scales pacing safely and handles zero distance', () => {
  assert.equal(computeHorizontalPinScrollDistance(0), 0);
  assert.equal(computeHorizontalPinScrollDistance(200, 1.15, 420), 420);
  assert.equal(computeHorizontalPinScrollDistance(1000, 1.2, 420), 1200);
});

test('computeHorizontalActiveIndex and computePanelTargetProgress stay in bounds', () => {
  assert.equal(computeHorizontalActiveIndex(-0.5, 3), 0);
  assert.equal(computeHorizontalActiveIndex(0, 3), 0);
  assert.equal(computeHorizontalActiveIndex(0.48, 3), 1);
  assert.equal(computeHorizontalActiveIndex(1, 3), 2);
  assert.equal(computeHorizontalActiveIndex(2, 3), 2);
  assert.equal(computeHorizontalActiveIndex(0.5, 1), 0);

  assert.equal(computePanelTargetProgress(0, 3), 0);
  assert.equal(computePanelTargetProgress(1, 3), 0.5);
  assert.equal(computePanelTargetProgress(2, 3), 1);
  assert.equal(computePanelTargetProgress(5, 3), 1);
  assert.equal(computePanelTargetProgress(0, 1), 0);
});

test('computePanelDepthState keeps centered card crisp and offsets entering/leaving cards', () => {
  const center = computePanelDepthState(0);
  assert.deepEqual(center, {
    scale: 1,
    opacity: 1,
    mediaParallaxPercent: 0,
    distanceFromCenter: 0,
  });

  const entering = computePanelDepthState(1, 6);
  const leaving = computePanelDepthState(-1, 6);
  assert.ok(entering.scale < 1 && entering.scale >= 0.92);
  assert.ok(entering.opacity < 1 && entering.opacity >= 0.6);
  assert.equal(entering.mediaParallaxPercent, 6);
  assert.equal(leaving.mediaParallaxPercent, -6);
  assert.equal(entering.scale, leaving.scale);
  assert.equal(entering.opacity, leaving.opacity);
});
