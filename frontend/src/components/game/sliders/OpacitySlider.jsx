import { useState, useEffect } from 'react';

export default function OpacitySlider({ onChange }) {
  const [opacity, setOpacity] = useState(0.5);

  useEffect(() => {
    onChange({ opacity });
  }, [opacity, onChange]);

  return (
    <div className="w-full flex flex-col items-center gap-8">
      {/* Live Preview */}
      <div className="relative w-40 h-40 rounded-cards shadow-xl border border-border-dim overflow-hidden flex items-center justify-center bg-bg-surface">
        {/* Checkered background hint */}
        <div 
          className="absolute inset-0 opacity-20 pointer-events-none"
          style={{
            backgroundImage: 'repeating-linear-gradient(45deg, #333 25%, transparent 25%, transparent 75%, #333 75%, #333), repeating-linear-gradient(45deg, #333 25%, transparent 25%, transparent 75%, #333 75%, #333)',
            backgroundPosition: '0 0, 10px 10px',
            backgroundSize: '20px 20px'
          }}
        />
        {/* The opacity square */}
        <div 
          className="w-24 h-24 rounded-md bg-accent transition-opacity duration-75 relative z-10"
          style={{ opacity }}
        />
      </div>
      
      {/* Sliders */}
      <div className="w-full flex flex-col gap-2">
        <div className="flex justify-between text-xs font-medium text-text-secondary">
          <span>Opacity</span>
          <span>{opacity.toFixed(2)}</span>
        </div>
        <input 
          type="range" min="0" max="1" step="0.01" value={opacity} onChange={e => setOpacity(Number(e.target.value))}
          className="w-full accent-accent"
        />
      </div>
    </div>
  );
}
