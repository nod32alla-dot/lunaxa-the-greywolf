import test from 'node:test';
import assert from 'node:assert/strict';
import { useHealingDraught } from '../src/rpg/consumables';

test('uses one draught and restores at most 45 health', () => {
  const input = { materials: { 'Healing Draught': 2, 'Wild Herb': 3 }, health: 70, maxHealth: 100 };
  const result = useHealingDraught(input);
  assert.equal(result.used, true); assert.equal(result.restored, 30); assert.equal(result.state.health, 100);
  assert.equal(result.state.materials['Healing Draught'], 1); assert.equal(result.state.materials['Wild Herb'], 3);
  assert.equal(input.materials['Healing Draught'], 2);
});
test('does not consume a draught at full health', () => {
  const result = useHealingDraught({ materials: { 'Healing Draught': 1 }, health: 100, maxHealth: 100 });
  assert.equal(result.reason, 'full'); assert.equal(result.state.materials['Healing Draught'], 1);
});
test('reports an empty stock without changing health', () => {
  const result = useHealingDraught({ materials: {}, health: 40, maxHealth: 100 });
  assert.equal(result.reason, 'empty'); assert.equal(result.state.health, 40);
});
