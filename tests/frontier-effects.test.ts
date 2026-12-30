import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const atlas = readFileSync(new URL('../public/assets/frontier-effects.svg', import.meta.url), 'utf8');

test('environment effects atlas contains eight crisp 32px animation frames', () => {
  assert.match(atlas, /width="256" height="32" viewBox="0 0 256 32"/);
  assert.match(atlas, /shape-rendering="crispEdges"/);
  assert.equal((atlas.match(/<g transform="translate\(/g) || []).length, 8);
});

test('water ripple and campfire flame animation palettes are present', () => {
  assert.ok(atlas.includes('#628f84'));
  assert.ok(atlas.includes('#e0a049'));
  assert.ok(atlas.includes('#ffd17a'));
});
