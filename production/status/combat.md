# Workstream 1 — Combat and player mechanics

**State:** Active implementation  
**Owned paths:** `src/combat/**`, `src/player/**`, focused tests. Shared scene integration is serialized by the integrator.

## Delivered

- Movement resolver normalizes diagonal input, caps time steps and resolves axes independently against solids and world bounds.
- Combat controller models idle, startup, active and recovery phases with stamina cost/regeneration.
- Directional attack geometry, knockback, hit recoil, dodge and hurt invulnerability are present.
- New `src/combat/hitboxes.ts` resolves targets from a directional strike and tracks each target per attack ID.
- Integrated stable enemy IDs and per-swing ledgers into `src/main.ts`.

## Evidence

- `src/combat/hitboxes.ts`: `a699c72`
- `tests/combat-hitboxes.test.ts`: `b702a8e`
- Scene integration: `e470fbe`
- CI run `52653490640`: success; install, type-check, tests and renderer build all passed.

## Limitations

- Hit resolution is integrated, but current player attack controller emits one active frame; multi-frame hitbox sampling and combo/weapon variation still need implementation.
- Critical-hit roll remains random in the scene. Deterministic simulation tests should inject a seeded/random source before balance work.
- No human combat playtest or hitbox debug capture has been recorded.

## Next handoff

Implement data-driven attack profiles and telegraph-compatible enemy damage windows; test per-swing de-duplication against multiple targets and attack cancellation. Report exact timing values and retain player-readable startup/active/recovery feedback.
