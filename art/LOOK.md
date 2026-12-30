# Lunaxa visual direction — Northern Frontier

## Locked first-location direction: Mattson homestead

The opening location establishes the art and scale standard for later settlements. Use one cohesive, restrained 16-bit pixel-art language: chunky clusters, deliberate outlines, readable silhouettes and crisp nearest-neighbour rendering. The first scene is a lived-in northern homestead, not an empty meadow with isolated props.

- **Light:** cold overcast northern daylight; restrained warm amber in windows, lantern glass and the hearth.
- **Palette:** deep pine and moss greens, weathered oak and umber, muted slate-green roof, warm stone, charcoal-green shadows, desaturated steel blue and small amber accents. Do not introduce neon or saturated purple-blue fantasy lighting.
- **Native asset families:** 32×32 ground tiles; 64×64 modular yard props; 320×240 authored homestead building; directional actors sized to read at approximately 60–64 screen pixels tall at the opening camera zoom.
- **Ray:** keep his steel-blue mantle, ash-brown hair, charcoal leather, muted iron, ochre belt and understated wolf motif. Render his 32×40 directional frames at 1.55× (about 60–64 world pixels tall, or roughly 70–74 screen pixels at the opening camera zoom) so he is not visually subordinate to the 64×64 village character atlas.
- **Buildings:** a building must have a legible roof, wall/foundation, window and entrance silhouette. Its visible footprint must have matching collision geometry. Decorative props need collision rectangles matching their bases; never use invisible full-building colliders that do not correspond to the art.
- **Ground plane:** the homestead threshold connects to a readable stone path and the village road. Yard objects should create a useful, traversable space rather than fill the screen indiscriminately.
- **Animation:** environmental sprite loops share a measured 6 fps cadence. Water and fire may animate by authored frames; do not add independent scaling/bobbing pulses to static buildings, characters or props. Keep motion subtle and state-readable.
- **Rendering:** nearest-neighbour / pixelated canvas; no blur, smoothing, gradients, photorealism, 3D rendering, vector-like UI artwork or random palette shifts.
- **Accents:** only a few amber lights, quest clues and loot highlights. Avoid screen-wide glow and noisy particles.

## First-location acceptance order

1. Approve Ray's on-screen scale against village NPCs.
2. Approve the Mattson homestead silhouette, materials, threshold and 1:1 collision footprint.
3. Approve the yard layout: path, well, firewood, noticeboard, bench, stores chest, garden and campfire.
4. Verify that door, props and nearby NPCs are reachable and cannot be walked through.
5. Verify that the limited water/fire animation feels consistent at normal camera zoom.

Do not proliferate this house into other locations until the first location passes visual and collision playtesting. The approved house becomes the reference for later buildings, not a command to copy the same house everywhere.

## Production status

The Mattson homestead and its yard-prop atlas are the first authored pixel-style environment assets in this pass. Other world regions and legacy props remain mixed prototype art and are not represented as finished by this location-specific milestone.
