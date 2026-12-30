import test from 'node:test';
import assert from 'node:assert/strict';
import { AREAS, areaAt, canTravel, validateAreaGraph } from '../src/world/areas';

test('frontier area graph has valid bounds and exits', () => {
  assert.deepEqual(validateAreaGraph(), []);
  assert.equal(AREAS.length, 5);
});

test('world coordinates resolve to their intended regions', () => {
  assert.equal(areaAt(420, 760)?.id, 'frosthollow');
  assert.equal(areaAt(520, 720)?.id, 'frosthollow');
  assert.equal(areaAt(1100, 700)?.id, 'whispering-wood');
  assert.equal(areaAt(1600, 1400)?.id, 'sunken-cavern');
  assert.equal(areaAt(2200, 600)?.id, 'old-ruins');
  assert.equal(areaAt(3000, 2000), undefined);
});

test('travel graph keeps the forest as the main connector', () => {
  assert.equal(canTravel('frosthollow', 'whispering-wood'), true);
  assert.equal(canTravel('whispering-wood', 'old-ruins'), true);
  assert.equal(canTravel('frosthollow', 'old-ruins'), false);
});

test('every region entry is inside its region and routes are reciprocal', () => {
  for (const area of AREAS) {
    assert.ok(area.entry.x >= area.bounds.left && area.entry.x <= area.bounds.right);
    assert.ok(area.entry.y >= area.bounds.top && area.entry.y <= area.bounds.bottom);
    for (const exit of area.exits) assert.equal(canTravel(exit, area.id), true);
  }
});
