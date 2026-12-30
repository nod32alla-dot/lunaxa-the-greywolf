export type WorldRect = Readonly<{ left: number; top: number; right: number; bottom: number }>;
export type WorldSize = Readonly<{ width: number; height: number }>;
export type ChunkCoord = Readonly<{ x: number; y: number; key: string }>;

/**
 * Return the chunk coordinates intersecting the viewport plus a preload margin.
 * The result is clamped to the world and sorted row-major for stable load order.
 */
export function planActiveChunks(
  viewport: WorldRect,
  world: WorldSize,
  chunkSize: number,
  marginChunks = 1
): ChunkCoord[] {
  const numbers = [viewport.left, viewport.top, viewport.right, viewport.bottom, world.width, world.height, chunkSize, marginChunks];
  if (!numbers.every(Number.isFinite) || viewport.left > viewport.right || viewport.top > viewport.bottom ||
      world.width <= 0 || world.height <= 0 || chunkSize <= 0 || marginChunks < 0) return [];

  const columns = Math.ceil(world.width / chunkSize);
  const rows = Math.ceil(world.height / chunkSize);
  const minX = Math.max(0, Math.floor(viewport.left / chunkSize) - Math.floor(marginChunks));
  const maxX = Math.min(columns - 1, Math.floor(viewport.right / chunkSize) + Math.floor(marginChunks));
  const minY = Math.max(0, Math.floor(viewport.top / chunkSize) - Math.floor(marginChunks));
  const maxY = Math.min(rows - 1, Math.floor(viewport.bottom / chunkSize) + Math.floor(marginChunks));
  const chunks: ChunkCoord[] = [];
  for (let y = minY; y <= maxY; y++) {
    for (let x = minX; x <= maxX; x++) chunks.push({ x, y, key: chunkKey(x, y) });
  }
  return chunks;
}

export function chunkKey(x: number, y: number): string {
  if (!Number.isInteger(x) || !Number.isInteger(y) || x < 0 || y < 0) return '';
  return x + ':' + y;
}
