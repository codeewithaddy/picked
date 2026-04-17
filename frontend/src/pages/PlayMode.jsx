import { useEffect } from 'react';
import { useParams } from 'react-router-dom';
import GameShell from '../components/game/GameShell';
import { useGameStore } from '../store/useGameStore';
import { generateTargets } from '../utils/generators';

export default function PlayMode() {
  const { mode } = useParams();
  const { startGame, resetGame } = useGameStore();

  useEffect(() => {
    // Generate targets and start game
    const targets = generateTargets(mode, 'solo', 5);
    startGame(mode, 'solo', targets);

    return () => {
      resetGame();
    };
  }, [mode, startGame, resetGame]);

  return (
    <div className="w-full flex-1 flex flex-col">
      <GameShell />
    </div>
  );
}
