import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const scene = readFileSync(new URL('../src/main.ts', import.meta.url), 'utf8');

test('Buried Road contains three distinct environmental lore fragments', () => {
  for (const id of ['road-builders', 'road-burial', 'sentinel-oath']) {
    assert.match(scene, new RegExp("makeDungeonLoreTablet\\([^;]*'" + id + "'"));
  }
  assert.match(scene, /THE WAYKEEPERS/);
  assert.match(scene, /THE CLOSING/);
  assert.match(scene, /THE LAST OATH/);
});

test('lore fragments are persistent one-time discoveries with repeatable reading', () => {
  assert.match(scene, /const loreKey='dungeon-lore:'\+loreId/);
  assert.match(scene, /this\.save\.flags\[loreKey\]=true/);
  assert.match(scene, /this\.gainXP\(12\)/);
  assert.match(scene, /if\(this\.save\.flags\['dungeon-lore:'\+id\]\)tablet\.setAlpha\(\.55\)/);
  assert.match(scene, /else this\.showToast\(title,fragment\)/);
});
