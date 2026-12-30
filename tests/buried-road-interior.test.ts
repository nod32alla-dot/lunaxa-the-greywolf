import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const atlas = readFileSync(new URL('../public/assets/buried-road-interior.svg', import.meta.url), 'utf8');
const scene = readFileSync(new URL('../src/main.ts', import.meta.url), 'utf8');

test('Buried Road interior atlas contains twelve crisp 64px frames', () => {
  assert.match(atlas, /width="768" height="64" viewBox="0 0 768 64"/);
  assert.match(atlas, /shape-rendering="crispEdges"/);
  assert.equal((atlas.match(/<g transform="translate\(/g) || []).length, 12);
});

test('dungeon scene uses dedicated floor, wall, pillar, torch and guardian-room details', () => {
  assert.match(scene, /load\.spritesheet\('buried-road-interior'/);
  assert.match(scene, /const atlas='buried-road-interior'/);
  for (const frame of [0, 2, 3, 4, 5, 6, 8, 9, 10, 11]) {
    assert.ok(scene.includes(`atlas,${frame}`), `missing buried-road atlas frame ${frame}`);
  }
  assert.match(scene, /THE FIRST ROAD VAULT/);
});
