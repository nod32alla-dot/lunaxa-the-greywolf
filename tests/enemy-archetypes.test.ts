import test from 'node:test';
import assert from 'node:assert/strict';
import { ENEMY_ARCHETYPES, enemyArchetype } from '../src/enemies/archetypes';

test('four original enemy archetypes have distinct combat profiles', () => {
  assert.equal(ENEMY_ARCHETYPES.length, 4);
  assert.equal(new Set(ENEMY_ARCHETYPES.map(e => e.name)).size, 4);
  assert.ok(ENEMY_ARCHETYPES.every(e => e.maxHp > 0 && e.speed > 0 && e.damage > 0));
  assert.ok(enemyArchetype(4).maxHp > enemyArchetype(1).maxHp);
  assert.ok(enemyArchetype(3).speed > enemyArchetype(2).speed);
});

test('tier selection is clamped to supported archetypes', () => {
  assert.equal(enemyArchetype(0).id, 'frostfang');
  assert.equal(enemyArchetype(99).id, 'hollow-warden');
});
