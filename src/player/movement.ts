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


/** Find the nearest collision-free player centre around a requested spawn point. */
export function findSafePosition(
  preferred: Point, radius: number, bounds: Bounds, solids: readonly Rect[],
  step = 16, maxRings = 8
): Point | null {
  const safe = (point: Point) =>
    point.x >= bounds.left + radius && point.x <= bounds.right - radius &&
    point.y >= bounds.top + radius && point.y <= bounds.bottom - radius &&
    !solids.some(rect => overlaps(point.x, point.y, radius, rect));
  if (safe(preferred)) return preferred;
  const increment = Math.max(1, step);
  for (let ring = 1; ring <= Math.max(0, maxRings); ring++) {
    const distance = ring * increment;
    const candidates: Point[] = [];
    for (let offset = -ring; offset <= ring; offset++) {
      candidates.push(
        { x: preferred.x + offset * increment, y: preferred.y - distance },
        { x: preferred.x + offset * increment, y: preferred.y + distance },
        { x: preferred.x - distance, y: preferred.y + offset * increment },
        { x: preferred.x + distance, y: preferred.y + offset * increment }
      );
    }
    const result = candidates.find(safe);
    if (result) return result;
  }
  return null;
}
