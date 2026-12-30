export interface GridPoint { col: number; row: number }
export interface ScreenPoint { x: number; y: number }

export const ISO_TILE_WIDTH = 64;
export const ISO_TILE_HEIGHT = 32;
export const ISO_HALF_WIDTH = ISO_TILE_WIDTH / 2;
export const ISO_HALF_HEIGHT = ISO_TILE_HEIGHT / 2;

/** Tiled-style 2:1 isometric projection: one grid step is 32x16 screen pixels. */
export function gridToScreen(point: GridPoint, origin: ScreenPoint = { x: 600, y: 90 }): ScreenPoint {
  return {
    x: origin.x + (point.col - point.row) * ISO_HALF_WIDTH,
    y: origin.y + (point.col + point.row) * ISO_HALF_HEIGHT,
  };
}

/** Inverse projection. Fractional coordinates are retained for smooth movement. */
export function screenToGrid(point: ScreenPoint, origin: ScreenPoint = { x: 600, y: 90 }): GridPoint {
  const dx = (point.x - origin.x) / ISO_HALF_WIDTH;
  const dy = (point.y - origin.y) / ISO_HALF_HEIGHT;
  return { col: (dx + dy) / 2, row: (dy - dx) / 2 };
}

export function normalizeGridVector(col: number, row: number): GridPoint {
  const length = Math.hypot(col, row);
  return length === 0 ? { col: 0, row: 0 } : { col: col / length, row: row / length };
}

export function gridDistance(a: GridPoint, b: GridPoint): number {
  return Math.hypot(a.col - b.col, a.row - b.row);
}

export function isGridInside(point: GridPoint, width: number, height: number): boolean {
  return point.col >= 0 && point.row >= 0 && point.col < width && point.row < height;
}
