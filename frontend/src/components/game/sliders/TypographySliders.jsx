import { useState, useEffect } from 'react';

export default function TypographySliders({ onChange }) {
  const [weight, setWeight] = useState(400);
  const [size, setSize] = useState(24);

  useEffect(() => {
    onChange({ weight, size });
  }, [weight, size, onChange]);

  return (
    <div className="w-full flex flex-col items-center gap-8">
      {/* Live Preview */}
      <div className="w-full h-40 flex items-center justify-center rounded-cards shadow-xl border border-border-dim bg-bg-surface overflow-hidden">
        <span style={{ fontWeight: weight, fontSize: `${size}px` }} className="text-text-primary transition-all duration-75">
          picked
        </span>
      </div>
      
      {/* Sliders */}
      <div className="w-full flex flex-col gap-5">
        <div className="flex flex-col gap-2">
          <div className="flex justify-between text-xs font-medium text-text-secondary">
            <span>Weight</span>
            <span>{weight}</span>
          </div>
          <input 
            type="range" min="100" max="900" step="100" value={weight} onChange={e => setWeight(Number(e.target.value))}
            className="w-full accent-accent"
          />
        </div>
        
        <div className="flex flex-col gap-2">
          <div className="flex justify-between text-xs font-medium text-text-secondary">
            <span>Size</span>
            <span>{size}px</span>
          </div>
          <input 
            type="range" min="12" max="72" value={size} onChange={e => setSize(Number(e.target.value))}
            className="w-full accent-accent"
          />
        </div>
      </div>
    </div>
  );
}
