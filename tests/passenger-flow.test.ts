import test from 'node:test';
import assert from 'node:assert/strict';
import { acceptPassengerQuest, resolvePassengerQuest } from '../src/quests/passenger-flow';

test('quest acceptance only advances an available quest', () => {
  assert.equal(acceptPassengerQuest('available'), 'investigating');
  assert.equal(acceptPassengerQuest('investigating'), 'investigating');
  assert.equal(acceptPassengerQuest('choice'), 'choice');
  assert.equal(acceptPassengerQuest('resolved'), 'resolved');
});

test('a decision cannot resolve before evidence unlocks the choice', () => {
  assert.equal(resolvePassengerQuest('available', 'protect'), undefined);
  assert.equal(resolvePassengerQuest('investigating', 'guard'), undefined);
});

test('each valid decision resolves once with its distinct outcome', () => {
  for (const choice of ['protect', 'guard', 'expose']) {
    const result = resolvePassengerQuest('choice', choice);
    assert.equal(result?.stage, 'resolved');
    assert.equal(result?.outcome.choice, choice);
    assert.equal(resolvePassengerQuest('resolved', choice), undefined);
  }
});

test('unknown decision cannot resolve the quest', () => {
  assert.equal(resolvePassengerQuest('choice', 'invented'), undefined);
});
