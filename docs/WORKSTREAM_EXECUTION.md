# Coordinated development workstreams

The six workstreams advance in the same integration cycle. They are coordinated engineering responsibilities, not independent autonomous agents.

| Workstream | Owns | Integration contract |
|---|---|---|
| Combat and player mechanics | `src/combat`, `src/player` | Pure timing/geometry modules; scene integration through narrow methods |
| Enemy AI and encounters | `src/enemies` | Deterministic perception and brain updates; no direct save mutation |
| World and environment | `src/world` | Area graph, transitions, hazards and interaction rules remain testable without Phaser |
| Characters and visual assets | `src/characters`, art resources | Animation selection is independent of rendering; preserve Ray's established canon |
| Quests and narrative | `src/quests` | Objective transitions are idempotent and save-compatible; no silent canon changes |
| QA and performance | `tests`, verification workflows, QA docs | Every new pure module receives edge-case tests; CI is not a substitute for manual gameplay acceptance |

## Integration rules

1. Work in non-overlapping files where possible; scene integration is serialized by the lead integrator.
2. Each module exposes deterministic functions and explicit types.
3. Tests cover invalid input, boundary conditions, persistence and repeated interaction.
4. Merge only after TypeScript, unit tests and renderer build pass.
5. Record runtime/manual acceptance separately from automated checks.
6. Preserve the original branch; integrate on `redesign/multi-workstream-rebuild`.

## Current release gate

The vertical slice is not release-ready until a human gameplay pass confirms: start/resume, movement and collisions, all four regions, NPC dialogue, quest acceptance and resolution, all enemy archetypes, loot/equipment/crafting, save persistence, mobile layout, and Windows packaging.
