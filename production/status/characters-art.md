# Workstream 4 — Characters and visual assets

**State:** Pipeline contract prepared; actual art production outstanding  
**Owned paths:** `src/characters/**`, `public/assets/**`, art documents and asset tests.

## Delivered

- Existing Phaser scene still renders actors and environment using generated Graphics/placeholders.
- Directional animation state selector defines priority: dead, hurt, dodge, attack, walk, idle.
- New sprite-sheet contract validates frame grid, dimensions and duplicate/missing/out-of-range clips.
- Required player state/facing combinations are enumerated (six states × four directions).

## Evidence

- `src/characters/animation.ts` exists from the preceding implementation cycle.
- `src/characters/asset-contract.ts`: `c1ec385`
- `tests/character-asset-contract.test.ts`: `cfe59ae`
- Asset-contract CI test passed.

## Limitations

- No actual directional Ray spritesheet, NPC sheets, enemy sheets, terrain tile set or integrated animation frame assets have been committed.
- Animation selection is not yet wired to real sprite frames.
- No approved reference sheet or paid-generation spend cap exists.

## Next handoff

Lock the art scale/palette/pivots in `art/LOOK.md`; make a low-cost review brief and validate a single Ray idle/walk test sheet before expanding to six player states and enemy/NPC sets. Do not launch billed generation without the agreed spend cap. A manifest alone is not an art deliverable.
