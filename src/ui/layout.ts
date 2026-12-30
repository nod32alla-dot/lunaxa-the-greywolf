export type Viewport = { width: number; height: number };
export type LayoutMetrics = { compact: boolean; scale: number; hudMargin: number; touchControls: boolean };

/** Produces bounded UI scale and touch layout decisions for desktop and mobile. */
export function layoutForViewport(viewport: Viewport): LayoutMetrics {
  const width = Number.isFinite(viewport.width) ? Math.max(320, viewport.width) : 1280;
  const height = Number.isFinite(viewport.height) ? Math.max(240, viewport.height) : 720;
  const compact = width < 850 || height < 520;
  return { compact, scale: Math.max(0.72, Math.min(1.15, Math.min(width / 1280, height / 720))), hudMargin: compact ? 12 : 24, touchControls: compact };
}
