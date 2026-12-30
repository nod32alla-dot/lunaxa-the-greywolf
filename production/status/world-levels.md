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


## Environmental animation pass

- Added `public/assets/frontier-effects.svg`, an eight-frame 32×32 effects sheet with four water-ripple frames and four campfire-flame frames.
- Registered looping Phaser animations for water and fire.
- Added animated ripple sprites over the Frosthollow pool.
- Added low-amplitude, staggered canopy sway to the existing procedural tree clusters.
- Added regression tests for effects atlas dimensions, frame count and palette.
- Remaining visual QA: inspect ripple scale/placement, foliage movement and frame pacing in a running game; biome edge transitions and collision parity still need in-game review.


## Traversal and environmental interaction pass

- Added `findSafePosition` to resolve blocked travel arrival points using a bounded nearest-candidate search.
- Travel gates now reject blocked arrivals rather than placing Ray inside a solid.
- Frosthollow's campfire is now an interactable rest point: it restores health and persists progress.
- Added movement tests for obstructed, fully blocked and already-safe arrival points.
- Remaining QA: verify each gate's actual spawn placement and campfire interaction in a running game; ensure the full region loop is reachable without collision dead ends.


## Settlement life pass

- Extended the four-minute village schedule with an evening campfire gathering for Edrin, Tomas and Sella; their waypoints are arranged around the Frosthollow fire.
- Added short, character-specific proximity greetings for Mara, Edrin, Tomas, Sella and the Sentinel. Greetings appear only while Ray is within speaking distance and disappear when he moves away.
- Integrated greeting visibility into the existing region-aware NPC simulation and retained collision-aware waypoint movement.
- Added regression coverage for evening gathering locations, greeting identity and speaking-distance boundaries.
- Remaining QA: verify NPC pathing around props and the campfire gathering visually in a running game; tune waypoints if sprites overlap.


## NPC relationship pass

- Added persistent per-NPC trust scores for Mara, Edrin, Tomas, Sella and the Sentinel; older saves receive zeroed defaults during load.
- Added bounded trust scoring and four relationship tiers: stranger, acquaintance, trusted and close ally.
- Connected existing meaningful dialogue outcomes to trust changes: accepting Mara's investigation, recording Edrin's clue, helping Tomas, taking/completing Sella's contract and asking the Sentinel about patrols.
- Tomas's assistance also improves Mattsons faction reputation; the Sentinel's patrol discussion improves Royal Guard reputation. NPC trust and faction reputation remain separate records.
- Dialogue displays the current relationship tier and score.
- Added unit coverage for tier thresholds, score bounds, independent faction reputation changes and save migration.
- Remaining QA: verify the relationship line fits the dialogue panel at desktop and compact viewport sizes; tune choice rewards after playtesting.
