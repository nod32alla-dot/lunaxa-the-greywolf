import test from 'node:test';
import assert from 'node:assert/strict';
import { acceptGreywoodQuest, claimGreywoodReward, defeatGreywoodWarden, discoverGreywoodClue, greywoodStage } from '../src/quests/greywood-trail';

test('Greywood trail unlocks only after the exclusive trail conversation', () => {
  assert.equal(greywoodStage({}), 'locked');
  assert.equal(greywoodStage({ greywoodTrailHeard: true }), 'available');
  assert.equal(greywoodStage(acceptGreywoodQuest({ greywoodTrailHeard: true })), 'tracking');
});

test('both clues are required before the Warden stage', () => {
  const started = acceptGreywoodQuest({ greywoodTrailHeard: true });
  const first = discoverGreywoodClue(started, 'north');
  assert.equal(first.discovered, true);
  assert.equal(first.readyForWarden, false);
  const second = discoverGreywoodClue(first.flags, 'ruins');
  assert.equal(second.readyForWarden, true);
  assert.equal(greywoodStage(second.flags), 'warden');
  assert.equal(discoverGreywoodClue(second.flags, 'ruins').discovered, false);
});

test('the Warden and reward cannot be completed or claimed out of order', () => {
  const started = acceptGreywoodQuest({ greywoodTrailHeard: true });
  assert.equal(greywoodStage(defeatGreywoodWarden(started)), 'tracking');
  const a = discoverGreywoodClue(started, 'north').flags;
  const b = discoverGreywoodClue(a, 'ruins').flags;
  const defeated = defeatGreywoodWarden(b);
  assert.equal(greywoodStage(defeated), 'complete');
  const reward = claimGreywoodReward(defeated);
  assert.equal(reward.claimed, true);
  assert.equal(greywoodStage(reward.flags), 'claimed');
  assert.equal(claimGreywoodReward(reward.flags).claimed, false);
});
