import { useGameStore } from '../../store/useGameStore';
import MemorizePhase from './MemorizePhase';
import PickPhase from './PickPhase';
import RevealPhase from './RevealPhase';
import ScoreCard from './ScoreCard';

export default function GameShell() {
  const { mode, phase, rounds, currentRoundIndex, nextRound } = useGameStore();

  if (phase === 'idle' || !mode) {
    return <div className="flex-1 flex items-center justify-center">Loading...</div>;
  }

  const currentRound = rounds[currentRoundIndex];

  return (
    <div className="flex-1 w-full flex flex-col items-center justify-center py-8">
      {/* Round indicator */}
      {phase !== 'results' && (
        <div className="absolute top-24 text-text-muted text-sm font-medium tracking-wide">
          ROUND {currentRoundIndex + 1} OF {rounds.length}
        </div>
      )}

      <div className="w-full max-w-[480px] px-6">
        {phase === 'memorize' && (
          <MemorizePhase 
            mode={mode} 
            target={currentRound.target} 
            duration={5000} 
          />
        )}
        
        {phase === 'picking' && (
          <PickPhase 
            mode={mode}
            target={currentRound.target}
          />
        )}
        
        {phase === 'reveal' && (
          <RevealPhase 
            target={currentRound.target}
            guess={currentRound.guess}
            score={currentRound.score}
            onNext={nextRound}
          />
        )}
        
        {phase === 'results' && (
          <ScoreCard 
            mode={mode}
            rounds={rounds}
          />
        )}
      </div>
    </div>
  );
}
