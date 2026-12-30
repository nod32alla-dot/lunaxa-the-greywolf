import test from 'node:test';
import assert from 'node:assert/strict';
import { wardenAttack, wardenAttackHits, wardenPhase, wardenTuning, wardenPhaseChanged, wardenStaggerDuration, wardenKnockbackScale } from '../src/enemies/warden';

test('Greywood Warden phases escalate at 60 and 25 percent health', () => {
  assert.equal(wardenPhase(0.9), 1);
  assert.equal(wardenPhase(0.6), 2);
  assert.equal(wardenPhase(0.25), 3);
  assert.equal(wardenPhase(0), 3);
});

test('Warden attack pattern cycles deterministically', () => {
  assert.deepEqual([wardenAttack(0), wardenAttack(1), wardenAttack(2), wardenAttack(3)], ['slam', 'lunge', 'sweep', 'slam']);
});

test('later phases are faster and more dangerous', () => {
  const first = wardenTuning(1), last = wardenTuning(3);
  assert.ok(last.moveSpeed > first.moveSpeed);
  assert.ok(last.damage > first.damage);
  assert.ok(last.windup < first.windup);
  assert.ok(last.cooldown < first.cooldown);
});

test('attack hit checks distinguish radial, charge and frontal sweep zones', () => {
  const tune = wardenTuning(1);
  assert.equal(wardenAttackHits('slam', 120, 2, tune), true);
  assert.equal(wardenAttackHits('lunge', 150, 0, tune), true);
  assert.equal(wardenAttackHits('lunge', 150, 1, tune), false);
  assert.equal(wardenAttackHits('sweep', 100, 1, tune), true);
  assert.equal(wardenAttackHits('sweep', 100, 2, tune), false);
});


test('phase transitions only trigger when the Warden escalates', () => {
  assert.equal(wardenPhaseChanged(1, 2), true);
  assert.equal(wardenPhaseChanged(2, 3), true);
  assert.equal(wardenPhaseChanged(2, 2), false);
  assert.equal(wardenPhaseChanged(3, 1), false);
});

test('late phases resist hit interruption and knockback', () => {
  assert.ok(wardenStaggerDuration(1) > wardenStaggerDuration(3));
  assert.ok(wardenKnockbackScale(1) > wardenKnockbackScale(3));
  assert.equal(wardenKnockbackScale(3), 0.25);
});
