import test from 'node:test';
import assert from 'node:assert/strict';
import { npcGreeting, npcRoutine, villagePhase } from '../src/world/npc-routines';

test('village clock advances through a repeatable daily cycle', () => {
  assert.equal(villagePhase(0), 'morning');
  assert.equal(villagePhase(60), 'day');
  assert.equal(villagePhase(180), 'evening');
  assert.equal(villagePhase(240), 'night');
  assert.equal(villagePhase(300), 'morning');
});

test('clock handles negative and non-finite values safely', () => {
  assert.equal(villagePhase(-1), 'night');
  assert.equal(villagePhase(Number.NaN), 'morning');
});

test('named villagers have distinct phase-based routines', () => {
  assert.equal(npcRoutine('Mara', 90)?.activity, 'Sorting caravan supplies in the village yard');
  assert.equal(npcRoutine('Sentinel', 90)?.activity, 'Patrolling the eastern road');
  assert.notDeepEqual(npcRoutine('Mara', 90)?.target, npcRoutine('Sentinel', 90)?.target);
  assert.equal(npcRoutine('Unknown', 90), undefined);
});

test('Edrin, Tomas and Sella gather around the campfire in the evening', () => {
  for (const name of ['Edrin', 'Tomas', 'Sella']) {
    const routine = npcRoutine(name, 200);
    assert.equal(routine?.phase, 'evening');
    assert.match(routine?.activity ?? '', /campfire|gathering|fire/i);
    assert.ok(Math.hypot((routine?.target.x ?? 0) - 620, (routine?.target.y ?? 0) - 1010) < 90);
  }
});

test('NPC greetings appear only within speaking distance', () => {
  assert.equal(npcGreeting('Mara', 80), 'Good to see you, Ray.');
  assert.equal(npcGreeting('Mara', 113), undefined);
  assert.equal(npcGreeting('Unknown', 20), undefined);
  assert.equal(npcGreeting('Mara', Number.NaN), undefined);
});
