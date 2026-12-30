import type { Rect, Point } from '../player/movement';

/** Playable interior footprint for Ray's childhood home. */
export const MATTSON_INTERIOR = {
  bounds: { left: 300, top: 1190, right: 740, bottom: 1590 },
  spawn: { x: 520, y: 1460 },
  exit: { x: 520, y: 1542 },
  note: { x: 408, y: 1450 },
  portrait: { x: 628, y: 1332 },
  blade: { x: 650, y: 1462 },
  walls: [
    { x: 300, y: 1190, width: 440, height: 24 },
    { x: 300, y: 1190, width: 24, height: 400 },
    { x: 716, y: 1190, width: 24, height: 400 },
    { x: 300, y: 1566, width: 166, height: 24 },
    { x: 574, y: 1566, width: 166, height: 24 }
  ] satisfies Rect[]
} as const;

export function isInsideMattsonHome(point: Point): boolean {
  return Number.isFinite(point.x) && Number.isFinite(point.y) &&
    point.x > MATTSON_INTERIOR.bounds.left + 24 &&
    point.x < MATTSON_INTERIOR.bounds.right - 24 &&
    point.y > MATTSON_INTERIOR.bounds.top + 24 &&
    point.y < MATTSON_INTERIOR.bounds.bottom - 24;
}


/**
 * The Mattson family house is Ray's opening location in Frosthollow.
 * Coordinates are shared by rendering, collision, interaction and new-game spawn.
 */
export const MATTSON_HOME = {
  center: { x: 520, y: 550 },
  spawn: { x: 520, y: 720 },
  doorstep: { x: 520, y: 668 },
  collision: { x: 404, y: 566, width: 232, height: 82 }
} as const;

export function mattsonHouseCollision(): Rect {
  return { ...MATTSON_HOME.collision };
}

export function isMattsonHomeYard(point: Point): boolean {
  return Number.isFinite(point.x) && Number.isFinite(point.y) &&
    point.x >= 250 && point.x <= 850 && point.y >= 400 && point.y <= 980;
}
