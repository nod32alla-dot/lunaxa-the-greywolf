export type SightPoint = Readonly<{ x: number; y: number }>;
export type SightBlocker = Readonly<{ left: number; top: number; right: number; bottom: number }>;

function validBlocker(rect: SightBlocker): boolean {
  return [rect.left, rect.top, rect.right, rect.bottom].every(Number.isFinite) &&
    rect.left <= rect.right && rect.top <= rect.bottom;
}

/** Liang-Barsky segment/rectangle test. Touching a blocker boundary counts as occluded. */
export function segmentIntersectsBlocker(start: SightPoint, end: SightPoint, rect: SightBlocker): boolean {
  if (![start.x, start.y, end.x, end.y].every(Number.isFinite) || !validBlocker(rect)) return false;
  const dx = end.x - start.x;
  const dy = end.y - start.y;
  const p = [-dx, dx, -dy, dy];
  const q = [start.x - rect.left, rect.right - start.x, start.y - rect.top, rect.bottom - start.y];
  let enter = 0;
  let leave = 1;
  for (let i = 0; i < 4; i++) {
    if (p[i] === 0) {
      if (q[i] < 0) return false;
      continue;
    }
    const ratio = q[i] / p[i];
    if (p[i] < 0) enter = Math.max(enter, ratio);
    else leave = Math.min(leave, ratio);
    if (enter > leave) return false;
  }
  return true;
}

/** Returns true only when the target is in range and no valid blocker intersects the sight ray. */
export function hasLineOfSight(
  observer: SightPoint,
  target: SightPoint,
  blockers: readonly SightBlocker[],
  sightRange = Number.POSITIVE_INFINITY
): boolean {
  if (![observer.x, observer.y, target.x, target.y].every(Number.isFinite) ||
      Number.isNaN(sightRange) || sightRange < 0) return false;
  if (Math.hypot(target.x - observer.x, target.y - observer.y) > sightRange) return false;
  return !blockers.some(rect => segmentIntersectsBlocker(observer, target, rect));
}
