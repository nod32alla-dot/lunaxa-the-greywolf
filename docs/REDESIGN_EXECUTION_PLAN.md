# Lunaxa: The Greywolf — Multi-Workstream Redesign Execution Plan

## Execution commitment
All remaining redesign phases use the six-workstream structure below, coordinated by a lead integrator. These are assigned workstreams, not a claim that autonomous agents are independently running. Independent work may proceed in parallel only when interfaces and file ownership are agreed.

## Design references
- Mystery of Solarus DX: top-down action-adventure movement, combat, exploration, puzzles, dungeons and item-driven progression. Use as a design reference; do not copy Zelda-derived content or assets.
- Flare: Empyrean Campaign: RPG progression, equipment, loot, skills, enemy variety and combat feedback. Respect the applicable GPL-3.0 and CC-BY-SA 3.0 licenses and attribution requirements.
- Lunaxa must retain its own setting, characters, narrative, visual identity and original assets.

## Workstreams and ownership
1. Combat mechanics and animation: player controls in combat, hitboxes, startup/active/recovery, dodge, stamina, hit reactions, weapons and abilities.
2. Enemy AI and encounters: perception, navigation, telegraphs, attack patterns, group tactics, elites and bosses.
3. World and environment: maps, tilesets, collision, doors, objects, puzzles, secrets, gathering, shortcuts and transitions.
4. Characters and visual assets: player/NPC/enemy sprites, animation, palette, UI art, environmental art and asset consistency.
5. Quests, dialogue and narrative: NPC routines, dialogue, quest state, rewards, branching choices and canon review.
6. QA, debugging and performance: test plans, automated tests, runtime playtests, regression checks, profiling, compatibility and release verification.
Lead integrator owns architecture, shared contracts, code review, merge order, build pipeline, documentation and release management.

## Collaboration protocol
- Before parallel work, publish interfaces, data contracts, asset dimensions, naming conventions and owned paths.
- Do not edit the same file concurrently. Integrate through isolated modules/patches and a central review.
- Every workstream supplies implementation, test evidence, known limitations and a short handoff note.
- Preserve the established canon: Lunaxa has five continents and the Third Great Peace; Ray is 22 at the beginning; retain established characters and factions including the Mattsons, Netherwingers, Auvranes, Arcane Custody and Royal Guard.
- Preserve useful gameplay and save data where feasible, but do not preserve weak implementations merely for compatibility.
- No phase is complete because a static string check or packaging job passes. Require playable validation appropriate to the feature.
- Do not import copyrighted game assets. Create original Lunaxa assets and comply with open-source license/attribution terms when adapting code.

## Phase gates

### Phase 1 — Repository audit and architecture
- Extract the real source archive and make readable, tracked source files authoritative.
- Remove compressed patch/source injection from the normal build path.
- Inventory existing systems and saves; document keep/rebuild/retire decisions.
- Establish modules for core, player, combat, enemies, world, systems, UI, data and tests.
- Add repeatable development, test and release commands.
Exit gate: clean checkout installs, type-checks, tests and builds from tracked source without hidden patch injection.

### Phase 2 — Player movement and controls
- Eight-direction movement, normalized diagonals, acceleration/deceleration, collision, facing, interaction range, input remapping and controller support.
- Validate against walls, corners, narrow passages, moving enemies and different frame rates.
Exit gate: movement is responsive, predictable and collision-safe in a playable test map.

### Phase 3 — Combat reconstruction
- Directional attack hitboxes; startup, active and recovery frames; dodge timing; invulnerability; knockback; stagger; stamina; weapon and ability hooks.
- Add a combat test arena and debug overlays for hitboxes/state transitions.
Exit gate: combat outcomes are deterministic, readable and tactically meaningful across repeatable encounters.

### Phase 4 — Enemy AI and encounter design
- Perception, patrol, investigation, pursuit, wind-up, attack, recovery, stagger, retreat and death states.
- Distinct enemy archetypes, group encounters, elite variants and a boss prototype.
Exit gate: each archetype has distinguishable behaviour and passes encounter tests.

### Phase 5 — World and exploration
- Rebuild Frosthollow and adjacent forest/cave/ruin spaces with coherent navigation, landmarks, shortcuts, secrets, puzzles and interactable objects.
- Use data-driven map and object definitions; preserve quest routing and world canon.
Exit gate: a connected, explorable region with collision, transitions and at least one environmental puzzle.

### Phase 6 — Art direction and animation
- Lock pixel scale, palette, outline/shading language, sprite pivots, frame timing and tileset rules.
- Produce original Ray, NPC, enemy, terrain and effects assets.
- Validate readability at target window sizes and during combat.
Exit gate: consistent asset set integrated in-game with correct animation and depth sorting.

### Phase 7 — RPG progression
- Inventory, equipment, stats, rarity, loot tables, XP, levels, skills, crafting, gathering, contracts and reputation.
- Balance progression against encounter difficulty; preserve or migrate useful save fields.
Exit gate: complete reward loop from exploration/combat to upgrades, with save/load coverage.

### Phase 8 — NPCs, quests and narrative
- Dialogue presentation, NPC roles/routines, quest states, objectives, evidence, branching choices and rewards.
- Review all content against established Lunaxa canon.
Exit gate: playable quest chain with clear objectives, persistent state and meaningful NPC interactions.

### Phase 9 — Interface and audio
- HUD, health/stamina, inventory/equipment, quest log, map, settings, audio feedback, original music/sound and scaling/accessibility.
Exit gate: all core systems are understandable and operable without debug tools at supported resolutions.

### Phase 10 — QA, optimisation and release
- Regression suite, manual playtest checklist, save migration tests, performance profiling, Windows 10/11 install/portable testing, crash handling and release notes.
- Verify installer and portable build on an actual Windows runtime before calling the release tested.
Exit gate: release candidate passes automated checks and documented manual gameplay acceptance tests.

## First public milestone: Frosthollow vertical slice
A new game can be started; Ray can explore village, forest, cave and ruins; speak with at least five NPCs; accept and complete a main quest and side content; fight at least four enemy archetypes; collect and equip loot; use a skill; save and resume; and transition between areas.

## Status
- [x] Multi-workstream redesign branch created: redesign/multi-workstream-rebuild
- [x] Execution plan and phase gates documented
- [ ] Phase 1 repository extraction and architecture
- [ ] Phase 2 movement
- [ ] Phase 3 combat
- [ ] Phase 4 enemy AI
- [ ] Phase 5 world design
- [ ] Phase 6 art and animation
- [ ] Phase 7 RPG progression
- [ ] Phase 8 quests and narrative
- [ ] Phase 9 interface and audio
- [ ] Phase 10 QA and release

## Reporting standard
Report completed work with commit/branch references, test results and build links. Explicitly distinguish source checks, build success and actual gameplay testing. Never claim a phase or release is complete without its exit gate evidence.
