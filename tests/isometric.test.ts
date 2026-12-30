import test from 'node:test';
import assert from 'node:assert/strict';
import { clampIsometricRoom, isInsideIsometricRoom, isometricMovement, projectIsometricPoint } from '../src/world/isometric';

test('isometric projection preserves the origin', () => {
  assert.deepEqual(projectIsometricPoint({ x: 520, y: 1390 }), { x: 520, y: 1390 });
});

test('isometric projection maps equal map-axis steps to a 2:1 screen diamond', () => {
  const east = projectIsometricPoint({ x: 584, y: 1390 });
  const south = projectIsometricPoint({ x: 520, y: 1454 });
  assert.ok(Math.abs(east.x - 565.2548) < 0.01);
  assert.ok(Math.abs(east.y - 1412.6274) < 0.01);
  assert.ok(Math.abs(south.x - 474.7452) < 0.01);
  assert.ok(Math.abs(south.y - 1412.6274) < 0.01);
});

test('cardinal controls map to the two diagonal isometric movement axes', () => {
  const east = isometricMovement(1, 0);
  const south = isometricMovement(0, 1);
  assert.ok(Math.abs(east.x - 0.70710678) < 1e-7);
  assert.ok(Math.abs(east.y - 0.35355339) < 1e-7);
  assert.ok(Math.abs(south.x + 0.70710678) < 1e-7);
  assert.ok(Math.abs(south.y - 0.35355339) < 1e-7);
});


test('isometric room clamp keeps Ray on the diamond floor', () => {
  const outside = { x: 520, y: 1510 };
  assert.equal(isInsideIsometricRoom(outside), false);
  const clamped = clampIsometricRoom(outside);
  assert.equal(isInsideIsometricRoom(clamped), true);
  assert.ok(Math.abs(clamped.x - 520) < 1e-9);
  assert.ok(Math.abs(clamped.y - 1487) < 1e-9);
});
