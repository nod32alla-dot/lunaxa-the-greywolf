# Visual and platform acceptance bar

This is the current quality bar for review, not evidence that the game already passes it.

## Product presentation

- Game: Lunaxa: The Greywolf; dark-fantasy top-down action RPG.
- Engine/runtime: Phaser 3 + TypeScript, Vite renderer and Electron desktop wrapper.
- Primary distribution target: Windows desktop (installer and portable build).
- Secondary layout target: responsive browser/mobile viewport with touch controls; real-device compatibility remains unverified.
- Canon: preserve Ray, Frosthollow, the five continents, the Third Great Peace, established factions and named characters.

## Review gates

1. **Readability:** player, enemies, pickups, interactables and attack telegraphs are distinguishable at normal gameplay zoom.
2. **Consistency:** characters, terrain, props, UI and effects share one art scale, palette and lighting direction.
3. **Hierarchy:** active gameplay area has strongest contrast; backgrounds do not compete with characters or objectives.
4. **State feedback:** hit, dodge, damage, stamina, quest progress, item pickup and interaction states are communicated without colour alone.
5. **Responsiveness:** HUD and touch targets remain inside safe viewport bounds; keyboard remains supported.
6. **Stability:** no uncaught page errors, broken asset requests, blank render or persistent input lock during acceptance play.
7. **Distribution:** Windows installer and portable artifact both launch and preserve save data as documented.

## Performance thresholds (initial engineering targets)

- 30 FPS floor at all times in normal gameplay; 60 FPS target on the declared mid-range Windows test machine.
- p99 frame time target ≤ 2× median after warm-up; investigate every repeatable hitch over 50 ms.
- Initial active-scene budgets: 160 total interactive entities, 40 enemies, 100 concurrent effects.
- Measure cold and warm load separately. Report machine, browser/runtime, resolution, resolution scale, sample duration, median, p95, p99 and worst frame.
- Do not claim these targets are met until sampled on a built game. Real phone results must come from a real phone, not desktop emulation.

## Review evidence format

For each release candidate attach: exact commit SHA, build artifact identifier, test results, gameplay test route, screenshots at consistent camera/zoom, runtime metrics, device/platform, defects and disposition.
