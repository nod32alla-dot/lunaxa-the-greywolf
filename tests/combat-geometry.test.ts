import test from 'node:test';
import assert from 'node:assert/strict';
import { isInsideAttackArc, knockbackPoint } from '../src/combat/geometry';

test('directional attack hits targets in front within reach', () => {
  assert.equal(isInsideAttackArc({x:0,y:0},{x:50,y:5},0,86,1.25), true);
});
test('directional attack rejects targets behind or beyond reach', () => {
  assert.equal(isInsideAttackArc({x:0,y:0},{x:-20,y:0},0,86,1.25), false);
  assert.equal(isInsideAttackArc({x:0,y:0},{x:100,y:0},0,86,1.25), false);
});
test('directional attack respects facing direction and angular boundary', () => {
  assert.equal(isInsideAttackArc({x:0,y:0},{x:0,y:40},Math.PI/2,86,0.8), true);
  assert.equal(isInsideAttackArc({x:0,y:0},{x:40,y:40},0,86,0.5), false);
});
test('knockback moves away from the attacker in two dimensions', () => {
  const result = knockbackPoint({x:0,y:0},{x:3,y:4},10);
  assert.ok(Math.abs(result.x - 9) < 1e-9);
  assert.ok(Math.abs(result.y - 12) < 1e-9);
});
