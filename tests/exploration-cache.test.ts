import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const scene = readFileSync(new URL('../src/main.ts', import.meta.url), 'utf8');

test('frontier contains two additional hidden exploration caches in distinct regions', () => {
  assert.match(scene, /makeExplorationCache\(1015,1325,'woodland-wayfarer-cache'/);
  assert.match(scene, /makeExplorationCache\(2440,1115,'ruin-keeper-cache'/);
  assert.match(scene, /makeHunterCache\(1185,525\)/);
});

test('exploration caches have distinct persistent ids and material-specific rewards', () => {
  assert.match(scene, /'woodland-wayfarer-cache','Wayfarer’s hidden cache',\{gold:35,materials:\{'Wild Herb':2\},xp:30\}/);
  assert.match(scene, /'ruin-keeper-cache','Keeper’s forgotten cache',\{gold:55,materials:\{'Ancient Shard':1\},xp:55\}/);
  assert.match(scene, /this\.save\.flags\[cacheId\]=true/);
  assert.match(scene, /for\(const \[material,amount\] of Object\.entries\(reward\.materials\)\)/);
});

test('opened exploration caches are visually depleted after loading a saved flag', () => {
  assert.match(scene, /if\(this\.save\.flags\[id\]\)\{cache\.setAlpha\(\.35\);glint\.setVisible\(false\)\}/);
  assert.match(scene, /if\(this\.save\.flags\[cacheId\]\)\{this\.showToast\('EMPTY CACHE'/);
});
