import test from 'node:test';
import assert from 'node:assert/strict';
import { enemySeparation, playerHitRecoil } from '../src/combat/encounter';

test('nearby enemies receive a stable separation direction', () => {
  const result = enemySeparation(0, 0, [{ x: 20, y: 0 }]);
  assert.ok(result.x < -0.99);
  assert.equal(result.y, 0);
  assert.ok(result.strength > 0);
});

test('separation ignores distant enemies and exact overlap', () => {
  assert.deepEqual(enemySeparation(0, 0, [{ x: 100, y: 0 }]), { x: 0, y: 0, strength: 0 });
  assert.deepEqual(enemySeparation(0, 0, [{ x: 0, y: 0 }]), { x: 0, y: 0, strength: 0 });
});

test('player recoil moves away from the attacker by the requested distance', () => {
  const result = playerHitRecoil({ x: 10, y: 10 }, { x: 0, y: 10 }, 22);
  assert.equal(result.x, 32);
  assert.equal(result.y, 10);
});
