import test from 'node:test';
import assert from 'node:assert/strict';
import { worldClock } from '../src/world/clock';

test('world time begins at morning on day one', () => {
  assert.deepEqual(worldClock(0), { day:1, hour:6, minute:0, phase:'morning', timeLabel:'06:00', label:'Day 1 · 06:00 · Morning' });
});
test('day, evening and night phases line up with NPC schedules', () => {
  assert.equal(worldClock(60).phase, 'day');
  assert.equal(worldClock(180).phase, 'evening');
  assert.equal(worldClock(240).phase, 'night');
});
test('the calendar advances and wraps its clock at five minutes', () => {
  assert.equal(worldClock(299).day, 1);
  assert.equal(worldClock(300).day, 2);
  assert.equal(worldClock(300).timeLabel, '06:00');
});
test('negative and invalid time values safely use day one morning', () => {
  assert.equal(worldClock(-10).label, worldClock(0).label);
  assert.equal(worldClock(Number.NaN).label, worldClock(0).label);
});
