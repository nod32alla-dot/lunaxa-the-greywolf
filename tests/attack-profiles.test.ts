import test from 'node:test';
import assert from 'node:assert/strict';
import { ATTACK_PROFILES, attackDuration, attackProfile, canStartAttack } from '../src/combat/attack-profiles';

test('attack profiles have valid timings, reach and costs', () => {
  for (const profile of Object.values(ATTACK_PROFILES)) {
    assert.ok(profile.startupMs > 0 && profile.activeMs > 0 && profile.recoveryMs > 0);
    assert.ok(profile.range > 0 && profile.arcDegrees > 0 && profile.arcDegrees <= 180);
    assert.ok(profile.staminaCost > 0 && profile.damageMultiplier > 0);
    assert.ok(attackDuration(profile) > profile.activeMs);
  }
});

test('heavy attacks trade speed and stamina for damage', () => {
  assert.ok(ATTACK_PROFILES.heavy.staminaCost > ATTACK_PROFILES.quick.staminaCost);
  assert.ok(ATTACK_PROFILES.heavy.damageMultiplier > ATTACK_PROFILES.standard.damageMultiplier);
  assert.ok(ATTACK_PROFILES.heavy.recoveryMs > ATTACK_PROFILES.standard.recoveryMs);
});

test('lookup and stamina gate are safe', () => {
  assert.equal(attackProfile('missing'), undefined);
  assert.equal(canStartAttack(ATTACK_PROFILES.standard, 12), true);
  assert.equal(canStartAttack(ATTACK_PROFILES.standard, 11), false);
  assert.equal(canStartAttack(ATTACK_PROFILES.standard, Number.NaN), false);
});
