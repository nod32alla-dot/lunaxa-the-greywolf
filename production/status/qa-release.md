# QA, performance & release — status

**State:** automated source verification and Windows packaging passed for the current integration baseline. Full browser gameplay acceptance remains open.

**Owned paths:** `tests/**`, `scripts/qa/**`, release docs and workflow definitions.

## Verified baseline — 2026-12-30

- Integration branch: `redesign/multi-workstream-rebuild`
- Source commit: `a7bdee4c45f5ab6f7c272c9a40c6ac2965d889ca`
- Redesign verification run: [52754751420](https://github.com/nod32alla-dot/lunaxa-the-greywolf/actions/runs/52754751420) — passed.
- Automated test output: **159 passed, 0 failed**.
- Type-check: passed.
- Vite renderer build: passed.
- Windows packaging run: [52754751401](https://github.com/nod32alla-dot/lunaxa-the-greywolf/actions/runs/52754751401) — passed.
- Windows artifact: `18243235888` (installer and portable package archive; 201,320,919 bytes; expires 2027-01-29).

## Open release gates

- Run a headless browser smoke test against the exact built renderer and inspect the captured screenshot.
- Run scripted gameplay through movement, interaction, combat, quest progression, death/recovery and save/load.
- Confirm no console/page errors, no stuck quest progression and no softlocks.
- Verify keyboard/mouse and touch layouts at representative viewport sizes.
- Complete a human playthrough before declaring release-ready.

**Deliverables:** regression tests, browser smoke, scripted cold playtest, performance/load checks, save compatibility, accessibility checks and Windows packaging.

**Acceptance:** tests/typecheck/build pass; browser playtest reports no page errors or stuck progression; installer and portable artifact match the reviewed commit; release evidence logged.

**Requests:** integration fixes go to the lead integrator via `production/requests/qa-release.md`.
