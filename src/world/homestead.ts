import type { Rect } from '../player/movement';

export const MATTSON_HOMESTEAD = {
  name: 'Mattson Homestead',
  origin: { x: 420, y: 690 },
  start: { x: 420, y: 760 },
  door: { x: 420, y: 686 },
  width: 320,
  height: 240,
  collision: { x: 260, y: 450, width: 320, height: 240 } satisfies Rect
} as const;

export type HomesteadProp = {
  id: string;
  name: string;
  role: string;
  frame: number;
  x: number;
  y: number;
  collision?: Rect;
};

export const HOMESTEAD_PROPS: readonly HomesteadProp[] = [
  { id: 'well', name: 'Old stone well', role: 'homestead-well', frame: 0, x: 650, y: 770, collision: { x: 625, y: 744, width: 50, height: 30 } },
  { id: 'firewood', name: 'Stacked firewood', role: 'homestead-firewood', frame: 1, x: 235, y: 790, collision: { x: 211, y: 772, width: 48, height: 18 } },
  { id: 'noticeboard', name: 'Frosthollow noticeboard', role: 'homestead-noticeboard', frame: 2, x: 560, y: 875, collision: { x: 544, y: 840, width: 32, height: 30 } },
  { id: 'bench', name: 'Old oak bench', role: 'homestead-bench', frame: 3, x: 280, y: 940, collision: { x: 248, y: 920, width: 64, height: 20 } },
  { id: 'stores', name: 'Mattson stores chest', role: 'homestead-stores', frame: 4, x: 465, y: 830, collision: { x: 445, y: 812, width: 40, height: 18 } },
  { id: 'lantern', name: 'Homestead lantern', role: 'homestead-lantern', frame: 5, x: 700, y: 675, collision: { x: 692, y: 665, width: 16, height: 12 } }
] as const;

export const HOMESTEAD_RETURN_LORE = [
  'Seven years have passed since Ray left this threshold.',
  'The Mattsons adopted him and raised him beneath this roof. Here he learned the northern ways: how to read a winter track, keep a blade steady, and stand between danger and those who could not meet it.',
  'He left at fifteen, served four years in the military, and later earned his hunter licence. At twenty-two, Ray has returned to Frosthollow as a licensed hunter. The house is familiar; the man who has come back is not the boy who left.'
].join('\n\n');

export function overlapsRect(a: Rect, b: Rect): boolean {
  return a.x < b.x + b.width && a.x + a.width > b.x &&
    a.y < b.y + b.height && a.y + a.height > b.y;
}
