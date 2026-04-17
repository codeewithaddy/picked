import { Link } from 'react-router-dom';

export default function ModeCard({ mode, icon: Icon, name, bestScore, hasDaily, locked, to }) {
  if (locked) {
    return (
      <div className="flex flex-col items-center justify-center p-6 bg-bg-surface border border-border-dim rounded-cards opacity-50 cursor-not-allowed">
        <Icon className="w-8 h-8 mb-3 text-text-muted" />
        <h3 className="text-sm font-medium text-text-muted">{name}</h3>
        <span className="text-xs text-text-muted mt-1">coming soon</span>
      </div>
    );
  }

  return (
    <Link 
      to={to || `/play/${mode}`}
      className="group relative flex flex-col items-center justify-center p-6 bg-bg-surface border border-border-med rounded-cards transition-all duration-200 hover:border-border-bright hover:scale-[1.015] hover:bg-bg-hover"
    >
      {hasDaily && (
        <span className="absolute top-3 right-3 w-2 h-2 rounded-full bg-accent animate-pulse" title="Daily challenge available" />
      )}
      <Icon className="w-8 h-8 mb-3 text-text-secondary group-hover:text-text-primary transition-colors" />
      <h3 className="text-sm font-medium text-text-primary">{name}</h3>
      {bestScore !== undefined && (
        <span className="text-xs text-text-muted mt-1">Best: {bestScore}</span>
      )}
    </Link>
  );
}
