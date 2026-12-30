import test from 'node:test';
import assert from 'node:assert/strict';
import { CombatController } from '../src/combat/controller';

test('attack exposes every tick of the active window for hitbox sampling', () => {
  const combat = new CombatController();
  assert.equal(combat.tryAttack(), true);
  assert.equal(combat.snapshot.phase, 'startup');
  assert.equal(combat.update(0.05).activeFrame, false);
  const first = combat.update(0.05);
  assert.equal(first.phase, 'active');
  assert.equal(first.activeFrame, true);
  assert.equal(combat.update(0.01).activeFrame, true);
  assert.equal(combat.update(0.05).activeFrame, true);
  assert.equal(combat.update(0.05).activeFrame, true);
  assert.equal(combat.update(0.04).phase, 'recovery');
  assert.equal(combat.update(0.05).activeFrame, false);
  assert.equal(combat.update(0.05).phase, 'recovery');
  assert.equal(combat.update(0.05).phase, 'recovery');
  assert.equal(combat.update(0.05).phase, 'recovery');
  assert.equal(combat.update(0.05).phase, 'idle');
});

test('stamina cost prevents attacks when depleted', () => {
  const combat = new CombatController(100, 10);
  assert.equal(combat.tryAttack(22), false);
  assert.equal(combat.snapshot.phase, 'idle');
});

test('attacks cannot be restarted during an existing attack', () => {
  const combat = new CombatController();
  assert.equal(combat.tryAttack(), true);
  assert.equal(combat.tryAttack(), false);
});

test('stamina regenerates only while idle', () => {
  const combat = new CombatController(100, 50);
  assert.equal(combat.tryAttack(20), true);
  combat.update(0.05);
  assert.equal(combat.stamina, 30);
  combat.cancel();
  combat.update(0.05);
  assert.equal(combat.stamina, 30.9);
});
