# Production decisions

Decision log for the production-scale Lunaxa operation. Record material choices here so future contributors can resume without relying on chat history.

| ID | Decision | Rationale | Status / revisit condition |
|---|---|---|---|
| D-01 | Keep Phaser 3 + TypeScript + Vite + Electron for the current production line. | The existing game, systems and Windows packaging are already on this stack. A wholesale engine change would discard verified work and increase risk. | Active; revisit only with a measured technical case. |
| D-02 | Develop on `redesign/multi-workstream-rebuild`; keep `art/pixel-art-redesign` untouched as fallback. | Isolate the redesign and preserve a recoverable baseline. | Active |
| D-03 | Six concurrent workstreams share one integration owner. | Independent modules and docs can advance in parallel; shared `src/main.ts`, persistence and core UI changes are serialized. This does not imply six autonomous background agents. | Active |
| D-04 | Preserve the established Lunaxa canon. | Character history, faction identity and world chronology are user-established content. | Active |
| D-05 | Build a staged regional campaign; do not attempt all five continents in one initial build. | A playable chapter provides measurable progression and avoids untestable scope. The five-continent scale remains the long-term world frame. | Active |
| D-06 | Use pure typed modules for deterministic rules where practical; keep Phaser effects in scene adapters. | Unit tests become fast and stable; rendering changes do not silently rewrite gameplay rules. | Active |
| D-07 | Use stable IDs for attacks, enemies, quest definitions and persisted world state. | Required for de-duplication, save compatibility, debugging and deterministic tests. | Active |
| D-08 | No paid asset-generation job without an agreed spend cap. | Generated art/audio/model calls may consume credits. Art contracts and prompts can be prepared first; billed generation waits for explicit budget authorization. | Active |
| D-09 | Do not copy code/assets from reference projects. | References are for architecture and design principles; third-party code/media need license review and attribution. | Active |
| D-10 | A CI-passing commit is not a release candidate. | Gameplay, visual quality, device behaviour and installers require separate acceptance. | Active |

## Open technical decisions (defaults for now)

- First full campaign content count: the 10–14 region figure is a planning target, not an approved release commitment.
- Visual direction: original restrained dark-fantasy pixel art, readable silhouettes and a shared palette; formalized in `art/LOOK.md`, subject to user review before paid generation.
- Asset delivery: PNG/lossless WebP sprites and tile sets with machine-readable manifests; no actual generated sprite assets are committed yet.
- Region loading: move toward individual region scene data and bounded activation; the current world is still one large Phaser scene.
- Telemetry: runtime performance budget helper exists, but wiring to sampled browser telemetry is still outstanding.

| D-11 | Build and approve one authored starting location—the Mattson homestead—before scaling the house style to other regions. | The first scene must prove actor scale, pixel density, palette, readable architecture, traversal, interaction and collision before the art direction is multiplied. | Active; expand only after playtest acceptance |
