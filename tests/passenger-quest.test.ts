import test from 'node:test';
import assert from 'node:assert/strict';
import { canRevealPassengerChoice, passengerOutcome } from '../src/quests/passenger-quest';

test('passenger decision unlocks only after both evidence clues', () => {
  assert.equal(canRevealPassengerChoice('available', true, true), false);
  assert.equal(canRevealPassengerChoice('investigating', false, true), false);
  assert.equal(canRevealPassengerChoice('investigating', true, false), false);
  assert.equal(canRevealPassengerChoice('investigating', true, true), true);
  assert.equal(canRevealPassengerChoice('resolved', true, true), false);
});

test('each passenger decision has distinct rewards and faction consequences', () => {
  assert.equal(passengerOutcome('protect')?.gold, 55);
  assert.equal(passengerOutcome('guard')?.gold, 45);
  assert.equal(passengerOutcome('expose')?.gold, 35);
  assert.equal(passengerOutcome('protect')?.reputation.Netherwingers, 2);
  assert.equal(passengerOutcome('guard')?.reputation['Royal Guard'], 2);
  assert.equal(passengerOutcome('expose')?.reputation['Royal Guard'], -1);
  assert.equal(passengerOutcome('unknown'), undefined);
});
