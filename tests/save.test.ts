import test from 'node:test';
import assert from 'node:assert/strict';
import { createFreshSave, loadSave } from '../src/persistence/save';

test('fresh save starts at level one with the canonical faction records', () => {
  const save = createFreshSave();
  assert.equal(save.level, 1);
  assert.equal(save.health, save.maxHealth);
  assert.deepEqual(Object.keys(save.reputation).sort(), [
    'Auvranes', 'Arcane Custody', 'Mattsons', 'Netherwingers', 'Royal Guard'
  ].sort());
});

test('invalid JSON safely falls back to a fresh save', () => {
  const save = loadSave('{broken');
  assert.equal(save.level, 1);
  assert.equal(save.gold, 35);
});

test('older partial saves are migrated with missing fields defaulted', () => {
  const save = loadSave(JSON.stringify({ level: 4, gold: 120, quest: 'investigating' }));
  assert.equal(save.level, 4);
  assert.equal(save.gold, 120);
  assert.equal(save.quest, 'investigating');
  assert.equal(save.skills.edge, 0);
  assert.equal(save.equipped.weapon, '');
});

test('invalid inventory entries and dangling equipment references are rejected', () => {
  const save = loadSave(JSON.stringify({
    inventory: [{ id: 'bad' }],
    equipped: { weapon: 'missing', armour: '', charm: '' },
    health: 999,
    maxHealth: 80
  }));
  assert.equal(save.inventory.length, 0);
  assert.equal(save.equipped.weapon, '');
  assert.equal(save.health, 80);
});

test('valid inventory and equipment survive save loading', () => {
  const blade = {
    id: 'blade-1', name: 'Wayfarer Blade', slot: 'weapon', rarity: 'Rare',
    damage: 11, bonus: 'Balanced', value: 25, desc: 'A tested frontier blade.'
  } as const;
  const save = loadSave(JSON.stringify({ inventory: [blade], equipped: { weapon: 'blade-1' } }));
  assert.equal(save.inventory.length, 1);
  assert.equal(save.equipped.weapon, 'blade-1');
});
