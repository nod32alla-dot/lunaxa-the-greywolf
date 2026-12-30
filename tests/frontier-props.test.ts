import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { MATTSON_HOMESTEAD } from '../src/world/homestead';

const atlas = readFileSync(new URL('../public/assets/frontier-props.svg', import.meta.url), 'utf8');

test('frontier prop atlas contains twelve aligned 64px modular objects', () => {
  assert.match(atlas, /width="768" height="64" viewBox="0 0 768 64"/);
  assert.match(atlas, /shape-rendering="crispEdges"/);
  assert.equal((atlas.match(/<g transform="translate\(/g) || []).length, 12);
});

test('prop atlas includes tree, house, boulder, pillar, fence, fire, cave and tower sprites', () => {
  for (const color of ['#1d392f', '#76503d', '#77786a', '#77796b', '#77786b', '#e0a049', '#17252d', '#6e7067', '#426b43', '#66746e', '#477f83']) {
    assert.ok(atlas.includes(color), color);
  }
});

const scene = readFileSync(new URL('../src/main.ts', import.meta.url), 'utf8');

test('homestead, boulder and tower collision footprints match their authored ground bases', () => {
  assert.deepEqual(MATTSON_HOMESTEAD.collision, { x: 260, y: 450, width: 320, height: 240 });
  assert.match(scene, /this\.solids\.push\(\{\.\.\.MATTSON_HOMESTEAD\.collision\}\)/);
  assert.match(scene, /x:x-20\*scale,y:y-16\*scale,width:40\*scale,height:18\*scale/);
  assert.match(scene, /x:x-48,y:y-52,width:96,height:58/);
});

test('ruin lintel is rotated horizontally above its two supporting pillars', () => {
  assert.match(scene, /frontier-props',4\)\.setOrigin\(\.5,\.9\)\.setScale\(1\.1\)\.setAngle\(90\)/);
});

test('resource nodes use distinct herb, ore and crystal sprites', () => {
  assert.match(scene, /material==='Wild Herb'\?9:material==='Iron Ore'\?10:11/);
  assert.match(scene, /frontier-props',frame\)\.setOrigin\(\.5,\.9\)\.setScale\(\.82\)/);
});
