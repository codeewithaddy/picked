import { Palette, Baseline, Scan, Type, Columns, Swords } from 'lucide-react';
import ModeCard from '../components/ui/ModeCard';

export default function Home() {
  const modes = [
    { mode: 'color', name: 'color', icon: Palette, bestScore: 240, hasDaily: true },
    { mode: 'gradient', name: 'gradient', icon: Columns, bestScore: 185, hasDaily: false },
    { mode: 'typography', name: 'typography', icon: Type, bestScore: null, hasDaily: true },
    { mode: 'opacity', name: 'opacity', icon: Scan, bestScore: null, hasDaily: true },
    { mode: 'spacing', name: 'spacing', icon: Baseline, bestScore: null, hasDaily: true },
    { mode: 'duel', name: 'duel', icon: Swords, locked: false, isDuel: true },
  ];

  return (
    <div className="w-full max-w-[520px] px-6 py-12 flex flex-col items-center">
      {/* Hero Header */}
      <div className="text-center mb-10">
        <h1 className="text-[40px] font-medium tracking-tight mb-2">
          p<span className="text-accent">i</span>cked.
        </h1>
        <p className="text-text-muted text-sm font-medium">
          train your visual memory. one pick at a time.
        </p>
      </div>

      {/* Streak / Daily Status (Mocked) */}
      <div className="w-full mb-8 flex flex-col gap-3">
        <div className="flex items-center justify-between p-4 rounded-cards bg-bg-surface border border-border-dim">
          <div className="flex items-center gap-3">
            <span className="text-accent text-lg">🔥</span>
            <span className="text-sm font-medium text-text-primary">7 day streak</span>
          </div>
          <div className="flex gap-1.5">
            {[1, 2, 3, 4, 5, 6, 7].map(i => (
              <div key={i} className="w-2 h-2 rounded-full bg-accent" />
            ))}
          </div>
        </div>

        <button className="flex items-center justify-between w-full p-4 rounded-cards bg-accent-dim border border-accent/20 hover:bg-accent-glow transition-colors">
          <span className="text-sm font-medium text-accent">today's color challenge</span>
          <span className="text-sm font-medium text-accent">play &rarr;</span>
        </button>
      </div>

      {/* Mode Grid */}
      <div className="w-full grid grid-cols-2 gap-4">
        {modes.map((m) => (
          m.isDuel ? (
            <ModeCard
              key={m.mode}
              mode={m.mode}
              name={m.name}
              icon={m.icon}
              locked={m.locked}
            />
          ) : (
            <ModeCard
              key={m.mode}
              mode={m.mode}
              name={m.name}
              icon={m.icon}
              bestScore={m.bestScore}
              hasDaily={m.hasDaily}
              locked={m.locked}
            />
          )
        ))}
      </div>
    </div>
  );
}
