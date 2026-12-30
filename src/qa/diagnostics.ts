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
export type PlaytestDiagnostics = Readonly<{
  frame: number;
  score: number;
  complete: boolean;
  player: Readonly<{ x: number; y: number; hp: number; maxHp: number; level: number; region: string }>;
  entities: readonly DiagnosticEntity[];
  quest: string;
  objective: string;
  goal?: Readonly<{ label: string; x: number; y: number }>;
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

/** Build a JSON-safe snapshot. Engine objects must be converted before calling this function. */
export function createPlaytestDiagnostics(input: DiagnosticsInput): PlaytestDiagnostics {
  const finite = (value: number, fallback = 0) => Number.isFinite(value) ? value : fallback;
  const entities = input.entities
    .filter(entity => entity.id.trim().length > 0 && [entity.x, entity.y].every(Number.isFinite))
    .map(entity => ({
      id: entity.id,
      kind: entity.kind,
      label: entity.label,
      x: finite(entity.x),
      y: finite(entity.y),
      active: Boolean(entity.active),
      ...(Number.isFinite(entity.hp) ? { hp: entity.hp } : {})
    }));
  const goal = input.goal && [input.goal.x, input.goal.y].every(Number.isFinite)
    ? { label: input.goal.label, x: input.goal.x, y: input.goal.y }
    : undefined;
  return {
    frame: Math.max(0, Math.floor(finite(input.frame))),
    score: Math.max(0, finite(input.score)),
    complete: Boolean(input.complete),
    player: {
      x: finite(input.player.x),
      y: finite(input.player.y),
      hp: Math.max(0, finite(input.player.hp)),
      maxHp: Math.max(1, finite(input.player.maxHp, 1)),
      level: Math.max(1, Math.floor(finite(input.player.level, 1))),
      region: input.player.region ?? ''
    },
    entities,
    quest: input.quest,
    objective: input.objective,
    ...(goal ? { goal } : {})
  };
}
