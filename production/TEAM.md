# Lunaxa: The Greywolf — Production Team Charter

## Integrator
Lead Integrator owns the shared contract, integration order, conflict resolution, CI, build packaging and release decision. Only the integrator merges stream branches into the shared development branch.

## Parallel workstreams and owned paths
1. **Combat & progression** — `src/combat/**`, combat/progression tests. Owns attack windows, hitboxes, stamina, dodge, damage, enemy damage, XP, level curves, loot balance.
2. **Enemy AI & encounters** — `src/enemies/**`, encounter tests. Owns perception, patrol/investigation/aggro, telegraphs, boss phases and enemy tuning. Requests changes to shared scene through `production/requests/enemy-ai.md`.
3. **World & level design** — `src/world/**`, world/region tests and map data. Owns collision, tile layers, entrances, paths, region connectivity, landmarks and encounter placement.
4. **Characters, art & animation** — `src/art/**`, `src/characters/**`, `public/assets/**`, asset manifests and visual tests. Owns pixel-art style guide, sprite sheets, materials, animation clips and character identity.
5. **Quests, narrative & progression content** — `src/quests/**`, `src/narrative/**`, quest tests and content data. Owns canon, dialogue, quest state, journal, faction and reward content.
6. **QA, performance & release** — `tests/**`, `scripts/qa/**`, build/release documentation. Owns regression suites, automated browser checks, save compatibility, performance, accessibility, packaging and release evidence.

## Shared contracts
- Do not edit another stream's owned paths.
- Shared scene/API changes are requested through the stream's `REQUESTS.md`; the integrator implements or delegates them.
- Asset files must be accompanied by a manifest with dimensions, frame size, frame count, palette and license/source.
- Preserve the existing Phaser 3 + TypeScript + Vite + Electron architecture unless a measured blocker justifies migration.
- Preserve Lunaxa canon: Ray is distinct from Roy; Ray is 22 at the opening; the Mattsons, Netherwingers, Auvranes, Arcane Custody and Royal Guard remain distinct; established places and character names are not silently rewritten.
- No stream marks work complete without tests and a playable build check.

## Integration cadence
Each round ends with a clean build, automated tests, a browser smoke/playtest and a packaged Windows artifact when release-facing code changes. Record commit SHA and evidence in the stream status file. Never claim a full playthrough without a recorded playtest.
