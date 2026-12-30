import { isGridInside, type GridPoint } from './iso-math';

export interface NavigationGrid {
  width: number;
  height: number;
  blocked: ReadonlySet<string>;
}
export const navigationKey = (col: number, row: number): string => `${col},${row}`;

export function canOccupy(grid: NavigationGrid, point: GridPoint, radius = 0.2): boolean {
  const samples: GridPoint[] = [
    { col: point.col - radius, row: point.row - radius },
    { col: point.col + radius, row: point.row - radius },
    { col: point.col - radius, row: point.row + radius },
    { col: point.col + radius, row: point.row + radius },
  ];
  return samples.every(p => isGridInside(p, grid.width, grid.height) &&
    !grid.blocked.has(navigationKey(Math.floor(p.col), Math.floor(p.row))));
}

/** Move independently along each axis so a blocked diagonal can slide along walls. */
export function moveWithGridCollision(
  grid: NavigationGrid,
  current: GridPoint,
  delta: GridPoint,
  radius = 0.2
): GridPoint {
  let col = current.col;
  let row = current.row;
  const nextCol = { col: current.col + delta.col, row };
  if (canOccupy(grid, nextCol, radius)) col = nextCol.col;
  const nextRow = { col, row: current.row + delta.row };
  if (canOccupy(grid, nextRow, radius)) row = nextRow.row;
  return { col, row };
}

/** Breadth-first path over four-connected logical tiles; returns tile centres. */
export function findGridPath(grid: NavigationGrid, start: GridPoint, goal: GridPoint): GridPoint[] {
  const from = { col: Math.floor(start.col), row: Math.floor(start.row) };
  const to = { col: Math.floor(goal.col), row: Math.floor(goal.row) };
  const valid = (p: GridPoint) => isGridInside(p, grid.width, grid.height) &&
    !grid.blocked.has(navigationKey(p.col, p.row));
  if (!valid(from) || !valid(to)) return [];
  const startKey = navigationKey(from.col, from.row);
  const goalKey = navigationKey(to.col, to.row);
  const queue: GridPoint[] = [from];
  const previous = new Map<string, string | null>([[startKey, null]]);
  const directions = [{ col: 1, row: 0 }, { col: -1, row: 0 }, { col: 0, row: 1 }, { col: 0, row: -1 }];
  for (let index = 0; index < queue.length; index++) {
    const current = queue[index];
    const key = navigationKey(current.col, current.row);
    if (key === goalKey) break;
    for (const direction of directions) {
      const next = { col: current.col + direction.col, row: current.row + direction.row };
      const nextKey = navigationKey(next.col, next.row);
      if (!valid(next) || previous.has(nextKey)) continue;
      previous.set(nextKey, key);
      queue.push(next);
    }
  }
  if (!previous.has(goalKey)) return [];
  const path: GridPoint[] = [];
  let key: string | null = goalKey;
  while (key !== null) {
    const [col, row] = key.split(',').map(Number);
    path.push({ col: col + 0.5, row: row + 0.5 });
    key = previous.get(key) ?? null;
  }
  return path.reverse();
}
