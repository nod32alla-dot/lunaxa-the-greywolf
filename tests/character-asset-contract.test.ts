import test from 'node:test';
import assert from 'node:assert/strict';
import { CORE_PLAYER_CLIPS, validateSpriteContract, type CharacterSpriteContract } from '../src/characters/asset-contract';

const contract: CharacterSpriteContract = {
  characterId: 'ray',
  textureKey: 'ray-sheet',
  source: 'assets/characters/ray.png',
  frameWidth: 32,
  frameHeight: 48,
  columns: 6,
  rows: 4,
  animations: [
    { motion: 'idle', facing: 'down', row: 0, firstFrame: 0, frameCount: 2, frameRate: 5, loop: true },
    { motion: 'walk', facing: 'right', row: 1, firstFrame: 0, frameCount: 6, frameRate: 9, loop: true }
  ]
};

test('valid character sheet metadata matches loaded image dimensions', () => {
  assert.deepEqual(validateSpriteContract(contract, { width: 192, height: 192 }), { valid: true, errors: [] });
});

test('duplicate clips, invalid rows and frame overflow are reported', () => {
  const result = validateSpriteContract({
    ...contract,
    animations: [
      ...contract.animations,
      { motion: 'idle', facing: 'down', row: 8, firstFrame: 4, frameCount: 4, frameRate: 0, loop: true }
    ]
  });
  assert.equal(result.valid, false);
  assert.ok(result.errors.some(error => error.includes('duplicate animation')));
  assert.ok(result.errors.some(error => error.includes('row outside sheet')));
  assert.ok(result.errors.some(error => error.includes('frames exceed')));
});

test('core player animation contract covers six states in four directions', () => {
  assert.equal(CORE_PLAYER_CLIPS.length, 24);
});
