import test from 'node:test';
import assert from 'node:assert/strict';
import { FRONTIER_POINTS_OF_INTEREST, discoverPointOfInterest, discoveredPointsOfInterest } from '../src/world/points-of-interest';

test('frontier points of interest have unique ids, readable descriptions and positive rewards', () => {
  const ids = FRONTIER_POINTS_OF_INTEREST.map(point => point.id);
  assert.equal(new Set(ids).size, ids.length);
  assert.ok(FRONTIER_POINTS_OF_INTEREST.length >= 4);\n  assert.ok(FRONTIER_POINTS_OF_INTEREST.some(point => point.id === 'surveyors-last-camp' && point.description.includes('The old road does not end')));
  assert.ok(FRONTIER_POINTS_OF_INTEREST.every(point => point.name.length > 0 && point.description.length > 30 && point.xp > 0));
});

test('a landmark can be discovered once without mutating the original flags', () => {
  const point = FRONTIER_POINTS_OF_INTEREST[0];
  const flags = { existing: true };
  const first = discoverPointOfInterest(flags, point);
  assert.equal(first.discovered, true);
  assert.equal(first.flags['poi:' + point.id], true);
  assert.equal(flags['poi:' + point.id], undefined);
  const second = discoverPointOfInterest(first.flags, point);
  assert.equal(second.discovered, false);
  assert.deepEqual(second.flags, first.flags);
});

test('journal landmark list contains only discovered points in catalogue order', () => {
  const [first, , third] = FRONTIER_POINTS_OF_INTEREST;
  const flags = { ['poi:' + third.id]: true, unrelated: true, ['poi:' + first.id]: true };
  assert.deepEqual(discoveredPointsOfInterest(flags).map(point => point.id), [first.id, third.id]);
});
