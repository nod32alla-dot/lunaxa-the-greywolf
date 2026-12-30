export type QuestStage = 'available' | 'investigating' | 'choice' | 'resolved';
export type PassengerChoice = 'protect' | 'guard' | 'expose';
export type QuestOutcome = {
  choice: PassengerChoice;
  gold: number;
  reputation: Partial<Record<'Netherwingers' | 'Royal Guard' | 'Auvranes', number>>;
  flags: string[];
  summary: string;
};

export function canRevealPassengerChoice(stage: QuestStage, dispatchFound: boolean, watchtowerRead: boolean): boolean {
  return stage === 'investigating' && dispatchFound && watchtowerRead;
}

export const PASSENGER_OUTCOMES: Record<PassengerChoice, QuestOutcome> = {
  protect: {
    choice: 'protect', gold: 55, reputation: { Netherwingers: 2 },
    flags: ['passengerSafe'], summary: 'The survivor is safe. A quiet debt is owed.'
  },
  guard: {
    choice: 'guard', gold: 45, reputation: { 'Royal Guard': 2 },
    flags: ['guardReport'], summary: 'The dispatch enters the official record.'
  },
  expose: {
    choice: 'expose', gold: 35, reputation: { Auvranes: 1, 'Royal Guard': -1 },
    flags: ['publicTruth'], summary: 'The road hears the truth.'
  }
};

export function passengerOutcome(choice: string): QuestOutcome | undefined {
  return choice === 'protect' || choice === 'guard' || choice === 'expose'
    ? PASSENGER_OUTCOMES[choice] : undefined;
}
