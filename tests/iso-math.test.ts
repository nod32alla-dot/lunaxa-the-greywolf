import test from 'node:test';
import assert from 'node:assert/strict';
import { gridToScreen, screenToGrid, gridDistance, normalizeGridVector, isGridInside } from '../src/iso/iso-math';

test('2:1 grid projects one tile axis to a 32x16 diagonal', () => {
  const origin = { x: 600, y: 90 };
  const p = gridToScreen({ col: 1, row: 0 }, origin);
  assert.deepEqual(p, { x: 632, y: 106 });
});

test('grid and screen transforms are inverse for fractional positions', () => {
  const point = { col: 7.25, row: 3.75 };
  const restored = screenToGrid(gridToScreen(point));
  assert.ok(Math.abs(restored.col - point.col) < 1e-9);
  assert.ok(Math.abs(restored.row - point.row) < 1e-9);
});

test('movement vectors are normalized without changing their direction', () => {
  const v = normalizeGridVector(1, 1);
  assert.ok(Math.abs(Math.hypot(v.col, v.row) - 1) < 1e-9);
  assert.deepEqual(normalizeGridVector(0, 0), { col: 0, row: 0 });
});

test('grid distance and bounds use logical tile coordinates', () => {
  assert.equal(gridDistance({ col: 1, row: 1 }, { col: 4, row: 5 }), 5);
  assert.equal(isGridInside({ col: 0.5, row: 0.5 }, 18, 14), true);
  assert.equal(isGridInside({ col: 18, row: 0 }, 18, 14), false);
});
