import test from 'node:test';
import assert from 'node:assert/strict';
import { activateBuriedRoadSeal } from '../src/world/buried-road';

test('Buried Road seals require the sequence I, III, II', () => {
  const first = activateBuriedRoadSeal({}, 1);
  assert.equal(first.progress, 1);
  assert.equal(first.solved, false);
  const second = activateBuriedRoadSeal(first.flags, 3);
  assert.equal(second.progress, 2);
  assert.equal(second.solved, false);
  const third = activateBuriedRoadSeal(second.flags, 2);
  assert.equal(third.progress, 3);
  assert.equal(third.solved, true);
  assert.equal(third.flags.buriedRoadSealsSolved, true);
});

test('wrong seal resets partial progress', () => {
  const first = activateBuriedRoadSeal({}, 1);
  const wrong = activateBuriedRoadSeal(first.flags, 2);
  assert.equal(wrong.reset, true);
  assert.equal(wrong.progress, 0);
  assert.equal(wrong.flags.buriedRoadSeal1, undefined);
  assert.equal(wrong.flags.buriedRoadSeal3, undefined);
});

test('solved seal sequence remains solved on later interaction', () => {
  const solved = activateBuriedRoadSeal({ buriedRoadSealsSolved: true }, 3);
  assert.equal(solved.solved, true);
  assert.equal(solved.progress, 3);
  assert.equal(solved.reset, false);
});
