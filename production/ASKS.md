# Production ask register

This file records project-wide requirements. Preserve the user's exact wording where possible; translate it into a rule that can be applied consistently across the whole game. A status changes only when the stated evidence exists.

| ID | User's words | Rule for every relevant instance | Status | Evidence |
|---|---|---|---|---|
| A-01 | "let all the agents work all together" | Advance the six named workstreams in the same development cycle wherever files and integration seams are independent. One integrator owns shared scene/save changes. Do not claim independent autonomous agents are running. | Active | `docs/WORKSTREAM_EXECUTION.md`; workstream tickets #2–#7 |
| A-02 | "make it on larger scale operation" | Run Lunaxa as a production programme: measurable campaign targets, staged milestones, typed contracts, per-stream ownership, tests, explicit handoffs, QA/release gates and persistent decisions. | Active | `docs/PRODUCTION_SCALE_PROGRAMME.md`; `docs/REFERENCE_DESIGN_PATTERNS.md`; programme issue #1 |
| A-03 | User wants an actual game, not a plan alone. | Every programme increment must deliver code/assets integrated into the playable project as well as documentation. A plan or helper module alone is not a playable feature. | Active | Integration commits and future manual gameplay evidence |
| A-04 | Preserve the previously established Lunaxa characters, factions and history. | Do not silently alter canon. New material is prototype until a canon review explicitly promotes it. | Active | `docs/PRODUCTION_SCALE_PROGRAMME.md`; canon notes in the repository |
| A-05 | User asked for a well-reviewed open-source game with similar mechanics as a design reference. | Compare public projects and adapt design principles only; do not copy code, art, audio or characters without proper rights and explicit review. | Active | `docs/REFERENCE_DESIGN_PATTERNS.md` |
| A-06 | The project should be usable on desktop and mobile layouts. | Keep the desktop distribution path, responsive viewport layout and touch controls; device support claims require actual device tests. | Active | `src/ui/layout.ts`; future device acceptance records |

## Evidence rules

- A completed GitHub commit proves files were committed, not that the game works.
- Green CI proves the configured automated checks passed for that commit.
- A browser smoke check proves loading/rendering only.
- A gameplay claim requires a documented playthrough with the exact tested build.
- A platform compatibility claim must say whether it was tested on a real device or emulator.
- Mark asks superseded instead of deleting them; preserve their history.
