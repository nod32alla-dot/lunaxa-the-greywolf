export type SoundEvent = Readonly<{ id: string; x: number; y: number; radius: number; createdAt: number; expiresAt: number }>;
export type SoundInvestigation = Readonly<{ target: { x: number; y: number }; confidence: number; eventId: string }>;

export function createSoundEvent(input: { id: string; x: number; y: number; radius: number; createdAt: number; lifetimeMs?: number }): SoundEvent | undefined {
  const lifetime = input.lifetimeMs ?? 2200;
  if (!input.id.trim() || ![input.x,input.y,input.radius,input.createdAt,lifetime].every(Number.isFinite) || input.radius <= 0 || lifetime <= 0) return undefined;
  return { id: input.id, x: input.x, y: input.y, radius: input.radius, createdAt: input.createdAt, expiresAt: input.createdAt + lifetime };
}

export function hearSound(position: { x: number; y: number }, event: SoundEvent, now: number): SoundInvestigation | undefined {
  if (![position.x,position.y,now].every(Number.isFinite) || now < event.createdAt || now > event.expiresAt) return undefined;
  const distance = Math.hypot(position.x-event.x, position.y-event.y);
  if (distance > event.radius) return undefined;
  return { target: { x: event.x, y: event.y }, confidence: Math.max(0, 1-distance/event.radius), eventId: event.id };
}
