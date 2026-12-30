import type { Rect, Point } from '../player/movement';

/**
 * The Mattson family house is Ray's opening location in Frosthollow.
 * Coordinates are shared by rendering, collision, interaction and new-game spawn.
 */
export const MATTSON_HOME = {
  center: { x: 520, y: 550 },
  spawn: { x: 520, y: 720 },
  doorstep: { x: 520, y: 678 },
  collision: { x: 404, y: 528, width: 232, height: 118 }
} as const;

export function mattsonHouseCollision(): Rect {
  return { ...MATTSON_HOME.collision };
}

export function isMattsonHomeYard(point: Point): boolean {
  return Number.isFinite(point.x) && Number.isFinite(point.y) &&
    point.x >= 250 && point.x <= 850 && point.y >= 400 && point.y <= 980;
}
