# Workstream 3 — World and environment

**State:** Active architecture; world scene reconstruction outstanding  
**Owned paths:** `src/world/**`, area content definitions and focused tests.

## Delivered

- Four region definitions: Frosthollow, Whispering Wood, Sunken Cavern and Old Ruins.
- Validated travel graph and destination entry-point resolver.
- Cave vent hazard, rune sequence puzzle, gathering nodes, NPC routines and region encounter profiles.
- New viewport chunk planner returns stable, bounded chunk activation coordinates.

## Evidence

- `src/world/streaming.ts`: `8e71af1`
- `tests/world-streaming.test.ts`: `db3e420`
- Earlier travel integration and graph are documented in the existing world modules; latest tested scene integration remains `e470fbe` / `bdf3195`.

## Limitations

- The chunk planner is currently a pure helper and is not wired into render/chunk loading. A separate active-region simulation gate now pauses distant NPC routines and enemy AI, reducing off-region simulation while preserving their entities for later visits.
- The four named areas are still regions within one 2600×1900 Phaser scene; overlays do not constitute separate authored map scenes.
- No Tiled JSON tilemaps, streaming lifecycle, world map UI or area-specific save partitioning have been integrated.

## New evidence

- `src/world/region-simulation.ts`: `c987732`
- `tests/region-simulation.test.ts`: `83c2871`
- Shared scene integration: `3d84122` (regional culling)
- CI run `52654287065`: success for regional culling integration.

## Next handoff

Define a region-scene contract (tilemap, collision, exits, NPC/enemy/gathering spawn sets and persistent state), migrate one region at a time, then integrate chunk activation. Keep travel transitions deterministic and ensure only the active region's interactive entities tick.
