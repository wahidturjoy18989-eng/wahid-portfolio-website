import test from 'node:test';
import assert from 'node:assert/strict';
import {
  easeOutQuart,
  formatCounterValue,
  interpolateCounterValue,
} from './counter';

test('easeOutQuart clamps endpoints and decelerates monotonically', () => {
  assert.equal(easeOutQuart(-0.5), 0);
  assert.equal(easeOutQuart(0), 0);
  assert.equal(easeOutQuart(1), 1);
  assert.equal(easeOutQuart(1.5), 1);

  const early = easeOutQuart(0.25);
  const mid = easeOutQuart(0.5);
  const late = easeOutQuart(0.75);

  assert.ok(early > 0.25 && early < mid);
  assert.ok(mid > 0.8 && mid < late);
  assert.ok(late < 1);
});

test('interpolateCounterValue hits start, rounds intermediate values, and finishes exactly at target', () => {
  assert.equal(interpolateCounterValue(0, 100), 0);
  assert.equal(interpolateCounterValue(1, 100), 100);
  assert.equal(interpolateCounterValue(1, 6), 6);

  const mid = interpolateCounterValue(0.5, 100);
  assert.ok(Number.isInteger(mid));
  assert.ok(mid > 85 && mid < 100);

  assert.equal(interpolateCounterValue(0, 5, 2), 2);
  assert.equal(interpolateCounterValue(1, 5, 2), 5);
});

test('formatCounterValue supports zero-padding, prefixes, suffixes, and negatives', () => {
  assert.equal(formatCounterValue(2, {padLength: 2}), '02');
  assert.equal(formatCounterValue(10, {padLength: 2}), '10');
  assert.equal(formatCounterValue(1, {padLength: 2, prefix: 'PLAYER '}), 'PLAYER 01');
  assert.equal(formatCounterValue(100, {suffix: '/100'}), '100/100');
  assert.equal(formatCounterValue(0, {padLength: 2}), '00');
  assert.equal(formatCounterValue(-3, {padLength: 2}), '-03');
});
