# Workstream 4 — Characters and visual assets

**State:** First player movement sprite and four enemy silhouettes integrated; full character animation and environment replacement remain open.  
**Owned paths:** `src/characters/**`, `public/assets/**`, art documents and asset tests.

## Delivered

- Ray: original crisp-pixel SVG sheet with 12 aligned 32×40 frames (three movement frames for each of four directions).
- Ray: Phaser preload and directional walk animation wiring; geometric placeholder replaced while preserving player container, camera, collision and depth behaviour.
- Enemies: four distinct 32×32 pixel sprites for forest slime, skeletal warrior, frontier wolf and crypt guardian; integrated into the existing enemy spawn pipeline.
- Regression tests cover Ray frame dimensions/count/palette and enemy sheet dimensions/count/palette.

## Verification

- Branch: `stream/characters-art-integration`.
- PR #15 contains the Ray and enemy asset integration.
- CI result is not yet available for the current branch head; do not mark these additions build-verified until the workflow completes.
- These are first-pass in-game assets, not final production animation sets.

## Remaining work

- Ray idle, attack, dodge, hurt and death frames.
- NPC sheet improvements and animation.
- Enemy idle, movement, attack, hurt and death frames.
- Village, woodland, cavern and ruins tilesets and props.
- Replace geometric placeholder environment assets in reviewable batches.
- Browser visual review at native and scaled viewport sizes.
