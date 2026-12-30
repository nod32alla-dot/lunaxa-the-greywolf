import test from 'node:test';
import { encountersEnabled } from '../src/world/encounters';
import assert from 'node:assert/strict';
import { areaById } from '../src/world/areas';
import { clampEncounterSpawn, encounterProfile } from '../src/world/encounters';

test('Frosthollow encounter table stays low danger', () => {
  assert.equal(encounterProfile('frosthollow', 0).tier, 1);
  assert.equal(encounterProfile('frosthollow', 0.99).tier, 1);
});

test('woodland, cavern and ruins expose progressively stronger archetypes', () => {
  assert.equal(encounterProfile('whispering-wood', 0.99).tier, 3);
  assert.equal(encounterProfile('sunken-cavern', 0.99).tier, 4);
  assert.equal(encounterProfile('old-ruins', 0.99).tier, 4);
});

test('encounter selection clamps out-of-range rolls deterministically', () => {
  assert.equal(encounterProfile('sunken-cavern', -4).tier, 2);
  assert.equal(encounterProfile('sunken-cavern', 4).tier, 4);
  assert.equal(encounterProfile('sunken-cavern', Number.NaN).tier, 2);
});

test('spawn candidates are clamped within the selected region margin', () => {
  const area = areaById('old-ruins');
  assert.deepEqual(clampEncounterSpawn(area, -100, 5000), { x: area.bounds.left + 36, y: area.bounds.bottom - 36 });
});


test('Frosthollow is a safe settlement without random hostile encounters', () => {
  assert.equal(encountersEnabled('frosthollow'), false);
});

test('hostile encounters remain enabled in the frontier regions', () => {
  for (const area of ['whispering-wood', 'sunken-cavern', 'old-ruins', 'buried-road'] as const) {
    assert.equal(encountersEnabled(area), true);
  }
});
