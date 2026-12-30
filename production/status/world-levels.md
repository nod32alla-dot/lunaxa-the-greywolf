# World & level design — status

**State:** first regional terrain atlas integrated; full environment replacement remains in progress.  
**Owned paths:** `src/world/**`, `public/assets/**` world assets and terrain tests.

## Delivered in this stage

- Added `public/assets/frontier-terrain.svg`, a 16-tile 32×32 crisp-pixel atlas.
- Material set includes village grass, flowered grass, packed earth, cobble, forest floor, leaf litter, crypt stone, mossy stone, water, shallow water, cliff, sandstone, dark grass, torchlit stone, ruin floor and path edge.
- Loaded the atlas in Phaser and replaced the large procedural ground texture with a repeating grass tile.
- Added region-specific tile layers for Whispering Wood, Sunken Cavern and Old Ruins while retaining the existing road polygon, regional boundaries and landmark placements.
- Added regression tests for atlas dimensions, frame count, pixel rendering and key material palette.

## Verification gates

- Run type-check, test suite and renderer build on the current branch.
- Confirm terrain sheet loads as a Phaser spritesheet and the frame indices render correctly.
- Inspect region boundaries, path readability, tile seams, collision alignment and landmark visibility in a browser.
- Do not call the world art complete until props, houses, trees and water are visually reviewed in-game.

## Remaining

- Replace geometric trees, houses, ruin structures and cave props with matching modular pixel assets.
- Add tile transitions and edges so biome borders do not appear as hard rectangles.
- Add animated water, foliage and torch tiles.
- Validate traversability and visual/collision parity across all four regions.


## Biome transition pass

- Added `public/assets/biome-edges.svg`, a twelve-frame directional edge atlas for forest, cavern and ruin transitions.
- Replaced hard rectangular region outlines with repeated pixel-edge tiles along each biome boundary.
- Added a dark contour to the main packed-earth road to improve separation from adjacent grass.
- Added regression tests for atlas dimensions, frame count and biome palette.
- Remaining visual QA: verify edge orientation, corner joins, road contour thickness and collision/traversal alignment in a running game.
