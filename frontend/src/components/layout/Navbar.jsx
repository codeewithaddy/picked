import { Link } from 'react-router-dom';
import { Menu } from 'lucide-react';
import { useAuthStore } from '../../store/useAuthStore';

export default function Navbar() {
  const { user, isAuthenticated, logout } = useAuthStore();
  
  return (
    <nav className="fixed top-0 left-0 right-0 h-16 bg-bg-root border-b border-border-dim z-50 flex items-center px-4 md:px-8">
      <div className="flex items-center justify-between w-full max-w-5xl mx-auto">
        {/* Left: Logo */}
        <Link to="/" className="text-xl font-medium tracking-tight hover:opacity-80 transition-opacity">
          p<span className="text-accent">i</span>cked.
        </Link>

        {/* Center: Desktop Links */}
        <div className="hidden md:flex items-center space-x-6 text-sm font-medium text-text-secondary">
          <Link to="/" className="hover:text-text-primary transition-colors">play</Link>
          <Link to="/daily" className="hover:text-text-primary transition-colors">daily</Link>
          <Link to="/duel" className="hover:text-text-primary transition-colors">duel</Link>
          <Link to="/leaderboard" className="hover:text-text-primary transition-colors">board</Link>
        </div>

        {/* Right: Actions */}
        <div className="flex items-center space-x-4">
          <div className="hidden md:flex items-center space-x-4 text-sm font-medium">
            {isAuthenticated ? (
              <>
                <div className="flex items-center gap-1.5 text-accent bg-accent-dim px-2.5 py-1 rounded-full text-xs font-semibold mr-2" title="Current Streak">
                  <span>🔥</span>
                  <span>{user?.stats?.currentStreak || 0}</span>
                </div>
                <Link to={`/profile/${user?.username}`} className="flex items-center gap-2 hover:opacity-80 transition-opacity">
                  <div className="w-6 h-6 rounded-full" style={{ backgroundColor: user?.avatarColor }} />
                  <span className="text-text-primary">{user?.username}</span>
                </Link>
                <button onClick={logout} className="text-text-secondary hover:text-text-primary transition-colors">log out</button>
              </>
            ) : (
              <Link to="/login" className="text-text-secondary hover:text-text-primary transition-colors">log in</Link>
            )}
          </div>
          
          {/* Mobile Menu Button */}
          <button className="md:hidden text-text-secondary hover:text-text-primary">
            <Menu size={24} />
          </button>
        </div>
      </div>
    </nav>
  );
}
