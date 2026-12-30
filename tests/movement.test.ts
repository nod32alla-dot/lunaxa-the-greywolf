import test from 'node:test';
import assert from 'node:assert/strict';
import { moveWithCollisions, type Rect } from '../src/player/movement';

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
  const result = moveWithCollisions({ x: 120, y: 100 }, { x: 1, y: 0 }, 180, 0.05, 10, bounds, wall);
  assert.equal(result.position.x, 120);
  assert.equal(result.collidedX, true);
});

test('allows sliding along a wall when the other axis is clear', () => {
  const wall = [{ x: 150, y: 70, width: 20, height: 80 }];
  const result = moveWithCollisions({ x: 120, y: 100 }, { x: 1, y: 1 }, 180, 0.05, 10, bounds, wall);
  assert.equal(result.position.x, 120);
  assert.ok(result.position.y > 100);
  assert.equal(result.collidedX, true);
  assert.equal(result.collidedY, false);
});

test('clamps player centre to world bounds including collision radius', () => {
  const result = moveWithCollisions({ x: 20, y: 20 }, { x: -1, y: -1 }, 180, 0.05, 12, bounds, noSolids);
  assert.equal(result.position.x, 12);
  assert.equal(result.position.y, 12);
});

test('caps long frame deltas to avoid large movement jumps', () => {
  const result = moveWithCollisions({ x: 100, y: 100 }, { x: 1, y: 0 }, 180, 1, 10, bounds, noSolids);
  assert.equal(result.position.x, 109);
});
