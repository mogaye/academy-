import test from 'node:test';
import assert from 'node:assert/strict';
import {
  nextCycleIndex,
  clamp,
  lerp,
  computeCardTilt,
  computeScrollProgress,
  filterSearchEntries,
} from './motion';
import { SEARCH_INDEX, LOGO_COLOR_ROOMS, MULTILINGUAL_WORDS } from '../data/designSystem';

test('nextCycleIndex wraps around cleanly', () => {
  assert.equal(nextCycleIndex(0, 5), 1);
  assert.equal(nextCycleIndex(4, 5), 0);
  assert.equal(nextCycleIndex(-1, 5), 0);
  assert.equal(nextCycleIndex(0, 0), 0);
});

test('clamp constrains values within bounds', () => {
  assert.equal(clamp(15, 0, 10), 10);
  assert.equal(clamp(-5, 0, 10), 0);
  assert.equal(clamp(4, 0, 10), 4);
});

test('lerp interpolates smoothly and clamps factor', () => {
  assert.equal(lerp(0, 100, 0.5), 50);
  assert.equal(lerp(20, 40, 0), 20);
  assert.equal(lerp(20, 40, 2), 40);
});

test('computeCardTilt centers at zero and respects maxDeg', () => {
  assert.deepEqual(computeCardTilt(150, 100, 300, 200, 10), { rotateX: 0, rotateY: 0 });
  assert.deepEqual(computeCardTilt(300, 0, 300, 200, 10), { rotateX: 10, rotateY: 10 });
  assert.deepEqual(computeCardTilt(0, 200, 300, 200, 10), { rotateX: -10, rotateY: -10 });
});

test('computeScrollProgress returns normalized 0..1 range', () => {
  assert.equal(computeScrollProgress(900, 600, 900), 0);
  assert.equal(computeScrollProgress(-600, 600, 900), 1);
  assert.equal(computeScrollProgress(150, 600, 900), 0.5);
});

test('filterSearchEntries finds design tokens by name or hex', () => {
  const skyMatches = filterSearchEntries(SEARCH_INDEX, '#99CDD8');
  assert.equal(skyMatches.length >= 1, true);
  assert.equal(skyMatches[0].title, 'Powder Sky');

  const rioMatches = filterSearchEntries(SEARCH_INDEX, 'rio');
  assert.equal(rioMatches.some((item) => item.title === 'Real To Rio'), true);
});

test('data sequences match updated coastal sage palette order', () => {
  assert.equal(MULTILINGUAL_WORDS[0].word, '世界');
  assert.equal(MULTILINGUAL_WORDS[1].word, 'mundo');
  assert.equal(MULTILINGUAL_WORDS[2].word, 'દુનિયા');
  assert.equal(LOGO_COLOR_ROOMS[0].bg, '#657166');
  assert.equal(LOGO_COLOR_ROOMS[1].bg, '#99CDD8');
});
