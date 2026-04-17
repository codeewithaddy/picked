import { create } from 'zustand';

export const useGameStore = create((set) => ({
  mode: null,
  variant: 'solo',
  phase: 'idle', // idle | memorize | picking | reveal | results
  rounds: [], // { target, guess, score, timeTaken }
  currentRoundIndex: 0,
  
  startGame: (mode, variant, targets) => set({
    mode,
    variant,
    phase: 'memorize',
    rounds: targets.map(t => ({ target: t, guess: null, score: null, timeTaken: null })),
    currentRoundIndex: 0,
  }),
  
  setPhase: (phase) => set({ phase }),
  
  submitGuess: (guess, score, timeTaken) => set((state) => {
    const newRounds = [...state.rounds];
    newRounds[state.currentRoundIndex] = {
      ...newRounds[state.currentRoundIndex],
      guess,
      score,
      timeTaken
    };
    return { rounds: newRounds, phase: 'reveal' };
  }),
  
  nextRound: () => set((state) => {
    if (state.currentRoundIndex >= state.rounds.length - 1) {
      return { phase: 'results' };
    }
    return {
      currentRoundIndex: state.currentRoundIndex + 1,
      phase: 'memorize'
    };
  }),

  resetGame: () => set({
    mode: null,
    phase: 'idle',
    rounds: [],
    currentRoundIndex: 0
  })
}));
