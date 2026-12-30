import test from 'node:test';
import assert from 'node:assert/strict';
import { grantInvulnerability, isInvulnerable } from '../src/combat/defense';

test('immunity is active before its expiry and ends at the boundary', () => {
  assert.equal(isInvulnerable(4.99, 5), true);
  assert.equal(isInvulnerable(5, 5), false);
});

test('a new defensive action never shortens an existing immunity window', () => {
  assert.equal(grantInvulnerability(10, 11, 0.42), 11);
  assert.equal(grantInvulnerability(10, 10.1, 0.42), 10.42);
});

test('invalid timing values fail safely', () => {
  assert.equal(isInvulnerable(Number.NaN, 5), false);
  assert.equal(grantInvulnerability(Number.NaN, Number.NaN, 0.5), 0.5);
  assert.equal(grantInvulnerability(2, 3, -1), 3);
});
