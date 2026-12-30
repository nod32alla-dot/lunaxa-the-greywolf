# Lunaxa visual direction — Northern Frontier

## Locked direction for the first vertical slice
- **Light:** cold overcast northern daylight; low neutral fill; warm amber reserved for campfires, windows and quest evidence.
- **Frame:** 1280×720 logical game canvas, `pixelArt` and `roundPixels` enabled. Current shapes are code-drawn placeholders; replace with sprite sheets at a single measured native pixel scale during the art pass.
- **Planes:** dark evergreen framing; readable forest floor and road as the play plane; distant ridge, marsh and ruins reduced in contrast and detail.
- **Palette:** shared charcoal-green shadow, pine/lichen forest ramps, slate stone, weathered timber, muted steel, warm lantern amber. Avoid neon saturation and generic purple-blue fantasy lighting.
- **Accents:** a few amber quest markers and firelight sources; loot rarity colours appear only on loot and UI.
- **Motion:** wind moves tree crowns subtly; campfire flickers; loot pickups bob; enemies telegraph before approaching and recoil on impact.
- **Banned:** photorealistic assets mixed with pixel sprites, random palette changes, decorative scanlines, noisy full-screen particles, excessive glow and generic fantasy UI panels.

## Production art order
1. Ray's directional idle/walk/attack/dodge/hurt sheets.
2. Frostfang Wolf and Mire Stalker sheets with readable wind-up and recovery poses.
3. Modular forest floor, path, water, ruin and Frosthollow settlement tiles.
4. Loot drops, weapon slash, hit sparks, campfire and lantern FX.
5. NPC portraits and dialogue illustrations.

Do not call the current code-drawn actor sprites final character art. They are functional stand-ins until the dedicated sprite-sheet pass.


## Mattson House opening — scale and motion checks
- The starting view is composed around one focal building: the Mattson family house, its front path and enclosed courtyard.
- Ray's 32×40 directional frames render at a consistent 1.55 scale (about 62 world pixels high). The 64×64 NPC atlas frames render at 0.94 (about 60 world pixels high). The difference compensates for the source-frame padding rather than changing character stature.
- NPC idle motion is a small vertical bob, not a squash/stretch scale animation. Tree crowns share one sway period and amplitude, with staggered phase offsets. Campfire motion is driven by its sprite-sheet animation alone; a second scale tween is not layered on top.
- The façade collision footprint is authored from the same shared home-site coordinates as the opening spawn and doorstep interaction. The visible walls and the blocking area must remain aligned.
