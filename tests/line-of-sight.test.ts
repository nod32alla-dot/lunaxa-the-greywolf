import test from 'node:test';
import assert from 'node:assert/strict';
import { hasLineOfSight, segmentIntersectsBlocker } from '../src/enemies/line-of-sight';

const wall = { left: 40, top: -10, right: 50, bottom: 10 };

test('segment crossing a wall is occluded', () => {
  assert.equal(segmentIntersectsBlocker({ x: 0, y: 0 }, { x: 100, y: 0 }, wall), true);
  assert.equal(hasLineOfSight({ x: 0, y: 0 }, { x: 100, y: 0 }, [wall]), false);
});

test('clear path outside a wall remains visible', () => {
  assert.equal(hasLineOfSight({ x: 0, y: 30 }, { x: 100, y: 30 }, [wall], 120), true);
});

test('touching an obstacle boundary counts as blocked', () => {
  assert.equal(segmentIntersectsBlocker({ x: 0, y: -10 }, { x: 100, y: -10 }, wall), true);
});

test('range limit and invalid coordinates safely reject visibility', () => {
  assert.equal(hasLineOfSight({ x: 0, y: 0 }, { x: 100, y: 0 }, [], 90), false);
  assert.equal(hasLineOfSight({ x: Number.NaN, y: 0 }, { x: 10, y: 0 }, []), false);
});

test('invalid rectangles do not create phantom occlusion', () => {
  assert.equal(segmentIntersectsBlocker({ x: 0, y: 0 }, { x: 10, y: 0 }, { left: 5, top: 0, right: 1, bottom: 4 }), false);
});
