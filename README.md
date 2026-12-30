# Lunaxa: The Greywolf — Windows Desktop RPG

A Windows-first, top-down 2D action RPG vertical slice set in the northern frontier of Lunaxa. The protagonist is Ray the Greywolf. This project uses Phaser 3 + TypeScript for gameplay and Electron for a Windows desktop shell.

## Current vertical slice

- Frosthollow settlement, forest frontier, trade road, eastern ruins and a watchtower.
- Keyboard movement and directional close-range attacks; dodge with temporary invulnerability.
- Enemy pursuit, attacks, stagger, knockback feedback, hit flashes, particles and loot pickups.
- XP/level progression and skill points; four initial skill tracks.
- Data-driven rarity tiers, generated equipment, affixes/unique effects and equipment slots.
- Materials, a basic workbench tempering recipe, a quartermaster shop and currency.
- NPC dialogue and the branching investigation quest **The Last Passenger**.
- Reputation values for the established factions. Outcomes record player choices for later content.
- Bestiary/contract hooks, journal, local map, character sheet and inventory panels.
- Autosave and manual save to browser/Electron local storage.

The world is an original proposed game implementation. It preserves the known Lunaxa canon; quest events, loot, local NPCs and this first playable region are prototype additions, not claims about established canon.

## Controls

| Action | Keyboard |
|---|---|
| Move | WASD / Arrow keys |
| Attack | Space / K |
| Dodge | Shift / J |
| Interact | E |
| Inventory | I |
| Character / skills | C |
| Journal | J |
| Map | M |
| Pause | Esc |

## Development

Requires Node.js 20+ and npm.

```bash
npm install
npm run dev
```

For a local production build:

```bash
npm run build
npm start
```

To create Windows installer and portable executable (run on Windows or a supported Windows build runner):

```bash
npm run dist:win
```

Output is written to `release/`:

- `Lunaxa-Greywolf-0.1.0-x64.exe` — assisted Windows installer (NSIS).
- `Lunaxa-Greywolf-0.1.0-Portable.exe` — portable Windows build.

A Windows `.exe` is not produced by this Linux build environment. The scripts and Electron Builder configuration are prepared for that final Windows packaging step.

## Engineering notes

- Electron disables Node integration in the renderer and enables context isolation and sandboxing.
- The renderer uses a relative asset base so packaged builds can load locally without a web server.
- Save key: `lunaxa-save-v1`.
- This prototype is offline and does not require accounts, remote APIs or hosted services.

## Known prototype limitations

- Art is procedural, code-drawn pixel-style scenery rather than a finished hand-authored sprite and tile set.
- No full animation sheets, voice acting, original composed soundtrack or cinematic cutscenes yet.
- Enemy AI currently uses a compact chase/attack/idle loop; faction simulation and daily schedules are planned for a later milestone.
- Three quest outcomes are implemented as persistent state changes and reward/reputation differences; long-term callbacks await additional regions and quests.
- Touch controls are included as an adaptive input overlay but the primary target is Windows desktop.


## Development update — systems pass

The latest source pass adds or tightens:
- Branching quest evidence gating: the dispatch and watchtower log must both be investigated before the final choice appears.
- Hunter contract persistence, wolf-specific kill progress, and a return-to-Sella payout.
- Loot prefixes and suffixes, rarity-scaled stats, critical hits, rare-item XP bonus, legendary on-kill healing, and mythic dodge-to-strike empowerment.
- Functional Quickstep cooldown reduction, Hunter's Instinct loot weighting, and Fieldcraft health growth.
- Healing draught use with the H key, a dynamic level/currency HUD, and offline-safe local fonts.

The code-drawn actors and scenery remain prototype art. The dedicated sprite-sheet and tilemap pass is still required for a finished pixel-art presentation.
