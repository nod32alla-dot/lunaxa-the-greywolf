# Lunaxa asset simulation pipeline

## Decision

Do not create production props as isolated pictures and then compensate for their dimensions in the game scene. Establish a measurable spatial contract first. The Asset Simulation Lab is the first blockout and validation tool for that contract.

## Spatial standard — first interior prototype

- Projection: orthographic 2:1 isometric diamond.
- Grid: 32 × 32 world units per logical cell.
- Screen projection: 64 × 32 pixels per cell (one world-axis step projects 32 px horizontally and 16 px vertically).
- Elevation: one height unit = 32 projected pixels.
- Room blockout: 12 × 8 cells, with a one-cell structural margin.
- Asset placement origin: north-west corner of its ground footprint in grid space; sprite artwork must separately declare its ground-contact pivot in the production import metadata.
- Footprint: integer grid width/depth; collision derives from this footprint unless a reviewed custom polygon is required.
- Depth: sort by projected ground-contact depth; vertical artwork must not move the ground pivot.
- Rotation: rotate footprint and interaction anchors in 90-degree increments around the ground pivot.
- Character reference: Ray occupies a 1 × 1 ground footprint; his measured standing height is defined separately from the footprint.

These are initial production standards for the Mattson interior prototype. They must be measured against Ray's actual sprite bounds and camera zoom before the current room is replaced.

## Asset definition contract

Every production asset must declare:
1. stable asset id and source file;
2. grid footprint (width × depth);
3. visual height in grid units;
4. ground pivot / origin;
5. collision polygon or explicit non-solid flag;
6. interaction anchors, if any;
7. depth-sort anchor;
8. allowed rotations;
9. animation frame dimensions and frame rate, if animated;
10. acceptance evidence: simulation screenshot plus scale, collision, overlap and occlusion checks.

## Studio pipeline

1. **Greybox:** place primitive footprints and height envelopes in the simulation scene.
2. **Spatial review:** test actor scale, door clearance, navigation lanes, furniture spacing and camera composition.
3. **Asset production:** draw or generate the sprite at the approved native pixel scale; keep the pivot and footprint unchanged.
4. **Import:** load the asset through a manifest, not hard-coded scene offsets.
5. **Runtime validation:** run the same footprint, pivot, collision and depth rules in Phaser.
6. **Acceptance:** no asset enters the playable room until it passes the simulation and runtime checks.

## First-pass room review

- The dining table must not block the main path between spawn and the south exit.
- Chairs must be independently placeable and must not overlap the table's collision footprint.
- Hearth and cabinets must align to the rear-wall plane.
- Ray must be comparable in stature to NPCs while using a smaller ground footprint.
- Collision is tested at ground level; artwork height is only for rendering and occlusion.
- The existing room SVGs are prototypes, not approved production assets. They should be re-authored against this grid after the simulation review.

## Tool

Open `/asset-lab.html` in the Vite development server or hosted StackBlitz preview. Drag prototypes to reposition them, select a prototype, rotate it, toggle collision overlays, and inspect the footprint/height metadata. This is a blockout and spatial review tool, not a finished sprite editor or a claim that current production assets have passed review.
