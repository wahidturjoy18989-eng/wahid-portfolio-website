import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildScrollSplinePath,
  buildSplineWaypoints,
  computeSafeRightCorridor,
  computeScrollProgress,
  interpolateSampledPoint,
} from './scrollSpline';

test('computeScrollProgress clamps cleanly between 0 and 1', () => {
  assert.equal(computeScrollProgress(-40, 3000, 900), 0);
  assert.equal(computeScrollProgress(0, 3000, 900), 0);
  assert.equal(computeScrollProgress(1050, 3000, 900), 0.5);
  assert.equal(computeScrollProgress(2500, 3000, 900), 1);
  assert.equal(computeScrollProgress(0, 800, 900), 1);
});

test('buildSplineWaypoints keeps mobile, tablet, and desktop curves strictly outside content bounds', () => {
  const mobile = buildSplineWaypoints(390, 9328);
  assert.ok(mobile.length >= 20);
  for (const pt of mobile) {
    assert.ok(pt.x > 370 && pt.x <= 386, `Mobile curve entered content area: x=${pt.x}`);
    assert.ok(pt.y >= 80 && pt.y <= 9328);
  }

  const tablet = buildSplineWaypoints(768, 6800);
  for (const pt of tablet) {
    assert.ok(pt.x > 736 && pt.x <= 760, `Tablet curve entered content area: x=${pt.x}`);
  }

  const desktop = buildSplineWaypoints(1440, 5921);
  const {minX, maxX} = computeSafeRightCorridor(1440);
  assert.ok(minX > 1308, 'Desktop minX must stay clear of 1240px centered content');
  for (const pt of desktop) {
    assert.ok(pt.x >= minX - 0.1 && pt.x <= maxX + 0.1, `Desktop curve out of bounds: x=${pt.x}`);
  }
});

test('buildScrollSplinePath emits valid cubic Bezier path reaching near bottom', () => {
  const path = buildScrollSplinePath(1440, 5921);
  assert.ok(path.startsWith('M '));
  assert.ok(path.includes(' C '));
  const points = buildSplineWaypoints(1440, 5921);
  assert.ok(points[points.length - 1].y > 5800);
});

test('interpolateSampledPoint linearly interpolates coordinates smoothly', () => {
  const xs = new Float32Array([10, 30, 50]);
  const ys = new Float32Array([100, 200, 400]);

  assert.deepEqual(interpolateSampledPoint(xs, ys, 0), {x: 10, y: 100});
  assert.deepEqual(interpolateSampledPoint(xs, ys, 0.25), {x: 20, y: 150});
  assert.deepEqual(interpolateSampledPoint(xs, ys, 1), {x: 50, y: 400});
});
