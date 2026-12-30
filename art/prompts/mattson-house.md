# Pixel-art RPG prompt pack — Lunaxa: The Greywolf

These are project prompts, not generic "make it beautiful" prompts. Keep the shared art-direction block unchanged across assets, then change only the subject and its gameplay requirements.

## What the community workflow suggests

- **Lock the pixel grid and output size.** A 2026 r/aigamedev prompt workflow recommends a single sprite per image, a plain contrasting background for extraction, and explicit final dimensions. Its later prompt bible specifies a logical grid and nearest-neighbour enlargement rather than vague "pixelated" styling.
- **Use one key reference and one palette.** Developers report that passing an approved reference image plus the same palette block through each generation reduces style drift. A separate post-production pipeline is still needed to snap the image to the actual grid and remap colours.
- **Design a playable map, not a wallpaper.** The r/PixelArt collaborative map brief requires map dimensions to align to tile dimensions and uses a separate data layer for walls and objects. It explicitly rejects layouts where a player can get stuck or cannot reach a collectible.
- **Treat collision and occlusion as art requirements.** A recent itch.io 32×32 top-down kit includes connecting wall sets, tileable house pieces, props, animations and ready-made collision boxes so actors can walk behind buildings. A 16×16 house kit similarly separates walls, roof, door, windows and furniture.

The Reddit discussions are useful practitioner reports, not formal standards. The dimensions and palette below are locked for this project because they fit the existing game scale and asset contract.

## 1. Global style prompt — paste at the start of every art task

Act as the pixel-art art director for **Lunaxa: The Greywolf**, an original dark-fantasy action RPG. Create coherent game-ready assets for an oblique top-down / 3⁄4 RPG camera: visible ground planes, readable front-facing elevations, upright characters, and consistent depth-by-Y occlusion. Match the existing Northern Frontier visual direction: cold overcast daylight, muted evergreen shadows, weathered timber, cold grey-green stone, restrained amber window and lantern accents. Use deliberate pixel clusters and hard square pixel edges, not a high-resolution illustration with a pixel filter. Work on a logical 8 px construction grid; use 4 px clusters only for small features. Choose clear silhouettes, broad value groups and a compact material palette. No antialiasing, smooth gradients, painterly brush texture, random speckles, bloom, scanlines, excessive outlines, text, logos, UI or watermark. Every asset must share the same lighting direction, scale, darkest outline tone and material ramps as the approved Mattson House reference. Keep all geometry and shadows separable from gameplay collision.

**Locked palette**
- Shared shadow / outline: `#1c2b27`, `#293a31`
- Roof slate-pine: `#35473f`, `#46564b`, `#536054`, `#667263`
- Timber: `#46372c`, `#594631`, `#806342`
- Cold stone: `#4b584a`, `#6e705e`, `#858673`
- Limewash: `#a99a78`, `#b7a783`, `#c0b18a`
- Warm light only: `#b77d43`, `#e1b66d`

## 2. Mattson House sprite prompt — standalone building asset

Create **ONE** standalone exterior building sprite: the Mattson family house, Ray's childhood home in Frosthollow. It is a sturdy northern frontier timber-and-stone home, lived-in and practical rather than a royal manor or generic cottage. Use the project's oblique top-down / 3⁄4 RPG view, facing south toward the player. Show one coherent roof mass with two readable roof planes, a broad low front façade, a visible east side wall, a stout chimney, a centered timber door, two small amber-paned windows, a family crest plaque and two shallow stone porch steps. Use weathered slate-pine roofing, dark timber framing, cold stone foundation and muted limewashed infill. The roof must read clearly at normal gameplay zoom; the door and steps must be unmistakably the walkable entrance. The silhouette should be broad and grounded, approximately 1.4 times wider than it is tall.

**Technical construction:** exact 352×256 px transparent canvas; bottom-centre pivot; logical 8 px grid; crisp square pixel clusters; 4 px details only where essential; 12–18 colours selected from the locked palette; no antialiasing; no gradients; no soft shadows; no perspective drift. Keep the front wall/foundation visually distinct from the roof so a developer can define a tight wall-only collision box. The roof silhouette is not itself a collision mask. No people, surrounding landscape, path, garden, text, sign lettering, HUD, border, frame or watermark. Output only the building sprite.

## 3. Mattson courtyard prompt — playable environment layout

Design a compact, playable **top-down 2D RPG starting courtyard** around the approved Mattson House sprite. Use a 32×32 world-tile rhythm with 16×16 subtiles where needed. Place the house at the north edge of the courtyard, with its front door facing south. A stone path must connect the exact centre of the porch to a wide, unobstructed southern gate. Leave a clear approach in front of the door and enough side clearance to walk around the building. Place two small kitchen-garden beds to the left and right, a bench near one boundary, a neat woodpile against the side wall and two gate lamps. Enclose the space with low timber fencing, but leave a broad, obvious central opening aligned to the path. Use clustered trees and shrubs outside the fence to frame the space; do not fill the playable yard with random clutter. Keep at least 30% of the play area calm and walkable. Provide separate layers for ground, paths, building, props, actors and foreground occluders. Deliver a tile-aligned map plus a separate collision/object layer; identify the walkable area, house-wall collision, fence collision, doorway threshold and actor-occlusion line. Every required NPC position and route must remain reachable. No characters, UI, labels, decorative text, perspective changes or disconnected path segments.

## 4. Implementation prompt — give to a coding agent

You are the environment-design and gameplay-integration workstream for Lunaxa: The Greywolf. Rebuild only the Mattson House opening area; do not expand the forest, town or other regions in this task. Read `art/LOOK.md`, `src/world/home-site.ts`, `src/main.ts` and `tests/home-site.test.ts` before editing. Preserve the existing Phaser version, camera, save schema, quest flow, NPC identities and all established Lunaxa canon. The house must be the first clear landmark and the player's new-game spawn must be in its safe courtyard approach. Use one approved house sprite at its native pixel scale, with a bottom-centre depth anchor. Keep the visible wall, collision footprint, door interaction and approach path aligned. Actors must pass behind the roof when north of the occlusion line and in front of the façade when south of it. Make the courtyard compact but not cluttered; connect the porch directly to the gate; preserve every NPC and required interactable's reachability. Never use one flattened screenshot as the live map. Test collision, spawn safety, doorstep reachability, depth ordering, new-save opening and existing-save loading. Run typecheck, all tests and renderer build. Report the exact commit and test evidence; never claim manual playtesting without a real browser/device run.

## Source notes

- Reddit, [My best prompts for Sprite Generation](https://www.reddit.com/r/aigamedev/comments/1uacn8h/my_best_prompts_for_sprite_generation/) — isolated sprites, high-contrast extraction background, explicit output sizing.
- Reddit, [My latest Prompt Bible](https://www.reddit.com/r/aigamedev/comments/1x649al/my_latest_prompt_bible/) — pixel-grid dimensions, nearest-neighbour scaling, detail hierarchy and explicit anti-cliché constraints.
- Reddit, [How I turn AI images into clean, game-ready pixel art](https://www.reddit.com/r/aigamedev/comments/1ydsf64/how_i_turn_ai_images_into_clean_gameready_pixel/) — reference image, fixed palette, grid snapping and asset validation workflow.
- Reddit, [How do you keep AI-generated art consistent across a 2D game?](https://www.reddit.com/r/aigamedev/comments/1y1to35/how_do_you_keep_aigenerated_art_consistent_across/) — common art-direction block and reference sheets.
- Reddit, [Solo dev, deterministic pixel RPG: what worked](https://www.reddit.com/r/aigamedev/comments/1ypcbht/solo_dev_deterministic_pixel_rpg_what_worked_and/) — source-of-truth specification and explicit review gates.
- itch.io, [Medieval Town 32×32 top-down RPG kit](https://itch.io/t/7220143/medieval-town-a-32x32-top-down-rpg-kit-you-can-build-a-whole-town-with) — modular wall sets, props, animations and explicit collision/occlusion support.
- itch.io, [RPG House Tileset](https://diogo-vernier.itch.io/rpg-house-tileset) — a 16×16 modular structure with roof, walls, door, windows and furniture.
- Game Art Style, [Top-down tile-based pixel art](https://gameartstyle.loopyhop.com/styles/topdown-tile-pixel/) — visible elevations, actor scale, steps, overlap and tile layering as the spatial grammar.
- itch.io, [Medieval Village — 32×32 Top-Down Pixel Art](https://wildyard.itch.io/medieval-village-top-down-pixel-art-tileset-32x32) — modular buildings, large props and autotile transitions in one palette.
- Vinish.Dev, [Free Medieval Village Buildings](https://vinish.dev/free-2d-game-assets/medieval-village) — individual house sprites with declared pivots and one consistent 3⁄4 scale; CC BY 4.0.
- itch.io, [Medieval Village Exterior — 32×32 Pixel Art](https://stonebit-studio.itch.io/medieval-village-exterior-3232) — modular 32×32 pieces, crisp edges and explicit tile/collision metadata.
- itch.io, [Medieval Village Tileset — 16×16](https://riekahq.itch.io/medieval-village-tileset) — 29-colour palette, separate sprites, animation strips and atlas JSON.
