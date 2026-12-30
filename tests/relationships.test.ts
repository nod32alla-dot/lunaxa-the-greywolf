import test from 'node:test';
import assert from 'node:assert/strict';
import { applyRelationshipChoice, relationshipState, relationshipTier } from '../src/narrative/relationships';

test('NPC trust advances through relationship tiers', () => {
  assert.equal(relationshipTier(0), 'stranger');
  assert.equal(relationshipTier(5), 'acquaintance');
  assert.equal(relationshipTier(25), 'trusted');
  assert.equal(relationshipTier(60), 'close ally');
});

test('dialogue outcomes update trust and faction reputation independently', () => {
  assert.deepEqual(applyRelationshipChoice(4, 2, 3, 1), {
    trust: 7, factionReputation: 3, tier: 'acquaintance'
  });
});

test('relationship scores are bounded and invalid inputs are safe', () => {
  assert.equal(applyRelationshipChoice(99, -99, 20, -20).trust, 100);
  assert.equal(applyRelationshipChoice(99, -99, 20, -20).factionReputation, -100);
  assert.deepEqual(relationshipState(Number.NaN), { trust: 0, tier: 'stranger' });
});
