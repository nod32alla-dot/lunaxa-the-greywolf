import test from 'node:test';
import assert from 'node:assert/strict';
import { canAccessRelationshipContent, greywoodTrailResponse, mattsonsOathResponse } from '../src/narrative/relationship-gates';

test('Mattsons oath requires both personal trust and faction standing, and is one-time', () => {
  assert.equal(canAccessRelationshipContent('mattsons-oath', 24, 5, {}), false);
  assert.equal(canAccessRelationshipContent('mattsons-oath', 25, 0, {}), false);
  assert.equal(canAccessRelationshipContent('mattsons-oath', 25, 1, {}), true);
  assert.equal(canAccessRelationshipContent('mattsons-oath', 80, 20, { mattsonsOathHeard: true }), false);
});

test('Greywood trail requires a trusted relationship and completed contract', () => {
  assert.equal(canAccessRelationshipContent('greywood-trail', 25, 0, {}), false);
  assert.equal(canAccessRelationshipContent('greywood-trail', 25, 0, { contractClaimed: true }), true);
  assert.equal(canAccessRelationshipContent('greywood-trail', 25, 0, { contractClaimed: true, greywoodTrailHeard: true }), false);
});

test('faction and trust tiers change exclusive NPC responses', () => {
  assert.match(mattsonsOathResponse(20), /respect/);
  assert.match(mattsonsOathResponse(0), /stranger/);
  assert.match(greywoodTrailResponse(60), /proved yourself/);
  assert.match(greywoodTrailResponse(25), /kept your word/);
});
