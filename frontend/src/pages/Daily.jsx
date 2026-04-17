import { Palette, Baseline, Scan, Type, Columns } from 'lucide-react';
import ModeCard from '../components/ui/ModeCard';

export default function Daily() {
  const modes = [
    { mode: 'color', name: 'color', icon: Palette, locked: false },
    { mode: 'gradient', name: 'gradient', icon: Columns, locked: false },
    { mode: 'typography', name: 'typography', icon: Type, locked: false },
    { mode: 'opacity', name: 'opacity', icon: Scan, locked: false },
    { mode: 'spacing', name: 'spacing', icon: Baseline, locked: false },
  ];

  return (
    <div className="w-full max-w-[520px] px-6 py-12 flex flex-col items-center">
      <div className="text-center mb-10">
        <h1 className="text-3xl font-medium tracking-tight mb-2">daily challenge</h1>
        <p className="text-text-muted text-sm font-medium">
          one fixed challenge per mode. same for everyone.
        </p>
      </div>

      <div className="w-full grid grid-cols-2 gap-4">
        {modes.map((m) => (
          <ModeCard
            key={m.mode}
            mode={m.mode}
            name={m.name}
            icon={m.icon}
            hasDaily={true}
            locked={m.locked}
            to={`/daily/${m.mode}`}
          />
        ))}
      </div>
    </div>
  );
}
