import test from 'node:test';
import assert from 'node:assert/strict';
import { MATTSON_HOMESTEAD, HOMESTEAD_PROPS, overlapsRect } from '../src/world/homestead';
import { areaAt } from '../src/world/areas';

test('the opening spawn is in Frosthollow and outside the house footprint', () => {
  const { start, collision } = MATTSON_HOMESTEAD;
  assert.equal(areaAt(start.x, start.y)?.id, 'frosthollow');
  const player = { x: start.x - 13, y: start.y - 13, width: 26, height: 26 };
  assert.equal(overlapsRect(player, collision), false);
});

test('the visible homestead footprint matches its authored 320 by 240 art bounds', () => {
  assert.deepEqual(
    { width: MATTSON_HOMESTEAD.collision.width, height: MATTSON_HOMESTEAD.collision.height },
    { width: MATTSON_HOMESTEAD.width, height: MATTSON_HOMESTEAD.height }
  );
  assert.ok(MATTSON_HOMESTEAD.door.x >= MATTSON_HOMESTEAD.collision.x);
  assert.ok(MATTSON_HOMESTEAD.door.x <= MATTSON_HOMESTEAD.collision.x + MATTSON_HOMESTEAD.collision.width);
});

test('yard props have unique IDs and do not obstruct the opening spawn', () => {
  const ids = HOMESTEAD_PROPS.map(prop => prop.id);
  assert.equal(new Set(ids).size, ids.length);
  const player = { x: MATTSON_HOMESTEAD.start.x - 13, y: MATTSON_HOMESTEAD.start.y - 13, width: 26, height: 26 };
  for (const prop of HOMESTEAD_PROPS) {
    if (prop.collision) assert.equal(overlapsRect(player, prop.collision), false, prop.id);
  }
});


test('the opening threshold is reachable and the noticeboard does not steal Mara interaction', () => {
  const { start, door } = MATTSON_HOMESTEAD;
  assert.ok(Math.hypot(start.x - door.x, start.y - door.y) <= 80);
  const board = HOMESTEAD_PROPS.find(prop => prop.id === 'noticeboard');
  assert.ok(board);
  assert.ok(Math.hypot(board!.x - 650, board!.y - 885) > 80);
});
