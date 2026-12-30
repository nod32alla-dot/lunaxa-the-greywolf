# Lunaxa: The Greywolf — 2D Isometric Action RPG

A browser-first and Windows-desktop 2D isometric action RPG set in the northern frontier of Lunaxa. The active redesign uses Phaser 3 + TypeScript, Tiled-compatible isometric map data, and modular sprite assets. The earlier top-down prototype remains available at `legacy.html` during migration.

## Active redesign: Frosthollow isometric slice

- The default entry point (`/`) now boots the new 2:1 isometric scene.
- Logical ground grid: 64×32 tiles; game logic stores fractional tile coordinates and projects them to screen space.
- Tiled JSON owns the Ground and Path layers; props and actors are modular sprites anchored at their ground contact point.
- Actors and props are depth-sorted by their projected foot Y coordinate.
- Grid-cell collision is separate from sprite artwork.
- Edrin and Mara dialogue introduces the homecoming and **The Last Passenger** quest.
- The prior implementation is preserved at `/legacy.html` while combat, inventory, save data, and other systems are migrated into the new architecture.

## Previous prototype features

- Opening inside the Mattson family house in Frosthollow: an original isometric pixel-art cutaway interior, interactive family keepsakes and Edrin’s note, then a readable courtyard and front path. The northern road leads onward to the forest, eastern ruins and cavern.
- Keyboard movement and directional close-range attacks; dodge with temporary invulnerability.
- Enemy patrol/investigation/pursuit, wind-up, attack, recovery, stagger, retreat, obstacle-aware sight, knockback feedback, hit flashes, particles and loot pickups.
- XP/level progression and skill points; four initial skill tracks.
- Data-driven rarity tiers, generated equipment, affixes/unique effects and equipment slots.
- Materials, a basic workbench tempering recipe, a quartermaster shop and currency.
- A homecoming introduction with Edrin, followed by NPC dialogue and the branching investigation quest **The Last Passenger**.
- Reputation values for the established factions. Outcomes record player choices for later content.
- Bestiary/contract hooks, journal, local map, character sheet and inventory panels.
- Autosave and manual save to browser/Electron local storage; the Mattson House and courtyard fire are safe rest points.

The world is an original proposed game implementation. It preserves the known Lunaxa canon; quest events, loot, local NPCs and this first playable region are prototype additions, not claims about established canon.

## Controls

| Action | Keyboard |
|---|---|
| Move | WASD / Arrow keys |
| Attack | Space / K |
| Dodge | Shift |
| Interact | E |
| Inventory | I |
| Character / skills | C |
| Journal | J |
| Map | M |
| Pause | Esc |

## Development

Requires Node.js 20+ and npm.

```bash
npm install
npm run dev
```

For a local production build:

```bash
npm run build
npm start
```

To create Windows installer and portable executable (run on Windows or a supported Windows build runner):

```bash
npm run dist:win
```

Output is written to `release/`:

- `Lunaxa-Greywolf-0.1.0-x64.exe` — assisted Windows installer (NSIS).
- `Lunaxa-Greywolf-0.1.0-Portable.exe` — portable Windows build.

A Windows `.exe` is not produced by a Linux renderer build. The repository includes a native Windows packaging workflow. It runs on pushes to `redesign/multi-workstream-rebuild` and can also be started manually from **Actions → Windows packaging → Run workflow**. After a successful run, download the `lunaxa-windows-<commit>` artifact containing the installer and portable executable. The workflow validates TypeScript, runs the test suite, builds the renderer, and packages both Windows targets.

## Engineering notes

- Electron disables Node integration in the renderer and enables context isolation and sandboxing.
- The renderer uses a relative asset base so packaged builds can load locally without a web server.
- Save key: `lunaxa-save-v1`.
- This prototype is offline and does not require accounts, remote APIs or hosted services.

## Known prototype limitations

- Art is procedural, code-drawn pixel-style scenery rather than a finished hand-authored sprite and tile set.
- No full animation sheets, voice acting, original composed soundtrack or cinematic cutscenes yet.
- Four enemy archetypes and a deterministic state machine are present; obstacle-aware perception and region-based simulation are integrated. Pack tactics, elites, bosses and broader faction simulation remain planned.
- Three quest outcomes are implemented as persistent state changes and reward/reputation differences; long-term callbacks await additional regions and quests.
- Touch controls are included as an adaptive input overlay but the primary target is Windows desktop. Real-phone acceptance is not yet recorded.
- Four region definitions are present, but the world is still rendered in one large Phaser scene with regional overlays; separate authored region scenes and tilemaps remain planned.
- The latest CI workflow verifies dependency installation, TypeScript, unit tests and Vite build, then uploads the renderer artifact. This is not a substitute for manual gameplay acceptance or Windows installer/portable launch tests.
- Actual directional character sprite sheets, integrated tile sets, final audio and a full campaign are not yet delivered.


## Production-scale operation

The redesign is being run as a coordinated six-workstream programme. The master scope, delivery milestones, ownership, acceptance gates and current handoffs are documented here:

- [`docs/PRODUCTION_SCALE_PROGRAMME.md`](docs/PRODUCTION_SCALE_PROGRAMME.md) — campaign targets and staged delivery increments.
- [`design/GDD.md`](design/GDD.md) — build-facing game design specification and current implementation truth.
- [`docs/WORKSTREAM_EXECUTION.md`](docs/WORKSTREAM_EXECUTION.md) — workstream ownership and integration rules.
- [`docs/REFERENCE_DESIGN_PATTERNS.md`](docs/REFERENCE_DESIGN_PATTERNS.md) — open-source architecture patterns reviewed for adaptation.
- [`art/LOOK.md`](art/LOOK.md) and [`art/BAR.md`](art/BAR.md) — visual direction and acceptance bar.
- [`production/ASKS.md`](production/ASKS.md), [`production/DECISIONS.md`](production/DECISIONS.md), and [`production/status/`](production/status/) — request register, decisions and per-stream evidence.

GitHub programme tracking: [master issue #1](https://github.com/nod32alla-dot/lunaxa-the-greywolf/issues/1), with dedicated tickets for [combat](https://github.com/nod32alla-dot/lunaxa-the-greywolf/issues/2), [enemy AI](https://github.com/nod32alla-dot/lunaxa-the-greywolf/issues/3), [world](https://github.com/nod32alla-dot/lunaxa-the-greywolf/issues/4), [art](https://github.com/nod32alla-dot/lunaxa-the-greywolf/issues/5), [quests](https://github.com/nod32alla-dot/lunaxa-the-greywolf/issues/6) and [QA/release](https://github.com/nod32alla-dot/lunaxa-the-greywolf/issues/7).

All six workstreams advance within the same cycle where changes are independent. A single integrator controls shared scene/save changes. This is coordinated work ownership, not six autonomous background agents. The current production targets are ambitions, not claims that the full campaign is already present.

## Gameplay stability fixes

The latest gameplay repair pass addresses several runtime issues that were not covered by the earlier unit-only checks:
- Region entry points are separated from the six seeded enemy spawn locations so the player does not arrive inside an enemy encounter.
- Enemies with no current or remembered target remain idle and do not draw attack telegraphs at their own positions; enemies struck by Ray acquire the attacker as their target.
- World actors and effects are depth-sorted from their feet after movement, and teleport, dodge, saved-load and respawn operations refresh Ray's depth immediately.
- Inventory, skills, crafting and shop actions can rebuild their open panel; keyboard shortcuts still toggle panels normally.
- Touch controls use the actual displayed viewport dimensions when deciding whether to appear.
- Added regression coverage for safe region entries and updated the travel-entry expectation.

Automated checks do not replace a manual Windows playtest. Please report any remaining input, movement, combat, quest or display issue from the updated build so it can be reproduced precisely.

## Development update — systems pass

The latest source pass adds or tightens:
- Branching quest evidence gating: the dispatch and watchtower log must both be investigated before the final choice appears.
- Hunter contract persistence, wolf-specific kill progress, and a return-to-Sella payout.
- Loot prefixes and suffixes, rarity-scaled stats, critical hits, rare-item XP bonus, legendary on-kill healing, and mythic dodge-to-strike empowerment.
- Functional Quickstep cooldown reduction, Hunter's Instinct loot weighting, and Fieldcraft health growth.
- Healing draught use with the H key, a dynamic level/currency HUD, and offline-safe local fonts.

The code-drawn actors and scenery remain prototype art. The dedicated sprite-sheet and tilemap pass is still required for a finished pixel-art presentation.


## Production-scale implementation update

The current redesign branch adds deterministic per-swing hit resolution, solid-geometry line-of-sight checks for enemy perception, active-region NPC/enemy simulation gating, reusable contract progression, a viewport chunk planner, sprite-sheet validation contracts, gameplay diagnostics behind `?test=1`, and runtime performance budget inspection. These systems are being integrated incrementally; see the workstream status files for exact limits and test evidence.

## Mattson House opening sequence
New games begin inside Ray's childhood home in Frosthollow. The first beat is quiet and domestic: a note from Edrin rests on the table, the family portrait and Ray's old training blade can be inspected, and the south-facing front door leads to the courtyard. Outside, Edrin introduces the next story beat before Ray meets Mara and the existing *The Last Passenger* quest begins. Existing saves keep their stored outdoor position; the interior is entered through the exterior front door. The room uses separate collision, furniture, actor-depth and doorway layers rather than a flattened background.


## Mattson House interior phase

- The Mattson House is now a separate explorable isometric scene, entered from the courtyard near the house and exited through the open front threshold.
- The room uses the same 2:1 logical projection and Ray sprite scale as Frosthollow, with timber-and-stone rear walls, a window, fireplace, rug, table, chairs, cabinet, bed and plant.
- Three story objects can be inspected: the Mattson family portrait, an old letter, and Ray’s practice blade. Their dialogue adds personal context without changing the established quest canon.
- Movement uses the shared grid collision helper. The front threshold is intentionally left open for the return transition.
