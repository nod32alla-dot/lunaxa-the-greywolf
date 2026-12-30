import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const sheet = readFileSync(new URL('../public/assets/enemies-frontier.svg', import.meta.url), 'utf8');

test('frontier enemy sheet contains four aligned 32px enemy sprites', () => {
  assert.match(sheet, /width="128" height="32" viewBox="0 0 128 32"/);
  assert.equal((sheet.match(/<g transform="translate\(/g) || []).length, 4);
  assert.match(sheet, /shape-rendering="crispEdges"/);
});

test('frontier enemy sprites preserve readable material and faction palette', () => {
  for (const color of ['#397c53', '#c1bda4', '#78604a', '#555f5a']) {
    assert.ok(sheet.includes(color), color);
  }
});
