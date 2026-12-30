import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const atlas = readFileSync(new URL('../public/assets/frontier-terrain.svg', import.meta.url), 'utf8');

test('frontier terrain atlas exposes sixteen aligned 32px material tiles', () => {
  assert.match(atlas, /width="256" height="64" viewBox="0 0 256 64"/);
  assert.match(atlas, /shape-rendering="crispEdges"/);
  assert.equal((atlas.match(/<g transform="translate\(/g) || []).length, 16);
});

test('terrain atlas includes the required regional material palette', () => {
  for (const material of ['#344e3c', '#71634e', '#2e4936', '#343d42', '#294a50', '#5b5d52', '#625d4e']) {
    assert.ok(atlas.includes(material), material);
  }
});
