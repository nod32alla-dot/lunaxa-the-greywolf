# Lunaxa: The Greywolf — Game Design Document

**Document role:** build-facing design specification for the existing Phaser/TypeScript project.  
**Status:** Production baseline; content beyond the current Frosthollow slice is planned, not yet implemented.  
**Engine:** Phaser 3 / TypeScript / Vite, with Electron packaging for Windows.  
**Mode:** Single-player, top-down 2D fantasy action RPG.

## 1. Product identity

Lunaxa is a character-led fantasy action RPG about Ray, a licensed hunter shaped by an unsettled political history. The game combines readable directional combat, exploration, investigation, contracts, loot and consequential conversations. The player should move between authored regions, read enemy intent, make tactical choices and see exploration pay off through equipment, materials, knowledge and relationships.

### Core hook

A capable hunter enters a frontier still living with the consequences of the Third Great Peace. His practical work—tracking, protecting, investigating and taking contracts—gradually exposes the political and moral pressures beneath ordinary local disputes.

### 30-second player loop

1. Read the nearby space and choose a route, conversation or threat.
2. Move, investigate, interact or enter combat.
3. Use directional attacks, dodge timing and positioning to overcome opposition.
4. Collect loot/materials or advance an objective.
5. Return to a settlement/NPC, make a choice, claim a reward or prepare equipment.
6. Save and continue toward a new lead.

The first chapter should make this loop understandable without requiring the player to read an external manual.

## 2. Canon and narrative constraints

The following are fixed user-established canon and must not be silently rewritten:

- Lunaxa contains five continents.
- The era at the opening is the Third Great Peace, which lasted fifty years.
- Ray is 22 at the beginning.
- Ray was adopted by the Mattsons and trained to protect.
- Ray left at 15, served four years in the military and obtained a hunter licence.
- Established groups include the Mattsons, Netherwingers, Auvranes, Arcane Custody and Royal Guard.
- Established characters include Princess Seraphine, Elizabeth (Lily), Eline, Derren (a noble using the Vale alias) and the Wattsons.
- Frosthollow is an established location. The first playable opening is now centered on the Mattson family house within Frosthollow; this is a local starting-point decision, not a change to the wider canon.

The current prototype's local disputes and prototype quests must not be treated as final revelations about the five-continent setting. Any new history, faction relationship, royal motive or major character appearance is provisional until canon review.

## 3. Camera, world and controls

### View and scale

- Top-down 2D world with camera following Ray.
- Pixel-art direction is defined in `art/LOOK.md`; the Mattson House now uses a dedicated 352×256 crisp-edge sprite, while Ray, NPCs and most props remain functional stand-ins pending the full sprite-sheet pass. The opening uses a measured Ray/NPC world-height pairing, and the Mattson House is the single architectural focal point of the starting view.
- Actors are depth-sorted by vertical position where appropriate.
- The world is currently represented in one large scene. Separate region scene data and bounded activation are planned.

### Current control baseline

| Action | Desktop input |
|---|---|
| Move | Arrow keys or WASD |
| Attack | Space or K |
| Dodge | Shift |
| Interact | E |
| Skill slots | 1, 2, 3 |
| Healing draught | H |
| Inventory / menus | Existing in-game menu bindings |

Touch controls are available in the current responsive layout. Exact mobile control coverage remains subject to device testing.

### Movement rules

- Normalize diagonal movement so diagonals are not faster than cardinal movement.
- Resolve horizontal and vertical collisions independently to allow wall sliding.
- Clamp movement to world bounds and use the same collision resolver for player and moving NPC/enemy actors where applicable.
- Bound simulation delta to prevent large frame stalls from causing movement tunnelling.

## 4. Combat

### Player combat loop

The player has directional facing, a stamina resource, melee strikes, dodge, damage immunity and upgrade hooks.

Current combat phase defaults:

| Phase | Duration | Function |
|---|---:|---|
| Startup | 0.10 s | Communicates intent before the hit |
| Active | 0.14 s | Strike can resolve against targets |
| Recovery | 0.24 s | Commitment window before another action |
| Post-action cooldown | 0.08 s | Small separation before next strike |

- Base attack stamina cost: 22.
- Idle stamina regeneration: 18 per second.
- Dodge invulnerability window: approximately 0.42 s.
- Hurt invulnerability window: approximately 0.65 s.
- Attack target resolution is directional, range-limited and de-duplicates each target per attack ID.
- Strikes can stagger and knock back opponents.
- Critical and equipment effects exist in the current scene; determinism and balance still need deeper test coverage.

These are current implementation defaults, not final balance. They may change with measured combat playtests.

### Planned combat expansion

- Data-driven weapon/ability attack profiles.
- Multiple sampled hitbox frames, hitstop and recovery/cancel rules.
- Distinct weapon reach/speed/stamina trade-offs.
- Readable enemy attack zones and boss-phase hooks.
- Status effects and skill-tree synergies.
- Developer hitbox/AI overlays that can be disabled in release.

## 5. Enemies and encounters

### Current archetypes

| Archetype | Role | Current stat identity |
|---|---|---|
| Frostfang Wolf | Hunter / pack pressure | Fast, close preferred range, lighter health |
| Mire Stalker | Ambusher | Higher health and damage, slower wind-up |
| Ashbound Scout | Skirmisher | Fast movement, longer preferred distance |
| Hollow Warden | Brute | High health and damage, slow readable attack |

The current AI includes patrol/investigate/pursue/wind-up/attack/recovery/stagger/retreat/dead states, perception memory and obstacle-aware visual checks. Sound can also trigger investigation.

### Planned encounter expansion

- Region-authored encounter sets and spawn budgets.
- Pack roles with non-synchronous attack pressure.
- Elite modifiers that alter one or two meaningful behaviours/stats.
- Boss encounters with phase transitions, telegraphs, recovery and arena-state changes.
- Faction patrols and non-hostile/conditional encounters.

Enemies should be distinguishable by behaviour, not just larger health totals or different tints.

## 6. World and exploration

### Current region foundation

| Region | Current purpose | Danger |
|---|---|---:|
| Frosthollow | Mattson family house, courtyard hub, NPCs, services and northern road | 1 |
| Whispering Wood | Forest routes, gathering and hunter threats | 2 |
| Sunken Cavern | Dangerous underground route, vent hazard and puzzle access | 3 |
| Old Ruins | Investigation and evidence location | 3 |

The current map has travel gates and validated region graph logic. Gathering nodes, a timed cave vent, a rune puzzle, NPC routines and region encounter profiles exist.

### World expansion architecture

- Five-continent world map as the long-range campaign structure.
- Chapter/region graph with explicit unlock conditions and travel entry points.
- Distinct authored region layouts rather than one large map with visual overlays.
- Reusable tilemap/collision/exit/landmark/encounter/NPC definitions.
- Viewport or chunk activation for bounded runtime work.
- Persistent doors, puzzle outcomes, gathering depletion and world-state consequences.
- Shortcuts, secrets, environmental puzzles and optional exploration rewards.

The 10–14 region target for the first full campaign is a production planning estimate, not a current content claim or a locked release commitment.

## 7. Characters and narrative systems

### Current Frosthollow cast

The current slice contains Mara, Edrin, Tomas, Sella and a Sentinel. Their current prototype functions are quartermaster, elder, blacksmith, hunter and Royal Guard presence respectively. The opening gathers these roles around the Mattson House courtyard, with Edrin introducing Ray's return before Mara presents the caravan investigation.

### Narrative design rules

- Dialogue should be state-aware and reflect what Ray has learned or changed.
- Conversations should use explicit choices only when a choice matters.
- Quest progression and rewards must be idempotent: repeating an interaction cannot duplicate rewards.
- Major canon characters and revelations must be reviewed before integration.
- NPC schedules must improve the sense of place without making essential quest interactions impossible to find.

### Planned campaign narrative scale

- Main chapter quests and optional regional side quests.
- Hunter contracts and repeatable work with clear reward budgets.
- Faction reputation with visible but bounded consequences.
- Dialogue conditions, branching outcomes and journal summaries.
- Main narrative remains character-led; quest quantity must not replace meaningful choices.

## 8. Quests and contracts

### Current narrative thread: The Last Passenger

The opening begins with Ray's return to the Mattson family house at age twenty-two. Edrin reconnects him with the family home and the fifty-year Third Great Peace; Mara then introduces the missing-caravan investigation. The quest uses evidence/clue discovery around the eastern ruins, involves a watchtower dispatch and asks Ray to decide the dispatch's fate. The implementation has guarded acceptance, clue and resolution transitions. The story is still prototype content pending a full canon review.

### Current hunter contract: Woodland Clearance

- Giver: Sella.
- Objective: hunt two Frostfang Wolves.
- Reward: 65 crowns, two Wolf Pelts and 90 XP.
- Acceptance, objective progress, completion and claim are routed through a reusable contract engine.
- Reward claiming is one-time and persisted in the existing save structure.

### Planned quest data contract

A quest/contract definition contains a stable ID, title, ordered or parallel objectives, conditions, reward package and completion policy. Progress lives in validated save data. Objective updates are idempotent and capped at the required amount. The journal presents active, complete and claimed states.

## 9. RPG progression and economy

### Current systems

- XP, levels, skill points, gold and health.
- Equipment slots: weapon, armour and charm.
- Rarity tiers: Common, Uncommon, Rare, Epic, Legendary and Mythic.
- Materials: Wolf Pelt, Iron Ore, Wild Herb and Ancient Shard.
- Crafting: Healing Draught, Greater Draught and Weapon Temper.
- Salvage returns part of the value of eligible unequipped gear.
- Consumables restore health; the healing draught restores up to 45 health and cannot be used at full health.
- Equipment effects can modify damage, defence, XP, kill healing or dodge empowerment.

### Planned progression expansion

- Skill trees with meaningful build choices and prerequisites.
- Weapon types/attack profiles rather than only flat stat increases.
- Armour/charm sets and rarity-specific affixes.
- More gathering recipes and resource sinks.
- Shop stock, contract reward and crafting prices balanced against expected player income.
- Full economy simulations for low-risk and high-risk players.
- Every bonus must be visible in the item or character interface.

## 10. Save and persistence

- Current saves are stored locally in the Electron/browser storage path used by the project.
- The save validator accepts old/missing fields through defaults and validates item/equipment references.
- Player position, progression, materials, equipment, quest flags and contract kills are persisted.
- Autosave currently runs on a throttled interval; important state changes call persistence directly.
- Any new save shape requires backward-compatible defaults and migration tests.
- A migration must preserve valid player progress and must never silently wipe a save due to an optional new field.

Planned: versioned save envelope, generic contract/quest records, persistent region state and export/import backup.

## 11. Interface, audio and accessibility

Current UI includes health/XP/stamina, level and currency readouts, region/objective text, inventory/equipment/crafting panels, toasts, touch layout and menus.

Planned:
- Journal, map and settings screens.
- Control remapping and gamepad support.
- Adjustable text scale, reduced motion, non-colour-only state indicators and flash reduction.
- Sound buses, ambient regions, readable combat SFX and original music.
- Pause controls usable without relying only on Escape.
- UI scaling and safe-area checks across supported viewport sizes.

## 12. Art and audio direction

See `art/LOOK.md` and `art/BAR.md`.

- Provisional look: cold overcast Northern Frontier, dark evergreen framing, readable ground/road, muted metal/stone/timber and selective warm amber accents.
- One measured pixel scale and shared palette.
- No baked ground shadows on sprites.
- Player/enemy silhouettes and combat telegraphs must read at normal camera zoom.
- Art generation and third-party media sourcing require budget/license review. Paid asset generation is not pre-authorized by this document.

## 13. Target platform and quality

- Primary target: Windows desktop through Electron installer and portable build.
- Secondary target: responsive browser/mobile viewport with touch controls; real-device acceptance remains outstanding.
- Automated gates: install, TypeScript, unit tests, renderer build.
- Manual gates: start/resume, movement/collision, travel, NPC dialogue, quest completion, each enemy archetype, loot/equipment/crafting, defeat/respawn, save persistence and a full revisit.
- Release candidate adds Windows installer/portable launch, performance sampling, accessibility review and ten-run stability checks on named test hardware.

A green CI run is necessary but not sufficient for release.

## 14. Milestones

| Milestone | Playable result | Exit condition |
|---|---|---|
| M0 — Production foundation | Stable source and build baseline | Clean checkout installs, type-checks, tests and builds; save schema migration contract documented |
| M1 — Combat/AI slice | A fair encounter with at least two enemy behaviours | Hit windows, dodge, obstacle-aware sight and enemy recovery verified |
| M2 — Regional world slice | Two or more distinct region scenes | Collision, exits, active-region lifecycle, hazards and navigation verified |
| M3 — Quest slice | Main thread + one side quest/contract | State-aware dialogue, persisted objective progress and one-time reward verified |
| M4 — Progression loop | Collect, equip, craft, use skill, save and resume | Reward loop balanced and persistent across a reload |
| M5 — Art/UI/audio pass | Integrated character/terrain assets and usable interface | Assets load, clips resolve, UI scales, core audio and accessibility checks pass |
| M6 — Campaign expansion | More authored regions, factions and content | Every new chapter retains the same systems, quality and canon gates |
| M7 — Release candidate | Windows installer and portable package | CI, manual gameplay, performance, migration and packaging acceptance all recorded |

Each milestone should end with something the player can actually do. Workstreams continue in parallel inside a milestone; shared scene and save integration is serialized.

## 15. Not in the first chapter

- A fully explorable five-continent world.
- Online multiplayer or shared-world persistence.
- Unbounded procedural campaign generation.
- Definitive resolution of major political/canon mysteries not yet approved.
- A large cast of placeholder NPCs without authored purpose.
- Cosmetic systems that do not support readability, identity or gameplay.

## 16. Current implementation truth

The repository already contains movement/collision, a combat phase controller, directional melee, dodge/invulnerability, enemy state/perception, four region definitions, travel, a hazard/puzzle/gathering layer, NPC routines, a main quest, a hunter contract, inventory/equipment/crafting/salvage, save validation, a touch layout and automated tests.

The production-scale programme is actively adding deeper hit resolution, occlusion-aware enemy sight, chunk planning, reusable contract logic, asset contracts and QA budgets. It has **not** yet delivered separate authored region scenes, generated and integrated character sprites, a full skill tree, boss encounters, a complete campaign, actual phone acceptance or verified Windows release artifacts. These are planned work, not completed features.

## Mattson House opening sequence
New games begin inside Ray's childhood home in Frosthollow. The first beat is quiet and domestic: a note from Edrin rests on the table, the family portrait and Ray's old training blade can be inspected, and the south-facing front door leads to the courtyard. Outside, Edrin introduces the next story beat before Ray meets Mara and the existing *The Last Passenger* quest begins. Existing saves keep their stored outdoor position; the interior is entered through the exterior front door. The room uses separate collision, furniture, actor-depth and doorway layers rather than a flattened background.

