import test from 'node:test';
import assert from 'node:assert/strict';
import { advanceHazard, createHazardState } from '../src/world/hazards';

test('cave vent gives a warning before its damage pulse', () => {
  let state = createHazardState();
  let step = advanceHazard(state, 3.2);
  state = step.state;
  assert.equal(state.phase, 'warning');
  assert.equal(step.damage, false);
  step = advanceHazard(state, 1.1);
  state = step.state;
  assert.equal(state.phase, 'active');
  assert.equal(step.damage, true);
});

test('damage is emitted once per active phase and cycle advances after recovery', () => {
  let state = createHazardState();
  state = advanceHazard(state, 4.3).state;
  assert.equal(advanceHazard(state, 0.2).damage, false);
  const recovered = advanceHazard(state, 0.65).state;
  assert.equal(recovered.phase, 'safe');
  assert.equal(recovered.cycle, 1);
});

test('large frame steps do not skip the telegraph or hazard pulse', () => {
  const step = advanceHazard(createHazardState(), 4.5);
  assert.equal(step.state.phase, 'active');
  assert.equal(step.damage, true);
});

test('invalid and negative frame deltas do not advance the cycle', () => {
  assert.deepEqual(advanceHazard(createHazardState(), -1).state, createHazardState());
  assert.deepEqual(advanceHazard(createHazardState(), Number.NaN).state, createHazardState());
});
