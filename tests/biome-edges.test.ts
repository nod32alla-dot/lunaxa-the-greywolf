import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const atlas = readFileSync(new URL('../public/assets/biome-edges.svg', import.meta.url), 'utf8');
const homesteadAtlas = readFileSync(new URL('../public/assets/homestead-props.svg', import.meta.url), 'utf8');

test('biome edge atlas contains twelve directional 32px transition tiles', () => {
  assert.match(atlas, /width="384" height="32" viewBox="0 0 384 32"/);
  assert.match(atlas, /shape-rendering="crispEdges"/);
  assert.equal((atlas.match(/<g transform="translate\(/g) || []).length, 12);
});

test('forest, cavern and ruin transition palettes are represented', () => {
  for (const color of ['#344e3c', '#343d42', '#71634e', '#66804d', '#75827a', '#a99b7d']) {
    assert.ok(atlas.includes(color), color);
  }
});

const scene = readFileSync(new URL('../src/main.ts', import.meta.url), 'utf8');

test('scene loads the biome edge atlas and applies all three regional borders', () => {
  assert.match(scene, /spritesheet\('biome-edges','\/assets\/biome-edges\.svg',\{frameWidth:32,frameHeight:32\}\)/);
  assert.match(scene, /makeBiomeBorder\(850,100,950,1600,0,4\)/);
  assert.match(scene, /makeBiomeBorder\(1450,1050,620,650,4,5\)/);
  assert.match(scene, /makeBiomeBorder\(1780,350,820,850,8,5\)/);
});

test('scene loads the modular prop atlas and uses it for key landmarks', () => {
  assert.match(scene, /spritesheet\('frontier-props','\/assets\/frontier-props\.svg',\{frameWidth:64,frameHeight:64\}\)/);
  assert.ok(scene.includes('large?1:0'), 'tree canopy variants use the two tree frames');
  for (const frame of [3, 4, 5, 7, 8]) {
    assert.ok(scene.includes(`'frontier-props',${frame}`), `missing prop frame ${frame}`);
  }
  assert.match(scene, /this\.makeMattsonHomestead\(\)/);
  assert.doesNotMatch(scene, /this\.makeHouse\(/);
  assert.match(scene, /this\.makeHomesteadProp\(prop\)/);
});


test('Mattson homestead has a dedicated six-frame yard prop atlas', () => {
  assert.match(homesteadAtlas, /width="384" height="64" viewBox="0 0 384 64"/);
  assert.match(homesteadAtlas, /shape-rendering="crispEdges"/);
  assert.equal((homesteadAtlas.match(/<g transform="translate\(/g) || []).length, 6);
  assert.match(scene, /load\.image\('mattson-homestead','\/assets\/mattson-homestead\.svg'\)/);
  assert.match(scene, /spritesheet\('homestead-props','\/assets\/homestead-props\.svg',\{frameWidth:64,frameHeight:64\}\)/);
});
