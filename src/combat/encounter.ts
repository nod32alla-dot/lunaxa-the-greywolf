export type SeparationVector = { x: number; y: number; strength: number };

/** Repulsion between nearby enemies prevents a stack of sprites at the player. */
export function enemySeparation(x: number, y: number, others: Array<{ x: number; y: number }>, radius = 48): SeparationVector {
  let sx = 0, sy = 0, count = 0;
  for (const other of others) {
    const dx = x - other.x, dy = y - other.y;
    const distance = Math.hypot(dx, dy);
    if (distance <= 0.001 || distance >= radius) continue;
    const weight = (radius - distance) / radius;
    sx += dx / distance * weight;
    sy += dy / distance * weight;
    count++;
  }
  if (!count) return { x: 0, y: 0, strength: 0 };
  const length = Math.hypot(sx, sy) || 1;
  return { x: sx / length, y: sy / length, strength: Math.min(1, count / 2) };
}

/** A short player recoil vector, directed away from the attacking enemy. */
export function playerHitRecoil(player: { x: number; y: number }, source: { x: number; y: number }, distance = 22): { x: number; y: number } {
  const dx = player.x - source.x, dy = player.y - source.y;
  const length = Math.hypot(dx, dy) || 1;
  return { x: player.x + dx / length * distance, y: player.y + dy / length * distance };
}
