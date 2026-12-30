import test from 'node:test';
import assert from 'node:assert/strict';
import { FROSTHOLLOW_NPC_FRAMES, npcAtlasFrame } from '../src/characters/npc-atlas';

test('all five Frosthollow NPCs map to unique atlas frames', () => {
  assert.deepEqual(Object.values(FROSTHOLLOW_NPC_FRAMES), [0, 1, 2, 3, 4]);
  assert.equal(new Set(Object.values(FROSTHOLLOW_NPC_FRAMES)).size, 5);
});

test('known NPC names resolve and unknown names remain unmapped', () => {
  assert.equal(npcAtlasFrame('Mara'), 0);
  assert.equal(npcAtlasFrame('Edrin'), 1);
  assert.equal(npcAtlasFrame('Tomas'), 2);
  assert.equal(npcAtlasFrame('Sella'), 3);
  assert.equal(npcAtlasFrame('Sentinel'), 4);
  assert.equal(npcAtlasFrame('Ray'), undefined);
});
