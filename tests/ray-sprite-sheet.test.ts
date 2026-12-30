import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { validateSpriteContract, type CharacterSpriteContract } from '../src/characters/asset-contract';

const source = readFileSync(new URL('../public/assets/ray-directional.svg', import.meta.url), 'utf8');

test('Ray directional pixel sheet has twelve aligned 32x40 frames', () => {
  assert.match(source, /width="384" height="40" viewBox="0 0 384 40"/);
  assert.equal((source.match(/<g transform="translate\(/g) || []).length, 12);
  const contract: CharacterSpriteContract = {
    characterId: 'ray',
    textureKey: 'ray-directional',
    source: 'assets/ray-directional.svg',
    frameWidth: 32,
    frameHeight: 40,
    columns: 12,
    rows: 1,
    animations: ['down', 'left', 'right', 'up'].map((facing, row) => ({
      motion: 'walk', facing: facing as 'down' | 'left' | 'right' | 'up',
      row: 0, firstFrame: row * 3, frameCount: 3, frameRate: 7, loop: true
    }))
  };
  assert.deepEqual(validateSpriteContract(contract, { width: 384, height: 40 }), { valid: true, errors: [] });
});

test('Ray sheet preserves crisp pixel rendering and the approved palette', () => {
  assert.match(source, /shape-rendering="crispEdges"/);
  for (const color of ['#526b70', '#303b39', '#b18a4e', '#594333']) assert.ok(source.includes(color), color);
});
