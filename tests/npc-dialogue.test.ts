import test from 'node:test';
import assert from 'node:assert/strict';
import { npcDialogueLine } from '../src/narrative/npc-dialogue';

test('NPC dialogue changes with daily phase', () => {
  assert.match(npcDialogueLine('Edrin', 'evening', 'available') ?? '', /firelight/);
  assert.match(npcDialogueLine('Edrin', 'night', 'available') ?? '', /Memory keeps watch/);
});

test('NPC dialogue reflects the current quest state', () => {
  assert.match(npcDialogueLine('Mara', 'day', 'investigating') ?? '', /investigation/);
  assert.match(npcDialogueLine('Mara', 'day', 'resolved') ?? '', /left its mark/);
});

test('unknown NPCs do not receive fabricated dialogue', () => {
  assert.equal(npcDialogueLine('Unknown', 'morning', 'available'), undefined);
});
