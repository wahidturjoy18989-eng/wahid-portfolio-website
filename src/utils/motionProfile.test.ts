import test from 'node:test';
import assert from 'node:assert/strict';
import {
  getMotionProfile,
  isLowEndDevice,
  resolveMotionTier,
} from './motionProfile';

test('resolveMotionTier distinguishes reduced, mobile, desktop, and desktop-lg', () => {
  assert.equal(resolveMotionTier({viewportWidth: 1920, prefersReducedMotion: true}), 'reduced');
  assert.equal(resolveMotionTier({viewportWidth: 390, prefersReducedMotion: false}), 'mobile');
  assert.equal(resolveMotionTier({viewportWidth: 767, prefersReducedMotion: false}), 'mobile');
  assert.equal(resolveMotionTier({viewportWidth: 768, prefersReducedMotion: false}), 'desktop');
  assert.equal(resolveMotionTier({viewportWidth: 1279, prefersReducedMotion: false}), 'desktop');
  assert.equal(resolveMotionTier({viewportWidth: 1280, prefersReducedMotion: false}), 'desktop-lg');
  assert.equal(resolveMotionTier({viewportWidth: 1920, prefersReducedMotion: false}), 'desktop-lg');
});

test('isLowEndDevice detects low CPU core counts and saveData preference', () => {
  assert.equal(isLowEndDevice({saveData: true, hardwareConcurrency: 8}), true);
  assert.equal(isLowEndDevice({hardwareConcurrency: 4}), true);
  assert.equal(isLowEndDevice({hardwareConcurrency: 2}), true);
  assert.equal(isLowEndDevice({hardwareConcurrency: 8, saveData: false}), false);
  assert.equal(isLowEndDevice({}), false);
});

test('getMotionProfile calibrates distinct responsive durations and keeps blur GPU-free', () => {
  const lg = getMotionProfile({viewportWidth: 1440, prefersReducedMotion: false, hardwareConcurrency: 8});
  const md = getMotionProfile({viewportWidth: 1024, prefersReducedMotion: false, hardwareConcurrency: 8});
  const sm = getMotionProfile({viewportWidth: 390, prefersReducedMotion: false, hardwareConcurrency: 8});
  const lowSm = getMotionProfile({viewportWidth: 390, prefersReducedMotion: false, hardwareConcurrency: 2});
  const reduced = getMotionProfile({viewportWidth: 1440, prefersReducedMotion: true});

  assert.ok(lg.revealDuration >= 0.72 && lg.revealDuration <= 0.95);
  assert.ok(lg.revealDuration > md.revealDuration && md.revealDuration > sm.revealDuration);
  assert.ok(lg.altDistance > md.altDistance && md.altDistance > sm.altDistance);
  assert.ok(lg.parallaxRange > md.parallaxRange && md.parallaxRange > sm.parallaxRange);
  assert.ok(lowSm.parallaxRange < sm.parallaxRange);
  assert.equal(lg.blurPx, 0);
  assert.equal(md.blurPx, 0);
  assert.equal(sm.blurPx, 0);
  assert.equal(lowSm.blurPx, 0);
  assert.equal(sm.enablePointerFX, false);
  assert.equal(lg.enablePointerFX, true);
  assert.equal(reduced.revealDuration, 0);
  assert.equal(reduced.altDistance, 0);
  assert.equal(reduced.blurPx, 0);
  assert.equal(reduced.enablePointerFX, false);
});
