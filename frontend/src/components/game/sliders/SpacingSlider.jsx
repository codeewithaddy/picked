import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

export default function SpacingSlider({ onChange }) {
  const [gap, setGap] = useState(100);

  useEffect(() => {
    onChange({ gap });
  }, [gap, onChange]);

  return (
    <div className="w-full flex flex-col items-center gap-8">
      {/* Live Preview */}
      <div className="w-full h-40 flex items-center justify-center rounded-cards shadow-xl border border-border-dim bg-bg-surface overflow-hidden">
        <div className="flex items-center" style={{ gap: `${gap}px` }}>
          <motion.div layout className="w-6 h-6 rounded-full bg-accent" />
          <motion.div layout className="w-6 h-6 rounded-full bg-accent" />
        </div>
      </div>
      
      {/* Sliders */}
      <div className="w-full flex flex-col gap-2">
        <div className="flex justify-between text-xs font-medium text-text-secondary">
          <span>Gap</span>
          <span>{gap}px</span>
        </div>
        <input 
          type="range" min="4" max="200" value={gap} onChange={e => setGap(Number(e.target.value))}
          className="w-full accent-accent"
        />
      </div>
    </div>
  );
}
