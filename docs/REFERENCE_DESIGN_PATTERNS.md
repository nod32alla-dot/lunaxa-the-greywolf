# External design references and adopted patterns

This note records public reference projects inspected for the production-scale redesign. They are used to compare design patterns only. Lunaxa remains on Phaser 3 / TypeScript; no project code, art, character designs, audio or proprietary content is copied.

## Reference projects

### Nodragem — top-down-action-adventure-starter-kit
- Repository: https://github.com/Nodragem/top-down-action-adventure-starter-kit
- GitHub snapshot inspected: 550 stars, 56 forks; CC0-1.0.
- Engine: Godot 4.3. This is a work-in-progress starter kit, not a finished commercial game.
- Relevant patterns: behaviour-tree-based enemy logic; short/long/area switches routed through a switch hub; triggers that coordinate doors and enemy spawners; event-driven dialogue/cutscene hooks; hit feedback, recoil and particles; a toggleable debug/stat layer; multiple controller schemes.

### noidexe — top-down-action-rpg-template
- Repository: https://github.com/noidexe/top-down-action-rpg-template
- GitHub snapshot inspected: approximately 160 stars, 23 forks; MIT license.
- Engine: Godot. The repository describes a top-down action-RPG template.
- Relevant patterns: one active place/scene at a time; clear place entry/exit points; Y-sorted actors; reusable talkable/loot/monster entities; save/load responsibilities separated from scene presentation.

## Practices adopted for Lunaxa

| Reference pattern | Lunaxa implementation direction |
|---|---|
| Behaviour-tree/state-driven enemy logic | Keep deterministic AI state transitions and perception outside the Phaser scene; add obstacle-aware sight and tactical roles before adding complexity. |
| Switch hub and area triggers | Represent doors, gates, encounter triggers and puzzle outcomes as explicit world-state transitions rather than unrelated coordinate checks. |
| Hit feedback and recoil as a complete combat layer | Separate strike resolution from rendering; keep one attack identifier stable across its active window; give telegraphs and recovery windows readable feedback. |
| Debug layer and runtime counters | Add sampled frame/entity/effect budgets and a developer-only inspection mode; never let debugging UI become a release dependency. |
| One active area with defined entry/exit points | Move from one oversized scene with coloured overlays toward separately authored region scene data and validated travel transitions. |
| Save/load responsibilities and reusable actors | Keep save validation/migration separate from presentation, and use stable entity IDs and data-driven actor definitions. |

## Constraints

- Keep Phaser and the current desktop distribution approach unless a separate technical evaluation demonstrates a compelling reason to migrate.
- Prefer adapting principles to the existing TypeScript modules rather than importing Godot-specific addons or scene assumptions.
- Verify licenses before using any third-party code or media. This redesign currently adopts ideas only; it does not vendor code or assets from the listed repositories.
- Popularity indicators are not quality certifications. The reference projects are useful starting points for inspection, not proof that their mechanics or architecture should be copied wholesale.
