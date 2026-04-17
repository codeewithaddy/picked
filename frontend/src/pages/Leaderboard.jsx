import { useEffect, useState } from 'react';
import { useAuthStore } from '../store/useAuthStore';

const MODES = ['color', 'gradient', 'typography', 'opacity', 'spacing'];
const PERIODS = [
  { id: 'alltime', label: 'all time' },
  { id: 'weekly', label: 'this week' },
  { id: 'daily', label: 'today' }
];

export default function Leaderboard() {
  const [activeMode, setActiveMode] = useState('color');
  const [activePeriod, setActivePeriod] = useState('alltime');
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const { user } = useAuthStore();

  useEffect(() => {
    let active = true;
    setLoading(true);
    
    const fetchLeaderboard = async () => {
      try {
        const res = await fetch(`${import.meta.env.VITE_API_URL || 'http://localhost:4000'}/api/leaderboard/${activeMode}?period=${activePeriod}`);
        const result = await res.json();
        if (active) {
          setData(result.leaderboard || []);
          setLoading(false);
        }
      } catch (err) {
        console.error(err);
        if (active) setLoading(false);
      }
    };
    
    fetchLeaderboard();
    
    return () => { active = false; };
  }, [activeMode, activePeriod]);

  return (
    <div className="w-full max-w-[600px] px-4 md:px-6 py-12 flex flex-col items-center">
      <h1 className="text-3xl font-medium tracking-tight mb-8">leaderboard</h1>

      {/* Filters */}
      <div className="w-full flex flex-col gap-4 mb-8">
        {/* Mode Tabs */}
        <div className="flex bg-bg-surface border border-border-dim rounded-cards p-1 overflow-x-auto no-scrollbar">
          {MODES.map(mode => (
            <button
              key={mode}
              onClick={() => setActiveMode(mode)}
              className={`flex-1 py-2 px-3 rounded text-sm font-medium transition-colors ${activeMode === mode ? 'bg-bg-elevated text-text-primary shadow-sm' : 'text-text-secondary hover:text-text-primary'}`}
            >
              {mode}
            </button>
          ))}
        </div>

        {/* Period Tabs */}
        <div className="flex self-center bg-bg-surface border border-border-dim rounded-full p-1">
          {PERIODS.map(period => (
            <button
              key={period.id}
              onClick={() => setActivePeriod(period.id)}
              className={`py-1.5 px-4 rounded-full text-xs font-medium transition-colors ${activePeriod === period.id ? 'bg-accent text-text-primary' : 'text-text-secondary hover:text-text-primary'}`}
            >
              {period.label}
            </button>
          ))}
        </div>
      </div>

      {/* Leaderboard Table */}
      <div className="w-full flex flex-col gap-2">
        {loading ? (
          <div className="py-12 text-center text-text-muted text-sm font-medium">Loading scores...</div>
        ) : data.length === 0 ? (
          <div className="py-12 text-center text-text-muted text-sm font-medium">No scores found for this period.</div>
        ) : (
          data.map((row, index) => {
            const isMe = user?.username === row.username;
            return (
              <div 
                key={index}
                className={`flex items-center gap-4 p-4 rounded-cards border ${isMe ? 'bg-accent-dim border-accent/30' : 'bg-bg-surface border-border-dim'} transition-colors`}
              >
                <div className="w-6 text-center text-text-muted text-sm font-medium">
                  {index + 1}
                </div>
                
                <div className="flex-1 flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full" style={{ backgroundColor: row.avatarColor || '#3b82f6' }} />
                  <span className={`font-medium ${isMe ? 'text-accent' : 'text-text-primary'}`}>{row.username}</span>
                  {row.variant === 'daily' && (
                    <span className="text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 rounded bg-accent/20 text-accent">Daily</span>
                  )}
                </div>
                
                <div className="flex flex-col items-end">
                  <span className="font-semibold text-lg">{row.bestScore.toFixed(1)}</span>
                  <span className="text-xs text-text-muted">
                    {new Date(row.date).toLocaleDateString(undefined, { month: 'short', day: 'numeric' })}
                  </span>
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}
