export interface Point { x: number; y: number }

/** Project room-local map coordinates onto the 2:1 isometric screen plane. */
export function projectIsometricPoint(point: Point, origin: Point = { x: 520, y: 1390 }): Point {
  const dx = point.x - origin.x;
  const dy = point.y - origin.y;
  return { x: origin.x + (dx - dy) * Math.SQRT1_2, y: origin.y + (dx + dy) / (2 * Math.SQRT2) };
}

/** Convert cardinal input into the two diagonal axes of a 2:1 isometric floor. */
export function isometricMovement(x: number, y: number): Point {
  return { x: (x - y) * Math.SQRT1_2, y: (x + y) / (2 * Math.SQRT2) };
}
