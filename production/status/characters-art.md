# Workstream 4 — Characters and visual assets

**State:** Ray's first six-state, four-direction sprite set integrated in Phaser; CI verification pending.  
**Owned paths:** `src/characters/**`, `public/assets/**`, art documents and asset tests.

## Delivered

- Added an original crisp-pixel SVG sprite sheet at `public/assets/ray-directional.svg`.
- Sprite sheet contains 72 aligned 32×40 frames: six animation states × four facings × three frames.
- States: idle, walk, attack, dodge, hurt and dead.
- Integrated directional clips into Phaser and connected player movement, attack, dodge, damage and death to the corresponding animation states.
- Action animations have priority over movement and return to idle/walk after completion.
- Replaced Ray's geometric placeholder with the sprite while preserving the player container, camera follow, collision movement and depth sorting.
- Added regression coverage for frame dimensions, frame count, six-state/four-direction contract and palette.
- Added a four-sprite enemy atlas for forest slime, skeleton, wolf, and crypt guardian silhouettes; connected it to enemy spawning.
- Routed enemy hit-flash feedback to the visible sprite rather than the now-hidden geometric placeholder.

## Verification

- PR #15 is the review and CI gate for this work.
- Previous CI run caught a TypeScript index-order error in animation setup; it was corrected by explicitly iterating direction index and direction name.
- Latest commit must pass type-check, tests and renderer build before merge.
- No browser screenshot or human visual playtest has yet been completed.

## Art direction

Keep Ray's established identity: ash-brown hair, weathered steel-blue mantle, charcoal/iron layers, ochre belt and understated northern ranger silhouette. Preserve the 16-bit palette and crisp pixel edges. Do not replace established canon or introduce a different art style.

## Remaining work

- Refine the first-pass sprite silhouettes and facing-specific poses after visual review.
- Replace the existing static NPC portraits with consistent directional/animated character sprites.
- Replace placeholder forest, village, cavern and ruin terrain/props in small reviewable batches.
- Add hit effects, directional sword arcs and environmental animation assets.
- Run the built renderer in a browser and inspect sprite scale, pivots, sorting and animation transitions.

This is a functional first pass, not a final art-complete release.
