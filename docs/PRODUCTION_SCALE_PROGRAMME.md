# Production-scale development programme

## Purpose

Scale **Lunaxa: The Greywolf** from a compact prototype into a modular, content-rich top-down action RPG with a sustained campaign, persistent world progression and a release process that can support continued expansion.

This programme expands the scope and engineering discipline. It does not mean six autonomous agents are running independently: the six workstreams are coordinated responsibilities with a single integration owner.

## Product direction

- Preserve the established canon: five continents; the Third Great Peace lasted fifty years; Ray is 22 at the opening; his Mattsons adoption, departure at 15, four years of military service and hunter licence remain fixed.
- Preserve the Mattsons, Netherwingers, Auvranes, Arcane Custody and Royal Guard, along with Seraphine, Elizabeth (Lily), Eline, Derren/Vale and the Wattsons.
- Use a staged, region-based campaign rather than attempting to build five continents as one unbounded map.
- Keep the current Frosthollow work as the first playable chapter foundation. New content is prototype material until canon review approves it.
- Prefer data-driven definitions for areas, enemies, items, quests, dialogue, abilities and encounter sets. Keep Phaser rendering and scene orchestration separate from deterministic rules.

## Scale targets

These are production targets for planning, not claims about content already implemented.

| Layer | Current foundation | Expanded campaign target |
|---|---|---|
| World | Four connected region definitions | Five-continent world map, chapter unlocks, 10–14 authored regions in the first full campaign |
| Encounters | Four enemy archetypes | 8–10 enemy families, elite variants, faction patrols and at least three boss encounters |
| Narrative | One multi-stage main quest and supporting interactions | Main chapter arcs, 20+ side quests/contracts, faction reputation and consequential dialogue |
| Characters | Small Frosthollow cast and simple routines | 20+ authored NPCs across the first campaign, schedules, affiliations and state-aware dialogue |
| RPG systems | Inventory, equipment, crafting, consumables, salvage and XP | Skill trees, equipment sets, meaningful loot tiers, recipes, contracts, gathering and balanced progression |
| Presentation | Phaser graphics, CSS UI and animation selector | Integrated directional sprite sheets, environment tilesets, VFX, audio, accessibility and resolution scaling |
| Quality | Unit tests, typecheck and Vite build | Automated regression, deterministic simulation tests, performance budgets, manual acceptance and signed release artifacts |

Targets may be refined after a playable content audit. Do not inflate scope by adding empty maps or placeholder NPCs merely to meet counts.

## Six concurrent workstreams

### 1. Combat and player mechanics
Own player movement, attack timing, hitboxes, hurt states, dodge, invulnerability, stamina, weapon behaviours, abilities, status effects and boss combat. Deliver deterministic simulation modules first, then integrate them into the Phaser scene. Acceptance requires readable telegraphs, fair hit windows, no duplicate damage from one swing and tests for timing boundaries.

### 2. Enemy AI and encounter design
Own line of sight, hearing, memory, patrol routes, investigation, pursuit, pack roles, wind-ups, recovery, stagger, retreat, elite modifiers, boss phases and regional encounter composition. Acceptance requires enemies to react differently by archetype and to respect obstacles and alert-state transitions.

### 3. World design and environment
Own the world map, region topology, area-specific scene data, collision, navigation, transitions, hazards, gathering, secrets, puzzles, shortcuts and region streaming. Acceptance requires areas to be genuinely distinct in layout and gameplay, not just differently coloured overlays on one oversized scene.

### 4. Characters and visual assets
Own art direction, pixel scale, palette, silhouettes, pivot conventions, sprite-sheet contracts, directional animation, NPC/enemy variations, terrain tilesets, UI art and VFX. Acceptance requires authored, integrated assets; a manifest or animation selector alone is not an art-complete feature.

### 5. Quests, dialogue and narrative
Own quest graphs, objectives, contracts, dialogue trees, NPC state, faction reputation, rewards, branching consequences, journal presentation and lore consistency. Acceptance requires persistent, idempotent quest state and a complete playable quest chain with meaningful outcomes.

### 6. QA, performance and release
Own regression tests, save migration, simulation determinism, performance instrumentation, resolution/device coverage, manual gameplay scripts, crash diagnostics, Windows packaging and release evidence. Acceptance distinguishes automated CI success from human gameplay acceptance.

## Delivery increments

1. **Production foundation:** authoritative source tree, stable module boundaries, content schemas, CI and save compatibility.
2. **Combat/AI vertical slice:** full encounter loop with multiple enemy behaviours, readable combat windows and an elite/boss prototype.
3. **World vertical slice:** distinct region scenes, navigation and collision, stateful interactables, hazards, shortcuts and a world-map layer.
4. **Narrative vertical slice:** main quest plus side quest/contract chain, state-aware NPCs, journal and faction reputation.
5. **Progression vertical slice:** balanced loot, equipment, crafting, skills, gathering, rewards and save/resume.
6. **Presentation pass:** integrated sprite sheets, environment art, VFX, audio, HUD, menus, accessibility and mobile/desktop scaling.
7. **Campaign expansion:** additional regions, NPCs, factions, quests, encounter sets and bosses, added only after the preceding systems pass acceptance.
8. **Release candidate:** full regression, manual playthrough, save migration, performance review and Windows installer/portable verification.

Workstreams should advance concurrently within each increment. Changes to shared scene orchestration, save schema and UI integration are serialized by the integration owner.

## Engineering rules

- Every new rules module should be deterministic, typed, isolated from Phaser where practical and covered by edge-case tests.
- Persisted data changes require validation, backward-compatible defaults and migration tests.
- Content is data-driven wherever repetition or balancing is expected.
- No workstream may silently change established character history, faction identity or world chronology.
- Each integration handoff records: changed files, tests, CI run, known limitations and any manual test still required.
- CI green means the automated workflow passed; it does not prove visual quality, gameplay balance, correct controls or successful Windows installation.
- Keep the original branch intact. All programme work is on `redesign/multi-workstream-rebuild` until a reviewed release PR is ready.

## Release gates

A build cannot be labelled a playable chapter until a human tester completes: fresh start; save/resume; movement around collision boundaries; travel across every included region; NPC interaction; quest acceptance, progress and completion; every enemy archetype; equipment, crafting and rewards; defeat/respawn; and a full revisit to verify persistence.

A release candidate additionally requires: no known progression blockers; documented performance results on target hardware; supported-resolution checks; save migration coverage; Windows installer and portable launch checks; and a release note that lists verified features and known defects.

## Current status

The latest integrated redesign commit has passed the existing automated verification workflow. That is the baseline for this programme, not the completion of the production targets above. See the coordinated workstream log and the GitHub Actions history for commit-specific evidence.
