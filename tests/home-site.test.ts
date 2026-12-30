import test from 'node:test';
import assert from 'node:assert/strict';
import { findSafePosition, moveWithCollisions } from '../src/player/movement';
import { isInsideMattsonHome, isMattsonHomeYard, MATTSON_HOME, MATTSON_INTERIOR, mattsonHouseCollision } from '../src/world/home-site';
import { createFreshSave } from '../src/persistence/save';
import { projectIsometricPoint } from '../src/world/isometric';

const bounds = { left: 0, top: 0, right: 2600, bottom: 1900 };

test('courtyard return point is in the Mattson yard and outside the house footprint', () => {
  const collision = mattsonHouseCollision();
  const safe = findSafePosition(MATTSON_HOME.spawn, 13, bounds, [collision]);
  assert.deepEqual(safe, MATTSON_HOME.spawn);
  assert.equal(isMattsonHomeYard(MATTSON_HOME.spawn), true);
});

test('house footprint blocks movement through the visible walls', () => {
  const collision = mattsonHouseCollision();
  const result = moveWithCollisions(
    { x: MATTSON_HOME.center.x, y: collision.y + collision.height + 14 },
    { x: 0, y: -1 },
    180,
    0.05,
    13,
    bounds,
    [collision]
  );
  assert.equal(result.collidedY, true);
});

test('the house doorstep is reachable from the opening spawn', () => {
  const distance = Math.hypot(
    MATTSON_HOME.spawn.x - MATTSON_HOME.doorstep.x,
    MATTSON_HOME.spawn.y - MATTSON_HOME.doorstep.y
  );
  assert.ok(distance < 80);
});

test('the front doorstep is outside the wall collision and reachable', () => {
  const collision = mattsonHouseCollision();
  const safe = findSafePosition(MATTSON_HOME.doorstep, 13, bounds, [collision]);
  assert.deepEqual(safe, MATTSON_HOME.doorstep);
  assert.ok(MATTSON_HOME.doorstep.y > collision.y + collision.height);
});

test('Mattson interior spawn is inside the room and outside wall collision', () => {
  assert.equal(isInsideMattsonHome(MATTSON_INTERIOR.spawn), true);
  assert.deepEqual(findSafePosition(MATTSON_INTERIOR.spawn, 13, bounds, MATTSON_INTERIOR.walls), MATTSON_INTERIOR.spawn);
});

test('Mattson interior exit is reachable through the south doorway', () => {
  assert.equal(isInsideMattsonHome(projectIsometricPoint(MATTSON_INTERIOR.exit)), true);
  assert.equal(MATTSON_INTERIOR.walls.some(w => MATTSON_INTERIOR.exit.x >= w.x && MATTSON_INTERIOR.exit.x <= w.x + w.width && MATTSON_INTERIOR.exit.y >= w.y && MATTSON_INTERIOR.exit.y <= w.y + w.height), false);
});

test('interior wall collision leaves a continuous central doorway', () => {
  const doorway = { x: MATTSON_INTERIOR.exit.x - 26, y: MATTSON_INTERIOR.exit.y - 8, width: 52, height: 16 };
  assert.equal(MATTSON_INTERIOR.walls.some(w => doorway.x < w.x + w.width && doorway.x + doorway.width > w.x && doorway.y < w.y + w.height && doorway.y + doorway.height > w.y), false);
});

test('a fresh save starts inside the Mattson family home', () => {
  const save = createFreshSave();
  assert.deepEqual({ x: save.playerX, y: save.playerY }, MATTSON_INTERIOR.spawn);
  assert.equal(isInsideMattsonHome({ x: save.playerX, y: save.playerY }), true);
});


test('isometric house interaction anchors stay inside the playable room', () => {
  for (const anchor of [MATTSON_INTERIOR.note, MATTSON_INTERIOR.portrait, MATTSON_INTERIOR.blade, MATTSON_INTERIOR.exit]) {
    assert.equal(isInsideMattsonHome(projectIsometricPoint(anchor)), true);
  }
});

test('isometric house anchors are separated from Ray’s opening spawn', () => {
  for (const anchor of [MATTSON_INTERIOR.note, MATTSON_INTERIOR.portrait, MATTSON_INTERIOR.blade]) {
    assert.ok(Math.hypot(anchor.x - MATTSON_INTERIOR.spawn.x, anchor.y - MATTSON_INTERIOR.spawn.y) > 35);
  }
});
