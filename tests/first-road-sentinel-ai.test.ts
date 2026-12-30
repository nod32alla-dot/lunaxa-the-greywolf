import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const scene = readFileSync(new URL('../src/main.ts', import.meta.url), 'utf8');

test('First Road Sentinel uses a dedicated AI instead of the Greywood Warden updater', () => {
  assert.match(scene, /getData\('type'\)==='First Road Sentinel'\)\{this\.updateFirstRoadSentinel\(e,dt,target\)/);
  assert.match(scene, /getData\('type'\)==='Greywood Warden'\)\{this\.updateWarden\(e,dt,target\)/);
  assert.match(scene, /updateFirstRoadSentinel\(e:Phaser\.GameObjects\.Container/);
});

test('Sentinel has three distinct telegraphed attack patterns and phase scaling', () => {
  assert.match(scene, /kind===0\)this\.telegraphGraphics\.strokeCircle/);
  assert.match(scene, /kind===1\)\{const len=phase===3\?330:250/);
  assert.match(scene, /else for\(let n=-1;n<=1;n\+\+\)/);
  assert.match(scene, /phase===3\?42:34/);
  assert.match(scene, /phase===3\?\.48:kind===1\?\.82:\.95/);
});

test('Sentinel encounter has its own health bar and enlarged guardian sprite', () => {
  assert.match(scene, /sprite\.setTint\(0x9c8b70\)\.setScale\(1\.55\)/);
  assert.match(scene, /guardian\.add\(bossBar\)/);
  assert.match(scene, /FIRST ROAD SENTINEL/);
});
