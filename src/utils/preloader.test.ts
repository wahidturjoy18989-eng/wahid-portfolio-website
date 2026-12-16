import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildPreloaderPhases,
  evaluateCubicBezier,
  formatPreloaderPercent,
  hasPlayedPreloaderSession,
  markPreloaderSessionPlayed,
} from './preloader';

test('buildPreloaderPhases returns reference timeline at 2250ms', () => {
  const phases = buildPreloaderPhases(2250);
  assert.equal(phases.totalMs, 2250);
  assert.equal(phases.dotMs, 500);
  assert.equal(phases.lineDelayMs, 500);
  assert.equal(phases.lineMs, 700);
  assert.equal(phases.holdDelayMs, 1200);
  assert.equal(phases.holdMs, 200);
  assert.equal(phases.shutterDelayMs, 1400);
  assert.equal(phases.shutterMs, 850);
  assert.ok(phases.heroRevealMs > phases.shutterDelayMs);
  assert.ok(phases.heroRevealMs < phases.totalMs);
});

test('buildPreloaderPhases scales cleanly when totalDurationMs changes', () => {
  const phases = buildPreloaderPhases(2600);
  assert.equal(phases.totalMs, 2600);
  assert.ok(phases.dotMs > 500);
  assert.ok(phases.lineMs > 700);
  assert.equal(phases.shutterDelayMs + phases.shutterMs, 2600);
});

test('evaluateCubicBezier matches CSS cubic-bezier(0.76, 0, 0.24, 1) endpoints and symmetry', () => {
  assert.equal(evaluateCubicBezier(0), 0);
  assert.equal(evaluateCubicBezier(1), 1);
  const mid = evaluateCubicBezier(0.5);
  assert.ok(Math.abs(mid - 0.5) < 0.02);
  const early = evaluateCubicBezier(0.2);
  assert.ok(early < 0.1);
});

test('formatPreloaderPercent zero-pads values below 10 and caps at 100', () => {
  assert.equal(formatPreloaderPercent(-0.2), '00');
  assert.equal(formatPreloaderPercent(0), '00');
  assert.equal(formatPreloaderPercent(0.05), '05');
  assert.equal(formatPreloaderPercent(0.42), '42');
  assert.equal(formatPreloaderPercent(1), '100');
  assert.equal(formatPreloaderPercent(1.5), '100');
});

test('sessionStorage helpers never throw when storage is missing or throws', () => {
  assert.equal(hasPlayedPreloaderSession('test_key'), true);
  assert.doesNotThrow(() => markPreloaderSessionPlayed('test_key'));
});
