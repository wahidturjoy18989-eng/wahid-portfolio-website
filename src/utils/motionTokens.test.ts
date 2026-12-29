import test from 'node:test';
import assert from 'node:assert/strict';
import {
  computeMagneticOffset,
  computeTiltAngles,
  getAlternatingDirection,
  getAlternatingRevealDelay,
  resolveActiveSectionId,
  splitIntoWords,
  splitWordIntoChars,
} from './motionTokens';

test('computeMagneticOffset centers at zero and clamps to maxOffset', () => {
  const rect = {left: 100, top: 200, width: 200, height: 100};

  assert.deepEqual(computeMagneticOffset(200, 250, rect, 8), {x: 0, y: 0});
  assert.deepEqual(computeMagneticOffset(300, 300, rect, 8), {x: 8, y: 8});
  assert.deepEqual(computeMagneticOffset(-50, 900, rect, 6), {x: -6, y: 6});
  assert.deepEqual(computeMagneticOffset(150, 225, rect, 8), {x: -4, y: -4});
  assert.deepEqual(computeMagneticOffset(200, 250, {left: 0, top: 0, width: 0, height: 0}, 8), {
    x: 0,
    y: 0,
  });
});

test('computeTiltAngles clamps perspective rotation and maps spotlight percentage', () => {
  const rect = {left: 0, top: 0, width: 400, height: 300};

  assert.deepEqual(computeTiltAngles(200, 150, rect, 5), {
    rotateX: 0,
    rotateY: 0,
    spotX: 50,
    spotY: 50,
  });
  assert.deepEqual(computeTiltAngles(400, 0, rect, 5), {
    rotateX: 5,
    rotateY: 5,
    spotX: 100,
    spotY: 0,
  });
  assert.deepEqual(computeTiltAngles(-100, 600, rect, 4), {
    rotateX: -4,
    rotateY: -4,
    spotX: 0,
    spotY: 100,
  });
  assert.deepEqual(computeTiltAngles(10, 10, {left: 0, top: 0, width: 0, height: 100}, 5), {
    rotateX: 0,
    rotateY: 0,
    spotX: 50,
    spotY: 50,
  });
});

test('splitIntoWords and splitWordIntoChars handle whitespace and unicode safely', () => {
  assert.deepEqual(splitIntoWords('  Editorial   clarity & craft.  '), [
    'Editorial',
    'clarity',
    '&',
    'craft.',
  ]);
  assert.deepEqual(splitIntoWords('   '), []);
  assert.deepEqual(splitWordIntoChars('tactile'), ['t', 'a', 'c', 't', 'i', 'l', 'e']);
  assert.deepEqual(splitWordIntoChars(''), []);
});

test('resolveActiveSectionId picks active section spanning anchorY or last passed', () => {
  const sections = [
    {id: 'about', top: -100, bottom: 500},
    {id: 'services', top: 500, bottom: 1100},
    {id: 'projects', top: 1100, bottom: 1800},
  ];

  assert.equal(resolveActiveSectionId(sections, 240), 'about');
  assert.equal(resolveActiveSectionId(sections, 650), 'services');
  assert.equal(resolveActiveSectionId(sections, 1900), 'projects');
  assert.equal(resolveActiveSectionId(sections, -250), null);
  assert.equal(resolveActiveSectionId([], 200), null);
});

test('getAlternatingDirection and getAlternatingRevealDelay alternate smoothly with cap', () => {
  assert.equal(getAlternatingDirection(0), 'left');
  assert.equal(getAlternatingDirection(1), 'right');
  assert.equal(getAlternatingDirection(2), 'left');
  assert.equal(getAlternatingDirection(3), 'right');
  assert.equal(getAlternatingDirection(0, 'right'), 'right');
  assert.equal(getAlternatingDirection(1, 'right'), 'left');

  assert.equal(getAlternatingRevealDelay(0, 0.075, 0.36), 0);
  assert.equal(getAlternatingRevealDelay(2, 0.075, 0.36), 0.15);
  assert.equal(getAlternatingRevealDelay(10, 0.075, 0.36), 0.36);
});
