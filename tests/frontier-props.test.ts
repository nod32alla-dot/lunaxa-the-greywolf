import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const atlas = readFileSync(new URL('../public/assets/frontier-props.svg', import.meta.url), 'utf8');

test('frontier prop atlas contains nine aligned 64px modular objects', () => {
  assert.match(atlas, /width="576" height="64" viewBox="0 0 576 64"/);
  assert.match(atlas, /shape-rendering="crispEdges"/);
  assert.equal((atlas.match(/<g transform="translate\(/g) || []).length, 9);
});

test('prop atlas includes tree, house, boulder, pillar, fence, fire, cave and tower sprites', () => {
  for (const color of ['#1d392f', '#76503d', '#77786a', '#77796b', '#77786b', '#e0a049', '#17252d', '#6e7067']) {
    assert.ok(atlas.includes(color), color);
  }
});

const scene = readFileSync(new URL('../src/main.ts', import.meta.url), 'utf8');

test('landmark collision footprints stay close to their visible ground contact areas', () => {
  assert.match(scene, /x:x-55,y:y-28,width:110,height:36/);
  assert.match(scene, /x:x-20\*scale,y:y-16\*scale,width:40\*scale,height:18\*scale/);
  assert.match(scene, /x:x-48,y:y-52,width:96,height:58/);
});

test('ruin lintel is rotated horizontally above its two supporting pillars', () => {
  assert.match(scene, /frontier-props',4\)\.setOrigin\(\.5,\.9\)\.setScale\(1\.1\)\.setAngle\(90\)/);
});
