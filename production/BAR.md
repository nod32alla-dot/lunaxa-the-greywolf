# Lunaxa: The Greywolf — Quality Bar

## Product
Offline top-down 2D medieval fantasy action RPG, Phaser 3 + TypeScript + Vite + Electron for Windows 10/11 x64. The game follows Ray the Greywolf through Frosthollow, Whispering Wood, Sunken Cavern, Old Ruins and North Watchtower. The Third Great Peace and established factions/characters remain canon.

## Visual bar
- One coherent 16-bit pixel-art language; no mixed pixel scales, blur or AI-generated soft pixel edges.
- Shared limited palette: forest greens, earthy browns, slate/stone grays, torch amber, deep shadow blues.
- Ray has a recognizable consistent silhouette, equipment and palette in all directions and states.
- Character sprites have measured frame dimensions, feet-aligned origins and readable idle/walk/attack/hurt/death states.
- Tiles are seamless and collision matches the visible geometry.
- VFX are short, readable and do not obscure player/enemy silhouettes.

## Play bar
- Title/start → play → quest progression → win and lose states → restart.
- Movement, attack, dodge, interaction, inventory, equipment/skills, consumables, save/load and travel work from the actual player entry point.
- Enemy AI has distinct idle/patrol/investigate/aggro/attack/recover/death states and cannot attack without a valid target.
- Every main quest can be completed; no softlocks, unreachable gates or rewards that cannot be claimed.
- Keyboard/mouse and touch UI work at supported viewport sizes.

## Release bar
- TypeScript check, production build and all tests pass.
- Automated browser smoke and scripted playtest pass; no uncaught errors.
- Windows installer and portable executable package successfully.
- Save/load and restart tested; no stale scene listeners or runaway entity growth.
- Full human gameplay review is still required before claiming release-ready.

## Budget
- No new paid asset generation beyond the user's current OpenArt spend without checking available balance and obtaining approval for any material additional spend.
- Prefer reusing the existing OpenArt style guide and procedural/hand-authored assets where possible.
