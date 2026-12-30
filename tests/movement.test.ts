import test from 'node:test';
import assert from 'node:assert/strict';
import { moveWithCollisions, findSafePosition, type Rect } from '../src/player/movement';

const bounds = { left: 0, top: 0, right: 500, bottom: 400 };
const noSolids: Rect[] = [];

test('normalises diagonal movement to the same total speed', () => {
  const horizontal = moveWithCollisions({ x: 100, y: 100 }, { x: 1, y: 0 }, 180, 0.05, 10, bounds, noSolids);
  const diagonal = moveWithCollisions({ x: 100, y: 100 }, { x: 1, y: 1 }, 180, 0.05, 10, bounds, noSolids);
  const d1 = Math.hypot(horizontal.position.x - 100, horizontal.position.y - 100);
  const d2 = Math.hypot(diagonal.position.x - 100, diagonal.position.y - 100);
  assert.ok(Math.abs(d1 - d2) < 1e-8);
});

test('stops at a wall without entering its rectangle', () => {
  const wall = [{ x: 150, y: 70, width: 20, height: 80 }];
  const result = moveWithCollisions({ x: 135, y: 100 }, { x: 1, y: 0 }, 180, 0.05, 10, bounds, wall);
  assert.equal(result.position.x, 135);
  assert.equal(result.collidedX, true);
});

test('allows sliding along a wall when the other axis is clear', () => {
  const wall = [{ x: 150, y: 70, width: 20, height: 80 }];
  const result = moveWithCollisions({ x: 135, y: 100 }, { x: 1, y: 1 }, 180, 0.05, 10, bounds, wall);
  assert.equal(result.position.x, 135);
  assert.ok(result.position.y > 100);
  assert.equal(result.collidedX, true);
  assert.equal(result.collidedY, false);
});

test('clamps player centre to world bounds including collision radius', () => {
  const result = moveWithCollisions({ x: 12, y: 12 }, { x: -1, y: -1 }, 180, 0.05, 12, bounds, noSolids);
  assert.equal(result.position.x, 12);
  assert.equal(result.position.y, 12);
});

test('caps long frame deltas to avoid large movement jumps', () => {
  const result = moveWithCollisions({ x: 100, y: 100 }, { x: 1, y: 0 }, 180, 1, 10, bounds, noSolids);
  assert.equal(result.position.x, 109);
});


test('finds the nearest safe arrival point when a travel spawn is obstructed', () => {
  const solids = [{ x: 90, y: 90, width: 40, height: 40 }];
  const result = findSafePosition({ x: 110, y: 110 }, 10, bounds, solids, 16, 5);
  assert.ok(result);
  assert.ok(!(result!.x + 10 > 90 && result!.x - 10 < 130 && result!.y + 10 > 90 && result!.y - 10 < 130));
});

test('returns null when every candidate arrival point is blocked', () => {
  const solids = [{ x: 0, y: 0, width: 500, height: 400 }];
  assert.equal(findSafePosition({ x: 250, y: 200 }, 10, bounds, solids, 16, 4), null);
});

test('keeps an already safe travel spawn unchanged', () => {
  const preferred = { x: 240, y: 180 };
  assert.deepEqual(findSafePosition(preferred, 10, bounds, noSolids), preferred);
});
