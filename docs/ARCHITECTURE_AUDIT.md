# Phase 1 — Technical audit and architecture baseline

## Scope and evidence
Audit performed against the tracked source tree on the redesign branch. The original source archive is the source of truth for this extraction; the previous build-only source injection is not an acceptable long-term development workflow.

## Current implementation inventory

| Area | Current implementation | Assessment |
|---|---|---|
| Runtime | Phaser 3 + TypeScript + Vite | Keep |
| Desktop shell | Electron, isolated renderer, sandbox enabled | Keep; verify packaged runtime |
| Player | One Phaser container, direct position updates, keyboard and basic touch input | Rebuild movement and collision |
| Combat | Directional cone/range check, cooldown, immediate damage, dodge displacement | Rebuild as explicit timed combat state machine |
| Enemies | Two types, proximity chase and periodic contact damage | Rebuild perception and telegraphed states |
| World | One generated 2600×1900 scene with scenery and landmarks | Replace with data-driven areas, collision layers and transitions |
| NPC/quests | Five named NPCs and a branching first quest | Preserve narrative content; extract data and quest state |
| RPG | Inventory, equipment, rarity, XP, skills, materials and contracts | Preserve feature intent; separate domain logic and validate |
| Save | JSON in localStorage under lunaxa-save-v1 | Preserve via versioned migration layer |
| UI | HUD and panels embedded in GameScene | Rebuild as UI modules after gameplay contracts settle |
| Art/audio | Runtime-drawn shapes, generated textures and oscillator beeps | Replace with original authored assets and sound design |
| QA | No dedicated automated gameplay or domain test suite visible | Add tests and manual acceptance evidence |

## High-risk defects and constraints observed

1. GameScene owns world generation, player control, combat, AI, quest logic, inventory, save handling, UI and audio in one 40 KB class. This prevents safe parallel development and makes regression isolation difficult.
2. Movement clamps the player to world bounds but does not resolve tile, wall, prop or actor collision. The configured Arcade Physics system is not used to govern player movement.
3. Attacks apply damage immediately from a range/angle check; there are no startup, active and recovery windows, attack hitbox entities, stamina costs or attack interruption rules.
4. Enemy behaviour is a proximity chase/contact-damage loop. It has no patrol, investigation, wind-up, attack telegraph, recovery, retreat or archetype-specific decision logic.
5. World and interactable content are hard-coded into scene construction. There are no independently loadable maps, collision data, area transitions or environmental puzzle definitions.
6. Save data is merged with defaults without schema validation or migration. Inventory and quest values can be malformed or stale without controlled recovery.
7. The touch joystick resets on pointer-up globally and directional buttons are discrete taps rather than a robust held-input abstraction. Keyboard controls are not remappable.
8. Several HUD and panel coordinates are fixed to 1280×720 while the Phaser scale manager fits other window sizes. UI responsiveness needs explicit viewport tests.
9. timePlayed is session-local and periodic autosave uses a modulo check inside update; save cadence should move to a controlled timer/service.
10. Existing source has only two files under src at the time of this audit. The archive extraction job itself succeeded, but its first push failed because an older workflow revision staged a protected workflow file. The workflow has since been changed to stage application paths only; a new run must verify that correction.

## Target module boundaries

- src/core/: game configuration, clock, event bus, deterministic random, shared types.
- src/data/: content definitions, item/enemy/quest/map data and validation.
- src/player/: input, movement, collision, animation and player state.
- src/combat/: attacks, damage, hitboxes, dodge, stamina and status effects.
- src/enemies/: enemy state machine, perception, archetypes and encounter director.
- src/world/: area loading, tile/collision layers, interactables, transitions and puzzles.
- src/narrative/: dialogue, quest state, faction reputation and canon content.
- src/progression/: inventory, equipment, loot, XP, skills, crafting and contracts.
- src/ui/: HUD, menus, journal, map, inventory and settings.
- src/audio/: sound effects, music and audio settings.
- src/persistence/: versioned save schema, migration, validation and storage adapters.
- src/scenes/: boot, title, gameplay and test-arena scene composition.
- tests/: unit, integration and regression tests; docs/qa/ for manual test evidence.

## Shared contracts and ownership
The lead integrator owns src/core/types.ts, scene composition, package/build configuration and merge integration. Workstreams should implement isolated modules and tests; no two workstreams should edit the same file concurrently. Modules communicate through typed interfaces and explicit events rather than direct access to GameScene internals.

## Six coordinated workstreams
1. Combat mechanics and animations.
2. Enemy AI and encounter design.
3. World design and environment.
4. Characters and visual assets.
5. Quests, dialogue and narrative.
6. QA, debugging and performance.

These are coordinated engineering workstreams, not claims that independent autonomous agents are running. The lead integrator maintains contracts, reviews changes, integrates modules and owns release decisions.

## Canon constraints
Preserve the established Lunaxa canon: five continents; the Third Great Peace lasted 50 years; Ray is 22 at the beginning, was adopted by the Mattsons, left at 15, served four years in the military and earned a hunter licence. Preserve the Mattsons, Netherwingers, Auvranes, Arcane Custody and Royal Guard, and established characters including Seraphine, Elizabeth (Lily), Eline and Derren/Vale. New vertical-slice content must be labelled prototype material and must not silently resolve major canon questions.

## Phase 1 exit gate
Phase 1 is not complete until a clean checkout installs dependencies, type-checks, runs tests and builds using tracked source, without archive extraction or compressed source injection. A successful compile is necessary but not sufficient for later gameplay phases.