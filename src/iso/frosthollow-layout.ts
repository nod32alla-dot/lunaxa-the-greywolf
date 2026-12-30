import type { GridPoint } from './iso-math';

export const FROSTHOLLOW_SIZE = { width: 18, height: 14 };
export const ISO_ORIGIN = { x: 600, y: 90 };

export type PropKind = 'house' | 'tree' | 'well' | 'fence';
export interface WorldProp {
  id: string;
  kind: PropKind;
  at: GridPoint;
  solidCells: GridPoint[];
  scale?: number;
}

export const FROSTHOLLOW_PROPS: WorldProp[] = [
  { id: 'mattson-house', kind: 'house', at: { col: 4.5, row: 3.5 }, solidCells: [{ col: 4, row: 4 }, { col: 5, row: 4 }, { col: 4, row: 5 }, { col: 5, row: 5 }, { col: 6, row: 5 }] },
  { id: 'north-west-oak', kind: 'tree', at: { col: 1.5, row: 2.5 }, solidCells: [{ col: 1, row: 2 }] },
  { id: 'north-east-oak', kind: 'tree', at: { col: 14.5, row: 1.5 }, solidCells: [{ col: 14, row: 1 }] },
  { id: 'east-oak', kind: 'tree', at: { col: 15.5, row: 8.5 }, solidCells: [{ col: 15, row: 8 }] },
  { id: 'south-west-oak', kind: 'tree', at: { col: 2.5, row: 11.5 }, solidCells: [{ col: 2, row: 11 }] },
  { id: 'village-well', kind: 'well', at: { col: 10.5, row: 7.5 }, solidCells: [{ col: 10, row: 7 }] },
  { id: 'north-fence-a', kind: 'fence', at: { col: 8.5, row: 2.5 }, solidCells: [{ col: 8, row: 2 }] },
  { id: 'north-fence-b', kind: 'fence', at: { col: 9.5, row: 2.5 }, solidCells: [{ col: 9, row: 2 }] },
];

export const START_POSITION: GridPoint = { col: 8.5, row: 10.5 };
export const EDRIN_POSITION: GridPoint = { col: 7.5, row: 6.5 };
export const MARA_POSITION: GridPoint = { col: 12.5, row: 10.5 };
