import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import GameShell from '../components/game/GameShell';
import { useGameStore } from '../store/useGameStore';

export default function DailyMode() {
  const { mode } = useParams();
  const { startGame, resetGame } = useGameStore();
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    let active = true;

    const fetchDaily = async () => {
      try {
        const res = await fetch(`${import.meta.env.VITE_API_URL || 'http://localhost:4000'}/api/game/daily/${mode}`);
        if (!res.ok) throw new Error('Failed to fetch daily');
        const data = await res.json();
        
        if (active) {
          startGame(mode, 'daily', data.targets);
          setLoading(false);
        }
      } catch (err) {
        console.error(err);
        if (active) navigate('/');
      }
    };

    fetchDaily();

    return () => {
      active = false;
      resetGame();
    };
  }, [mode, startGame, resetGame, navigate]);

  if (loading) {
    return <div className="w-full flex-1 flex items-center justify-center">Loading daily challenge...</div>;
  }

  return (
    <div className="w-full flex-1 flex flex-col">
      <GameShell />
    </div>
  );
}
