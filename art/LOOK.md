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


## Mattson House — opening landmark asset contract
- **Exterior camera grammar:** oblique top-down / 3⁄4 RPG view; visible roof plane, south-facing timber-and-stone façade, readable porch and upright actors.
- **Interior camera grammar:** a deliberate isometric cutaway is used only inside the Mattson House. The room uses a 2:1 diamond floor, two raised rear walls, timber beams, stone hearth, cross-braced windows, central family table, patterned rug, cabinets and small domestic props. Keep the perspective and pixel-cluster treatment consistent across the full interior; the exterior remains 3/4 top-down.
- **House sprite:** 352×256 native pixels, transparent canvas, origin at bottom-centre. Align major edges to an 8 px construction grid; use deliberate 4 px clusters only for small features. Draw one building per asset, not a full scene.
- **Character relationship:** Ray and the NPC atlas read at roughly 60–62 world pixels high. The house should be about 5.7 character-heights wide and 4.1 character-heights tall, without changing actor scale.
- **Materials and ramps:** shared near-black evergreen `#1c2b27`; roof slate-pine `#35473f → #556257`; weathered timber `#46372c → #8b6845`; cold stone `#4e5a53 → #8b9181`; limewash `#9c906f → #c5b58c`; warm window amber `#b77d43 → #e1b66d`. Keep the same overcast northern key and reserve amber for windows, lamps and quest cues.
- **Construction:** hard pixel edges, no antialiasing, no gradients, no painterly texture, no random speckle, no smooth glow, no tiny decorative text. Use 2–3 px cluster groupings, broad value shapes and selective dark outlines only where needed.
- **Gameplay contract:** collision covers the front wall/foundation, not the roof silhouette; the centered doorstep and southern approach remain walkable. The building is depth-sorted from its bottom edge so Ray can pass behind it from the north and in front from the south.
- **Opening composition:** the house is the dominant landmark; its stone path leads to the courtyard gate. The garden beds, woodpile, bench and courtyard NPCs frame the approach rather than compete with the building.

## Production prompts
See [prompts/mattson-house.md](prompts/mattson-house.md) for the reusable project style prompt, house sprite prompt and playable courtyard-map prompt.

## Mattson House interior — playable opening
- The first new-game spawn is inside the Mattson family home, not outside in the courtyard.
- Interior footprint is 440×400 world pixels. Keep the floor, walls, furniture, props and actor on the same pixel grid and material ramps as the exterior.
- The room uses a 2:1 isometric pixel-art cutaway: diamond floor, raised rear walls, cross-braced windows, fireplace, central table, patterned rug, cabinets, portrait and domestic plants. The room's interactables are projected onto the same plane as its floor.
- Ray's interior movement is projected onto the 2:1 isometric axes (screen X = (u−v)×0.7071; screen Y = (u+v)×0.35355). The exterior retains conventional 3/4 top-down movement. The room perimeter remains collision-bounded and the south doorway is kept open.
- Ray is reparented into the room's depth-sorted layer. The room shell, rug, hearth, cabinets, table, chairs and plants are separate assets; props and Ray are sorted by projected screen Y so the table and chairs can occlude Ray according to his position. The floor and rear walls remain one shell asset, and the prop set is modular but not yet a complete reusable tile atlas.
- Entering/exiting preserves the player's save position, restores the exterior camera bounds and does not alter the quest state. New saves begin inside; existing saved outdoor positions remain valid.

## Mattson House opening — scale and motion checks
- The starting view is composed around one focal building: the Mattson family house, its front path and enclosed courtyard.
- Ray's 32×40 directional frames render at a consistent 1.55 scale (about 62 world pixels high). The 64×64 NPC atlas frames render at 0.94 (about 60 world pixels high). The difference compensates for the source-frame padding rather than changing character stature.
- NPC idle motion is a small vertical bob, not a squash/stretch scale animation. Tree crowns share one sway period and amplitude, with staggered phase offsets. Campfire motion is driven by its sprite-sheet animation alone; a second scale tween is not layered on top.
- The façade collision footprint is authored from the same shared home-site coordinates as the opening spawn and doorstep interaction. The visible walls and the blocking area must remain aligned.
