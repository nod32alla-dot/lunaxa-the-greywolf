# QA, performance & release — status

**State:** latest QA branch source verification and renderer build passed. Full browser gameplay acceptance remains open.

**Owned paths:** `tests/**`, `scripts/qa/**`, release docs and workflow definitions.

## Latest verified QA branch — 2026-12-30

- Branch: `stream/qa-release`
- Verified source commit: `4ee9b7c37e62f22bc7bc4be4a632ae05b06a8888`
- Pull-request verification run: [52757176784](https://github.com/nod32alla-dot/lunaxa-the-greywolf/actions/runs/52757176784) — **passed**.
- Type-check: passed.
- Automated tests: **160 passed, 0 failed**.
- Vite renderer build: passed.
- Renderer artifact: `18243511593` (2,148,645 bytes; expires 2027-01-13).
- The successful run verifies the diagnostics additions and their regression tests on this branch. It does not establish browser gameplay acceptance.

## Earlier Windows packaging baseline — 2026-12-30

- Integration branch: `redesign/multi-workstream-rebuild`
- Source commit: `a7bdee4c45f5ab6f7c272c9a40c6ac2965d889ca`
- Windows packaging run: [52754751401](https://github.com/nod32alla-dot/lunaxa-the-greywolf/actions/runs/52754751401) — passed.
- Windows artifact: `18243235888` (installer and portable package archive; 201,320,919 bytes; expires 2027-01-29).
- This package predates the latest QA-branch diagnostics changes and must not be represented as a package of the latest commit.

## Open release gates

- Run a headless browser smoke test against the exact latest renderer and inspect the captured screenshot.
- Run scripted gameplay through movement, interaction, combat, quest progression, death/recovery and save/load.
- Confirm no console/page errors, no stuck quest progression and no softlocks.
- Verify keyboard/mouse and touch layouts at representative viewport sizes.
- Complete a human playthrough before declaring release-ready.
- Re-run Windows packaging against the final integrated commit.

**Deliverables:** regression tests, browser smoke, scripted cold playtest, performance/load checks, save compatibility, accessibility checks and Windows packaging.

**Acceptance:** tests/typecheck/build pass; browser playtest reports no page errors or stuck progression; installer and portable artifact match the reviewed commit; release evidence logged.

**Requests:** integration fixes go to the lead integrator via `production/requests/qa-release.md`.
