# Workstream 6 — QA, performance and release

**State:** Automated baseline green; gameplay acceptance outstanding  
**Owned paths:** `tests/**`, `src/qa/**`, workflows, build/package configuration and QA docs.

## Delivered

- Verification workflow installs dependencies, type-checks, runs tests and builds the Vite renderer.
- Unit tests cover movement, combat, save validation, NPC/world helpers, AI, UI layout and the new production-scale modules.
- New pure performance-budget inspector reports frame-time, active-entity, enemy and effect violations.

## Evidence

- `src/qa/performance-budget.ts`: `5b62f8f`
- `tests/performance-budget.test.ts`: `79b7e90`
- Hitbox + LOS scene integration CI run `52653490640`: success.
- Hunter contract scene integration CI run `52653586062`: success.
- Latest doc-only branch head: `3358a75`; the latest code integration immediately before the docs passed both CI runs above.

## Limitations

- Performance inspector is not yet connected to sampled runtime metrics.
- Gated `?test=1` gameplay diagnostics and limited test hooks are now integrated. Browser gameplay tests still need a built-game runner and a complete scripted playtest pass.
- No human gameplay playthrough, real phone test, Windows installer launch test, portable build test or measured p95/p99 frame-time result has been recorded.
- The current Windows build script exists but a release artifact is not verified by the present workflow.

## New evidence

- `src/qa/diagnostics.ts`: `d75579f`
- `tests/playtest-diagnostics.test.ts`: `17e10f2`
- Gated diagnostics/test-hook scene integration: `f7fd265` (CI pending at time of this status edit).

## Next handoff

Run a built-game browser smoke check and scripted movement/progression test. Add a separate Windows packaging job and record installer/portable launch evidence on Windows. Keep emulated mobile checks labelled as emulation.
