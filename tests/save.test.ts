import test from 'node:test';
import assert from 'node:assert/strict';
import { createFreshSave, loadSave } from '../src/persistence/save';

test('fresh save starts at level one with the canonical faction records', () => {
  const save = createFreshSave();
  assert.equal(save.level, 1);
  assert.deepEqual({ x: save.playerX, y: save.playerY }, { x: 420, y: 760 });
  assert.equal(save.health, save.maxHealth);
  assert.deepEqual(Object.keys(save.reputation).sort(), [
    'Auvranes', 'Arcane Custody', 'Mattsons', 'Netherwingers', 'Royal Guard'
  ].sort());
  assert.deepEqual(save.contractProgress, {});
  assert.deepEqual(save.npcTrust, { Mara: 0, Edrin: 0, Tomas: 0, Sella: 0, Sentinel: 0 });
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

test('legacy single hunter contract migrates to the persistent contract map', () => {
  const save = loadSave(JSON.stringify({ flags: { contract: true }, contractKills: 1 }));
  assert.deepEqual(save.contractProgress['woodland-clearance'], {
    accepted: true, claimed: false, counts: { wolves: 1 }
  });
});

test('multiple contract records round-trip while invalid counts are discarded', () => {
  const save = loadSave(JSON.stringify({ contractProgress: {
    'woodland-clearance': { accepted: true, claimed: false, counts: { wolves: 2, bad: -1, nope: '4' } },
    'herb-request': { accepted: false, claimed: false, counts: { herbs: 3.8 } }
  }}));
  assert.deepEqual(save.contractProgress, {
    'woodland-clearance': { accepted: true, claimed: false, counts: { wolves: 2 } },
    'herb-request': { accepted: false, claimed: false, counts: { herbs: 3 } }
  });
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

test('player position persists and invalid coordinates fall back safely', () => {
  const save = createFreshSave();
  save.playerX = 1450; save.playerY = 1320;
  const restored = loadSave(JSON.stringify(save));
  assert.equal(restored.playerX, 1450);
  assert.equal(restored.playerY, 1320);
  const invalid = loadSave(JSON.stringify({ playerX: -500, playerY: 'north' }));
  assert.equal(invalid.playerX, 13);
  assert.equal(invalid.playerY, 760);
});


test('NPC trust survives save loading and invalid scores are discarded', () => {
  const save = loadSave(JSON.stringify({ npcTrust: { Mara: 18, Tomas: 42, Unknown: 'high', Sella: 140 } }));
  assert.equal(save.npcTrust.Mara, 18);
  assert.equal(save.npcTrust.Tomas, 42);
  assert.equal(save.npcTrust.Sella, 140);
  assert.equal(save.npcTrust.Edrin, 0);
  assert.equal(save.npcTrust.Unknown, undefined);
});


test('legacy unstarted Frosthollow saves migrate the original spawn to the homestead once', () => {
  const migrated = loadSave(JSON.stringify({ quest: 'available', playerX: 520, playerY: 720 }));
  assert.deepEqual({ x: migrated.playerX, y: migrated.playerY }, { x: 420, y: 760 });
  assert.equal(migrated.flags.homesteadStartMigrated, true);
});

test('legacy saves already in progress keep their saved location', () => {
  const migrated = loadSave(JSON.stringify({ quest: 'investigating', playerX: 1450, playerY: 1320 }));
  assert.deepEqual({ x: migrated.playerX, y: migrated.playerY }, { x: 1450, y: 1320 });
});
