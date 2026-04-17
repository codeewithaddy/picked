import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';

export default function Profile() {
  const { username } = useParams();
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let active = true;
    setLoading(true);

    const fetchProfile = async () => {
      try {
        const res = await fetch(`${import.meta.env.VITE_API_URL || 'http://localhost:4000'}/api/user/${username}`);
        if (!res.ok) throw new Error('User not found');
        const data = await res.json();
        
        if (active) {
          setProfile(data);
          setLoading(false);
        }
      } catch (err) {
        if (active) {
          setError(err.message);
          setLoading(false);
        }
      }
    };

    fetchProfile();
    return () => { active = false; };
  }, [username]);

  if (loading) return <div className="py-12 flex-1 flex justify-center items-center">Loading profile...</div>;
  if (error) return <div className="py-12 flex-1 flex justify-center items-center text-danger">{error}</div>;

  const { user, recentGames } = profile;
  const stats = user.stats || {};
  const joinDate = new Date(user.createdAt).toLocaleDateString(undefined, { year: 'numeric', month: 'long' });

  return (
    <div className="w-full max-w-[600px] px-4 md:px-6 py-12 flex flex-col items-center">
      
      {/* Header */}
      <div className="w-full flex flex-col items-center mb-10">
        <div className="w-24 h-24 rounded-full mb-4 shadow-xl" style={{ backgroundColor: user.avatarColor || '#3b82f6' }} />
        <h1 className="text-2xl font-semibold tracking-tight">{user.username}</h1>
        <span className="text-text-muted text-sm mt-1">member since {joinDate}</span>
        {stats.currentStreak > 0 && (
          <div className="mt-4 flex items-center gap-1.5 text-accent bg-accent-dim px-3 py-1.5 rounded-full text-sm font-semibold">
            <span>🔥</span>
            <span>{stats.currentStreak} day streak</span>
          </div>
        )}
      </div>

      {/* Stats Cards */}
      <div className="w-full grid grid-cols-2 sm:grid-cols-4 gap-3 mb-10">
        <div className="flex flex-col p-4 bg-bg-surface border border-border-dim rounded-cards">
          <span className="text-xs text-text-muted mb-1">Total Games</span>
          <span className="text-xl font-medium">{stats.totalGames || 0}</span>
        </div>
        <div className="flex flex-col p-4 bg-bg-surface border border-border-dim rounded-cards">
          <span className="text-xs text-text-muted mb-1">Best Score</span>
          <span className="text-xl font-medium text-accent">{(stats.bestScore || 0).toFixed(1)}</span>
        </div>
        <div className="flex flex-col p-4 bg-bg-surface border border-border-dim rounded-cards">
          <span className="text-xs text-text-muted mb-1">Avg Score</span>
          <span className="text-xl font-medium">{(stats.avgScore || 0).toFixed(1)}</span>
        </div>
        <div className="flex flex-col p-4 bg-bg-surface border border-border-dim rounded-cards">
          <span className="text-xs text-text-muted mb-1">Max Streak</span>
          <span className="text-xl font-medium">{stats.longestStreak || 0}</span>
        </div>
      </div>

      {/* Recent Games */}
      <div className="w-full flex flex-col">
        <h3 className="text-sm font-medium text-text-secondary mb-4 border-b border-border-dim pb-2">Recent Games</h3>
        <div className="flex flex-col gap-2">
          {recentGames.length === 0 ? (
            <span className="text-sm text-text-muted py-4">No recent games.</span>
          ) : (
            recentGames.map((game) => (
              <div key={game._id} className="flex justify-between items-center p-3 rounded-cards bg-bg-surface border border-border-dim">
                <div className="flex items-center gap-3">
                  <span className="text-sm font-medium capitalize">{game.mode}</span>
                  <span className={`text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 rounded ${game.variant === 'daily' ? 'bg-accent/20 text-accent' : 'bg-border-dim text-text-secondary'}`}>
                    {game.variant}
                  </span>
                </div>
                <div className="flex items-center gap-4">
                  <span className="text-sm font-semibold text-accent">{game.totalScore.toFixed(1)}</span>
                  <span className="text-xs text-text-muted w-12 text-right">
                    {new Date(game.createdAt).toLocaleDateString(undefined, { month: 'short', day: 'numeric' })}
                  </span>
                </div>
              </div>
            ))
          )}
        </div>
      </div>

    </div>
  );
}
