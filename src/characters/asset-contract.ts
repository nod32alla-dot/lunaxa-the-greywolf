import type { CharacterMotion, Facing } from './animation';

export type SpriteAnimationContract = Readonly<{
  motion: CharacterMotion;
  facing: Facing;
  row: number;
  firstFrame: number;
  frameCount: number;
  frameRate: number;
  loop: boolean;
}>;

export type CharacterSpriteContract = Readonly<{
  characterId: string;
  textureKey: string;
  source: string;
  frameWidth: number;
  frameHeight: number;
  columns: number;
  rows: number;
  animations: readonly SpriteAnimationContract[];
}>;

export type SpriteValidationResult = Readonly<{ valid: boolean; errors: readonly string[] }>;

/**
 * Validate a sprite-sheet contract against metadata and, when supplied,
 * the dimensions of the actual loaded image.
 */
export function validateSpriteContract(
  contract: CharacterSpriteContract,
  image?: Readonly<{ width: number; height: number }>
): SpriteValidationResult {
  const errors: string[] = [];
  if (!contract.characterId.trim()) errors.push('characterId is required');
  if (!contract.textureKey.trim()) errors.push('textureKey is required');
  if (!contract.source.trim()) errors.push('source is required');
  for (const [name, value] of Object.entries({
    frameWidth: contract.frameWidth,
    frameHeight: contract.frameHeight,
    columns: contract.columns,
    rows: contract.rows
  })) {
    if (!Number.isInteger(value) || value <= 0) errors.push(name + ' must be a positive integer');
  }
  const keys = new Set<string>();
  for (const clip of contract.animations) {
    const key = clip.motion + '-' + clip.facing;
    if (keys.has(key)) errors.push('duplicate animation: ' + key);
    keys.add(key);
    if (!Number.isInteger(clip.row) || clip.row < 0 || clip.row >= contract.rows) errors.push(key + ': row outside sheet');
    if (!Number.isInteger(clip.firstFrame) || clip.firstFrame < 0) errors.push(key + ': firstFrame must be non-negative');
    if (!Number.isInteger(clip.frameCount) || clip.frameCount < 1) errors.push(key + ': frameCount must be positive');
    if (!Number.isFinite(clip.frameRate) || clip.frameRate <= 0) errors.push(key + ': frameRate must be positive');
    if (clip.firstFrame + clip.frameCount > contract.columns) errors.push(key + ': frames exceed sheet columns');
  }
  if (image) {
    if (!Number.isFinite(image.width) || !Number.isFinite(image.height) ||
        image.width !== contract.frameWidth * contract.columns ||
        image.height !== contract.frameHeight * contract.rows) {
      errors.push('loaded image dimensions do not match the declared frame grid');
    }
  }
  return { valid: errors.length === 0, errors };
}

/** Required directional clips for the core player states. */
export const CORE_PLAYER_CLIPS: readonly Readonly<{ motion: CharacterMotion; facing: Facing }>[] =
  (['idle', 'walk', 'attack', 'dodge', 'hurt', 'dead'] as CharacterMotion[])
    .flatMap(motion => (['up', 'down', 'left', 'right'] as Facing[]).map(facing => ({ motion, facing })));
