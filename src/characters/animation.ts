export type CharacterMotion = 'idle' | 'walk' | 'attack' | 'dodge' | 'hurt' | 'dead';
export type Facing = 'up' | 'down' | 'left' | 'right';
export type AnimationRequest = { motion: CharacterMotion; facing: Facing; moving: boolean; attacking: boolean; dodging: boolean; hurt: boolean; dead: boolean };
export type AnimationClip = { key: string; frameRate: number; loop: boolean };

/** Priority is explicit so transient combat states cannot be overwritten by movement. */
export function selectCharacterAnimation(input: AnimationRequest): AnimationClip {
  const motion: CharacterMotion = input.dead ? 'dead' : input.hurt ? 'hurt' : input.dodging ? 'dodge' : input.attacking ? 'attack' : input.moving ? 'walk' : 'idle';
  const frameRate: Record<CharacterMotion, number> = { idle: 5, walk: 9, attack: 14, dodge: 16, hurt: 10, dead: 6 };
  return { key: `ray-${motion}-${input.facing}`, frameRate: frameRate[motion], loop: motion === 'idle' || motion === 'walk' };
}
