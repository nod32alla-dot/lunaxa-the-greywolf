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


## Opening-location integration cycle — Mattson House

The opening now starts in the Mattson family house courtyard in Frosthollow. The homecoming framing preserves the established chronology: Ray was adopted by the Mattsons, left at fifteen, served four years, earned his hunter licence and returns at twenty-two during the Third Great Peace.

| Workstream | This cycle's scope | Acceptance evidence |
|---|---|---|
| Combat and player mechanics | Keep the existing move/attack/dodge rules; verify the house footprint and yard boundary use the shared collision resolver. | Spawn is clear; walls and low boundary segments block movement without sealing the front path. |
| Enemy AI and encounters | Keep seeded encounters outside the homestead and suppress random encounter spawning while Ray is in Frosthollow. | No hostile encounter is generated inside the safe starting area. |
| World and environment | Replace scattered placeholder houses with one focal Mattson House, a readable courtyard, gardens, path, low fence and northern gate. | Shared home-site coordinates drive the house footprint, start position and doorstep interaction. |
| Characters and visual assets | Match Ray and NPC rendered heights; remove NPC squash/stretch and duplicate campfire scaling; standardize tree sway timing. | Common measured world scale and consistent animation cadence are documented in art/LOOK.md. |
| Quests and narrative | Add Edrin's homecoming introduction before Mara's existing missing-caravan quest. | Existing quest stages and save fields remain compatible; the introduction uses an additive homeWelcome flag. |
| QA and performance | Add regression checks for safe spawn, house collision and doorstep reach. | tests/home-site.test.ts plus TypeScript, unit-test and Vite build workflows. |

The opening-location pass changes only the first playable composition and its introduction; it does not redefine the five-continent setting or promote prototype local quest events into established canon.
