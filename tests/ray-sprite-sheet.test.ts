import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { validateSpriteContract, type CharacterSpriteContract } from '../src/characters/asset-contract';

const source = readFileSync(new URL('../public/assets/ray-directional.svg', import.meta.url), 'utf8');
const motions = ['idle', 'walk', 'attack', 'dodge', 'hurt', 'dead'] as const;
const facings = ['down', 'left', 'right', 'up'] as const;

test('Ray sprite sheet contains six states across four directions', () => {
  assert.match(source, /width="96" height="960" viewBox="0 0 96 960"/);
  assert.equal((source.match(/<g transform="translate\(/g) || []).length, 72);
  const animations = motions.flatMap((motion, stateIndex) => facings.map((facing, directionIndex) => ({
    motion, facing, row: stateIndex * 4 + directionIndex, firstFrame: 0, frameCount: 3, frameRate: 7, loop: motion === 'idle' || motion === 'walk'
  })));
  const contract: CharacterSpriteContract = {
    characterId: 'ray', textureKey: 'ray-directional', source: 'assets/ray-directional.svg',
    frameWidth: 32, frameHeight: 40, columns: 3, rows: 24, animations
  };
  assert.deepEqual(validateSpriteContract(contract, { width: 96, height: 960 }), { valid: true, errors: [] });
});

test('Ray sheet preserves crisp pixel rendering and the approved palette', () => {
  assert.match(source, /shape-rendering="crispEdges"/);
  for (const color of ['#526b70', '#303b39', '#b18a4e', '#594333']) assert.ok(source.includes(color), color);
});
