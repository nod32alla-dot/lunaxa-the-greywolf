import test from 'node:test';
import assert from 'node:assert/strict';
import { npcRoutine, villagePhase } from '../src/world/npc-routines';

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
  assert.equal(npcRoutine('Mara', 90)?.activity, 'Sorting caravan supplies');
  assert.equal(npcRoutine('Sentinel', 90)?.activity, 'Patrolling the eastern road');
  assert.notDeepEqual(npcRoutine('Mara', 90)?.target, npcRoutine('Sentinel', 90)?.target);
  assert.equal(npcRoutine('Unknown', 90), undefined);
});
