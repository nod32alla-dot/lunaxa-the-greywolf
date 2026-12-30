import { passengerOutcome, type PassengerChoice, type QuestOutcome, type QuestStage } from './passenger-quest';

export type QuestResolution = { stage: 'resolved'; outcome: QuestOutcome };

/** Accept the quest once; later calls preserve the current stage. */
export function acceptPassengerQuest(stage: QuestStage): QuestStage {
  return stage === 'available' ? 'investigating' : stage;
}

/** Resolve a passenger choice exactly once and only after the evidence stage. */
export function resolvePassengerQuest(stage: QuestStage, choice: string): QuestResolution | undefined {
  if (stage !== 'choice') return undefined;
  const outcome = passengerOutcome(choice);
  return outcome ? { stage: 'resolved', outcome } : undefined;
}

export function passengerChoiceFrom(value: string): PassengerChoice | undefined {
  return value === 'protect' || value === 'guard' || value === 'expose' ? value : undefined;
}
