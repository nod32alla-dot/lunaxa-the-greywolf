import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const atlas = readFileSync(new URL('../public/assets/biome-edges.svg', import.meta.url), 'utf8');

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
