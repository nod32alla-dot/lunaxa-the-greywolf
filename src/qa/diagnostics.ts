export type DiagnosticEntityKind = 'enemy' | 'npc' | 'interactable' | 'pickup';
export type DiagnosticEntity = Readonly<{
  id: string;
  kind: DiagnosticEntityKind;
  label: string;
  x: number;
  y: number;
  active: boolean;
  hp?: number;
}>;
export type RelativeDiagnosticEntity = DiagnosticEntity & Readonly<{
  dx: number;
  dy: number;
  distance: number;
}>;
export type PlaytestDiagnostics = Readonly<{
  frame: number;
  score: number;
  complete: boolean;
  player: Readonly<{ x: number; y: number; hp: number; maxHp: number; level: number; region: string }>;
  entities: readonly RelativeDiagnosticEntity[];
  nearestEnemy?: RelativeDiagnosticEntity;
  nearestInteractable?: RelativeDiagnosticEntity;
  nearestPickup?: RelativeDiagnosticEntity;
  quest: string;
  objective: string;
  goal?: Readonly<{ label: string; x: number; y: number; dx: number; dy: number; distance: number }>;
}>;

export type DiagnosticsInput = {
  frame: number;
  score: number;
  complete: boolean;
  player: { x: number; y: number; hp: number; maxHp: number; level: number; region?: string };
  entities: readonly DiagnosticEntity[];
  quest: string;
  objective: string;
  goal?: { label: string; x: number; y: number };
};

/** Build a JSON-safe snapshot with player-relative navigation and interaction cues. */
export function createPlaytestDiagnostics(input: DiagnosticsInput): PlaytestDiagnostics {
  const finite = (value: number, fallback = 0) => Number.isFinite(value) ? value : fallback;
  const playerX = finite(input.player.x);
  const playerY = finite(input.player.y);
  const entities: RelativeDiagnosticEntity[] = input.entities
    .filter(entity => entity.id.trim().length > 0 && [entity.x, entity.y].every(Number.isFinite))
    .map(entity => {
      const dx = finite(entity.x) - playerX;
      const dy = finite(entity.y) - playerY;
      return {
        id: entity.id,
        kind: entity.kind,
        label: entity.label,
        x: finite(entity.x),
        y: finite(entity.y),
        active: Boolean(entity.active),
        ...(Number.isFinite(entity.hp) ? { hp: entity.hp } : {}),
        dx,
        dy,
        distance: Math.hypot(dx, dy)
      };
    });
  const nearest = (kind: DiagnosticEntityKind) => entities
    .filter(entity => entity.active && entity.kind === kind)
    .sort((a, b) => a.distance - b.distance)[0];
  const goal = input.goal && [input.goal.x, input.goal.y].every(Number.isFinite)
    ? {
        label: input.goal.label,
        x: input.goal.x,
        y: input.goal.y,
        dx: input.goal.x - playerX,
        dy: input.goal.y - playerY,
        distance: Math.hypot(input.goal.x - playerX, input.goal.y - playerY)
      }
    : undefined;
  return {
    frame: Math.max(0, Math.floor(finite(input.frame))),
    score: Math.max(0, finite(input.score)),
    complete: Boolean(input.complete),
    player: {
      x: playerX,
      y: playerY,
      hp: Math.max(0, finite(input.player.hp)),
      maxHp: Math.max(1, finite(input.player.maxHp, 1)),
      level: Math.max(1, Math.floor(finite(input.player.level, 1))),
      region: input.player.region ?? ''
    },
    entities,
    ...(nearest('enemy') ? { nearestEnemy: nearest('enemy') } : {}),
    ...(nearest('interactable') ? { nearestInteractable: nearest('interactable') } : {}),
    ...(nearest('pickup') ? { nearestPickup: nearest('pickup') } : {}),
    quest: input.quest,
    objective: input.objective,
    ...(goal ? { goal } : {})
  };
}
