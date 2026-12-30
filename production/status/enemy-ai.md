# Workstream 2 — Enemy AI and encounters

**State:** Active implementation  
**Owned paths:** `src/enemies/**`, encounter data and focused tests.

## Delivered

- Enemy brain state machine covers patrol, investigate, pursuit, wind-up, attack, recovery, stagger, retreat and death.
- Four archetype profiles exist: Frostfang Wolf, Mire Stalker, Ashbound Scout and Hollow Warden.
- Perception provides sight/hearing acquisition and timed last-known-target memory.
- New line-of-sight helper uses segment/rectangle intersection to account for solid obstacles.
- Integrated line-of-sight checks into the Phaser scene; enemies no longer receive unconditional visibility.

## Evidence

- `src/enemies/line-of-sight.ts`: `6c9cce4`
- `tests/line-of-sight.test.ts`: `bc83c6e`
- Scene integration: `e470fbe`
- CI run `52653490640`: success; install, type-check, tests and renderer build all passed.

## Limitations

- Hearing currently updates the last-known target to the player's current location when within hearing range. A later sound-event contract should store a sound position and investigate it without granting visual tracking.
- Obstacles are axis-aligned rectangles from the current scene solids; no dynamic blockers, cones, light or stealth modifiers yet.
- Pack tactics, elite variants and phased bosses are not yet delivered.

## Next handoff

Add explicit perception inputs for visual confidence and sound events, then implement coordinated pack roles and an elite/boss controller. Verify that walls block sight, sound can still trigger investigation, and multiple enemies do not deliver unfair simultaneous attacks.
