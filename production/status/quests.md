# Workstream 5 — Quests, dialogue and narrative

**State:** Active integration  
**Owned paths:** `src/quests/**`, narrative definitions and quest UI; shared save changes require integrator review.

## Delivered

- Main quest "The Last Passenger" uses clue discovery and a guarded choice/resolution flow.
- Hunter contract against two Frostfang Wolves is persisted in save flags/counter.
- New contract engine validates objectives, accepts once, caps objective progress, detects completion and grants a one-time claim result.
- Integrated the engine into Sella's existing hunter contract while preserving its 65 crowns, two Wolf Pelts and 90 XP reward.

## Evidence

- `src/quests/contracts.ts`: `698e2a3`
- `tests/quest-contracts.test.ts`: `263be8d`
- Main integration: `bdf3195`
- CI run `52653586062`: success; install, type-check, tests and renderer build all passed.

## Limitations

- The generic contract engine is currently integrated for one existing contract. Multiple concurrent contract slots, journal filtering and contract definition loading remain outstanding.
- New contract state uses the existing save flags and counter rather than a generic persisted contract map; migrate carefully with backward-compatible defaults.
- Faction reputation and quest journal display exist only at the current rudimentary level; branching dialogue is incomplete.

## Next handoff

Introduce versioned persisted quest/contract records with a migration path; add one side quest with at least two objective kinds, state-aware dialogue and a consequence that can be revisited after save/resume. Review canon before adding major characters or revealing new history.
