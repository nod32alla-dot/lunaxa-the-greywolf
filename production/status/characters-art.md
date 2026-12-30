# Workstream 4 — Characters and visual assets

**State:** First in-game player sprite integrated; NPC and environment art production remains open.  
**Owned paths:** `src/characters/**`, `public/assets/**`, art documents and asset tests.

## Delivered

- Added an original crisp-pixel SVG sprite sheet for Ray at `public/assets/ray-directional.svg`.
- Sheet contains 12 aligned 32×40 frames: three directional movement frames for down, left, right and up.
- Integrated the sheet into Phaser preload and created four directional walk animations.
- Replaced Ray's placeholder geometric actor with the sprite while preserving the existing container, camera, collision and depth model.
- Added regression tests for sheet dimensions, frame count, palette and sprite-contract compatibility.

## Verification

- CI is required for the current art integration branch before merge.
- The sprite sheet is a first-pass in-game asset, not a final production character sheet.
- NPC atlas remains in use; enemy and environment art have not yet been replaced.

## Art direction

Keep Ray's established identity: ash-brown hair, weathered steel-blue mantle, charcoal/iron layers, ochre belt and understated northern ranger silhouette. Preserve the 16-bit palette and crisp pixel edges. Do not replace established canon or introduce a different art style.

## Next handoff

Expand Ray to idle, attack, dodge, hurt and death states; then produce enemy/NPC sheets and replace placeholder environment props in small reviewable batches. Keep frame dimensions and pivots consistent. A full six-state, four-direction player set remains outstanding.
