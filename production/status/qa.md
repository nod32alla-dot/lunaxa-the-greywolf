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
- The native Windows packaging workflow now exists as a manual/tag-triggered workflow and uploads installer plus portable EXE artifacts. It has not yet been run, so its packages are not verified.

## New evidence

- `src/qa/diagnostics.ts`: `d75579f`
- `tests/playtest-diagnostics.test.ts`: `17e10f2`
- Gated diagnostics/test-hook scene integration: `f7fd265`; CI run `52654426691`: success.
- Renderer artifact upload is configured in `.github/workflows/redesign-verify.yml` (commit `c1dde34`). CI run `52654667636` succeeded including the upload step and produced `lunaxa-renderer-c1dde34cad42235cf61444b124e97f9f85443f70` (about 2.13 MB). [Run and artifact](https://github.com/nod32alla-dot/lunaxa-the-greywolf/actions/runs/52654667636).
- Native Windows installer/portable packaging is configured in `.github/workflows/windows-package.yml` (commit `3bb4cc1`); manual/tagged run still required.

## Next handoff

Run a built-game browser smoke check and scripted movement/progression test against the renderer artifact. Manually run the Windows packaging workflow and record installer/portable launch evidence on Windows. Keep emulated mobile checks labelled as emulation.
