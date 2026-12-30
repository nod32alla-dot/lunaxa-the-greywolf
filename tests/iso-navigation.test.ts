import test from 'node:test';
import assert from 'node:assert/strict';
import { canOccupy, findGridPath, moveWithGridCollision, type NavigationGrid } from '../src/iso/navigation';

const grid: NavigationGrid = {
  width: 7, height: 6,
  blocked: new Set(['3,1', '3,2', '3,3', '3,4']),
};

test('footprint collision rejects blocked and out-of-bounds positions', () => {
  assert.equal(canOccupy(grid, { col: 2.5, row: 2.5 }), true);
  assert.equal(canOccupy(grid, { col: 3.1, row: 2.5 }), false);
  assert.equal(canOccupy(grid, { col: 0.1, row: 0.1 }), false);
});

test('movement slides along an obstacle instead of freezing on both axes', () => {
  const moved = moveWithGridCollision(grid, { col: 2.5, row: 2.5 }, { col: 0.8, row: 0.6 });
  assert.ok(moved.col < 3);
  assert.ok(moved.row > 3);
});

test('pathfinding routes around blocked tiles', () => {
  const path = findGridPath(grid, { col: 1.5, row: 2.5 }, { col: 5.5, row: 2.5 });
  assert.ok(path.length > 0);
  assert.deepEqual(path[0], { col: 1.5, row: 2.5 });
  assert.deepEqual(path[path.length - 1], { col: 5.5, row: 2.5 });
  for (const point of path) assert.equal(grid.blocked.has(`${Math.floor(point.col)},${Math.floor(point.row)}`), false);
});

test('pathfinding reports unreachable destinations', () => {
  const wall: NavigationGrid = { width: 3, height: 3, blocked: new Set(['1,0','1,1','1,2']) };
  assert.deepEqual(findGridPath(wall, { col: 0.5, row: 1.5 }, { col: 2.5, row: 1.5 }), []);
});
