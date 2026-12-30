import test from 'node:test';
import assert from 'node:assert/strict';
import { oldRoadGateState } from '../src/world/old-road-gate';

test('the buried road stays sealed until the Sunken Waystone is recorded', () => {
  assert.deepEqual(oldRoadGateState({ ruinPuzzleSolved: true }), { unlocked: false, reason: 'missing-waystone' });
});

test('the waystone alone does not bypass the ancient rune mechanism', () => {
  assert.deepEqual(oldRoadGateState({ 'poi:sunken-waystone': true }), { unlocked: false, reason: 'runes-unsolved' });
});

test('the old road descent opens only when both clues are complete', () => {
  assert.deepEqual(oldRoadGateState({ 'poi:sunken-waystone': true, ruinPuzzleSolved: true }), { unlocked: true, reason: 'ready' });
});

test('unrelated landmark discoveries do not unlock the descent', () => {
  assert.equal(oldRoadGateState({ 'poi:old-pilgrim-shrine': true, 'poi:surveyors-last-camp': true }).unlocked, false);
});
