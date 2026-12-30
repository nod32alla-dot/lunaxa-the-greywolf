export type Point = { x: number; y: number };
export type Rect = { x: number; y: number; width: number; height: number };
export type Bounds = { left: number; top: number; right: number; bottom: number };
export type MoveResult = { position: Point; velocity: Point; collidedX: boolean; collidedY: boolean };

const clamp = (n: number, min: number, max: number) => Math.max(min, Math.min(max, n));
const overlaps = (x: number, y: number, radius: number, rect: Rect) =>
  x + radius > rect.x && x - radius < rect.x + rect.width &&
  y + radius > rect.y && y - radius < rect.y + rect.height;

/** Normalise input and resolve each movement axis independently for stable wall sliding. */
export function moveWithCollisions(
  position: Point, input: Point, speed: number, deltaSeconds: number,
  radius: number, bounds: Bounds, solids: readonly Rect[]
): MoveResult {
  const dt = clamp(Number.isFinite(deltaSeconds) ? deltaSeconds : 0, 0, 0.05);
  const ix = Number.isFinite(input.x) ? input.x : 0;
  const iy = Number.isFinite(input.y) ? input.y : 0;
  const length = Math.hypot(ix, iy);
  const nx = length > 1 ? ix / length : ix;
  const ny = length > 1 ? iy / length : iy;
  const dx = nx * Math.max(0, speed) * dt;
  const dy = ny * Math.max(0, speed) * dt;
  const minX = bounds.left + radius, maxX = bounds.right - radius;
  const minY = bounds.top + radius, maxY = bounds.bottom - radius;
  let x = clamp(position.x, minX, maxX), y = clamp(position.y, minY, maxY);
  let collidedX = false, collidedY = false;
  const nextX = clamp(x + dx, minX, maxX);
  if (nextX !== x + dx || solids.some(rect => overlaps(nextX, y, radius, rect))) collidedX = true;
  else x = nextX;
  const nextY = clamp(y + dy, minY, maxY);
  if (nextY !== y + dy || solids.some(rect => overlaps(x, nextY, radius, rect))) collidedY = true;
  else y = nextY;
  return {
    position: { x, y },
    velocity: { x: collidedX ? 0 : nx * Math.max(0, speed), y: collidedY ? 0 : ny * Math.max(0, speed) },
    collidedX, collidedY
  };
}
