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
      // Game over, calculate total score and submit
      const totalScore = state.rounds.reduce((sum, r) => sum + (r.score || 0), 0);
      const token = localStorage.getItem('token');
      
      if (token && state.variant !== 'duel') {
        const payload = {
          mode: state.mode,
          variant: state.variant,
          rounds: state.rounds,
          totalScore,
        };
        if (state.variant === 'daily') {
          payload.dailyDate = new Date().toISOString().split('T')[0];
        }
        
        fetch(`${import.meta.env.VITE_API_URL || 'http://localhost:4000'}/api/game/submit`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${token}`
          },
          body: JSON.stringify(payload)
        }).catch(err => console.error('Failed to submit score:', err));
      }
      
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
